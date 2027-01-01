"""Dịch kịch bản trong kich-ban/ thành bản dàn cảnh nháp (kich.json): chia cảnh, xếp người và đồ, động tác, góc máy, hiệu ứng, tiếng động, nhạc, mốc theo từng tiếng nói.

  python3 xuong/dich.py S006 --ra production/S006        # ghi production/S006/kich.json
  python3 xuong/dich.py --soat-het                        # dịch thử cả 200 kịch bản trong bộ nhớ, báo chỗ không khớp kho, không ghi gì

Đây là điểm xuất phát cho đạo diễn, không phải phim xong: bản nháp mang dấu "nhap": true và xuong/quay.mjs không quay bản đầy đủ khi dấu này còn.
Chỉ dẫn diễn trong ngoặc đơn được tìm động từ để chọn động tác; chỗ nào máy không hiểu thì liệt kê trong "can_dao_dien" để người sửa.
"""
import sys, re, json, importlib.util, collections
from pathlib import Path
G = Path(__file__).resolve().parents[1]; q = importlib.util.spec_from_file_location('soat', G / 'cong-cu/soat-kich-ban.py'); KB = importlib.util.module_from_spec(q); q.loader.exec_module(KB)
DM = json.loads((G / 'tai-san/danh-muc.json').read_text('utf8')); AM = json.loads((G / 'tai-san/am-theo-video.json').read_text('utf8')); NHOM = {d['ten']: d['nhom'] for d in DM}
DAM = {d['ten'] for d in DM if d['nhom'] == 'Đám đông'}; DT = {d['ten'] for d in DM if d['nhom'] == 'Động tác'}; HU = {d['ten'] for d in DM if d['nhom'] == 'Hiệu ứng hình'}
# động từ trong chỉ dẫn → động tác của kho; xếp cụm dài trước
DONG = [('tung chưởng|đánh một chưởng|xuất chưởng', 'Tung chưởng một tay'), ('đẩy chưởng|hai tay đẩy|xô', 'Đẩy chưởng hai tay'), ('vận công|gồng|căng người', 'Vận công gồng mình'), ('thu công|hạ tay', 'Thu công hạ tay'), ('khinh công|phi thân|bay lên|nhảy lên', 'Phi thân khinh công'), ('đứng tấn', 'Đứng tấn trung bình'), ('ôm quyền|chắp tay|cúi chào|vái', 'Ôm quyền chào'), ('dập đầu|bái sư|lạy', 'Bái sư dập đầu'), ('rút kiếm|rút đao', 'Rút kiếm bên hông'), ('múa kiếm|múa đao|múa', 'Múa kiếm vòng'), ('xoay người|đá', 'Xoay người đá'), ('văng|bắn ra|bay ra|đánh bay|bay vèo', 'Bị chưởng đánh bay'), ('ngất|lăn quay|xỉu', 'Ngất lăn quay'), ('ngồi thiền|tụ khí', 'Ngồi thiền tụ khí'), ('truyền công', 'Truyền công áp tay'), ('điểm huyệt|chọc ngón', 'Điểm huyệt liên hoàn'), ('chống nạnh|cười ha hả|cười lớn|cười to', 'Chống nạnh cười ha hả'), ('cười', 'cười ôm bụng'), ('gãi đầu|gãi cổ|ngơ ngác|nghiêng đầu', 'Gãi đầu ngơ ngác'), ('xoa bụng|đói', 'Xoa bụng đói'), ('né|ngửa người', 'Ngửa người né chưởng'), ('giậm chân|ăn vạ|giãy', 'Giậm chân ăn vạ'), ('khoanh tay|lườm|cau có', 'Khoanh tay lườm'), ('trượt lùi|lùi lại|giật mình', 'ngạc nhiên lùi lại'), ('rón rén|lén', 'rón rén'), ('chạy|đuổi|phóng', 'chạy'), ('đi |bước|dắt', 'đi'), ('ngồi', 'ngồi'), ('ngủ|ngáy|gật gù|lim dim', 'ngủ'), ('chỉ tay|chỉ vào|trỏ', 'chỉ tay'), ('vẫy', 'vẫy tay'), ('khóc|mếu|nước mắt', 'khóc'), ('quỳ', 'quỳ'), ('ăn|nhai|nuốt|húp', 'ăn'), ('viết|ghi|vẽ', 'viết'), ('quét', 'quét nhà'), ('run', 'run sợ'), ('ném|quăng|tung', 'ném và bắt'), ('bê|ôm|cầm|xách|đeo|vác', 'cầm đồ'), ('kéo|đẩy|nhấc|khiêng', 'đẩy và kéo'), ('trèo|leo', 'trèo'), ('vỗ tay', 'vỗ tay'), ('đếm', 'đếm tay'), ('gõ', 'gõ cửa'), ('nhìn|ngó|ngẩng', 'nhìn quanh'), ('lơ lửng|trôi|nổi', 'lơ lửng')]
CAM = {'bình tĩnh': (None, 'cuoi'), 'căng thẳng': ('run sợ', 'so'), 'quyết đoán': ('chỉ tay', 'gan'), 'mệt mỏi': (None, 'ngu'), 'buồn': (None, 'buon'), 'ấm áp': (None, 'ngut'), 'vui': ('cười ôm bụng', 'vui'), 'lạnh lùng': ('Khoanh tay lườm', 'kieu'), 'đe dọa': ('chỉ tay', 'gian'), 'giận dữ': ('Giậm chân ăn vạ', 'gian'), 'sợ hãi': ('run sợ', 'so'), 'lo lắng': ('Gãi đầu ngơ ngác', 'lo'), 'mỉa mai': ('Khoanh tay lườm', 'ranh'), 'bí ẩn': (None, 'ranh'), 'tò mò': ('nhìn quanh', 'ngo'), 'yếu ớt': (None, 'buon'), 'nhiễu lệnh': ('run sợ', 'lac')}
tieng = lambda s: re.findall(r"[\wÀ-ỹ]+", s)
def tim(cau):
    c = ' ' + cau.lower() + ' '
    for mau, dt in DONG:
        for m in mau.split('|'):
            i = re.search(r'(?<![\wÀ-ỹ])' + re.escape(m.strip()) + r'(?![\wÀ-ỹ])', c)
            if i: return dt, m.strip().split()[0], i.start()
    return None
