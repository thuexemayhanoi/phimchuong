"""Vá vài giây của phim đã quay xong mà không phải quay lại cả phim: sửa dàn cảnh, lập lại phim.json, quay đúng đoạn đó trên máy này rồi thay vào.
  python3 xuong/va.py <thư mục phim> <giây a-b>[,a-b…]        cần: ra/doan đủ các đoạn cũ; chạy xong nhớ ghép (xuong/ghep.py) và QA lại
Cắt ở khung khóa nên phần ngoài đoạn vá giữ nguyên từng bit. Độ dài phim và số khung phải không đổi."""
import sys, json, subprocess, shutil
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent)); import ghep
G = Path(__file__).resolve().parents[1]
def khoa(f):
    o = subprocess.check_output(['ffprobe', '-v', 'error', '-select_streams', 'v', '-show_entries', 'packet=pts_time,flags', '-of', 'csv=p=0', str(f)], text=True).split(); L = sorted((float(x.split(',')[0]), 'K' in x.split(',')[1]) for x in o); return [i for i, x in enumerate(L) if x[1]], len(L)
def main(phim, doan):
    R = Path(phim).resolve() / 'ra'; F = json.loads((R / 'phim.json').read_text('utf8')); fps = F['fps']; n = round(F['dai'] * fps)
    for d in doan.split(','):
        a, b = (float(x) for x in d.split('-')); a, b = int(a * fps), min(n, int(b * fps) + 1); DO = sorted((R / 'doan').glob('doan-*.mp4')); dau = 0
        for f in DO:
            K, m = khoa(f); x, y = max(a, dau) - dau, min(b, dau + m) - dau
            if x < y:
                k1 = max(k for k in K if k <= x); k2 = min([k for k in K if k >= y] + [m]); T = R / 'va'; shutil.rmtree(T, ignore_errors=True); T.mkdir(); print(f'{f.name}: quay lại khung {dau + k1}–{dau + k2} ({k2 - k1} khung)', flush=True)
                subprocess.run(['node', str(G / 'xuong/quay.mjs'), str(R / 'phim.json'), str(T / 'khung'), '--khung', f'{dau + k1}-{dau + k2}'], check=True); g = f.stem; P = []
                def chep(i, j, ten):
                    if i >= j: return
                    p = T / f'{g}{ten}.mp4'; subprocess.run(['ffmpeg', '-v', 'error', '-y', *(['-ss', f'{i / fps:.5f}'] if i else []), '-i', str(f), '-frames:v', str(j - i), '-c', 'copy', '-avoid_negative_ts', 'make_zero', str(p)], check=True); P.append((p, j - i))
                chep(0, k1, 'a'); ghep.doan(R / 'phim.json', T / 'khung', T / f'{g}b.mp4'); P.append((T / f'{g}b.mp4', k2 - k1)); chep(k2, m, 'c')
                sai = [(p.name, ghep.so_khung(p), q) for p, q in P if ghep.so_khung(p) != q]
                if sai: sys.exit(f'DỪNG: cắt lệch khung {sai}; đoạn cũ giữ nguyên')
                for p, _ in P: shutil.move(str(p), R / 'doan' / p.name)
                f.unlink(); shutil.rmtree(T)
            dau += m
    print('vá xong, chạy xuong/ghep.py rồi xuong/qa.py')
if __name__ == '__main__': main(*sys.argv[1:3])
