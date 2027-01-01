"""Bản đạo diễn: lời chỉ đạo ngắn trong xuong/dao-dien/<mã>.txt phủ lên bản dàn cảnh máy dịch, ra production/<mã>/kich.json để quay.

  python3 xuong/dao_dien.py L01 [--ra production/L01] [--chot] [--bia]     --chot: đã xem thử hết phim, bỏ dấu nháp để quay bản đầy đủ; --bia: cảnh ảnh bìa

Cách viết (mỗi dòng một việc, các lệnh cách nhau bằng dấu ;):
  [6]                                   cảnh thứ sáu của kịch bản
  [6b "Trên đồng lúa"]                  từ câu mở đầu như vậy trở đi thì cắt sang cảnh mới (bối cảnh, người, đồ xếp lại)
  vai Tèo -1.2,.6 | +Ông Quạt 2,-.5     xếp chỗ x,z (x âm là bên trái khung hình, z dương là gần máy); dấu + thêm người, dấu - bỏ người
  do +Chum nước .9,1 *1.2 #chum | -Cốc nước      thêm, bỏ đồ; *cỡ; #tên gọi; +Biển chữ 1,0 #b "DÒNG LỚN/dòng nhỏ"; "Tèo.tayP" thay cho x,z là cầm trên tay
  "nhắm mắt uống" Tèo:ăn ; máy can Tèo           lúc lời đọc tới cụm này thì làm gì; ">cụm" là lúc dứt câu có cụm đó; "^" đầu cảnh; "!TÙM" lúc chữ hiện; thêm +.5 để trễ
Lệnh cho người:  Tên:<động tác>[~giây]  mặt <nét>  nhìn <ai|trái|phải|lên|xuống|máy>  đi x,z  chạy x,z  vào trái|phải  ra trái|phải  ẩn  hiện  văng trái|phải|lên|sau  nằm (cả đám một hàng ngã ngửa)
                 chưởng <ai|#đồ>  khinh công  rơi  lên <mét>  to <lần>  quay <độ|ai>  bay dx,dy,dz  xoay <vòng>  phình <ngang>[,<cao>]
Lệnh cho đồ:     #tên:bay dx,dy,dz[~giây] (lộn vòng)  trôi dx,dy,dz[~giây] (giữ thẳng)  quay <độ>  nháy[~giây] (hiện một lúc)  rơi <mét>  rung  ẩn  hiện  vỡ  úp <ai>  to <lần>  mọc[~giây], rút[~giây] (dài ra, ngắn lại theo −z: đường, nét mực)
                 ngáp[~giây] (vươn vai, há miệng, nhắm mắt)   nằm (ngửa; ngồi, đứng, dậy thì tự ngồi dậy)   nắm áo (tay giữ nguyên khi đi)   con bốn chân: ngủ, ngồi, đứng
                 lời <ai>   câu đang đọc do người này nói
Cảnh:            dòng "mất ngủ": ai trong cảnh cũng có quầng thâm mắt;   gio đêm cam (đêm có mặt trời cam), gio khuya cam (trong nhà)
                 kho <hiệu ứng> [@ai|#đồ|x,y,z] [*cỡ] [~giây] [ry=180 quay mặt]   nổ|bụi|gió|sao|lửa|hơi (làn hơi trắng)|hào quang|phun (nước) @ai [*cỡ]   mưa|tuyết [@x,y,z] [~giây]   chữ <chữ>   chữ dưới (hạ chữ tượng thanh xuống dưới cho khỏi che mặt)   tiếng <mã> [db]   rung [mạnh]   đám <0..1>
                 vai Tèo=Tèo chưa có võ   thay hình, giữ vai;   Tèo:chưởng #chum lệch Bác Gạo   ngắm một đằng trúng một nẻo;   màu=#7fe   đổi màu cho nổ, hào quang, sao…
                 Cảnh có bản đạo diễn thì bỏ hiệu ứng máy tự đặt ở đầu cảnh; muốn giữ thì thêm dòng: giữ hiệu ứng
Máy:             máy rộng [x,y,z]   toàn cảnh;   máy đặt ox,oy,oz nx,ny,nz [đích sáu số] [f=42] [~giây]   đặt tay
                 máy <toan|trung|can|dacta|hat|tren|vong|day|lui|cau|lia|quavai> ai,ai,#đồ [goc=..] [xa=..] [le=..] [ngua=..]     câu nào có lệnh máy thì bỏ góc máy tự động của câu đó
"""
import sys, re, json, math
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent)); import dich as D
G = D.G; TAT = {'đánh bay': 'Bị chưởng đánh bay', 'ngất': 'Ngất lăn quay', 'gồng': 'Vận công gồng mình', 'cười': 'cười ôm bụng', 'cười to': 'Chống nạnh cười ha hả', 'gãi đầu': 'Gãi đầu ngơ ngác', 'khoanh tay': 'Khoanh tay lườm', 'giật mình': 'ngạc nhiên lùi lại', 'giậm chân': 'Giậm chân ăn vạ', 'chào': 'Ôm quyền chào', 'thiền': 'Ngồi thiền tụ khí', 'xoa bụng': 'Xoa bụng đói', 'né': 'Ngửa người né chưởng', 'đá': 'Xoay người đá', 'múa kiếm': 'Múa kiếm vòng', 'rút kiếm': 'Rút kiếm bên hông', 'lắc đầu': 'gật và lắc đầu', 'gật đầu': 'gật và lắc đầu', 'chỉ': 'chỉ tay', 'run': 'run sợ', 'nhìn quanh': 'nhìn quanh', 'ném': 'ném và bắt', 'kéo': 'đẩy và kéo', 'đẩy': 'đẩy và kéo', 'đứng': 'đứng thở', 'vẫy': 'vẫy tay', 'hát': 'múa hát', 'nói': 'nói chuyện', 'phất tay': 'Phất tay áo quay đi', 'tấn': 'Đứng tấn trung bình', 'lùi': 'Trượt lùi vì nội công', 'điểm huyệt': 'Điểm huyệt liên hoàn', 'truyền công': 'Truyền công áp tay', 'bái sư': 'Bái sư dập đầu', 'quét': 'quét nhà', 'bế': 'bế em bé', 'thu công': 'Thu công hạ tay', 'trống': 'đánh trống', 'ru': 'bế em bé', 'cúi': 'cúi chào', 'gõ': 'gõ cửa', 'đếm': 'đếm tay', 'lơ lửng': 'lơ lửng'}
GIU = {'Tung chưởng một tay', 'Đẩy chưởng hai tay', 'Bị chưởng đánh bay', 'Ngất lăn quay', 'Rút kiếm bên hông', 'Thu công hạ tay', 'ngã', 'Xoay người đá', 'Trượt lùi vì nội công'}
NM = {'vui', 'cuoi', 'buon', 'gian', 'gan', 'ngo', 'ngu', 'nham', 'ngut', 'ranh', 'so', 'het', 'liec', 'lac', 'lo', 'kieu', 'hoe', 'ngap'}
RIENG = set(re.findall(r"^ '([^']+)':", (Path(__file__).parent / 'may/bien-the.js').read_text('utf8'), re.M))
MUA = 'AT014'
LON = {'ngủ', 'Bị chưởng đánh bay', 'Ngất lăn quay', 'ngã', 'chạy', 'đi', 'Phi thân khinh công', 'quỳ', 'ngồi', 'bơi', 'trèo', 'lơ lửng', 'Ngồi thiền tụ khí', 'Bái sư dập đầu', 'Xoay người đá', 'rón rén'}  # động tác lớn máy đoán từ lời kể: cảnh có chỉ đạo thì để đạo diễn quyết
DUNG_DAY = (LON - {'ngủ'}) | {'đứng thở', 'nhảy', 'ngạc nhiên lùi lại', 'Xoay người đá', 'Đứng tấn trung bình', 'Múa kiếm vòng', 'múa hát', 'quét nhà', 'đá bóng', 'Trượt lùi vì nội công', 'Giậm chân ăn vạ', 'Đứng một chân gà', 'Ngửa người né chưởng', 'đẩy và kéo', 'chèo thuyền', 'đạp xe', 'lái xe máy', 'Tung chưởng một tay', 'Chạy tại chỗ trên không', 'Ôm quyền chào'}  # việc nào làm thì hết ngồi
BEN = {'ngủ', 'quỳ', 'bơi', 'trèo', 'lơ lửng', 'Ngồi thiền tụ khí', 'Ngất lăn quay', 'ngã', 'Bị chưởng đánh bay', 'khóc', 'run sợ', 'ôm', 'quét nhà', 'đạp xe', 'lái xe máy', 'chèo thuyền', 'bế em bé', 'múa hát', 'đánh trống', 'Múa kiếm vòng', 'Đứng tấn trung bình', 'viết', 'ăn', 'Chạy tại chỗ trên không'}  # thế kéo dài
RIENG_VAT = {'Gà thường', 'Trâu thường', 'Ếch'}
KHOP = {'tayP': 'banP', 'tayT': 'banT', 'dau': 'dau', 'than': 'than', 'lung': 'than'}
chu_cai = lambda s: [x.lower() for x in re.findall(r'[\wÀ-ỹ]+', s)]
# dòng "$TÊN = …" đặt từ tắt, chỗ khác viết $TÊN thì thay bằng cả cụm
def doc_dong(f):
    T, ra = {}, []
    for l in f.read_text('utf8').splitlines():
        m = re.match(r'^\$([A-ZÀ-Ỹ]+)\s*=\s*(.+)$', l)
        if m: T[m[1]] = m[2]; continue
        for _ in range(3): l = re.sub(r'\$([A-ZÀ-Ỹ]+)', lambda m: T[m[1]], l)
        ra.append(l)
    return ra