def dich(ma):
    f = G / f'kich-ban/{ma}.txt'; ma, ten, ch, C = KB.doc(str(f)); dai = ma[0] == 'L'; kho = [1920, 1080] if dai else [1080, 1920]; am = AM['theo_video'].get(ma, []); K = dict(id=ma, ten=ten, nhap=True, kho=kho, fps=30, loi=[], moc={}, canh=[], tieng=[], nhac=[], can_dao_dien=[]); truoc = None; n = 0; tong = 0; bu = [k for k in am if k[:2] == 'NH'] or ['NH005']
    for ci, c in enumerate(C):
        ten_canh = f'c{ci + 1}'; nv = list(dict.fromkeys(x for x in c['nv'] if x in KB.NG)); hinh = {next((g for g in ('Tèo', 'Râu Cong', 'Minh chủ', 'Bá Hộ', 'Gà', 'Mèo Mướp', 'Kiếm Lười', 'Trâu Đồng', 'Cu Hỏi', 'Cô Ngại', 'Anh Ba') if x.startswith(g + ' ') and g not in nv), x): x for x in nv}; nv = list(hinh); don = [x for x in nv if x not in DAM]; dam = [x for x in nv if x in DAM]; cho = {}; V = []
        # hàng trước tối đa 4 người, còn lại lùi ra sau; khung dọc đứng sát hơn khung ngang
        hang = don[:3 if not dai else 4]; sau = don[len(hang):]; d = .98 if not dai else 1.35
        for i, x in enumerate(hang): cho[x] = ((i - (len(hang) - 1) / 2) * d, .55 - .18 * (i % 2))
        for i, x in enumerate(sau): cho[x] = ((-1) ** i * (1.0 + .8 * (i // 2)), -1.15 - .25 * (i % 2))
        for i, x in enumerate(dam): cho[x] = ((-1) ** i * (2.6 if not dai else 3.4), -2.3)
        bt = {x: f'{ten_canh}v{i}' for i, x in enumerate(nv)}
        for x in nv: V.append(dict(id=bt[x], ten=hinh[x], goi=x, cho=[round(cho[x][0], 2), 0, round(cho[x][1], 2)], huong=round(-cho[x][0] * (.32 if x not in dam else .22), 2), lam=[dict(t=0, dt='đứng thở')], mat=[], nhin=[], nhinToi=.62, **({'soiNoi': .25} if x in dam else {})))
        Vt = {v['goi']: v for v in V}; canh = dict(id=ten_canh, t=0, boi_canh=c['bc'], gio=c['gio'], vai=V, do=[dict(id=f'd{i}', ten=x, tu_dat=i) for i, x in enumerate(c['do']) if NHOM.get(x) == 'Đồ vật, binh khí'], hu=[], rung=[], goc=[]); dau = None; neo = None; G_ = []; cho_dien = []; cuoi_ai = None
        phia = lambda x: (-1) ** n if abs(cho.get(x, (0, 0))[0]) < .3 else (1 if cho[x][0] < 0 else -1)
        def ai_trong(s):
            return [x for x in nv if re.search(r'(?<![\wÀ-ỹ])' + re.escape(x) + r'(?![\wÀ-ỹ])', s) or (len(x.split()) > 2 and re.search(re.escape(' '.join(x.split()[:2])), s))]
        for loai, ai, cam, s in c['dong']:
            if loai in ('ke', 'thoai'):
                n += 1; i = f'l{n}'; nghi = .32 if truoc else .25
                if dau is None and truoc: nghi = .55
                l = dict(id=i, ai='MC' if loai == 'ke' else ai, chu=s, t=f'@{truoc}.het+{nghi}' if truoc else .35)
                if loai == 'thoai': l.update(cam=cam); (l.update(vai=bt[ai]) if ai in bt else None)
                K['loi'].append(l); truoc = i; neo = i; tong += len(tieng(s))
                if dau is None: dau = i; canh['t'] = f'@{i}-.2' if ci else 0
                for x in cho_dien: dat_dien(x, f'@{i}', Vt, canh)
                cho_dien = []; cau = [y for y in re.split(r'(?<=[.!?…])\s+', s) if y.strip()]; moc = 0; tu_dau = collections.Counter()
                if loai == 'thoai':
                    dt, nm = CAM.get(cam, (None, 'cuoi'))
                    if ai in Vt:
                        v = Vt[ai]; v['mat'].append(dict(t=f'@{i}-.1', nm=nm)); dt and v['lam'].append(dict(t=f'@{i}-.05', dt=dt)); v['lam'].append(dict(t=f'@{i}.het+.15', dt='đứng thở'))
                        for x in nv:
                            if x != ai: Vt[x]['nhin'].append(dict(t=f'@{i}', ai=bt[ai]))
                        hai = [x for x in hang if x != ai and abs(cho[x][0] - cho[ai][0]) < 1.6][:1]; kieu = ['trung', 'can', 'hai', 'can'][n % 4]; G_.append(dict(t=f'@{i}-.12', kieu='trung', tranh=1, ai=[bt[ai], bt[hai[0]]], goc=phia(ai) * 10, le=.95) if kieu == 'hai' and hai else dict(t=f'@{i}-.12', kieu='can' if kieu == 'hai' else kieu, tranh=1, ai=[bt[ai]], goc=phia(ai) * [14, 20][n % 2], le=1.1)); cuoi_ai = ai
                    else: K['can_dao_dien'].append(f'{ten_canh}: "{ai}" nói mà không đứng trong cảnh, đang để ngoài hình'); G_.append(dict(t=f'@{i}-.12', kieu='toan', ai=[bt[x] for x in hang[:2] or nv[:1]]))
                else:
                    ca = [f'@{i}-.12']; k = 0
                    for y in cau[:-1]:
                        k += len(tieng(y)); w = tieng(cau[cau.index(y) + 1]); lan = sum(z.lower() == w[0].lower() for z in tieng(' '.join(cau[:cau.index(y) + 1]))) if w else 1
                        if w and not lan: ca.append(f'@{i}:{w[0]}-.06')
                    ca = ca[:3]
                    for j, t in enumerate(ca):
                        y = cau[min(j, len(cau) - 1)]; A = ai_trong(y) or ([cuoi_ai] if cuoi_ai in nv else []) or hang[:2] or nv[:1]; kieu = 'toan' if j == 0 and i == dau else ['trung', 'day', 'hat', 'lia', 'vong', 'tren'][(n + j) % 6]; G_.append(dict(t=t, kieu=kieu, tranh=1, ai=[bt[x] for x in A[:3]], goc=phia(A[0] if A else '') * [8, 16, 24][(n + j) % 3], le=1.08, **({'ngua': 20} if kieu == 'tren' else {'ngua': -6} if kieu == 'hat' else {}))); r = tim(y)
                        if r and A and A[0] not in DAM: Vt[A[0]]['lam'] += [dict(t=t, dt=r[0], _tu=1, **({'giu': True} if r[0] in ('Tung chưởng một tay', 'Đẩy chưởng hai tay', 'Bị chưởng đánh bay', 'Ngất lăn quay', 'Rút kiếm bên hông', 'Thu công hạ tay') else {})), dict(t=f'@{i}.het', dt='đứng thở')]; cuoi_ai = A[0]
                        elif A and A[0] not in DAM and len(tieng(y)) > 5: Vt[A[0]]['lam'] += [dict(t=t + '+.3' if not re.search(r'[+-]\.?\d+$', t) else t, dt=['nhìn quanh', 'gật và lắc đầu', 'Gãi đầu ngơ ngác'][(n + j) % 3]), dict(t=f'@{i}.het', dt='đứng thở')]
                    for t_, a_ in zip(ca, cau):
                        for x in dam: Vt[x].setdefault('soi', [dict(t=0, k=.25)]).append(dict(t=t_, k=.7 if '!' in a_ else .3))
            elif loai == 'dien':
                A = ai_trong(s) or hang[:1]; r = tim(s)
                if not r: K['can_dao_dien'].append(f'{ten_canh}: "{s}"')
                (cho_dien.append((A, r)) if r and A else None)
                if r and A and neo: dat_dien((A, r), f'@{neo}.het', Vt, canh); cho_dien = []
            elif loai == 'chu':
                t = f'@{neo}.het+.02' if neo else .1; canh['hu'] += [dict(loai='chu', t=t, dai=.95, chu=s, o='man:0,.50', rong=min(.8, .16 * len(s) + .12))]; canh['rung'].append(dict(t=t, k=.05, d=.4)); K['tieng'].append(dict(ma='AT163', t=t, db=-4))
                if neo: K['loi'][-1].setdefault('nghi_sau', 0); K['loi'][-1]['nghi_sau'] += .75
        if dau is None: continue
        for x in cho_dien: dat_dien(x, f'@{dau}', Vt, canh)
        giua = K['loi'][-1]['id']
        for hi, h in enumerate(c['hu']):
            if h in DT: a = (hang or nv)[:1]; a and Vt[a[0]]['lam'].append(dict(t=f'@{giua}', dt=h, giu=True))
            elif h in HU: a = (hang or nv)[:1]; canh['hu'].append(dict(loai='kho:' + h, t=f'@{giua}' if hi == 0 else f'@{giua}+{.8 * hi:.1f}', dai=2.4, o=[0, 0, -.35], co=.9, _tu=ten_canh)); [K['tieng'].append(dict(ma=k, t=f'@{giua}', db=-6, dai=2.5, ra=.5, _tu=ten_canh)) for k in AM['am_hieu_ung'].get(h, [])[:1]]
        # hàng khóa của từng người phải đúng thứ tự trong phim; lap.mjs xếp lại theo giây thật
        canh['goc'] = [dict(G_[0], t='+0')] + G_[1:] if ci else [dict(G_[0], t=0)] + G_[1:]; nen = AM['nen'].get(c['bc'])
        if nen: K['tieng'].append(dict(ma=nen, t=canh['t'], dai=f'@{giua}.het+.3', db=-15, lap=True, vao=.4, ra=.5))
        K['canh'].append(canh)
    for l, m in zip(K['loi'], K['loi'][1:]):
        if l.get('nghi_sau'): m['t'] = f"@{l['id']}.het+{.3 + l.pop('nghi_sau'):.2f}"
    K['loi'][-1].pop('nghi_sau', None); cta = K['loi'][-1]; w = 'Đăng' if 'Đăng ký' in cta['chu'] else 'đăng'; K['canh'][-1]['hu'].append(dict(loai='cta', t=f"@{cta['id']}:{w}", dai=8, o='man:0,-.50', rong=.78 if not dai else .34)); K['dai'] = f"@{cta['id']}.het+.8"
    doan = max(1, len(K['canh']) // (1 if not dai else 8)); kieu = [bu[0], 'AT127', 'NH114', 'NH005', 'NH116', 'AT136']; moc = [K['canh'][i]['t'] for i in range(0, len(K['canh']), max(2, doan if dai else 3))]
    for i, t in enumerate(moc): K['nhac'].append(dict(ma=kieu[i % len(kieu)], t=t, den_t=moc[i + 1] if i + 1 < len(moc) else K['dai'], db=0, vao=.3, ra=.5))
    return K, tong
def dat_dien(x, t, Vt, canh):
    A, r = x
    for a in A[:3]:
        if a in DAM: continue
        Vt[a]['lam'] += [dict(t=t + '+.05' if '+' not in t and '-' not in t else t, dt=r[0], **({'giu': True} if r[0] in ('Bị chưởng đánh bay', 'Ngất lăn quay', 'Tung chưởng một tay', 'Đẩy chưởng hai tay', 'Rút kiếm bên hông') else {}))]
if __name__ == '__main__':
    a = sys.argv[1:]
    if '--soat-het' in a:
        M = sorted(p.stem for p in (G / 'kich-ban').glob('[SL]*.txt')); loi = []; can = 0; goc = canh = lam = 0
        for m in M:
            try: K, t = dich(m); can += len(K['can_dao_dien']); canh += len(K['canh']); goc += sum(len(c['goc']) for c in K['canh']); lam += sum(len(v['lam']) for c in K['canh'] for v in c['vai'])
            except Exception as e: loi.append((m, repr(e)[:160]))
        print(f'{len(M)} kịch bản: dịch được {len(M) - len(loi)}, {canh} cảnh, {goc} góc máy, {lam} lượt động tác, {can} chỗ cần đạo diễn xem lại'); [print(' -', *x) for x in loi]; sys.exit(bool(loi))
    ma = a[0]; ra = Path(a[a.index('--ra') + 1]) if '--ra' in a else G / 'ra' / ma; ra.mkdir(parents=True, exist_ok=True); K, t = dich(ma); (ra / 'kich.json').write_text(json.dumps(K, ensure_ascii=False, indent=1), 'utf8'); print(f"{ma}: {len(K['canh'])} cảnh, {len(K['loi'])} câu, {t} tiếng → {ra}/kich.json; {len(K['can_dao_dien'])} chỗ cần đạo diễn")
