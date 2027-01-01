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
def main(phim, xem_thu=False, phan=None):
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
    giu = {c['id'] for c in K['loi']}; cu = {a: b for a, b in cu.items() if a in giu}; T.write_text(json.dumps(cu, ensure_ascii=False, indent=0), 'utf8'); loi = [a for a, b in cu.items() if not b['dat']]
    print('giọng', len(cu), 'câu', round(sum(b['giay'] for b in cu.values()), 1), 'giây; chưa đạt:', loi or 'không có')
    if loi and not xem_thu: sys.exit(f'DỪNG: {loi} chưa đạt chuẩn giọng. Sửa lời hoặc thêm --xem-thu để dựng nháp.')
if __name__ == '__main__': a = argparse.ArgumentParser(); a.add_argument('phim'); a.add_argument('--xem-thu', action='store_true'); a.add_argument('--phan', help='i/n: chỉ thu câu thứ i, i+n, i+2n…; ra giong-i.json'); o = a.parse_args(); main(o.phim, o.xem_thu, o.phan)
