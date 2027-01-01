"""Bản đạo diễn: lời chỉ đạo ngắn trong xuong/dao-dien/<mã>.txt phủ lên bản dàn cảnh máy dịch, ra production/<mã>/kich.json để quay.

  python3 xuong/dao_dien.py L01 --ra production/L01

Cách viết (mỗi dòng một việc, các lệnh cách nhau bằng dấu ;):
  [6]                                   cảnh thứ sáu của kịch bản
  vai Tèo -1.2,.6 | +Ông Quạt 2,-.5     xếp chỗ x,z (x âm là bên trái khung hình, z dương là gần máy); dấu + thêm người, dấu - bỏ người
  do +Chum nước .9,1 *1.2 #chum | -Cốc nước      thêm, bỏ đồ; *cỡ; #tên gọi; "Tèo.tayP" thay cho x,z là cầm trên tay
  "nhắm mắt uống" Tèo:ăn ; máy can Tèo           lúc lời đọc tới cụm này thì làm gì; ">cụm" là lúc dứt câu có cụm đó; "^" đầu cảnh; "!TÙM" lúc chữ hiện; thêm +.5 để trễ
Lệnh cho người:  Tên:<động tác>[~giây]  mặt <nét>  nhìn <ai|trái|phải|lên|xuống|máy>  đi x,z  chạy x,z  vào trái|phải  ra trái|phải  ẩn  hiện  văng trái|phải|lên|sau
                 chưởng <ai|#đồ>  khinh công  rơi  lên <mét>  to <lần>  quay <độ|ai>
Lệnh cho đồ:     #tên:bay dx,dy,dz[~giây]  rơi <mét>  rung  ẩn  hiện  vỡ  úp <ai>  to <lần>
Cảnh:            kho <hiệu ứng> [@ai|#đồ|x,y,z] [*cỡ] [~giây]   nổ|bụi|gió|sao|lửa|hào quang @ai [*cỡ]   chữ <chữ>   tiếng <mã> [db]   rung [mạnh]   đám <0..1>
Máy:             máy <toan|trung|can|dacta|hat|tren|vong|day|lui|cau|lia|quavai> ai,ai,#đồ [goc=..] [xa=..] [le=..] [ngua=..]     câu nào có lệnh máy thì bỏ góc máy tự động của câu đó
"""
import sys, re, json, math
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent)); import dich as D
G = D.G; TAT = {'đánh bay': 'Bị chưởng đánh bay', 'ngất': 'Ngất lăn quay', 'gồng': 'Vận công gồng mình', 'cười': 'cười ôm bụng', 'cười to': 'Chống nạnh cười ha hả', 'gãi đầu': 'Gãi đầu ngơ ngác', 'khoanh tay': 'Khoanh tay lườm', 'giật mình': 'ngạc nhiên lùi lại', 'giậm chân': 'Giậm chân ăn vạ', 'chào': 'Ôm quyền chào', 'thiền': 'Ngồi thiền tụ khí', 'xoa bụng': 'Xoa bụng đói', 'né': 'Ngửa người né chưởng', 'đá': 'Xoay người đá', 'múa kiếm': 'Múa kiếm vòng', 'rút kiếm': 'Rút kiếm bên hông', 'lắc đầu': 'gật và lắc đầu', 'gật đầu': 'gật và lắc đầu', 'chỉ': 'chỉ tay', 'run': 'run sợ', 'nhìn quanh': 'nhìn quanh', 'ném': 'ném và bắt', 'kéo': 'đẩy và kéo', 'đẩy': 'đẩy và kéo', 'đứng': 'đứng thở', 'vẫy': 'vẫy tay', 'hát': 'múa hát', 'nói': 'nói chuyện', 'phất tay': 'Phất tay áo quay đi', 'tấn': 'Đứng tấn trung bình', 'lùi': 'Trượt lùi vì nội công', 'điểm huyệt': 'Điểm huyệt liên hoàn', 'truyền công': 'Truyền công áp tay', 'bái sư': 'Bái sư dập đầu', 'quét': 'quét nhà', 'bế': 'bế em bé', 'thu công': 'Thu công hạ tay', 'trống': 'đánh trống', 'ru': 'bế em bé', 'cúi': 'cúi chào', 'gõ': 'gõ cửa', 'đếm': 'đếm tay', 'lơ lửng': 'lơ lửng'}
GIU = {'Tung chưởng một tay', 'Đẩy chưởng hai tay', 'Bị chưởng đánh bay', 'Ngất lăn quay', 'Rút kiếm bên hông', 'Thu công hạ tay', 'ngã', 'Xoay người đá'}
NM = {'vui', 'cuoi', 'buon', 'gian', 'gan', 'ngo', 'ngu', 'nham', 'ngut', 'ranh', 'so', 'het', 'liec', 'lac', 'lo', 'kieu', 'hoe'}
KHOP = {'tayP': 'banP', 'tayT': 'banT', 'dau': 'dau', 'than': 'than', 'lung': 'than'}
chu_cai = lambda s: [x.lower() for x in re.findall(r'[\wÀ-ỹ]+', s)]
class Moc:
    def __init__(s, goc, lech=0): s.goc, s.lech = goc, lech
    def __add__(s, x): return Moc(s.goc, s.lech + x)
    def w(s): return round(s.lech, 3) if not s.goc else s.goc + (f'{s.lech:+.3f}' if abs(s.lech) > 1e-4 else '')
