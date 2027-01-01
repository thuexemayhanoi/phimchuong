"""Khâu tiếng: trộn bốn bus riêng (giọng MC, giọng nhân vật, tiếng động, nhạc) thành master -14 LUFS, đỉnh thật ≤ -1 dBTP.

  ~/.vieneu-tts/venv/bin/python xuong/tron.py <thư mục phim>      # ra ra/tieng.wav, ra/bus/*.flac, ra/am.json (manifest từng cue + số đo)

Nhạc tự hạ dưới lời, hạ thêm trước khi có tiếng nói nên không giật. Tiếng động hạ nhẹ khi trùng lời. Không kéo to quá +9 dB để khỏi lôi tiếng xì lên.
"""
import sys, json, subprocess, hashlib, importlib.util, os, tempfile
from pathlib import Path
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt, resample_poly
G = Path(__file__).resolve().parents[1]; SR = 48000; A = G / 'tai-san/am/tep'; os.environ.setdefault('VIENEU_DIR', str(G / 'cong-cu/vieneu/scripts')); db = lambda x: 10 ** (x / 20)
DM = {d['ma']: d for d in json.loads((G / 'tai-san/danh-muc.json').read_text('utf8'))}
def doc(f): q = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(f), '-ac', '2', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout; return np.frombuffer(q, np.float32).reshape(-1, 2).copy()
def to(x, h=.2):
    """độ to của đoạn 0,2 giây to nhất, để mọi tiếng động về cùng một mốc trước khi chỉnh"""
    n = max(1, int(h * SR)); e = np.convolve((x ** 2).mean(1), np.ones(n) / n, 'same') if len(x) > n else np.array([(x ** 2).mean()]); return 10 * np.log10(e.max() + 1e-12)
def do_to(f):
    q = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', str(f), '-af', 'loudnorm=I=-14:TP=-1:print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr; j = json.loads(q[q.rindex('{'):q.rindex('}') + 1]); return float(j['input_i']), float(j['input_tp']), float(j['input_lra'])
