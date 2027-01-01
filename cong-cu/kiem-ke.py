"""Kiểm kê repo: lập manifest và checksum, rồi soát lại được bất cứ lúc nào.

  python3 cong-cu/kiem-ke.py            # lập manifest/*.json và manifest/SHA256SUMS
  python3 cong-cu/kiem-ke.py --soat     # so tệp hiện có với manifest: thiếu, hỏng, đổi; thoát 1 nếu có

manifest/tai-san.json   1 dòng mỗi tài sản: mã, tên, nguồn, tệp mẫu hoặc tệp tiếng + sha256, tệp mã dựng ra nó + sha256, quyền sử dụng, điểm và cách chấm, kết quả đo cử động
manifest/kich-ban.json  200 kịch bản: sha256, số cảnh, số tiếng
manifest/giong.json     giọng MC, 25 giọng vai, tệp cấu hình và tệp chạy
SHA256SUMS              mọi tệp của kho, dùng được với: sha256sum -c manifest/SHA256SUMS
"""
import json, hashlib, sys, subprocess, re, importlib.util, collections
from pathlib import Path
G = Path(__file__).resolve().parents[1]; M = G / 'manifest'; bam = lambda p: hashlib.sha256(Path(p).read_bytes()).hexdigest()
VUNG = ('tai-san/', 'kich-ban/', 'matrix/', 'xuong/', 'cong-cu/', 'AGENTS.md', 'README.md', 'docs/')
def tep():
    L = subprocess.run(['git', '-C', str(G), 'ls-files', '-co', '--exclude-standard', '-z'], capture_output=True, text=True, check=True).stdout.split('\0'); return sorted(f for f in L if f and f.startswith(VUNG) and (G / f).is_file())
def lap():
    M.mkdir(exist_ok=True); T = tep(); S = {f: bam(G / f) for f in T}; D = json.loads((G / 'tai-san/danh-muc.json').read_text('utf8')); dong = G / 'tai-san/do-chuyen-dong.json'; DO = json.loads(dong.read_text('utf8'))['mon'] if dong.exists() else {}
    # tìm tệp mã định nghĩa từng món: khóa 'Tên': trong các mô-đun của kho
    MA = [(f, (G / f).read_text('utf8')) for f in T if f.startswith('tai-san/kho/') and f.endswith('.js')]; uu = {'Nhân vật': 'lang/', 'Đám đông': 'lang/', 'Biến thể nhân vật': 'lang/', 'Hiệu ứng hình': 'lang/hieu', 'Bối cảnh': 'lang/canh', 'Động tác': 'dong-tac'}; A = []; thieu = []
    for d in D:
        r = dict(ma=d['ma'], ten=d['ten'], nhom=d['nhom'], nguon=d['nguon'], tep=d['tep'], sha256=S.get(d['tep']), diem=d['diem'], cach_cham=d['cach_cham'])
        if d['nhom'] in ('Âm thanh', 'Nhạc'): r['quyen'] = 'tự tổng hợp bằng mã, kho của chủ kênh'
        else:
            q = [f for f, s in MA if re.search(r"['\"]" + re.escape(d['ten']) + r"['\"]\s*:", s) or re.search(r"^\s*" + re.escape(d['ten']) + r"\s*:", s, re.M)]; q.sort(key=lambda f: (uu.get(d['nhom'], 'lang/') not in f, 'vat-lai' in f, f)); r['ma_dung'] = q[0] if q else None; r['quyen'] = 'dựng bằng mã, kho của chủ kênh'
            if not q: r['ma_dung_ghi_chu'] = 'tên được ghép khi chạy (họ vật liệu, con giống), xem tai-san/kho/lang/tong.js'
        if d['ma'] in DO: r['cu_dong'] = DO[d['ma']]['co_cu_dong']
        if not r['sha256']: thieu.append(d['ma'])
        A.append(r)
    (M / 'tai-san.json').write_text('{"so":%d,"mon":[\n%s\n]}\n' % (len(A), ',\n'.join(json.dumps(a, ensure_ascii=False, separators=(',', ':')) for a in A)), 'utf8')
    s = importlib.util.spec_from_file_location('k', G / 'cong-cu/soat-kich-ban.py'); k = importlib.util.module_from_spec(s); s.loader.exec_module(k); K = []
    for f in T:
        if re.fullmatch(r'kich-ban/[SL]\d+\.txt', f): r = k.soat(str(G / f)); K.append(dict(id=r['ma'], ten=r['ten'], tep=f, sha256=S[f], canh=r['canh'], tieng=r['ke'] + r['thoai'], giay_du_tinh=r['giay'], loi=len(r['loi']), thieu=len(r['thieu'])))
    (M / 'kich-ban.json').write_text('{"so":%d,"bai":[\n%s\n]}\n' % (len(K), ',\n'.join(json.dumps(a, ensure_ascii=False, separators=(',', ':')) for a in K)), 'utf8')
    gi = json.loads((G / 'tai-san/giong-doc/giong.json').read_text('utf8')); (M / 'giong.json').write_text(json.dumps(dict(mc=dict(ten='MC Bi', cau_hinh='tai-san/giong-bi/giong-mc.json', sha256=S['tai-san/giong-bi/giong-mc.json']), vai=[dict(ma=v['ma'], giong_goc=v['giong_goc']) for v in gi['giong_vai']], may_doc='VieNeu-TTS v3 Turbo, Apache-2.0, chạy offline trên CPU', tep={f: S[f] for f in T if f.startswith(('tai-san/giong-bi/', 'tai-san/giong-doc/', 'cong-cu/vieneu/', 'cong-cu/doc-giong-mc'))}), ensure_ascii=False, indent=1), 'utf8')
    (M / 'SHA256SUMS').write_text(''.join(f'{S[f]}  {f}\n' for f in T), 'utf8'); print(f'{len(A)} tài sản ({len(thieu)} thiếu tệp), {len(K)} kịch bản, {len(gi["giong_vai"])} giọng vai, {len(T)} tệp có checksum; không dò ra tệp mã: {sum(a.get("ma_dung", 1) is None for a in A)}'); return bool(thieu)
def soat():
    L = dict(reversed(l.rstrip('\n').split('  ', 1)) for l in (M / 'SHA256SUMS').open(encoding='utf8')); loi = [('thiếu tệp', f) for f in L if not (G / f).is_file()] + [('đổi nội dung', f) for f, s in L.items() if (G / f).is_file() and bam(G / f) != s] + [('chưa vào manifest', f) for f in tep() if f not in L]; A = json.loads((M / 'tai-san.json').read_text('utf8')); D = json.loads((G / 'tai-san/danh-muc.json').read_text('utf8'))
    if {a['ma'] for a in A['mon']} != {d['ma'] for d in D}: loi.append(('danh mục và manifest lệch mã', ''))
    print(f"soát {len(L)} tệp, {len(A['mon'])} tài sản: {len(loi)} chỗ lệch"); [print(' -', *x) for x in loi[:40]]; return bool(loi)
if __name__ == '__main__': sys.exit(soat() if '--soat' in sys.argv else lap())