def tach_moc(t):
    if isinstance(t, (int, float)): return Moc('', float(t))
    m = re.match(r'^(@[\w-]+(?:\.het|#\d+|:[^+\-]+)?)([+-][\d.]+)?$', t); return Moc(m[1], float(m[2] or 0))
class Canh:
    def __init__(s, K, i, dong, nen):
        s.K, s.c, s.dong, s.nen = K, K['canh'][i], dong, nen; s.n = i + 1; s.dau = tach_moc(s.c['t']); s.V = {v['ten']: v for v in s.c['vai']}; s.D = {}; s.tt = {}; s.co_may = set(); s.sua = []
        for d in s.c['do']: s.D[d['ten']] = d
        s.con = 0; s.doc = 0
    def vai(s, ten):
        if ten in s.V: return s.V[ten]
        q = [v for k, v in s.V.items() if k.lower() == ten.lower() or k.lower().endswith(ten.lower()) or k.lower().startswith(ten.lower())]
        if len(q) == 1: return q[0]
        raise SystemExit(f'cảnh {s.n}: không có người "{ten}"; có {list(s.V)}')
    def st(s, v):
        if v['id'] not in s.tt: s.tt[v['id']] = dict(x=v['cho'][0], z=v['cho'][2], h=v.get('huong', 0), k=dict(x=0, y=0, z=0, ry=0, rx=0, rz=0, sx=1, sy=1))
        return s.tt[v['id']]
    def khoa(s, o, tt, t0, t1, e='em', **moi):
        K = o.setdefault('khoa', []); cu = dict(tt); tt.update(moi); K.append(dict(t=t0.w(), **{a: round(b, 3) for a, b in cu.items()}, e='deu')); K.append(dict(t=t1.w(), **{a: round(b, 3) for a, b in tt.items()}, e=e))
    def an(s, o, tu, den): o.setdefault('an', []).append([tu.w() if isinstance(tu, Moc) else tu, den.w() if isinstance(den, Moc) else den])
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
            dau = p[0] if p[0] in '+-' and not re.match(r'^-?[\d.]', p) else ''; p = p[1:] if dau else p
            m = re.match(r'^(.*?)(?:\s+(-?[\d.]+,-?[\d.]+(?:,-?[\d.]+)?|[^\s*#]+\.(?:tayP|tayT|dau|than|lung)))?(?:\s*\*([\d.]+))?(?:\s*@(-?[\d.]+))?(?:\s*#(\w+))?$', p.strip()); ten, o, co, quay, goi = m[1].strip(), m[2], m[3], m[4], m[5]
            if kieu == 'vai':
                if dau == '-': v = s.vai(ten); s.c['vai'].remove(v); del s.V[v['ten']]; s.c['goc'] = [dict(g, ai=[a for a in g['ai'] if a != v['id']]) for g in s.c['goc']]; continue
                if dau == '+' and ten not in s.V:
                    if ten not in D.KB.NG: raise SystemExit(f'cảnh {s.n}: kho không có người "{ten}"')
                    s.con += 1; v = dict(id=f"{s.c['id']}t{s.con}", ten=ten, cho=[0, 0, 0], huong=0, lam=[dict(t=0, dt='đứng thở')], mat=[], nhin=[], **({'soiNoi': .25} if ten in D.DAM else {})); s.c['vai'].append(v); s.V[ten] = v
                v = s.vai(ten)
                if o: q = [float(x) for x in o.split(',')]; v['cho'] = [q[0], q[2] if len(q) > 2 else 0, q[1]]; v['huong'] = round(-q[0] * .2, 2)
                if co: v['co'] = float(co)
                if quay: v['huong'] = round(math.radians(float(quay)), 2)
            else:
                if dau == '-':
                    d = s.do(ten); s.c['do'] = [x for x in s.c['do'] if x is not d]; continue
                if dau == '+' or ten not in s.D:
                    if D.NHOM.get(ten) != 'Đồ vật, binh khí': raise SystemExit(f'cảnh {s.n}: kho không có đồ "{ten}"')
                    s.con += 1; d = dict(id=f"{s.c['id']}d{s.con}", ten=ten, cho=[0, 0, 0]); s.c['do'].append(d); s.D.setdefault(ten, d)
                else: d = s.D[ten]
                if goi: s.D[goi] = d
                if o and o[0] not in '-.0123456789': a, b = o.rsplit('.', 1); d.pop('tu_dat', None); d.pop('cho', None); d['gan'] = dict(ai=s.vai(a)['id'], khop=KHOP[b], cho={'dau': [0, .50, 0], 'than': [0, .1, .24], 'lung': [0, .1, -.30]}.get(b, [0, -.08, .10]))
                elif o: q = [float(x) for x in o.split(',')]; d.pop('tu_dat', None); d['cho'] = [q[0], q[2] if len(q) > 2 else 0, q[1]]
                if co: d['co'] = float(co)
                if quay: d['huong'] = round(math.radians(float(quay)), 2)
    def lenh(s, x, t, cau):
        x = x.strip(); m = re.match(r'^(#\w+|[^:]+?):\s*(.+)$', x)
        if m and m[1].split()[0] not in ('kho', 'máy', 'tiếng', 'chữ'): return s.lenh_do(m[1][1:], m[2], t) if m[1][0] == '#' else [s.lenh_nguoi(s.vai(a.strip()), m[2], t) for a in m[1].split(',')]
        w, *r = x.split(None, 1); r = r[0] if r else ''; co = re.search(r'\*([\d.]+)', r); dai = re.search(r'~([\d.]+)', r); db = re.search(r'\s(-\d+)$', r); o = re.search(r'@(\S+(?: [A-ZĐÀ-Ỹ]\S*)*)', r); ten = re.split(r'\s*[@*~]', r)[0].strip(); co = float(co[1]) if co else None; dai = float(dai[1]) if dai else None
        if w == 'máy':
            k, *q = r.split(None, 1); q = q[0] if q else ''; th = dict(re.findall(r'(\w+)=(-?[\d.]+)', q)); ai = [a.strip() for a in re.sub(r'\w+=\S+', '', q).split(',') if a.strip()]
            g = dict(t=(t + -.06).w(), kieu=k, ai=[s.diem(a) if a[0] == '#' else s.vai(a)['id'] for a in ai] or [s.c['vai'][0]['id']], **{a: float(b) for a, b in th.items()}, _tay=1); s.co_may.add(cau); s.c['goc'].append(g); return
        if w == 'kho':
            if ten not in D.HU: raise SystemExit(f'cảnh {s.n}: kho không có hiệu ứng "{ten}"')
            vt = s.diem(o[1], 'chan') if o else [0, 0, -.35]; s.c['hu'].append(dict(loai='kho:' + ten, t=t.w(), dai=dai or 2.2, o=vt, co=co or .9)); [s.tieng(a, t, -7, dai=2.4, ra=.5) for a in D.AM['am_hieu_ung'].get(ten, [])[:1]]; return
        if w in ('nổ', 'bụi', 'gió', 'sao', 'lửa', 'hào'):
            if w == 'hào': ten = ten.replace('quang', '').strip()
            l = dict(nổ='no', bụi='bui', gió='gio', sao='sao', lửa='lua', hào='haoquang')[w]; a = (o[1] if o else ten); s.c['hu'].append(dict(loai=l, t=t.w(), dai=dai or dict(no=.9, bui=.9, gio=1.2, sao=1.6, lua=1.4, haoquang=1.8)[l], o=s.diem(a, dict(sao='dau', bui='chan', haoquang='nguc').get(l, 'nguc')), **({'co': co} if co else {})))
            if l == 'no': s.tieng('AL003', t, -5); s.c['rung'].append(dict(t=t.w(), k=.06, d=.5))
            if l == 'bui': s.tieng('AT085', t, -10, dai=1.2, ra=.4)
            return
        if w == 'chữ': s.c['hu'].append(dict(loai='chu', t=t.w(), dai=dai or 1.1, chu=ten, o='man:0,.52', rong=min(.7, .055 * len(ten) + .12))); return
        if w == 'tiếng': s.tieng(r.split()[0], t, int(db[1]) if db else -5, dai=dai or 3, ra=.4); return
        if w == 'rung': s.c['rung'].append(dict(t=t.w(), k=float(r or .07), d=.6)); return
        if w == 'đám':
            for v in s.c['vai']:
                if v['ten'] in D.DAM: v.setdefault('soi', [dict(t=0, k=.25)]).append(dict(t=t.w(), k=float(r)))
            return
        raise SystemExit(f'cảnh {s.n}: không hiểu lệnh "{x}"')
    def lenh_nguoi(s, v, r, t):
        q = s.st(v); k = q['k']; w, *a = r.split(None, 1); a = a[0].strip() if a else ''; lam = lambda dt, t0=t, **o: v['lam'].append(dict(t=t0.w(), dt=dt, **({'giu': True} if dt in GIU and 'trung' not in o else {}), **o)); mx = re.search(r'~([\d.]+)$', r); dai = float(mx[1]) if mx else None; r0 = re.sub(r'~[\d.]+$', '', r).strip(); a = re.sub(r'~[\d.]+$', '', a).strip(); ben = {'trái': -1, 'phải': 1}.get(a, 1)
        if w == 'mặt': assert a in NM, f'cảnh {s.n}: nét mặt lạ {a}'; v['mat'].append(dict(t=t.w(), nm=a)); return
        if w == 'nhìn': x, z = q['x'] + k['x'], q['z'] + k['z']; y = 1.1; v['nhin'].append(dict(t=t.w(), **(dict(diem=dict(trái=[x - 4, y, z + 1.5], phải=[x + 4, y, z + 1.5], lên=[x, y + 4, z + 2.5], xuống=[x, 0, z + .9], máy=[x * .4, y, z + 5])[a]) if a in ('trái', 'phải', 'lên', 'xuống', 'máy') else dict(diem=[*[s.vi_tri(a)[0]], .6, s.vi_tri(a)[1]]) if a[0] == '#' else dict(ai=s.vai(a)['id'])))); return
        if w in ('đi', 'chạy', 'rón') and re.match(r'^(rén )?-?[\d.]+,', a): x, z = [float(y) for y in a.replace('rén ', '').split(',')[:2]]; h = round(-x * .2, 2); v.setdefault('di', []).append(dict(t=t.w(), den=[x, z], kieu='rón rén' if w == 'rón' else w, huong=h, **({'trong': dai} if dai else {}))); lam('đứng thở'); q.update(x=x, z=z, h=h); return
        if w == 'vào': x, _, z = v['cho']; L = 5.6; v['cho'] = [x + ben * L, 0, z]; s.an(v, 0, t); v.setdefault('di', []).append(dict(t=t.w(), den=[x, z], kieu='chạy', huong=v.get('huong', 0), **({'trong': dai} if dai else {}))); return
        if w == 'ra': x = q['x'] + ben * 6.5; v.setdefault('di', []).append(dict(t=t.w(), den=[x, q['z']], kieu='chạy', **({'trong': dai} if dai else {}))); lam('đứng thở'); s.an(v, t + 2.9, 99999); return
        if w == 'ẩn': s.an(v, t, 99999); return
        if w == 'hiện': s.an(v, 0, t); return
        if w == 'văng':
            dx, dy, dz = {'trái': (-7, 2.4, -1.5), 'phải': (7, 2.4, -1.5), 'lên': (.8, 8, -2), 'sau': (1.5, 3.4, -11)}.get(a, (7, 2.4, -1.5)); T = dai or 1.0; lam('Bị chưởng đánh bay', t); v['mat'].append(dict(t=t.w(), nm='het')); s.khoa(v, k, t, t + T * .45, 'ra', x=k['x'] + dx * .5, y=k['y'] + dy, z=k['z'] + dz * .5, rz=k['rz'] - 2.6 * (1 if dx > 0 else -1)); v['khoa'].append(dict(v['khoa'][-1], t=(t + T).w(), x=round(k['x'] + dx * .55, 3), y=round(dy * (1.25 if a in ('lên', 'sau') else .35), 3), z=round(k['z'] + dz * .5, 3), rz=round(k['rz'] * 2.2, 3), e='deu')); k.update({n: v['khoa'][-1][n] for n in ('x', 'y', 'z', 'rz')}); s.an(v, t + T, 99999); s.c['hu'].append(dict(loai='vet', t=t.w(), dai=T, o=v['id'] + '.nguc', mau=['#f4e8cc', '#ffd23e'])); s.tieng('AT138', t, -5); return
        if w == 'chưởng':
            x, z = s.vi_tri(a); dx, dz = x - q['x'] - k['x'], z - q['z'] - k['z']; g = math.atan2(dx, dz) - q['h']; g = (g + math.pi) % (2 * math.pi) - math.pi; cu = k['ry']; s.khoa(v, k, t + -1.15, t + -.7, ry=g); v['lam'].append(dict(t=(t + -1.16).w(), trung=t.w(), dt='Tung chưởng một tay')); s.khoa(v, k, t + 1.0, t + 1.5, ry=cu); lam('đứng thở', t + 1.15); b = s.diem(a); tay = v['id'] + '.tay'
            s.c['hu'] += [dict(loai='tuluc', t=(t + -.72).w(), dai=.72, o=tay, co=.26), dict(loai='chuong', t=t.w(), dai=.62, a=tay, b=b, co=.17), dict(loai='no', t=(t + .2).w(), dai=.9, o=b, co=.8)]; s.c['rung'].append(dict(t=(t + .2).w(), k=.07, d=.5)); s.tieng('AL001', t + -.75, -8, dai=.8, ra=.1); s.tieng('AL002', t, -4); s.tieng('AL003', t + .2, -4); return
        if r0 == 'khinh công': lam('Phi thân khinh công', t + -.5, trung=(t + .1).w()); s.khoa(v, k, t, t + .75, 'vao', y=k['y'] + 7.5, x=k['x'] + .6); s.an(v, t + .75, 99999); s.c['hu'].append(dict(loai='vet', t=t.w(), dai=.75, o=v['id'] + '.nguc', mau=['#eaf6ff', '#bfe3ff'])); s.tieng('AL012', t, -4); return
        if w == 'rơi': s.an(v, 0, t + -.45); K = v.setdefault('khoa', []); K += [dict(t=(t + -.45).w(), x=0, y=6, z=0, ry=0, rx=0, rz=0, sx=1, sy=1), dict(t=t.w(), x=0, y=0, z=0, ry=0, rx=0, rz=0, sx=1.12, sy=.82, e='vao'), dict(t=(t + .22).w(), x=0, y=0, z=0, ry=0, rx=0, rz=0, sx=1, sy=1)]; s.c['hu'].append(dict(loai='bui', t=t.w(), dai=.9, o=v['id'] + '.chan', co=1.0)); s.c['rung'].append(dict(t=t.w(), k=.06, d=.5)); s.tieng('AT139', t, -4); return
        if w == 'lên': s.khoa(v, k, t, t + (dai or .6), y=float(a)); return
        if w == 'to': z = float(a); s.khoa(v, k, t, t + (dai or .5), 'nay', sx=z, sy=z); return
        if w == 'quay':
            g = math.radians(float(a)) if re.match(r'^-?[\d.]+$', a) else math.atan2(s.vi_tri(a)[0] - q['x'] - k['x'], s.vi_tri(a)[1] - q['z'] - k['z']) - q['h']; s.khoa(v, k, t, t + (dai or .4), ry=(g + math.pi) % (2 * math.pi) - math.pi); return
        dt = TAT.get(r0, r0)
        if dt not in D.DT: raise SystemExit(f'cảnh {s.n}: kho không có động tác "{r0}"')
        lam(dt); dai and v['lam'].append(dict(t=(t + dai).w(), dt='đứng thở'))
    def lenh_do(s, ten, r, t):
        d = s.do(ten); k = s.tt.setdefault(d['id'], dict(x=0, y=0, z=0, rx=0, ry=0, rz=0, k=1)); w, *a = r.split(None, 1); a = a[0].strip() if a else ''; mx = re.search(r'~([\d.]+)$', r); T = float(mx[1]) if mx else .7; a = re.sub(r'\s*~[\d.]+$', '', a)
        if w == 'bay': x, y, z = [float(i) for i in a.split(',')]; s.khoa(d, k, t, t + T, 'em', x=k['x'] + x, y=k['y'] + y, z=k['z'] + z, rz=k['rz'] - (4.2 if x > 0 else -4.2)); s.tieng('AT138', t, -9); return
        if w == 'rơi': y = float(a or 5); K = d.setdefault('khoa', []); b = dict(k); K += [dict(t=(t + -.5).w(), **{**b, 'y': b['y'] + y}), dict(t=t.w(), **b, e='vao')]; s.an(d, 0, t + -.5); s.c['hu'].append(dict(loai='bui', t=t.w(), dai=.9, o='do:' + d['id'], co=1.0)); s.c['rung'].append(dict(t=t.w(), k=.06, d=.5)); s.tieng('AT139', t, -5); return
        if w == 'rung': K = d.setdefault('khoa', []); [K.append(dict(t=(t + i * .07).w(), **{**k, 'rz': k['rz'] + (.13 if i % 2 else -.13) * (1 - i / 9), 'x': k['x']}, e='deu')) for i in range(9)]; K.append(dict(t=(t + .7).w(), **k)); return
        if w == 'ẩn': s.an(d, t, 99999); return
        if w == 'hiện': s.an(d, 0, t); return
        if w == 'vỡ': s.an(d, t, 99999); s.c['hu'].append(dict(loai='no', t=t.w(), dai=.9, o='do:' + d['id'], co=.75, mau=['#f4e8cc', '#dcc59a', '#fff6e2'])); s.tieng('AT158', t, -4); s.c['rung'].append(dict(t=t.w(), k=.05, d=.4)); return
        if w == 'úp': s.con += 1; n = dict(id=f"{s.c['id']}d{s.con}", ten=d['ten'], co=d.get('co', 1), gan=dict(ai=s.vai(a)['id'], khop='dau', cho=[0, .78, 0], xoay=[math.pi, 0, 0]), an=[[0, t.w()]]); s.c['do'].append(n); s.an(d, t, 99999); s.tieng('AL024', t, -4); s.c['rung'].append(dict(t=t.w(), k=.04, d=.4)); return
        if w == 'to': s.khoa(d, k, t, t + T, 'nay', k=float(a)); return
        raise SystemExit(f'cảnh {s.n}: không hiểu lệnh cho đồ "{r}"')
    def xong(s):
        bo = s.co_may - {None}; lam = lambda g: (m := re.match(r'^@([\w-]+)', str(g['t']))) and m[1]; dau = s.dong[0]['id']
        giu = [g for g in s.c['goc'] if g.get('_tay') or not (lam(g) in bo or (str(g['t']) in ('+0', '0') and (dau in bo or None in s.co_may)))]
        if not any(str(g['t']) in ('+0', '0') for g in giu): f = min(giu, key=lambda g: (int(re.search(r'\d+', lam(g) or 'l0')[0]), float((re.search(r'#(\d+)', str(g['t'])) or [0, 0])[1]))); f['t'] = '+0' if s.n > 1 else 0
        giu = [g for g in giu if g['ai']]; [g.pop('_tay', None) for g in giu]; s.c['goc'] = giu