bam = lambda f: hashlib.sha256(Path(f).read_bytes()).hexdigest()
def main(phim):
    P = Path(phim); R = P / 'ra'; F = json.loads((R / 'phim.json').read_text('utf8')); D = F['dai']; n = round(D * SR); B = {k: np.zeros((n, 2), np.float32) for k in ('mc', 'vai', 'dong', 'nhac')}; C = []
    def dat(bus, x, t, vao=.004, ra=.03, pan=0):
        i = int(round(t * SR)); x = x[max(0, -i):]; i = max(0, i); x = x[:max(0, n - i)].copy()
        if not len(x): return
        a, b = min(len(x), int(vao * SR)), min(len(x), int(ra * SR)); x[:a] *= np.linspace(0, 1, a)[:, None]; x[len(x) - b:] *= np.linspace(1, 0, b)[:, None]; x[:, 0] *= min(1, 1 - pan); x[:, 1] *= min(1, 1 + pan); B[bus][i:i + len(x)] += x
    def ghi(loai, ma, nguon, phep, tep, t, x, g, bus): C.append(dict(asset_id=ma, asset_type=loai, source=nguon, license_or_permission=phep, path=str(Path(tep).resolve().relative_to(G)), start_ms=round(t * 1000), end_ms=round(min(D, t + len(x) / SR) * 1000), gain_db=round(float(g), 2), bus=bus, sha256=bam(tep)))
    for l in F['loi']:
        w = R / 'giong' / f"{l['id']}.wav"; x, _ = sf.read(w, dtype='float32'); x = np.repeat(x[:, None], 2, 1) if x.ndim == 1 else x; mc = l['giong'] == 'MC'
        g = 0 if mc else -15.5 - 10 * np.log10((x[np.abs(x).max(1) > .01] ** 2).mean() + 1e-9); dat('mc' if mc else 'vai', x * db(g), l['t'], .008, .012)
        ghi('voice', f"{'MC_BI' if mc else l['giong']}:{l['id']}", 'VieNeu-TTS v3 Turbo, máy đọc offline', 'Apache-2.0; giọng chủ kênh đã khóa' if mc else 'Apache-2.0; vai trong tai-san/giong-doc/vai.json', w, l['t'], x, g, 'voice')
    # giọng MC qua đúng khâu làm ấm của giọng Bi
    if np.abs(B['mc']).max() > 0:
        s = importlib.util.spec_from_file_location('mc', G / 'cong-cu/doc-giong-mc.py'); mc = importlib.util.module_from_spec(s); s.loader.exec_module(mc)
        with tempfile.TemporaryDirectory() as d: mc.lam_am(B['mc'][:, 0], f'{d}/g.wav', d); x = doc(f'{d}/g.wav')[:n]; B['mc'] = np.vstack([x, np.zeros((n - len(x), 2), np.float32)])
    for e in F['tieng']:
        f = A / f"{e['ma']}.ogg"; x = doc(f)
        if e.get('toc'): x = resample_poly(x, 1000, int(1000 * e['toc']), axis=0).astype(np.float32)
        x = x[int(e.get('tu', 0) * SR):]
        while e.get('lap') and e.get('dai') and len(x) < e['dai'] * SR: x = np.vstack([x, x])   # tiếng nền nối vòng cho đủ cảnh
        x = x[:int(e['dai'] * SR)] if e.get('dai') else x; g = -17 - to(x) + e.get('db', 0); dat('dong', x * db(g), e['t'], e.get('vao', .003), e.get('ra', .06), e.get('pan', 0)); ghi('sfx', e['ma'], DM[e['ma']]['ten'], 'tự tổng hợp bằng mã, kho của chủ kênh', f, e['t'], x, g, 'sfx')
    for e in F['nhac']:
        f = A / f"{e['ma']}.ogg"; x = doc(f)[int(e.get('tu', 0) * SR):]; m = int((e.get('den_t', D) - e['t']) * SR)
        while len(x) < m: x = np.vstack([x, x])
        x = x[:m]; g = -25 - 10 * np.log10((x ** 2).mean() + 1e-12) + e.get('db', 0); dat('nhac', x * db(g), e['t'], e.get('vao', .05), e.get('ra', .25)); ghi('music', e['ma'], DM[e['ma']]['ten'], 'tự soạn bằng mã, kho của chủ kênh', f, e['t'], x, g, 'music')
    # né lời: biết trước lời nên hạ sớm 120 ms, thả sau 260 ms
    V = B['mc'] + B['vai']; co = np.zeros(n); 
    for l in F['loi']: co[max(0, int((l['t'] - .12) * SR)):int((l['t'] + l['giay'] + .10) * SR)] = 1
    k = np.hanning(int(.22 * SR)); k /= k.sum(); co = np.convolve(co, k, 'same'); B['nhac'] *= db(-7.5 * co)[:, None]; B['dong'] *= db(-8 * co)[:, None]
    # câu nào đọc nhỏ (thì thầm, thở dài) hoặc gặp đoạn nhạc to thì hạ thêm riêng cho câu đó: lời hơn nhạc ≥ 14 dB, hơn cả nền ≥ 9 dB
    w = lambda x, a, b: float((x[int(a * SR):int(b * SR)] ** 2).mean() + 1e-10); hn, hd = np.zeros(n), np.zeros(n)
    for l in F['loi']:
        a, b = l['t'], l['t'] + l['giay']; v = w(V, a + .05, b - .05); o = slice(max(0, int((a - .12) * SR)), int((b + .10) * SR)); tn = max(0., 14 - 10 * np.log10(v / w(B['nhac'], a, b))); hn[o] = np.maximum(hn[o], min(14, tn)); nh = w(B['nhac'], a, b) * db(-min(14, tn)) ** 2
        con = v / db(9) ** 2 - nh; hd[o] = np.maximum(hd[o], min(14, max(0., 10 * np.log10(w(B['dong'], a, b) / max(con, 1e-9)))))
    B['nhac'] *= db(-np.convolve(hn, k, 'same'))[:, None]; B['dong'] *= db(-np.convolve(hd, k, 'same'))[:, None]
    mix = V + B['dong'] + B['nhac']; e = int(.30 * SR); mix[-e:] *= (np.linspace(1, 0, e) ** .7)[:, None]; (R / 'bus').mkdir(exist_ok=True)
    for a, b in [('voice', V), ('sfx', B['dong']), ('music', B['nhac'])]: sf.write(R / 'bus' / f'{a}.flac', np.clip(b, -1, 1), SR, subtype='PCM_24')
    tho = R / 'bus/tho.wav'; sf.write(tho, mix, SR, subtype='FLOAT'); I, TP, _ = do_to(tho); them = min(9., -14 - I); ra = R / 'tieng.wav'
    for _ in range(4):   # hãm đỉnh ở 192 kHz rồi đo lại, chỉnh tới khi đúng -14
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(tho), '-af', f'volume={them:.3f}dB,aresample=192000,alimiter=limit=0.84:attack=2:release=60:level=disabled,aresample={SR}', '-c:a', 'pcm_s24le', str(ra)], check=True); I2, TP2, LRA = do_to(ra)
        if abs(I2 + 14) < .15 or them >= 9: break
        them = min(9., them - 14 - I2)
    rms = lambda x, a, b: 10 * np.log10((x[int(a * SR):int(b * SR)] ** 2).mean() + 1e-10); cau = [dict(id=l['id'], giong=round(float(rms(V, l['t'] + .05, l['t'] + l['giay'] - .05)), 1), nhac=round(float(rms(B['nhac'], l['t'], l['t'] + l['giay'])), 1), dong=round(float(rms(B['dong'], l['t'], l['t'] + l['giay'])), 1)) for l in F['loi']]
    for c in cau: c['hon_nhac'] = round(c['giong'] - c['nhac'], 1); c['hon_nen'] = round(float(c['giong'] - 10 * np.log10(10 ** (c['nhac'] / 10) + 10 ** (c['dong'] / 10))), 1)
    json.dump(dict(integrated_lufs=round(I2, 2), true_peak_dbtp=round(TP2, 2), lra=round(LRA, 1), khuech_dai_db=round(them, 2), cue=C, cau=cau), open(R / 'am.json', 'w', encoding='utf8'), ensure_ascii=False, indent=1)
    print(f'tiếng: {I2:.2f} LUFS, đỉnh thật {TP2:.2f} dBTP, {len(C)} cue; lời hơn nhạc', [c['hon_nhac'] for c in cau], 'hơn cả nền', [c['hon_nen'] for c in cau])
if __name__ == '__main__': main(sys.argv[1])
