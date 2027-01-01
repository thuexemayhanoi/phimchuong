"""Tách và soát kịch bản Làng Chưởng.
  python3 cong-cu/soat-kich-ban.py tach <tệp gộp>...   # tệp gộp có dòng '=== S002' trước mỗi kịch bản, tách vào kich-ban/
  python3 cong-cu/soat-kich-ban.py [S002 L01 ...]      # soát; không ghi mã là soát hết. Thêm --ngan chỉ in bài có lỗi
Khuôn: xem kich-ban/README.md. Ra thêm kich-ban/thieu.json: món nào có trong kịch bản mà kho chưa có, dùng ở bài nào."""
import json,re,sys,os,glob,collections
GOC=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'));KB=GOC+'/kich-ban'
D=json.load(open(GOC+'/tai-san/danh-muc.json'));nhom=lambda *k:{q['ten'] for q in D if q['nhom'] in k}
NG=nhom('Nhân vật','Con vật','Đám đông','Biến thể nhân vật');BC=nhom('Bối cảnh');DO=nhom('Đồ vật, binh khí');HU=nhom('Hiệu ứng hình','Động tác')
CX=set(json.load(open(GOC+'/tai-san/giong-doc/giong.json'))['cam_xuc']);TEN={}
for f in('s1','s2','s3','l'):
    for l in open(f'{GOC}/matrix/du-lieu/{f}.txt',encoding='utf8'):
        p=l.split('|')
        if len(p)>2: TEN[p[0]]=p[1]
SO='không một hai ba bốn năm sáu bảy tám chín'.split()
def tieng(s):
    n=0
    for w in re.findall(r"[\wÀ-ỹ]+",s): n+=len(w) if w.isdigit() else 1
    return n
def doc(f):
    L=[l.rstrip() for l in open(f,encoding='utf8')];ma,ten=[x.strip() for x in L[0].split('|',1)];C=[];ch=[]
    for i,l in enumerate(L[1:],2):
        if not l.strip(): continue
        if l.startswith('## '):
            p=[x.strip() for x in l[3:].split('|')]+['']*4;q=[x.strip() for x in p[0].split(',')]
            C.append(dict(bc=q[0],gio=', '.join(q[1:]),nv=[x.strip() for x in p[1].split(',') if x.strip()],do=[x.strip() for x in p[2].split(',') if x.strip()],hu=[x.strip() for x in p[3].split(',') if x.strip()],dong=[],chuong=len(ch)))
        elif l.startswith('# '): ch.append(l[2:])
        elif not C: raise SystemExit(f'{f}:{i} lời nằm trước cảnh đầu tiên')
        elif l[0]=='(' and l[-1]==')': C[-1]['dong'].append(('dien',None,None,l[1:-1]))
        elif l[0]=='!' and l[-1]=='!': C[-1]['dong'].append(('chu',None,None,l[1:-1]))
        else:
            m=re.match(r'^([A-ZĐÀ-Ỹ][^:.,!?“"]{1,28}?)(?: \(([^)]+)\))?: (.+)$',l)
            if m and (m.group(2) or m.group(1) in NG): C[-1]['dong'].append(('thoai',m.group(1),m.group(2) or 'bình tĩnh',m.group(3)))
            else: C[-1]['dong'].append(('ke',None,None,l))
    return ma,ten,ch,C
def soat(f):
    ma,ten,ch,C=doc(f);loi=[];thieu=[];k=t=dao=chu=0;truoc=None;tl=''
    if ma!=os.path.basename(f)[:-4]: loi.append('mã không khớp tên tệp')
    if ten!=TEN.get(ma): loi.append(f'tiêu đề khác Excel: {TEN.get(ma)}')
    for c in C:
        if c['bc'] not in BC: thieu.append(('Bối cảnh',c['bc']))
        thieu+=[('Nhân vật',x) for x in c['nv'] if x not in NG]+[('Đồ vật',x) for x in c['do'] if x not in DO]+[('Hiệu ứng, động tác',x) for x in c['hu'] if x not in HU]
        if not c['dong']: loi.append('cảnh trống '+c['bc'])
        for loai,ai,cam,s in c['dong']:
            chu+=loai=='chu'
            if loai in('ke','thoai'):
                n=tieng(s);tl=s if loai=='ke' else tl;dao+=(ai!=truoc);truoc=ai
                if loai=='ke': k+=n
                else:
                    t+=n
                    if not any(ai in x for x in c['nv']+c['do']+c['hu']) and ai not in('Tiếng vọng','Loa'): loi.append(f'{ai} nói mà không có trong cảnh {c["bc"]}')
                    if cam not in CX: loi.append(f'cảm xúc lạ: {cam}')
                if n>62: loi.append(f'đoạn dài {n} tiếng: {s[:40]}…')
    giay=k/4.82+t/4.0+.3*dao+.8*chu;   # tốc độ đo từ 100 Shorts của Bi; chữ tiếng động thêm 0,8 giây
    a,b=(160,175) if ma[0]=='S' else (600,900)
    if not a<=giay<=b: loi.append(f'dài {giay:.0f} giây, cần {a}–{b}')
    if not('đăng ký' in tl.lower() and 'Võ Lâm Luận Kiếm' in tl): loi.append('câu cuối thiếu lời mời đăng ký kênh')
    if ma[0]=='L' and len(ch)<5: loi.append('phim dài cần ít nhất 5 chương')
    return dict(ma=ma,ten=ten,giay=round(giay),ke=k,thoai=t,canh=len(C),chuong=len(ch),loi=loi,thieu=thieu)
def tach(F):
    for f in F:
        for m in re.split(r'^=== ',open(f,encoding='utf8').read(),flags=re.M)[1:]:
            ma,than=m.split('\n',1);ma=ma.strip();open(f'{KB}/{ma}.txt','w',encoding='utf8').write(f'{ma} | {TEN[ma]}\n\n{than.strip()}\n');yield ma
if __name__=='__main__':
    A=sys.argv[1:];ngan='--ngan' in A;A=[a for a in A if a!='--ngan'];M=None
    if A and A[0]=='tach': M=list(tach(A[1:]));A=M
    R=[soat(f) for f in sorted(glob.glob(KB+'/[SL]*.txt')) if not A or os.path.basename(f)[:-4] in A]
    for r in R:
        if not ngan or r['loi']: print(r['ma'],f"{r['giay']}s kể {r['ke']} thoại {r['thoai']} cảnh {r['canh']}",'| thiếu:',', '.join(dict.fromkeys(x for _,x in r['thieu'])) or '-',*(['| LỖI:',' ; '.join(r['loi'])] if r['loi'] else []))
    if not A or M is None and len(A)==0:
        T=collections.defaultdict(lambda:collections.defaultdict(list))
        for r in R:
            for n,x in dict.fromkeys(r['thieu']): T[n][x].append(r['ma'])
        json.dump({n:dict(sorted(v.items(),key=lambda q:-len(q[1]))) for n,v in T.items()},open(KB+'/thieu.json','w',encoding='utf8'),ensure_ascii=False,indent=1)
    print(len(R),'bài,',sum(bool(r['loi']) for r in R),'bài có lỗi,',sum(r['ke']+r['thoai'] for r in R),'tiếng')