def lam(ma):
    K, tong = D.dich(ma); _, ten, ch, C = D.KB.doc(str(G / f'kich-ban/{ma}.txt')); L = {l['id']: l for l in K['loi']}; n = 0; K['chuong'] = []; cu = -1; i = -1; dd = {}
    f = G / f'xuong/dao-dien/{ma}.txt'; muc = None
    for l in (f.read_text('utf8').splitlines() if f.exists() else []):
        l = l.split('//')[0].strip()
        if not l: continue
        m = re.match(r'^\[(\d+)\]$', l)
        if m: muc = dd.setdefault(int(m[1]), [])
        else: muc.append(l)
    for c in C:
        D_ = []
        for loai, *_ in c['dong']:
            if loai in ('ke', 'thoai'): n += 1; D_.append(L[f'l{n}'])
        if not D_: continue
        i += 1; S = Canh(K, i, D_, c)
        for l in dd.get(i + 1, []):
            try:
                if l.split()[0] in ('vai', 'do'): S.xep(l); continue
                if l.startswith('gio '): S.c['gio'] = l[4:]; continue
                m = re.match(r'^"([^"]+)"([+-][\d.]+)?\s+(.+)$', l)
                if not m: raise SystemExit(f'dòng không đọc được: {l}')
                t, cau = S.moc(m[1] + (m[2] or ''))
                for x in m[3].split(';'): S.lenh(x, t, cau)
            except (SystemExit, AssertionError, Exception) as e: raise SystemExit(f'{ma} [{i + 1}] "{l}": {e}')
        S.xong()
        if c['chuong'] != cu:
            cu = c['chuong']; K['chuong'].append(dict(t=S.c['t'], ten=ch[cu - 1] if cu else ten)); S.c['hu'].append(dict(loai='chu', t=(S.dau + .25).w(), dai=2.6, chu=ch[cu - 1], o='man:0,-.66', rong=min(.62, .030 * len(ch[cu - 1]) + .08), vien='#3a1f12', long='#fff3cf', dap=0))
    K['nhap'] = True; K['dao_dien'] = f.exists(); return K, tong
if __name__ == '__main__':
    a = sys.argv[1:]; ma = a[0]; ra = Path(a[a.index('--ra') + 1]) if '--ra' in a else G / 'production' / ma; ra.mkdir(parents=True, exist_ok=True); K, t = lam(ma); (ra / 'kich.json').write_text(json.dumps(K, ensure_ascii=False, indent=1), 'utf8'); print(f"{ma}: {len(K['canh'])} cảnh, {len(K['loi'])} câu, {sum(len(c['goc']) for c in K['canh'])} góc máy, {len(K['chuong'])} chương → {ra}/kich.json")
