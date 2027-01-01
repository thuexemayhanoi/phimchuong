"""Đọc câu thoại bằng kho giọng mang từ xalo2097: 25 giọng nhân vật, 17 cảm xúc, cộng 25 giọng gốc của VieNeu-TTS.

  PY=~/.vieneu-tts/venv/bin/python                         # cài một lần: sh cong-cu/vieneu/scripts/install.sh --precision fp32 --with-asr --asr-model small
  $PY tai-san/giong-doc/doc-vai.py giong                   # xem danh sách
  $PY tai-san/giong-doc/doc-vai.py cau "Tèo" "Tránh ra!" --cam "căng thẳng" --ra teo.wav
  $PY tai-san/giong-doc/doc-vai.py loat cau.json --ra thu-muc   # [{"id","ai","chu","cam"?,"cao"?,"nhanh"?,"sach"?}]

`ai` là tên nhân vật trong vai.json, mã giọng ("016") hoặc tên giọng gốc ("Mỹ Duyên").
Tốc độ: hướng tới 4,7 tiếng mỗi giây, nhân với nhịp của giọng và của cảm xúc, để đi cùng giọng MC Bi đã chốt; không ép quá 1,28 lần cho rõ chữ.
Mỗi câu thử tối đa 5 lượt, máy nghe lại chữ rồi giữ lượt đúng nhất. Ra WAV 48 kHz mono, lời khoảng -16 LUFS.
"""
import argparse, json, os, sys, importlib.util
from pathlib import Path
DAY = Path(__file__).resolve().parent; GOC = DAY.parents[1]
os.environ.setdefault('VIENEU_DIR', str(GOC / 'cong-cu/vieneu/scripts'))
sys.path[:0] = [str(DAY / 'may'), os.environ['VIENEU_DIR']]
NHIP = 4.7


def bang():
    return json.loads((DAY / 'giong.json').read_text('utf8')), json.loads((DAY / 'vai.json').read_text('utf8'))['vai']


