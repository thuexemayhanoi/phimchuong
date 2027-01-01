"""Nhờ máy GitHub quay hộ: chia một phim cho vài máy quay cùng lúc rồi ghép ở đây. Tiếng và QA vẫn làm trên máy này.
  python3 xuong/may_chu.py gui <thư mục phim> [--may 4]     đẩy nhánh quay/<mã phim>, máy GitHub tự chạy
  python3 xuong/may_chu.py lay <thư mục phim>               chờ xong, tải các đoạn về ra/doan rồi ghép với tiếng, xóa nhánh
Cần: mã xưởng đã commit, lệnh gh đã đăng nhập. Mỗi lần một phim, tối đa 8 máy."""
import sys, json, subprocess, tempfile, shutil, time
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent)); import ghep
G = Path(__file__).resolve().parents[1]; KHO = 'thuexemayhanoi/phimchuong'
def chay(*a, cwd=G, **k): return subprocess.run(a, cwd=cwd, check=True, text=True, capture_output=True, **k).stdout.strip()
def gui(phim, may=4):
    may = int(may); P = Path(phim).resolve(); F = json.loads((P / 'ra/phim.json').read_text('utf8'))
    if not 1 <= may <= 8: sys.exit('DỪNG: chỉ dùng 1 tới 8 máy.')
    if F.get('nhap'): sys.exit('DỪNG: bản dàn cảnh còn dấu nháp, đạo diễn chưa sửa xong.')
    if chay('git', 'status', '--porcelain', '--', 'xuong/may', 'xuong/quay.mjs', 'xuong/quay.html', 'xuong/trinh-duyet.mjs', 'xuong/ghep.py', 'tai-san/kho', '.github'): sys.exit('DỪNG: mã xưởng có chỗ chưa commit, máy GitHub sẽ quay bằng bản khác.')
    nhanh = f"quay/{F['id']}"; T = Path(tempfile.mkdtemp()) / 'w'; chay('git', 'worktree', 'add', '--detach', str(T), 'HEAD')
    try:
        D = T / 'xuong/may-chu'; D.mkdir(exist_ok=True); shutil.copy(P / 'ra/phim.json', D / 'phim.json'); (D / 'yeu-cau.json').write_text(json.dumps(dict(id=F['id'], may=may), ensure_ascii=False) + '\n', 'utf8')
        chay('git', 'add', '-f', 'xuong/may-chu', cwd=T); chay('git', 'commit', '-q', '--allow-empty', '-m', f"Quay {F['id']} bằng {may} máy", cwd=T); chay('git', 'push', '-q', '-f', 'origin', f'HEAD:refs/heads/{nhanh}', cwd=T); sha = chay('git', 'rev-parse', 'HEAD', cwd=T)
    finally: chay('git', 'worktree', 'remove', '--force', str(T))
    (P / 'ra/may-chu.json').write_text(json.dumps(dict(nhanh=nhanh, sha=sha, may=may, gui=time.time())), 'utf8'); print('đã gửi', nhanh, sha[:8])
def lay(phim):
    P = Path(phim).resolve(); Y = json.loads((P / 'ra/may-chu.json').read_text('utf8')); R = f'repos/{KHO}/actions'
    while True:
        w = json.loads(chay('gh', 'api', f"{R}/runs?head_sha={Y['sha']}"))['workflow_runs']
        if w and w[0]['status'] == 'completed': break
        print(time.strftime('%H:%M:%S'), w[0]['status'] if w else 'chưa thấy lượt chạy', flush=True); time.sleep(20)
    w = w[0]; print('kết quả', w['conclusion'], w['html_url'])
    for j in json.loads(chay('gh', 'api', f"{R}/runs/{w['id']}/jobs?per_page=50"))['jobs']: print(' ', j['name'], j['conclusion'], j['started_at'], '→', j['completed_at'])
    if w['conclusion'] != 'success': sys.exit(1)
    D = P / 'ra/doan'; shutil.rmtree(D, ignore_errors=True); D.mkdir(parents=True); chay('gh', 'run', 'download', str(w['id']), '-R', KHO, '-D', str(D / 't'))
    for f in (D / 't').rglob('*.mp4'): shutil.move(str(f), D / f.name)
    shutil.rmtree(D / 't'); ghep.main(P)
    if subprocess.run(['git', 'push', '-q', 'origin', '--delete', Y['nhanh']], cwd=G, capture_output=True).returncode: print('LƯU Ý: chưa xóa được nhánh tạm', Y['nhanh'], '- xóa tay trên GitHub, hoặc để đó, lần quay sau sẽ ghi đè.')
if __name__ == '__main__':
    a = sys.argv[1:]; may = a[a.index('--may') + 1] if '--may' in a else 4; {'gui': lambda: gui(a[1], may), 'lay': lambda: lay(a[1])}[a[0]]()
