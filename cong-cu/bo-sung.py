"""Đếm tài sản cần bổ sung sau khi có kịch bản, và xem món nào đã dựng xong.
    python3 cong-cu/bo-sung.py
Đọc matrix/du-lieu/bo-sung.txt (danh sách chọn bằng tay) và 200 kịch bản, ghi kich-ban/can-bo-sung.json.
Món đã có trong tai-san/danh-muc.json thì ghi kèm mã, điểm QA và trạng thái QA_PASS.
Đợt 1: từ 8 kịch bản trở lên, hoặc có trong tiêu đề cảnh mà kho chưa có. Đợt 2: 3 đến 7. Đợt 3: 1 đến 2."""
import re,glob,json,os
G=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
T={}
for p in sorted(glob.glob(G+'/kich-ban/[SL][0-9]*.txt')):
    T[os.path.basename(p)[:-4]]='\n'.join(l for k,l in enumerate(open(p,encoding='utf8').read().split('\n')) if k and not l.startswith('#')).lower()
TH=json.load(open(G+'/kich-ban/thieu.json'));CAN={i for d in TH.values() for v in d.values() for i in v}
GOP={'Vịt con':'Vịt và vịt con','Chim non':'Chim mẹ và chim non','Chim mẹ':'Chim mẹ và chim non','Cái cân đòn':'Cân đòn'}
tenthieu={GOP.get(k,k) for d in TH.values() for k in d}
R=[]
for l in open(G+'/matrix/du-lieu/bo-sung.txt',encoding='utf8'):
    l=l.rstrip('\n')
    if not l or l[0]=='#': continue
    a=l.split('|')
    if a[2][0]=='@': v=a[2][1:].split(',');ta=a[3] if len(a)>3 else ''
    else: x='|'.join(a[2:]);v=[i for i,t in T.items() if re.search(x,t)];ta=''
    R.append({'nhom':a[0],'ten':a[1],'so':len(v),'dot':1 if len(v)>=8 or a[1] in tenthieu else 2 if len(v)>=3 else 3,'video':v,'ta':ta})
con=tenthieu-{r['ten'] for r in R}
if con: raise SystemExit('Thiếu trong bo-sung.txt: '+', '.join(con))
CO={d['ten']:d for d in json.load(open(G+'/tai-san/danh-muc.json',encoding='utf8'))};CU={r['ten']:r['dot'] for r in json.load(open(G+'/kich-ban/can-bo-sung.json',encoding='utf8'))} if os.path.exists(G+'/kich-ban/can-bo-sung.json') else {}
for r in R:
    d=CO.get(r['ten']);r['dot']=min(r['dot'],CU.get(r['ten'],9));r['ma']=d['ma'] if d else '';r['diem']=d['diem'] if d else None;r['trang_thai']='QA_PASS' if d and d['diem']>=7.5 else 'TODO'
R=[r for r in R if r['so']];R.sort(key=lambda r:(r['dot'],-r['so'],r['ten']))
json.dump(R,open(G+'/kich-ban/can-bo-sung.json','w'),ensure_ascii=False,indent=1)
if __name__=='__main__':
    import collections
    print(len(R),'món |',dict(collections.Counter(r['dot'] for r in R)),'|',dict(collections.Counter(r['nhom'] for r in R)))
    xong=sum(r['trang_thai']=='QA_PASS' for r in R);print('đã dựng, đạt QA:',xong,'| còn:',len(R)-xong)
    for d in (1,2,3): print(f'Đợt {d}:','; '.join(f"{r['ten']} {r['so']}" for r in R if r['dot']==d))