class Doc:
    def __init__(s):
        import numpy as np, giong as G, giong_doc as GD
        q = importlib.util.spec_from_file_location('mc', GOC / 'cong-cu/doc-giong-mc.py'); s.mc = importlib.util.module_from_spec(q); q.loader.exec_module(s.mc)
        s.np, s.G, s.GD, s.tp, s.aq = np, G, GD, s.mc.tp, s.mc.aq
        s.B, s.V = bang(); s.may = s.mc.vt.Engine('fp32'); s.lex = s.tp.Lexicon.load(None)
        s.asr = s.mc.vt.make_asr(argparse.Namespace(asr=True, asr_model=None, threads=0))
        s.cx = {v[6]: k for k, v in G.CX.items()}

    def tra(s, ai, o):
        v = dict(s.V.get(ai, {})); v.update({k: w for k, w in o.items() if w is not None}); g = str(v.get('giong', ai))
        if g.isdigit():
            k = int(g); return k, s.GD.GIONG[k], v
        ten = [x['ten'] for x in s.B['giong_goc']]
        if g not in ten: sys.exit(f'Không có giọng hay nhân vật tên "{g}". Chạy lệnh giong để xem danh sách.')
        return 0, g, v

    def dien(s, x, k, cx, v, so, hat):
        """Diễn cảm theo giong.py gốc, thêm ép nhịp về tốc độ của kênh và chọn giữ hay bỏ hiệu ứng vai cũ."""
        np, G = s.np, s.G; g = np.random.default_rng(hat); sach = bool(v.get('sach'))
        n0, p0, c0, h0, kh0, r0 = G.NV.get(k, (1., 0, 1., 0, 0, 0)); n1, p1, d1, h1, r1, kh1, _ = G.CX[cx]
        x = G.dai_loc(np.asarray(x, float), 60, None, 2)
        if k == 6 and not sach: x = G.may_phang(x, (1., 1.), .35)
        if k == 22 and not sach: x = G.may_phang(x, (1.16, 1.14), .75, 12)
        x = s.mc.rut_nghi(x.astype(np.float32)).astype(float)
        muon = NHIP * (n0 / .97) * n1 * float(v.get('nhanh', 1)); nhip = float(np.clip(muon * len(x) / 48000 / so, .88, 1.28)); cao = float(v.get('cao', 0))
        x = G.uon(x, nhip, p0 + p1 * (.4 if k in (5, 6, 20) else 1.) + cao, c0 * 2 ** (cao / 36)); h = min(.45, h0 + h1); r = max(r0, r1); kk = kh0 + kh1
        if k not in (6, 22) or sach:
            if kk > .01: x = G.khan(x, kk, g)
            if r > .01: x = G.rung(x, r, 5.2 if cx not in ('so', 'lo') else 7.4)
            if h > .01: x = (1 - .55 * h) * x + 1.5 * h * G.thi_tham(x, g)
        if k and not (sach and k in (5, 6, 10, 19, 20, 21, 22)): x = G.chat(k, x, 1, cx, g)
        x = G.cat_lang(x, .03, .06); x = G.nho(x, -19 + d1 * .6); tr = 10 ** (-2 / 20); m = np.abs(x) > tr * .7
        return np.where(m, np.sign(x) * (tr * .7 + tr * .3 * np.tanh((np.abs(x) - tr * .7) / (tr * .3))), x)

    def cau(s, ai, chu, **o):
        l0 = o.pop('luot0', 0); k, goc, v = s.tra(ai, o); cam = v.get('cam', 'bình tĩnh')
        if cam not in s.cx: sys.exit(f'Không có cảm xúc "{cam}". Có: {", ".join(s.cx)}')
        cx = s.cx[cam]; noi = s.tp.to_spoken(chu, s.lex); chuan = s.may.norm(noi); so = s.tp.count_syllables(chuan); tot = None
        for luot in range(l0, l0 + 5):
            hat = 1000 * (k or 90) + 7 * luot + sum(map(ord, chu)) % 997; s.np.random.seed(hat)
            x = s.may.tts.infer(noi, voice=goc, apply_watermark=False, temperature=s.GD.NHIET[cx], **({'phoneme_dict': s.lex.phoneme} if s.lex.phoneme else {}))
            y = s.dien(x, k, cx, v, so, hat); nghe = s.asr.transcribe(y.astype(s.np.float32), 48000); sai = s.aq.cer(chuan, s.may.norm(s.tp.to_spoken(nghe, s.lex)))
            if tot is None or sai < tot[0]: tot = (sai, y, dict(ai=ai, giong=f'{k:03d}' if k else goc, giong_goc=goc, cam=cam, chu=chu, may_nghe=nghe, sai_chu=round(float(sai), 2), hat=hat, giay=round(len(y) / 48000, 2), tieng_moi_giay=round(so / (len(y) / 48000), 2)))
            if sai <= .08: break
        return tot[1], tot[2]


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter); q = p.add_subparsers(dest='lenh', required=True); q.add_parser('giong')
    a = q.add_parser('cau'); a.add_argument('ai'); a.add_argument('chu'); a.add_argument('--cam'); a.add_argument('--cao', type=float); a.add_argument('--nhanh', type=float); a.add_argument('--sach', action='store_true', default=None); a.add_argument('--ra', required=True)
    a = q.add_parser('loat'); a.add_argument('tep'); a.add_argument('--ra', required=True); o = p.parse_args()
    if o.lenh == 'giong':
        B, V = bang(); ai = {v['giong']: k for k, v in V.items()}
        for g in B['giong_vai']: print(g['ma'], g['ten_cu'].ljust(26), g['giong_goc'].ljust(15), f"QA {g['diem_qa']:.1f}", 'đề xuất:', ai.get(g['ma'], '-'))
        print('Giọng gốc:', ', '.join(x['ten'] for x in B['giong_goc'])); print('Cảm xúc:', ', '.join(B['cam_xuc'])); return
    import soundfile as sf
    d = Doc()
    if o.lenh == 'cau':
        y, t = d.cau(o.ai, o.chu, cam=o.cam, cao=o.cao, nhanh=o.nhanh, sach=o.sach); sf.write(o.ra, y, 48000, subtype='PCM_24'); print(json.dumps(t, ensure_ascii=False)); return
    R = Path(o.ra); R.mkdir(parents=True, exist_ok=True); K = []
    for c in json.loads(Path(o.tep).read_text('utf8')):
        y, t = d.cau(c['ai'], c['chu'], **{k: c.get(k) for k in ('cam', 'cao', 'nhanh', 'sach')}); sf.write(R / f"{c['id']}.wav", y, 48000, subtype='PCM_24'); K.append(dict(id=c['id'], **t)); print(json.dumps(K[-1], ensure_ascii=False), flush=True)
    (R / 'ket-qua.json').write_text(json.dumps(K, ensure_ascii=False, indent=1), 'utf8')


if __name__ == '__main__': main()