class Moc:
    def __init__(s, goc, lech=0): s.goc, s.lech = goc, lech
    def __add__(s, x): return Moc(s.goc, s.lech + x)
    def w(s): return round(s.lech, 3) if not s.goc else s.goc + (f'{s.lech:+.3f}' if abs(s.lech) > 1e-4 else '')
def tach_moc(t):
    if isinstance(t, (int, float)): return Moc('', float(t))
    m = re.match(r'^(@[\w-]+(?:\.het|#\d+|:[^+\-]+)?)([+-][\d.]+)?$', t); return Moc(m[1], float(m[2] or 0))
class Canh:
    def __init__(s, K, i, dong, nen):
        s.K, s.c, s.dong, s.nen = K, K['canh'][i], dong, nen; s.n = i + 1; s.dau = tach_moc(s.c['t']); s.V = {v.pop('goi', v['ten']): v for v in s.c['vai']}; s.D = {}; s.tt = {}; s.co_may = set(); s.sua = []
        for d in s.c['do']: s.D[d['ten']] = d
        s.con = 0; s.doc = 0; s.chi_dao = False
        for v in s.c['vai']: [l.update(_tu=1) for l in v['lam'] if l['t'] not in (0, '0')]
    def vai(s, ten):
        if ten in s.V: return s.V[ten]
        q = [v for k, v in s.V.items() if k.lower() == ten.lower() or k.lower().endswith(ten.lower()) or k.lower().startswith(ten.lower())]
        if len(q) == 1: return q[0]
        q = [v for k, v in s.V.items() if ten.startswith(k + ' ')]  # gọi bằng tên biến thể cũng được
        if len(q) == 1: return q[0]
        raise SystemExit(f'cảnh {s.n}: không có người "{ten}"; có {list(s.V)}')
    def st(s, v):
        if v['id'] not in s.tt: s.tt[v['id']] = dict(x=v['cho'][0], z=v['cho'][2], h=v.get('huong', 0), k=dict(x=0, y=0, z=0, ry=0, rx=0, rz=0, sx=1, sy=1))
        return s.tt[v['id']]
    def khoa(s, o, tt, t0, t1, e='em', **moi):
        K = o.setdefault('khoa', []); cu = dict(tt); tt.update(moi); K.append(dict(t=t0.w(), **{a: round(b, 3) for a, b in cu.items()}, e='deu')); K.append(dict(t=t1.w(), **{a: round(b, 3) for a, b in tt.items()}, e=e))
    def an(s, o, tu, den): o.setdefault('an', []).append([tu.w() if isinstance(tu, Moc) else tu, den.w() if isinstance(den, Moc) else den])
    def hien(s, o, t):
        for k in o.get('an', []):
            if k[1] == 99999: k[1] = t.w(); return
        s.an(o, 0, t)
    def tieng(s, ma, t, db=-4, **o): s.K['tieng'].append(dict(ma=ma, t=t.w(), db=db, **o))
    def diem(s, r, mac='nguc'):
        if r.startswith('#'): return 'do:' + s.do(r[1:])['id']
        if re.match(r'^-?[\d.]+,', r): return [float(x) for x in r.split(',')]
        if '.' in r: a, b = r.split('.', 1); return s.vai(a)['id'] + '.' + b
        return s.vai(r)['id'] + '.' + mac
    def do(s, ten):
        if ten in s.D: return s.D[ten]
        raise SystemExit(f'cảnh {s.n}: không có đồ "#{ten}"; có {list(s.D)}')
    def vi_tri(s, r):
        if re.match(r'^-?[\d.]+,-?[\d.]+,-?[\d.]+$', r): x, _, z = r.split(','); return float(x), float(z)
        if r.startswith('#'): d = s.do(r[1:]); return d.get('cho', [0, 0, 0])[0], d.get('cho', [0, 0, 0])[2]
        q = s.st(s.vai(r)); return q['x'] + q['k']['x'], q['z'] + q['k']['z']
    # tìm mốc theo cụm chữ, đi tới dần trong cảnh
    def moc(s, q):
        m = re.match(r'^(.*?)([+-]\.?\d[\d.]*)?$', q); q, them = m[1], float(m[2] or 0)
        if q == '^': return s.dau + them, None
        if q.startswith('!'):
            for h in s.c['hu']:
                if h['loai'] == 'chu' and chu_cai(h['chu']) == chu_cai(q[1:]): return tach_moc(h['t']) + them, None
            raise SystemExit(f'cảnh {s.n}: không có chữ {q}')
        het = q.startswith('>'); w = chu_cai(q[1:] if het else q)
        for vong in (s.doc, 0):
            for j in range(vong, len(s.dong)):
                l = s.dong[j]; a = chu_cai(l['chu'])
                for k in range(len(a) - len(w) + 1):
                    if a[k:k + len(w)] == w: s.doc = j; return Moc(f"@{l['id']}.het" if het else f"@{l['id']}#{k}", them), l['id']
        raise SystemExit(f'cảnh {s.n}: không thấy cụm "{q}" trong lời')
    def xep(s, l):
        kieu, cho = l.split(None, 1)
        for p in [x.strip() for x in cho.split('|')]:
            bc = re.search(r'\s*"([^"]+)"$', p) if 'Biển chữ' in p else None; p = p[:bc.start()] if bc else p
            dau = p[0] if p[0] in '+-' and not re.match(r'^-?[\d.]', p) else ''; p = p[1:] if dau else p
            gan = next((k + '.' + h for k in sorted(s.V, key=len, reverse=True) for h in KHOP if f' {k}.{h}' in p), None); p = p.replace(' ' + gan, '', 1) if gan else p
            m = re.match(r'^(.*?)(?:\s+(-?[\d.]+,-?[\d.]+(?:,-?[\d.]+)?))?(?:\s*\*([\d.]+))?(?:\s*@(-?[\d.]+))?(?:\s*#(\w+))?$', p.strip()); ten, o, co, quay, goi = m[1].strip(), gan or m[2], m[3], m[4], m[5]
            if kieu == 'vai':
                if '=' in ten:
                    c_, m_ = [y.strip() for y in ten.split('=')]; v = s.vai(c_); v['ten'] = m_; ten = v_ten = c_; s.V = {('%s' % k): x for k, x in s.V.items()}
                    if not o: continue
                if dau == '-': v = s.vai(ten); s.c['vai'].remove(v); s.V = {k: x for k, x in s.V.items() if x is not v}; s.c['goc'] = [dict(g, ai=[a for a in g['ai'] if a != v['id']]) for g in s.c['goc']]; continue
                if dau == '+' and (goi or ten not in s.V):
                    if ten not in D.KB.NG and ten not in RIENG: raise SystemExit(f'cảnh {s.n}: kho không có người "{ten}"')
                    s.con += 1; v = dict(id=f"{s.c['id']}t{s.con}", ten=ten, cho=[0, 0, 0], huong=0, lam=[dict(t=0, dt='đứng thở')], mat=[], nhin=[], nhinToi=.62, **({'soiNoi': .25} if ten in D.DAM or ten.startswith('Đám') else {})); s.c['vai'].append(v); s.V[goi or ten] = v; ten = goi or ten
                v = s.vai(ten)
                if o: q = [float(x) for x in o.split(',')]; v['cho'] = [q[0], q[2] if len(q) > 2 else 0, q[1]]; v['huong'] = round(-q[0] * .2, 2)
                if co: v['co'] = float(co)
                if quay: v['huong'] = round(math.radians(float(quay)), 2)
            else:
                if dau == '-':
                    d = s.do(ten); s.c['do'] = [x for x in s.c['do'] if x is not d]; continue
                if dau == '+' or ten not in s.D:
                    if D.NHOM.get(ten) != 'Đồ vật, binh khí' and ten not in RIENG and ten != 'Biển chữ': raise SystemExit(f'cảnh {s.n}: kho không có đồ "{ten}"')
                    s.con += 1; d = dict(id=f"{s.c['id']}d{s.con}", ten=ten, cho=[0, 0, 0], **({'an': [[0, 99999]]} if ten == 'Ổ khóa đỏ' else {})); s.c['do'].append(d); s.D.setdefault(ten, d)
                else: d = s.D[ten]
                if goi: s.D[goi] = d
                if bc: d['chu'] = bc[1]
                if o and o[0] not in '-.0123456789': a, b = o.rsplit('.', 1); d.pop('tu_dat', None); d.pop('cho', None); d['gan'] = dict(ai=s.vai(a)['id'], khop=KHOP[b], cho={'dau': [0, .50, 0], 'than': [0, .1, .24], 'lung': [0, .1, -.30]}.get(b, [0, -.08, .10]))
                elif o: q = [float(x) for x in o.split(',')]; d.pop('tu_dat', None); d['cho'] = [q[0], q[2] if len(q) > 2 else 0, q[1]]
                if co: d['co'] = float(co)
                if quay: d['huong'] = round(math.radians(float(quay)), 2)
    def lenh(s, x, t, cau):
        x = x.strip(); m = re.match(r'^(#\w+|[^:]+?):\s*(.+)$', x)
        if m and m[1].split()[0] not in ('kho', 'máy', 'tiếng', 'chữ'): return s.lenh_do(m[1][1:], m[2], t) if m[1][0] == '#' else [s.lenh_nguoi(s.vai(a.strip()), m[2], t) for a in m[1].split(',')]
        w, *r = x.split(None, 1); r = r[0] if r else ''; mau = re.search(r'màu=(\S+)', r); r = re.sub(r'\s*màu=\S+', '', r); them = dict(mau=mau[1].split(',')) if mau else {}; xq = re.search(r'ry=(-?[\d.]+)', r); r = re.sub(r'\s*ry=\S+', '', r); co = re.search(r'\*([\d.]+)', r); dai = re.search(r'~([\d.]+)', r); db = re.search(r'\s(-\d+)$', r); r = re.sub(r' (?=#\w+( |$))', ' @', r) if w == 'kho' else r; o = re.search(r'@(\S+(?: [A-ZĐÀ-Ỹ]\S*)*)', r); ten = re.split(r'\s*[@*~]', r)[0].strip(); co = float(co[1]) if co else None; dai = float(dai[1]) if dai else None
        if w == 'lời': next(l for l in s.K['loi'] if l['id'] == cau)['vai'] = s.vai(r)['id']; return
        if w == 'máy':
            if r.split()[0] in ('rộng', 'đặt'):
                so = [float(y) for y in re.findall(r'-?\d*\.?\d+', re.sub(r'\w+=\S+|~[\d.]+', '', r))]; f = float((re.search(r'f=([\d.]+)', r) or [0, 42])[1]); t_ = t + -.06
                if r.startswith('rộng'): x, y, z = (so + [0, 3.0, 11.5][len(so):])[:3]; so = [x, y * .86, z * .84, 0, 1.25, -.9, x * .5, y * .68, z * .66, 0, 1.2, -.7]; f = 42
                if len(so) not in (6, 12): raise SystemExit('máy đặt cần 6 hoặc 12 số')
                T = float((re.search(r'~([\d.]+)', r) or [0, 5])[1]); k_ = [dict(t=t_.w(), o=so[:3], n=so[3:6], f=f)]; len(so) == 12 and k_.append(dict(t=(t_ + T).w(), o=so[6:9], n=so[9:], f=f)); s.co_may.add(cau); s.c['goc'].append(dict(t=t_.w(), khoa=k_, ai=['-'], _tay=1, **({'bam': s.diem(re.search(r'bám=(\S+)', r)[1].replace('_', ' '))} if 'bám=' in r else {}))); return
            k, *q = r.split(None, 1); q = q[0] if q else ''; th = dict(re.findall(r'(\w+)=(-?[\d.]+)', q)); ai = [a.strip() for a in re.sub(r'\w+=\S+', '', q).split(',') if a.strip()]
            g = dict(t=(t + -.06).w(), kieu=k, tranh=1, ai=[s.diem(a) if a[0] == '#' else s.vai(a)['id'] for a in ai] or [s.c['vai'][0]['id']], **{a: float(b) for a, b in th.items()}, _tay=1); s.co_may.add(cau); s.c['goc'].append(g); return
        if w == 'kho':
            if ten not in D.HU: raise SystemExit(f'cảnh {s.n}: kho không có hiệu ứng "{ten}"')
            vt = s.diem(o[1], 'chan') if o else [0, 0, -.35]; s.c['hu'].append(dict(loai='kho:' + ten, t=t.w(), dai=dai or 2.2, o=vt, co=co or .9, **({'ry': math.radians(float(xq[1]))} if xq else {}))); [s.tieng(a, t, -7, dai=2.4, ra=.5) for a in D.AM['am_hieu_ung'].get(ten, [])[:1]]; return
        if w in ('nổ', 'bụi', 'gió', 'sao', 'lửa', 'hào', 'phun', 'hơi'):
            if w == 'hào': ten = ten.replace('quang', '').strip()
            l = dict(phun='phun', nổ='no', bụi='bui', gió='gio', sao='sao', lửa='lua', hơi='hoi', hào='haoquang')[w]; a = (o[1] if o else ten); s.c['hu'].append(dict(loai=l, t=t.w(), dai=dai or dict(phun=2.0, no=.9, bui=.9, gio=1.2, sao=1.6, lua=1.4, hoi=3, haoquang=1.8)[l], o=s.diem(a, dict(sao='dau', bui='chan', haoquang='nguc').get(l, 'nguc')), **({'co': co} if co else {}), **them))
            if l == 'no': s.tieng('AL003', t, -5); s.c['rung'].append(dict(t=t.w(), k=.06, d=.5))
            if l == 'phun': s.tieng('AT464', t, -6, dai=2.4, ra=.5)
            if l == 'bui': s.tieng('AT085', t, -10, dai=1.2, ra=.4)
            return
        if r == 'dưới' and w == 'chữ': [h.update(o='man:0,-.54') for h in s.c['hu'] if h['loai'] == 'chu' and h['o'] == 'man:0,.50' and tach_moc(h['t']).goc == t.goc]; return
        if w == 'tuyết': s.c['hu'].append(dict(loai='tuyet', t=t.w(), dai=dai or 12, o=s.diem(o[1]) if o else [0, 0, .5])); return
        if w == 'mưa': s.c['hu'].append(dict(loai='mua', t=t.w(), dai=dai or 12, o=s.diem(o[1]) if o else [0, 0, .5])); s.tieng(MUA, t, -16, dai=dai or 12, lap=True, vao=.5, ra=.8) if MUA else None; return
        if w == 'chữ': s.c['hu'].append(dict(loai='chu', t=t.w(), dai=dai or 1.1, chu=ten, o='man:0,.52', rong=min(.7, .055 * len(ten) + .12))); return
        if w == 'tiếng': s.tieng(r.split()[0], t, int(db[1]) if db else -5, dai=dai or 3, ra=.4); return
        if w == 'rung': s.c['rung'].append(dict(t=t.w(), k=float(r or .07), d=.6)); return
        if w == 'đám':
            for v in s.c['vai']:
                if v['ten'] in D.DAM or v['ten'].startswith('Đám'): v.setdefault('soi', [dict(t=0, k=.25)]).append(dict(t=t.w(), k=float(r)))
            return
        raise SystemExit(f'cảnh {s.n}: không hiểu lệnh "{x}"')
    def lenh_nguoi(s, v, r, t):
        q = s.st(v); k = q['k']; w, *a = r.split(None, 1); w = re.sub(r'~[\d.]+$', '', w); a = a[0].strip() if a else ''; lam = lambda dt, t0=t, **o: v['lam'].append(dict(t=t0.w(), dt=dt, **({'giu': True} if dt in GIU and 'trung' not in o else {}), **o)); mx = re.search(r'~([\d.]+)$', r); dai = float(mx[1]) if mx else None; r0 = re.sub(r'~[\d.]+$', '', r).strip(); a = re.sub(r'~[\d.]+$', '', a).strip(); ben = {'trái': -1, 'phải': 1}.get(a, 1)
        if w == 'mặt': assert a in NM, f'cảnh {s.n}: nét mặt lạ {a}'; v['mat'].append(dict(t=t.w(), nm=a)); return
        if w == 'nhìn' and a != 'quanh': x, z = q['x'] + k['x'], q['z'] + k['z']; y = 1.1; v['nhin'].append(dict(t=t.w(), **(dict(diem=dict(trái=[x - 4, y, z + 1.5], phải=[x + 4, y, z + 1.5], lên=[x, y + 4, z + 2.5], xuống=[x, 0, z + .9], máy=[x * .4, y, z + 5])[a]) if a in ('trái', 'phải', 'lên', 'xuống', 'máy') else dict(diem=[*[s.vi_tri(a)[0]], .6, s.vi_tri(a)[1]]) if a[0] == '#' else dict(ai=s.vai(a)['id'])))); return
        if w in ('đi', 'chạy', 'rón') and re.match(r'^(rén )?-?[\d.]+,', a): x, z = [float(y) for y in a.replace('rén ', '').split(',')[:2]]; h = round(-x * .2, 2); v.setdefault('di', []).append(dict(t=t.w(), den=[x, z], kieu='rón rén' if w == 'rón' else w, huong=h, **({'trong': dai} if dai else {}))); lam('đứng thở'); q.update(x=x, z=z, h=h); return
        if w == 'vào': x, _, z = v['cho']; L = 5.6; v['cho'] = [x + ben * L, 0, z]; s.an(v, 0, t); v.setdefault('di', []).append(dict(t=t.w(), den=[x, z], kieu='chạy', huong=v.get('huong', 0), **({'trong': dai} if dai else {}))); return
        if w == 'ra': x = q['x'] + ben * 6.5; v.setdefault('di', []).append(dict(t=t.w(), den=[x, q['z']], kieu='chạy', **({'trong': dai} if dai else {}))); lam('đứng thở'); s.an(v, t + 2.9, 99999); return
        if w == 'ẩn': s.an(v, t, 99999); return
        if w == 'hiện': s.hien(v, t); return
        if w == 'văng':
            dx, dy, dz = {'trái': (-7, 2.4, -1.5), 'phải': (7, 2.4, -1.5), 'lên': (.8, 8, -2), 'sau': (1.5, 3.4, -11)}.get(a, (7, 2.4, -1.5)); T = dai or 1.0; lam('Bị chưởng đánh bay', t); v['mat'].append(dict(t=t.w(), nm='het')); s.khoa(v, k, t, t + T * .45, 'ra', x=k['x'] + dx * .5, y=k['y'] + dy, z=k['z'] + dz * .5, rz=k['rz'] - 2.6 * (1 if dx > 0 else -1)); v['khoa'].append(dict(v['khoa'][-1], t=(t + T).w(), x=round(k['x'] + dx * .55, 3), y=round(dy * (1.25 if a in ('lên', 'sau') else .35), 3), z=round(k['z'] + dz * .5, 3), rz=round(k['rz'] * 2.2, 3), e='deu')); k.update({n: v['khoa'][-1][n] for n in ('x', 'y', 'z', 'rz')}); s.an(v, t + T, 99999); s.c['hu'].append(dict(loai='vet', t=t.w(), dai=T, o=v['id'] + '.nguc', mau=['#f4e8cc', '#ffd23e'])); s.tieng('AT138', t, -5); return
        if w == 'chưởng':
            mq = re.search(r'\s*màu=(\S+)', a); a = re.sub(r'\s*màu=\S+', '', a); mau = dict(mau=mq[1].split(',')) if mq else {}
            a, *lech = [y.strip() for y in a.split(' lệch ')]; x, z = s.vi_tri(a); dx, dz = x - q['x'] - k['x'], z - q['z'] - k['z']; g = math.atan2(dx, dz) - q['h']; g = (g + math.pi) % (2 * math.pi) - math.pi; cu = k['ry']; s.khoa(v, k, t + -1.15, t + -.7, ry=g); v['lam'].append(dict(t=(t + -1.16).w(), trung=t.w(), dt='Tung chưởng một tay')); s.khoa(v, k, t + 1.0, t + 1.5, ry=cu); lam('đứng thở', t + 1.15); b = s.diem(lech[0] if lech else a); tay = v['id'] + '.tay'; tre = .5 if lech else .2
            s.c['hu'] += [dict(loai='tuluc', t=(t + -.72).w(), dai=.72, o=tay, co=.26, **mau), dict(loai='chuong', t=t.w(), dai=.9 if lech else .62, a=tay, b=b, co=.17, **mau, **({'cong': [dx * .9, 1.5, dz * .5 + .9]} if lech else {})), dict(loai='no', t=(t + tre).w(), dai=.9, o=b, co=.8, **mau)]; s.c['rung'].append(dict(t=(t + tre).w(), k=.07, d=.5)); s.tieng('AL001', t + -.75, -8, dai=.8, ra=.1); s.tieng('AL002', t, -4); s.tieng('AL003', t + tre, -4); return
        if w == 'bay': x, y, z = [float(i) for i in a.split(',')]; s.khoa(v, k, t, t + (dai or .8), 'em', x=k['x'] + x, y=k['y'] + y, z=k['z'] + z); (dai or .8) < 1.6 and s.tieng('AL012', t, -8); return
        if w == 'xoay' and re.match(r'^[\d.]*$', a): s.khoa(v, k, t, t + (dai or 1.0), 'deu' if (dai or 1) > 2 else 'em', ry=k['ry'] + 2 * math.pi * float(a or 1)); return
        if w == 'phình': x, y = ([float(i) for i in a.split(',')] * 2)[:2]; s.khoa(v, k, t, t + (dai or .6), 'nay', sx=x, sy=y); return
        if w == 'nằm': s.khoa(v, k, t, t + (dai or .5), 'vao', rx=-1.45, y=k['y'] + .32); (dai or .5) > .2 and s.tieng('AT139', t + .35, -7); return
        if r0 in ('dậy', 'ngồi', 'đứng', 'ngồi ghế') and k['rx'] < -1: s.khoa(v, k, t, t + .5, 'em', rx=0, y=k['y'] - .32)  # đang nằm thì ngồi dậy
        if r0 == 'dậy': lam('đứng thở'); return
        if r0 == 'khinh công': lam('Phi thân khinh công', t + -.5, trung=(t + .1).w()); s.khoa(v, k, t, t + .75, 'vao', y=k['y'] + 7.5, x=k['x'] + .6); s.an(v, t + .75, 99999); s.c['hu'].append(dict(loai='vet', t=t.w(), dai=.75, o=v['id'] + '.nguc', mau=['#eaf6ff', '#bfe3ff'])); s.tieng('AL012', t, -4); return
        if w == 'rơi': s.hien(v, t + -.45); lam('đứng thở', t + -.45); k.update(x=0, y=0, z=0, ry=0, rx=0, rz=0); K = v.setdefault('khoa', []); K += [dict(t=(t + -.45).w(), x=0, y=6, z=0, ry=0, rx=0, rz=0, sx=1, sy=1), dict(t=t.w(), x=0, y=0, z=0, ry=0, rx=0, rz=0, sx=1.12, sy=.82, e='vao'), dict(t=(t + .22).w(), x=0, y=0, z=0, ry=0, rx=0, rz=0, sx=1, sy=1)]; s.c['hu'].append(dict(loai='bui', t=t.w(), dai=.9, o=v['id'] + '.chan', co=1.0)); s.c['rung'].append(dict(t=t.w(), k=.06, d=.5)); s.tieng('AT139', t, -4); return
        if w == 'lên': s.khoa(v, k, t, t + (dai or .6), y=float(a)); return
        if w == 'to': z = float(a); s.khoa(v, k, t, t + (dai or .5), 'nay', sx=z, sy=z); return
        if w == 'quay':
            g = math.radians(float(a)) if re.match(r'^-?[\d.]+$', a) else math.atan2(s.vi_tri(a)[0] - q['x'] - k['x'], s.vi_tri(a)[1] - q['z'] - k['z']) - q['h']; s.khoa(v, k, t, t + (dai or .4), ry=(g + math.pi) % (2 * math.pi) - math.pi); return
        if r0 == 'ngồi ghế': lam('ngồi', ghe=1); return
        if r0 == 'nắm áo': lam('nắm áo', giuTay=1); return
        if r0 == 'ngáp': T = dai or 2.0; lam('ngáp'); v['mat'] += [dict(t=(t + .3).w(), nm='ngap'), dict(t=(t + (T - .25)).w(), nm='ngu')]; v['lam'].append(dict(t=(t + T).w(), dt='đứng thở', _ve=1)); return
        dt = TAT.get(r0, r0); dt = next((y for y in D.DT if y.lower() == dt.lower()), dt)
        if dt not in D.DT: raise SystemExit(f'cảnh {s.n}: kho không có động tác "{r0}"')
        lam(dt); dai and v['lam'].append(dict(t=(t + dai).w(), dt='đứng thở', _ve=1))
    def lenh_do(s, ten, r, t):
        d = s.do(ten); k = s.tt.setdefault(d['id'], dict(x=0, y=0, z=0, rx=0, ry=0, rz=0, k=1)); w, *a = r.split(None, 1); w = re.sub(r'~[\d.]+$', '', w); a = a[0].strip() if a else ''; mx = re.search(r'~([\d.]+)$', r); T = float(mx[1]) if mx else .7; a = re.sub(r'\s*~[\d.]+$', '', a)
        if w == 'nháy': s.hien(d, t); s.an(d, t + (float(mx[1]) if mx else 1.6), 99999); return
        if w == 'quay': s.khoa(d, k, t, t + T, 'em', ry=math.radians(float(a))); return
        if w == 'bay': x, y, z = [float(i) for i in a.split(',')]; s.khoa(d, k, t, t + T, 'em', x=k['x'] + x, y=k['y'] + y, z=k['z'] + z, rz=k['rz'] - (4.2 if x > 0 else -4.2)); s.tieng('AT138', t, -9); return
        if w == 'rơi': y = float(a or 5); K = d.setdefault('khoa', []); b = dict(k); K += [dict(t=(t + -.5).w(), **{**b, 'y': b['y'] + y}), dict(t=t.w(), **b, e='vao')]; s.an(d, 0, t + -.5); s.c['hu'].append(dict(loai='bui', t=t.w(), dai=.9, o='do:' + d['id'], co=1.0)); s.c['rung'].append(dict(t=t.w(), k=.06, d=.5)); s.tieng('AT139', t, -5); return
        if w in ('mọc', 'rút'): k.setdefault('kz', 1); w == 'mọc' and (k.update(kz=.002), s.hien(d, t)); s.khoa(d, k, t, t + T, 'em', kz=1 if w == 'mọc' else .002); w == 'rút' and s.an(d, t + T, 99999); return
        if w == 'rung': K = d.setdefault('khoa', []); [K.append(dict(t=(t + i * .07).w(), **{**k, 'rz': k['rz'] + (.13 if i % 2 else -.13) * (1 - i / 9), 'x': k['x']}, e='deu')) for i in range(9)]; K.append(dict(t=(t + .7).w(), **k)); return
        if w == 'trôi': x, y, z = [float(i) for i in a.split(',')]; s.khoa(d, k, t, t + T, 'em', x=k['x'] + x, y=k['y'] + y, z=k['z'] + z); return
        if w == 'ẩn': s.an(d, t, 99999); return
        if w == 'hiện': s.hien(d, t); return
        if w == 'vỡ': s.an(d, t, 99999); s.c['hu'].append(dict(loai='no', t=t.w(), dai=.9, o='do:' + d['id'], co=.75, mau=['#f4e8cc', '#dcc59a', '#fff6e2'])); s.tieng('AT158', t, -4); s.c['rung'].append(dict(t=t.w(), k=.05, d=.4)); return
        if w == 'úp': s.con += 1; n = dict(id=f"{s.c['id']}d{s.con}", ten=d['ten'], co=d.get('co', 1), gan=dict(ai=s.vai(a)['id'], khop='dau', cho=[0, .78, 0], xoay=[math.pi, 0, 0]), an=[[0, t.w()]]); s.c['do'].append(n); s.an(d, t, 99999); s.tieng('AL024', t, -4); s.c['rung'].append(dict(t=t.w(), k=.04, d=.4)); return
        if w == 'to': s.khoa(d, k, t, t + T, 'nay', k=float(a)); return
        raise SystemExit(f'cảnh {s.n}: không hiểu lệnh cho đồ "{r}"')
    # giờ ước lượng của một mốc, chỉ để biết việc nào trước việc nào
    def uoc(s, t):
        if isinstance(t, (int, float)): return -1e6 + t
        m = re.match(r'^@([\w-]+?)(\.het|#(\d+)|:([^+\-]+))?([+-][\d.]+)?$', str(t))
        if not m: return -1e6
        x = 0.
        for l in s.dong:
            a = chu_cai(l['chu'])
            if l['id'] == m[1]:
                j = len(a) if m[2] == '.het' else int(m[3]) if m[3] else next((i for i, w in enumerate(a) if m[4] and w == chu_cai(m[4])[0]), 0) if m[4] else 0
                return x + j * .28 + float(m[5] or 0)
            x += len(a) * .28 + .35
        return x
    # thế đã đặt thì giữ tới khi đạo diễn đổi: đang ngồi thì ăn, chỉ, cười vẫn ngồi; đang ngủ, khóc, run… thì máy không chen động tác đoán vào
    def noi_the(s, L):
        ngoi, giu, ra = 0, False, []
        for l in sorted(L, key=lambda l: s.uoc(l['t'] if l.get('trung') is None else l['t'])):
            if l.get('_tu'):
                if ngoi or giu: continue
            elif l.get('_ve'):
                if ngoi: l['dt'] = 'ngồi'; l['ngoi'] = ngoi
                giu = False
            elif l['dt'] == 'ngồi': ngoi = l['ngoi'] = 1 if l.get('ghe') else 2; giu = True
            elif l['dt'] in DUNG_DAY: ngoi = 0; giu = l['dt'] in BEN
            else:
                giu = l['dt'] in BEN
                if ngoi: l['ngoi'] = ngoi
            ra.append(l)
        return ra
    def xong(s):
        for v in s.c['vai']:
            if s.chi_dao: v['lam'] = s.noi_the([l for l in v['lam'] if not (l.get('_tu') and l['dt'] in LON)])
            vat4 = (D.NHOM.get(v['ten']) == 'Con vật' and v['ten'] not in ('Gà', 'Trâu Đồng')) or v['ten'] in RIENG_VAT or v['ten'].startswith('Mèo')
            if vat4: v['the4'] = [dict(t=l['t'], dt=l['dt']) for l in v['lam'] if l['dt'] in ('ngủ', 'ngồi', 'đứng thở') and not l.get('_tu') and l['t'] not in (0, '0')] or None; v['the4'] or v.pop('the4')
            for l in v['lam']: l.pop('_tu', None); l.pop('_ve', None); l.pop('ghe', None)
            if vat4: v['lam'] = [dict(t=0, dt='đứng thở')]  # con vật chưa có khớp tay chân: động tác của người làm nó nhảy dựng lên
        bo = s.co_may - {None}; lam = lambda g: (m := re.match(r'^@(\w+)', str(g['t']))) and m[1]; dau = s.dong[0]['id']
        giu = [g for g in s.c['goc'] if g.get('_tay') or not (lam(g) in bo or (str(g['t']) in ('+0', '0') and (dau in bo or None in s.co_may)))]
        if not any(str(g['t']) in ('+0', '0') for g in giu): f = min(giu, key=lambda g: (int(re.search(r'\d+', lam(g) or 'l0')[0]), float((re.search(r'#(\d+)', str(g['t'])) or [0, 0])[1]))); f['t'] = '+0' if s.n > 1 else 0
        giu = [g for g in giu if g['ai']]; [(g.pop('_tay', None), g.get('khoa') and g.pop('ai')) for g in giu]; s.c['goc'] = giu
