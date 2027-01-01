"""Khâu ghép: khung hình + tiếng → MP4 chuẩn YouTube. Không chèn phụ đề vào hình, không nhúng track phụ đề (AGENTS.md mục 4).   python3 xuong/ghep.py <thư mục phim> [ra.mp4]"""
import sys, json, subprocess
from pathlib import Path
def main(phim, ra=None, mbps=9):
    P = Path(phim); R = P / 'ra'; F = json.loads((R / 'phim.json').read_text('utf8')); n = round(F['dai'] * F['fps']); thieu = [i for i in range(n) if not (R / f'khung/{i:05d}.jpg').exists()]
    if thieu: sys.exit(f'DỪNG: thiếu {len(thieu)} khung, khung đầu tiên thiếu là {thieu[0]}. Chạy lại xuong/quay.mjs để quay nốt.')
    ra = Path(ra or R / f"{F['id']}.mp4"); W, H = F['kho']
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-framerate', str(F['fps']), '-i', str(R / 'khung/%05d.jpg'), '-i', str(R / 'tieng.wav'), '-map', '0:v', '-map', '1:a', '-frames:v', str(n), '-vf', f'scale={W}:{H}:flags=lanczos:in_range=pc:out_range=tv:out_color_matrix=bt709,format=yuv420p', '-c:v', 'libx264', '-preset', 'slow', '-b:v', f'{mbps}M', '-maxrate', f'{mbps * 1.6:.1f}M', '-bufsize', f'{mbps * 2.5:.1f}M', '-g', str(F['fps'] * 2), '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', '-metadata', f"title={F['ten']}", '-metadata', 'comment=Giong doc AI (VieNeu-TTS). Hinh, nhac, tieng dong tao bang ma.', str(ra)], check=True)
    print('ghép xong', ra, f'{ra.stat().st_size / 1e6:.1f} MB'); return ra
if __name__ == '__main__': main(*sys.argv[1:3])
