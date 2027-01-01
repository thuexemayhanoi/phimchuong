"""Khâu ghép: khung hình + tiếng → MP4 chuẩn YouTube. Không chèn phụ đề vào hình, không nhúng track phụ đề (AGENTS.md mục 4).
  python3 xuong/ghep.py <thư mục phim> [ra.mp4]                         ghép từ ra/khung, hoặc từ ra/doan nếu quay bằng nhiều máy
  python3 xuong/ghep.py --doan <phim.json> <thư mục khung> <ra.mp4>     máy quay hộ: nén phần khung mình quay thành một đoạn câm"""
import sys, json, subprocess
from pathlib import Path
def hinh(F, mbps=None):
    W, H = F['kho']; dai = F['dai'] > 300; mbps = mbps or (4 if dai else 10)   # phim dài 10 phút giữ dưới 375 MB để tải lên YouTube bằng điện thoại và vidIQ được
    return ['-vf', f'scale={W}:{H}:flags=lanczos:in_range=pc:out_range=tv:out_color_matrix=bt709,format=yuv420p', '-c:v', 'libx264', '-preset', 'medium' if dai else 'faster', '-b:v', f'{mbps}M', '-maxrate', f'{mbps * 1.6:.1f}M', '-bufsize', f'{mbps * 2.5:.1f}M', '-g', str(F['fps'] * 2), '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709']
def so_khung(f): return int(subprocess.check_output(['ffprobe', '-v', 'error', '-select_streams', 'v', '-count_packets', '-show_entries', 'stream=nb_read_packets', '-of', 'csv=p=0', str(f)], text=True).strip().strip(','))
def doan(pj, khung, ra):
    F = json.loads(Path(pj).read_text('utf8')); K = sorted(Path(khung).glob('[0-9]*.jpg')); a = int(K[0].stem)
    if [int(k.stem) for k in K] != list(range(a, a + len(K))): sys.exit('DỪNG: các khung không liền nhau')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-framerate', str(F['fps']), '-start_number', str(a), '-i', str(Path(khung) / '%05d.jpg'), '-frames:v', str(len(K)), *hinh(F), '-an', str(ra)], check=True); print('đoạn', ra, len(K), 'khung từ', a)
def main(phim, ra=None):
    P = Path(phim); R = P / 'ra'; F = json.loads((R / 'phim.json').read_text('utf8')); n = round(F['dai'] * F['fps']); DO = sorted((R / 'doan').glob('doan-*.mp4')); ra = Path(ra or R / f"{F['id']}.mp4")
    if DO:
        co = sum(map(so_khung, DO))
        if co != n: sys.exit(f'DỪNG: các đoạn có {co} khung, phim cần {n}.')
        (R / 'doan/ds.txt').write_text(''.join(f"file '{d.name}'\n" for d in DO), 'utf8'); vao = ['-f', 'concat', '-i', str(R / 'doan/ds.txt')]; ma = ['-c:v', 'copy']
    else:
        thieu = [i for i in range(n) if not (R / f'khung/{i:05d}.jpg').exists()]
        if thieu: sys.exit(f'DỪNG: thiếu {len(thieu)} khung, khung đầu tiên thiếu là {thieu[0]}. Chạy lại xuong/quay.mjs để quay nốt.')
        vao = ['-framerate', str(F['fps']), '-i', str(R / 'khung/%05d.jpg')]; ma = ['-frames:v', str(n), *hinh(F)]
    subprocess.run(['ffmpeg', '-v', 'error', '-y', *vao, '-i', str(R / 'tieng.wav'), '-map', '0:v', '-map', '1:a', *ma, '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', '-metadata', f"title={F['ten']}", '-metadata', 'comment=Giong doc AI (VieNeu-TTS). Hinh, nhac, tieng dong tao bang ma.', str(ra)], check=True)
    print('ghép xong', ra, f'{ra.stat().st_size / 1e6:.1f} MB'); return ra
if __name__ == '__main__': doan(*sys.argv[2:5]) if sys.argv[1:2] == ['--doan'] else main(*sys.argv[1:3])