def cat_canh(K, vt, cau, q):
    """Cắt cảnh vt-1 làm hai ở đầu câu `cau`; phần sau thành cảnh vt."""
    import copy
    a = K['canh'][vt - 1]; b = copy.deepcopy(a); n = int(cau[1:]); so = lambda x: int(m[1]) if (m := re.match(r'^@l(\d+)', str(x))) else None; b['id'] = a['id'].split('_')[0] + f'_{q}'; b['t'] = f'@{cau}-.2'
    for r, sau in ((a, 0), (b, 1)):
        ok = lambda x: (so(x.get('trung', x.get('t'))) is None) or (so(x.get('trung', x.get('t'))) >= n) == bool(sau)
        for k in ('goc', 'hu', 'rung'): r[k] = [x for x in r.get(k, []) if ok(x)]
        for v in r['vai']:
            for k in ('lam', 'mat', 'nhin', 'di', 'khoa'):
                if k in v: v[k] = [x for x in v[k] if ok(x)]
    K['canh'].insert(vt, b)
def lam(ma):
    K, tong = D.dich(ma); _, ten, ch, C = D.KB.doc(str(G / f'kich-ban/{ma}.txt')); L = {l['id']: l for l in K['loi']}; n = 0; K['chuong'] = []; cu = -1; i = vt = -1; dd = {}; loi = []
    f = G / f'xuong/dao-dien/{ma}.txt'; muc = None
    for l in (doc_dong(f) if f.exists() else []):
        l = l.split('//')[0].strip()
        if not l: continue
        m = re.match(r'^\[([^\]]+)\]$', l)
        if m:
            q = re.match(r'^(\d+)[b-z]\s+"([^"]+)"$', m[1]); khoa_ = int(m[1]) if m[1].isdigit() else (int(q[1]), q[2]) if q else m[1]; muc = dd.setdefault(khoa_, [])
        else: muc.append(l)
    for c in C:
        D_ = []
        for loai, *_ in c['dong']:
            if loai in ('ke', 'thoai'): n += 1; D_.append(L[f'l{n}'])
        if not D_: continue
        i += 1; vt += 1; phan = [(0, dd.get(i + 1, []))]
        for k_, lenh in dd.items():  # [27b "cụm đầu câu"]: từ câu đó cắt sang một cảnh mới, có bối cảnh và chỗ đứng riêng
            if isinstance(k_, tuple) and k_[0] == i + 1:
                w = chu_cai(k_[1]); j = next((j for j, l in enumerate(D_) if chu_cai(l['chu'])[:len(w)] == w), 0)
                if j: phan.append((j, lenh))
                else: loi.append(f'{ma} [{i + 1}] không có câu nào mở đầu bằng "{k_[1]}"')
        phan.sort(key=lambda x: x[0]); D__ = D_
        for q_, (j, _) in enumerate(phan[1:], 1): cat_canh(K, vt + q_, D__[j]['id'], q_)
        for q_, (j, lenh) in enumerate(phan):
            vt += q_ > 0
            D_ = D__[j:phan[q_ + 1][0] if q_ + 1 < len(phan) else None]; S = Canh(K, vt, D_, c); S.n = i + 1
            S.chi_dao = bool(lenh)
            if lenh and 'giữ hiệu ứng' not in lenh: S.c['hu'] = [h for h in S.c['hu'] if not h.get('_tu')]; K['tieng'] = [h for h in K['tieng'] if h.get('_tu') != S.c['id']]
            for l in lenh:
                try:
                    if l == 'giữ hiệu ứng': continue
                    if l.split()[0] in ('vai', 'do'): S.xep(l); continue
                    if l.startswith('bối cảnh '): S.c['boi_canh'], *g_ = [y.strip() for y in l[9:].split('|')]; g_ and S.c.update(gio=g_[0]); continue
                    if l == 'mất ngủ': S.c['quang'] = 1; continue
                    if l.startswith('gio '): S.c['gio'] = l[4:]; continue
                    m = re.match(r'^"([^"]+)"([+-][\d.]+)?\s+(.+)$', l)
                    if not m: raise SystemExit(f'dòng không đọc được: {l}')
                    t, cau = S.moc(m[1] + (m[2] or ''))
                    for x in m[3].split(';'): S.lenh(x, t, cau)
                except (SystemExit, AssertionError, Exception) as e: loi.append(f'{ma} [{i + 1}] {str(e) or repr(e)}   ← {l[:90]}')
            S.xong()
            if S.c.pop('quang', 0): [v.update(quang=1) for v in S.c['vai']]
            if c['chuong'] != cu and q_ == 0:
                cu = c['chuong']; K['chuong'].append(dict(t=S.c['t'], ten=ch[cu - 1] if cu else ten)); S.c['hu'].append(dict(loai='chu', t=(S.dau + .25).w(), dai=2.6, chu=ch[cu - 1], o='man:0,-.66', rong=min(.62, .030 * len(ch[cu - 1]) + .08), vien='#3a1f12', long='#fff3cf', dap=0))
    if loi: raise SystemExit('\n'.join(loi))
    for h in [*K['tieng'], *(h for c in K['canh'] for h in c['hu'])]: h.pop('_tu', None)
    K['nhap'] = '--chot' not in sys.argv; K['dao_dien'] = f.exists()   # --chot: đã xem thử cả phim, cho quay bản đầy đủ
    return K, tong
