"""Khâu giọng: đọc mọi câu trong kich.json bằng giọng đã khóa, đo độ dài thật, dò khẩu hình từng tiếng.

  ~/.vieneu-tts/venv/bin/python xuong/giong.py <thư mục phim>          # ra <phim>/ra/giong/<id>.wav và <phim>/ra/giong.json

Câu của MC đọc bằng giọng MC Bi (cong-cu/doc-giong-mc.py, không có giọng thay thế). Câu của nhân vật đọc bằng tai-san/giong-doc.
Câu không đổi chữ, cảm xúc, giọng thì giữ bản cũ. Câu MC không đạt chuẩn khóa thì dừng, trừ khi thêm --xem-thu.
"""
import sys, json, os, hashlib, importlib.util, argparse
from pathlib import Path
G = Path(__file__).resolve().parents[1]; os.environ.setdefault('VIENEU_DIR', str(G / 'cong-cu/vieneu/scripts')); sys.path[:0] = [str(G / 'xuong'), str(G / 'tai-san/giong-doc')]
import numpy as np, soundfile as sf, khau_hinh as KH
def nap(ten, tep): q = importlib.util.spec_from_file_location(ten, tep); m = importlib.util.module_from_spec(q); q.loader.exec_module(m); return m
def main(phim, xem_thu=False, phan=None, lam_lai=None):
    P = Path(phim); K = json.loads((P / 'kich.json').read_text('utf8')); R = P / 'ra/giong'; R.mkdir(parents=True, exist_ok=True); pi, pn = map(int, (phan or '0/1').split('/')); T = P / (f'ra/giong-{pi}.json' if phan else 'ra/giong.json'); cu = json.loads(T.read_text('utf8')) if T.exists() else {}
    dv = nap('dv', G / 'tai-san/giong-doc/doc-vai.py'); doc = None; mc = None; loi = []
    VAI = json.loads((G / 'tai-san/giong-doc/vai.json').read_text('utf8'))['vai']
    khoa = lambda c: hashlib.sha1(json.dumps([c['ai'], c['chu'], c.get('doc'), c.get('cam'), c.get('cao'), c.get('nhanh'), (G / 'tai-san/giong-bi/giong-mc.json').read_text('utf8') if c['ai'] == 'MC' else VAI.get(c['ai'])], ensure_ascii=False).encode()).hexdigest()[:16]
    for c in K['loi'][pi::pn]:
        k = khoa(c); w = R / f"{c['id']}.wav"
        if cu.get(c['id'], {}).get('khoa') == k and w.exists(): continue
        doc = doc or dv.Doc(); chu = c.get('doc') or c['chu']
        if c['ai'] == 'MC':
            if mc is None: d = doc.mc; mc = (d, d.pha_giong(doc.may.tts), doc.may.speaker_embedding(sf.read(d.BI / 'mau-goc-mc.flac', dtype='float32')[0]))
            d, giong, mau = mc; x, q = d.doc_cau(doc.may, giong, mau, doc.asr, doc.lex, doc.tp.to_spoken(chu, doc.lex)); dat = q['dat']
        else: x, q = doc.cau(c['ai'], chu, cam=c.get('cam'), cao=c.get('cao'), nhanh=c.get('nhanh')); dat = q['sai_chu'] <= .2
        x = np.asarray(x, np.float32); sf.write(w, x, 48000, subtype='PCM_24'); h = KH.track(x[::2].astype(np.float32), 24000, c['chu'])
        cu[c['id']] = dict(khoa=k, ai=c['ai'], chu=c['chu'], giay=round(len(x) / 48000, 3), dat=bool(dat), do=q, khau=h['k'], tu=h['tu']); T.write_text(json.dumps(cu, ensure_ascii=False, indent=0), 'utf8')
        print(c['id'], c['ai'], cu[c['id']]['giay'], 's', 'ĐẠT' if dat else 'CHƯA ĐẠT', {a: b for a, b in q.items() if a in ('f0', 'giong_mau', 'sai_loi', 'sai_chu', 'may_nghe')}, flush=True)
    if lam_lai is not None:  # 0: chỉ chấm lại câu ngắn; câu chưa đạt: thử thêm hạt giống mới, chỉ thay khi bản mới tốt hơn, ghi cả câu máy nghe được
        diem = lambda b: (max(0, b['do']['sai_chu'] / .2 - 1) if 'sai_chu' in b['do'] else max(0, .8 / max(.01, b['do']['giong_mau']) - 1) + max(0, b['do']['sai_loi'] / .12 - 1))
        # câu dưới 1,8 giây: đo trên ba lần lặp nối nhau cho máy có đủ tiếng để nghe; máy nghe ba lần liền nhau hay gộp thành một, nên so với một, hai, ba lần rồi lấy số sát nhất; mẫu giọng lấy từ đoạn ngắn dao động hơn nên ngưỡng giống mẫu là 0,72
        NGAN = .72
        def sai_lap(chu, nghe): c = doc.may.norm(doc.tp.to_spoken(chu, doc.lex)); n = doc.may.norm(doc.tp.to_spoken(nghe, doc.lex)); return round(float(min(doc.aq.cer(' '.join([c] * k), n) for k in (1, 2, 3))), 2)
        def do_lap(x, chu, ai, q):
            x = np.asarray(x, np.float32); im = np.zeros(int(.35 * 48000), np.float32); y = np.concatenate([x, im, x, im, x]); nghe = doc.asr.transcribe(y, 48000); sai = sai_lap(chu, nghe); q = dict(q, do_lap=3, may_nghe=nghe)
            if ai != 'MC': return dict(q, sai_chu=sai), sai <= .2
            g = float(mc[2] @ doc.may.speaker_embedding(y)); return dict(q, sai_loi=sai, giong_mau=round(g, 2)), sai <= .12 and g >= NGAN
        def co_mc():
            nonlocal mc
            if mc is None: d = doc.mc; mc = (d, d.pha_giong(doc.may.tts), doc.may.speaker_embedding(sf.read(d.BI / 'mau-goc-mc.flac', dtype='float32')[0]))
        for c in [c for c in K['loi'] if not cu.get(c['id'], {}).get('dat', True)]:
            doc = doc or dv.Doc(); b = cu[c['id']]
            if b['do'].get('do_lap') and b['do'].get('may_nghe'):   # đã đo lặp từ trước: chấm lại bằng cách so mới, không thu lại
                v = sai_lap(c.get('doc') or c['chu'], b['do']['may_nghe']); mc_ = c['ai'] == 'MC'; b['do']['sai_loi' if mc_ else 'sai_chu'] = v; b['dat'] = bool(v <= .12 and b['do']['giong_mau'] >= NGAN if mc_ else v <= .2); print(c['id'], 'chấm lại', v, b['do'].get('giong_mau'), b['dat'], flush=True); T.write_text(json.dumps(cu, ensure_ascii=False, indent=0), 'utf8'); continue
            if b['giay'] < 1.8 and not b['do'].get('do_lap'):
                c['ai'] == 'MC' and co_mc(); q, dat = do_lap(sf.read(R / f"{c['id']}.wav", dtype='float32')[0], c.get('doc') or c['chu'], c['ai'], b['do']); b.update(do=q, dat=bool(dat)); print(c['id'], c['ai'], 'đo lại:', 'ĐẠT' if dat else 'CHƯA ĐẠT', {k: v for k, v in q.items() if k in ('giong_mau', 'sai_loi', 'sai_chu', 'may_nghe')}, '|', c['chu'], flush=True); T.write_text(json.dumps(cu, ensure_ascii=False, indent=0), 'utf8')
        for c in [c for c in K['loi'] if lam_lai and not cu.get(c['id'], {}).get('dat', True)]:
            b = cu[c['id']]; doc = doc or dv.Doc(); chu = c.get('doc') or c['chu']; n0 = b.get('thu_them', 0)
            if c['ai'] == 'MC':
                co_mc(); d, giong, mau = mc; cu_hat = d.N['seed']; d.N['seed'] = list(range(101 + n0, 101 + n0 + lam_lai)); x, q = d.doc_cau(doc.may, giong, mau, doc.asr, doc.lex, doc.tp.to_spoken(chu, doc.lex)); d.N['seed'] = cu_hat; q['may_nghe'] = doc.asr.transcribe(np.asarray(x, np.float32), 48000); dat = q['dat']
            else: x, q = doc.cau(c['ai'], chu, cam=c.get('cam'), cao=c.get('cao'), nhanh=c.get('nhanh'), luot0=5 + n0); dat = q['sai_chu'] <= .2
            if len(x) / 48000 < 1.8 and not dat: q, dat = do_lap(x, chu, c['ai'], q)
            m = dict(b, dat=bool(dat), do=q, thu_them=n0 + lam_lai); tot = dat or diem(m) < diem(b); print(c['id'], c['ai'], 'ĐẠT' if dat else 'CHƯA ĐẠT', 'lấy bản mới' if tot else 'giữ bản cũ', {k: v for k, v in q.items() if k in ('giong_mau', 'sai_loi', 'sai_chu', 'may_nghe')}, '|', c['chu'], flush=True)
            if tot: x = np.asarray(x, np.float32); sf.write(R / f"{c['id']}.wav", x, 48000, subtype='PCM_24'); h = KH.track(x[::2].astype(np.float32), 24000, c['chu']); m.update(giay=round(len(x) / 48000, 3), khau=h['k'], tu=h['tu']); cu[c['id']] = m
            else: b['thu_them'] = n0 + lam_lai
            T.write_text(json.dumps(cu, ensure_ascii=False, indent=0), 'utf8')
    giu = {c['id'] for c in K['loi']}; cu = {a: b for a, b in cu.items() if a in giu}; T.write_text(json.dumps(cu, ensure_ascii=False, indent=0), 'utf8'); loi = [a for a, b in cu.items() if not b['dat']]
    print('giọng', len(cu), 'câu', round(sum(b['giay'] for b in cu.values()), 1), 'giây; chưa đạt:', loi or 'không có')
    if loi and not xem_thu: sys.exit(f'DỪNG: {loi} chưa đạt chuẩn giọng. Sửa lời hoặc thêm --xem-thu để dựng nháp.')
if __name__ == '__main__': a = argparse.ArgumentParser(); a.add_argument('phim'); a.add_argument('--xem-thu', action='store_true'); a.add_argument('--phan', help='i/n: chỉ thu câu thứ i, i+n, i+2n…; ra giong-i.json'); a.add_argument('--lam-lai', type=int, default=None, help='câu chưa đạt thì thử thêm chừng này hạt giống nữa'); o = a.parse_args(); main(o.phim, o.xem_thu, o.phan, o.lam_lai)
