"""Nhờ máy GitHub quay hộ: chia một phim cho vài máy quay cùng lúc rồi ghép ở đây. Tiếng và QA vẫn làm trên máy này.
  python3 xuong/may_chu.py gui <thư mục phim> [--may 4]     đẩy nhánh quay/phim, máy GitHub tự chạy
  python3 xuong/may_chu.py lay <thư mục phim>               chờ xong, tải các đoạn về ra/doan rồi ghép với tiếng
  python3 xuong/may_chu.py giong <thư mục phim>... [--may 8]   thu giọng cả lô trên máy GitHub (nhánh giong/lo); --chi 2,4: chỉ chạy lại phần của các máy đó
  python3 xuong/may_chu.py lay-giong <thư mục phim>...         chờ xong, tải giọng về ra/giong và gộp ra/giong.json
Cần: mã xưởng đã commit, lệnh gh đã đăng nhập. Mỗi lần một việc, tối đa 8 máy. Nhánh tạm dùng lại một tên (quay/phim, giong/lo)."""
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
    nhanh = 'quay/phim'; T = Path(tempfile.mkdtemp()) / 'w'; chay('git', 'worktree', 'add', '--detach', str(T), 'HEAD')
    try:
        D = T / 'xuong/may-chu'; D.mkdir(exist_ok=True); shutil.copy(P / 'ra/phim.json', D / 'phim.json'); (D / 'yeu-cau.json').write_text(json.dumps(dict(id=F['id'], may=may), ensure_ascii=False) + '\n', 'utf8')
        chay('git', 'add', '-f', 'xuong/may-chu', cwd=T); chay('git', 'commit', '-q', '--allow-empty', '-m', f"Quay {F['id']} bằng {may} máy", cwd=T); chay('git', 'push', '-q', '-f', 'origin', f'HEAD:refs/heads/{nhanh}', cwd=T); sha = chay('git', 'rev-parse', 'HEAD', cwd=T)
    finally: chay('git', 'worktree', 'remove', '--force', str(T))
    (P / 'ra/may-chu.json').write_text(json.dumps(dict(nhanh=nhanh, sha=sha, may=may, gui=time.time())), 'utf8'); print('đã gửi', nhanh, sha[:8])
def lay(phim):
    P = Path(phim).resolve(); Y = json.loads((P / 'ra/may-chu.json').read_text('utf8')); w = doi(Y['sha'])
    if w['conclusion'] != 'success': sys.exit(1)
    D = P / 'ra/doan'; shutil.rmtree(D, ignore_errors=True); D.mkdir(parents=True); chay('gh', 'run', 'download', str(w['id']), '-R', KHO, '-D', str(D / 't'))
    for f in (D / 't').rglob('*.mp4'): shutil.move(str(f), D / f.name)
    shutil.rmtree(D / 't'); ghep.main(P)
def doi(sha):
    R = f'repos/{KHO}/actions'
    while True:
        w = json.loads(chay('gh', 'api', f"{R}/runs?head_sha={sha}"))['workflow_runs']
        if w and w[0]['status'] == 'completed': break
        print(time.strftime('%H:%M:%S'), w[0]['status'] if w else 'chưa thấy lượt chạy', flush=True); time.sleep(20)
    w = w[0]; print('kết quả', w['conclusion'], w['html_url'])
    for j in json.loads(chay('gh', 'api', f"{R}/runs/{w['id']}/jobs?per_page=50"))['jobs']: print(' ', j['name'], j['conclusion'], j['started_at'], '→', j['completed_at'])
    return w
SG = G / 'production/.giong-may-chu.json'
def giong(phim, may=8, chi=None):
    may = int(may); phim = [Path(p).resolve() for p in phim]
    if not 1 <= may <= 8: sys.exit('DỪNG: chỉ dùng 1 tới 8 máy.')
    if chay('git', 'status', '--porcelain', '--', 'xuong/giong.py', 'xuong/khau_hinh.py', 'tai-san/giong-doc', 'tai-san/giong-bi', 'cong-cu', '.github'): sys.exit('DỪNG: mã thu giọng có chỗ chưa commit.')
    T = Path(tempfile.mkdtemp()) / 'w'; chay('git', 'worktree', 'add', '--detach', str(T), 'HEAD')
    try:
        D = T / 'xuong/may-chu'; D.mkdir(exist_ok=True); [((D / p.name).mkdir(), shutil.copy(p / 'kich.json', D / p.name / 'kich.json')) for p in phim]; (D / 'yeu-cau.json').write_text(json.dumps(dict(phim=[p.name for p in phim], may=may, **({'chi': chi} if chi else {}))) + '\n', 'utf8')
        chay('git', 'add', '-f', 'xuong/may-chu', cwd=T); chay('git', 'commit', '-q', '-m', f"Thu giọng {', '.join(p.name for p in phim)}", cwd=T); chay('git', 'push', '-q', '-f', 'origin', 'HEAD:refs/heads/giong/lo', cwd=T); sha = chay('git', 'rev-parse', 'HEAD', cwd=T)
    finally: chay('git', 'worktree', 'remove', '--force', str(T))
    SG.write_text(json.dumps(dict(sha=(json.loads(SG.read_text('utf8'))['sha'] if chi else []) + [sha], phim=[p.name for p in phim])), 'utf8'); print('đã gửi giong/lo', sha[:8])
def lay_giong(xong=False):  # xong: chỉ lấy lượt đã chạy hết, lượt còn chờ thì để sau
    Y = json.loads(SG.read_text('utf8')); D = Path(tempfile.mkdtemp())
    for i, sha in enumerate(Y['sha']):
        if xong and json.loads(chay('gh', 'run', 'list', '-R', KHO, '-c', sha, '--json', 'status') or '[{}]')[0].get('status') != 'completed': continue
        w = doi(sha); chay('gh', 'run', 'download', str(w['id']), '-R', KHO, '-D', str(D / str(i)))
    for p in Y['phim']:
        R = G / 'production' / p / 'ra'; (R / 'giong').mkdir(parents=True, exist_ok=True); T = R / 'giong.json'; cu = json.loads(T.read_text('utf8')) if T.exists() else {}
        for f in D.glob(f'*/*/{p}/ra/giong-*.json'): cu.update(json.loads(f.read_text('utf8')))
        for f in D.glob(f'*/*/{p}/ra/giong/*.wav'): shutil.move(str(f), R / 'giong' / f.name)
        thu = [l['id'] for l in json.loads((G / 'production' / p / 'kich.json').read_text('utf8'))['loi']]; T.write_text(json.dumps({a: cu[a] for a in thu if a in cu}, ensure_ascii=False, indent=0), 'utf8')
        print(p, len(thu), 'câu, thiếu', [a for a in thu if a not in cu or not (R / 'giong' / f'{a}.wav').exists()], 'chưa đạt', [(a, cu[a]['ai']) for a in thu if a in cu and not cu[a]['dat']], f"{sum(cu[a]['giay'] for a in thu if a in cu):.0f} giây tiếng")
    shutil.rmtree(D)
if __name__ == '__main__':
    a = sys.argv[1:]; may = a.pop(a.index('--may') + 1) if '--may' in a else 8; chi = [int(x) for x in a.pop(a.index('--chi') + 1).split(',')] if '--chi' in a else None; a = [x for x in a if x not in ('--may', '--chi', '--xong')]; {'gui': lambda: gui(a[1], may), 'lay': lambda: lay(a[1]), 'giong': lambda: giong(a[1:], may, chi), 'lay-giong': lambda: lay_giong('--xong' in sys.argv)}[a[0]]()