def muc(ma, ten):
    """Các dòng của một mục chữ ([bìa], [seo]) trong bản đạo diễn."""
    R = []; o = False
    for l in doc_dong(G / f'xuong/dao-dien/{ma}.txt'):
        l = l.split('//')[0].strip() if ten != 'seo' else l.strip(); m = re.match(r'^\[([^\]]+)\]$', l)
        if m: o = m[1] == ten; continue
        if o and l: R.append(l)
    return R
def bia(ma):
    """Ảnh bìa: dựng riêng một cảnh theo mục [bìa], không lấy khung hình phim."""
    L = muc(ma, 'bìa'); dau = next(l for l in L if l.startswith('cảnh ')); bc, gio = [x.strip() for x in dau[5:].split('|')]; chu = next(l for l in L if l.startswith('chữ '))[4:]; giay = float(next((l.split()[1] for l in L if l.startswith('giây ')), 1.2)); phia = next((l.split()[1] for l in L if l.startswith('đặt ')), 'trái')
    c = dict(id='bia', t=0, boi_canh=bc, gio=gio, vai=[], do=[], hu=[], rung=[], goc=[]); K = dict(canh=[c], tieng=[]); S = Canh(K, 0, [dict(id='l0', chu='-')], {}); S.dau = Moc('')
    for l in L:
        if l.split()[0] in ('vai', 'do'): k, r = l.split(None, 1); S.xep(k + ' ' + ' | '.join('+' + x.strip().lstrip('+') for x in r.split('|')))
        elif l[0] == '"':
            m = re.match(r'^"([^"]+)"([+-][\d.]+)?\s+(.+)$', l); t, _ = S.moc(m[1] + (m[2] or '')); [S.lenh(x, t, None) for x in m[3].split(';')]
    for g in c['goc']: g.pop('_tay', None); g['t'] = 0; g.get('khoa') and g.pop('ai'); [k.update(t=0) for k in g.get('khoa', [])[:1]]
    c['goc'] = c['goc'][:1]
    for v in c['vai']:
        for k in ('lam', 'mat', 'nhin'): v[k].sort(key=lambda x: x['trung'] if 'trung' in x else x['t'])
    return dict(id=ma, ten='bia', kho=[1280, 720], fps=30, dai=6, nhap=False, canh=[c], loi=[], tieng=[], nhac=[], moc={}, bia=dict(chu=chu.split('|'), giay=giay, dat=phia))
if __name__ == '__main__':
    a = sys.argv[1:]; ma = a[0]
    if '--bia' in a: p = G / 'production' / ma / 'ra/bia.json'; p.parent.mkdir(parents=True, exist_ok=True); p.write_text(json.dumps(bia(ma), ensure_ascii=False), 'utf8'); print(p); sys.exit()
    ra = Path(a[a.index('--ra') + 1]) if '--ra' in a else G / 'production' / ma; ra.mkdir(parents=True, exist_ok=True); K, t = lam(ma); (ra / 'kich.json').write_text(json.dumps(K, ensure_ascii=False, indent=1), 'utf8'); print(f"{ma}: {len(K['canh'])} cảnh, {len(K['loi'])} câu, {sum(len(c['goc']) for c in K['canh'])} góc máy, {len(K['chuong'])} chương → {ra}/kich.json")
