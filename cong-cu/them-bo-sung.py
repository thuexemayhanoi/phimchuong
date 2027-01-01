"""Đưa 94 món bổ sung vào tai-san/danh-muc.json (chạy một lần; chạy lại thì chỉ cập nhật video, mô tả và điểm).
    python3 cong-cu/them-bo-sung.py
Điểm ở bảng DIEM do Claude chấm bằng mắt trên ảnh mẫu, theo bốn ý như các đợt trước. Dưới 7,5 thì báo lỗi, không ghi."""
import json,os
G=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'));P=G+'/tai-san/danh-muc.json'
DM=json.load(open(P,encoding='utf8'));BS=json.load(open(G+'/kich-ban/can-bo-sung.json',encoding='utf8'));CO={d['ten']:d for d in DM}
DIEM=json.load(open(G+'/matrix/du-lieu/diem-bo-sung.json',encoding='utf8'))
NGOAI={'Đỉnh núi và vực','Ao sen','Vườn rau và giàn mướp','Đền cổ','Mặt trăng nhìn gần','Hang đá'}
def loai(r):
    n,t=r['nhom'],r['ten']
    if n=='Nhân vật': return ('DD','Đám đông','Dàn nhiều người') if t=='Mười bốn chưởng môn' else ('NV','Nhân vật','Khách' if t in('Khách đĩa bay','Hai Trộm','Hai Anh Em Bát Mắm') else 'Dân làng')
    return {'Con vật':('SV','Con vật','Con vật quanh làng'),'Đồ vật':('DO','Đồ vật, binh khí','Dựng mới'),'Bối cảnh':('BC','Bối cảnh','Ngoài trời' if t in NGOAI else 'Trong nhà'),'Hiệu ứng':('HU','Hiệu ứng hình','Hiệu ứng'),'Động tác':('DT','Động tác','Võ công')}[n]
so={}
for d in DM: so[d['ma'][:2]]=max(so.get(d['ma'][:2],0),int(d['ma'][2:]))
TT=['Nhân vật','Con vật','Đồ vật','Bối cảnh','Hiệu ứng','Động tác'];moi=0
for r in sorted(BS,key=lambda r:(TT.index(r['nhom']),r['dot'],-r['so'],r['ten'])):
    m=DIEM.get(r['ten'],{});diem=float(m.get('diem',0))
    if diem<7.5: raise SystemExit(f"Chưa đạt QA: {r['ten']} {diem}")
    d=CO.get(r['ten'])
    if d is None:
        p,n,c=loai(r);so[p]+=1;d={'ma':f"{p}{so[p]:03d}",'nhom':n,'con':c,'ten':r['ten'],'nguon':'Dựng mới'};i=max(k for k,x in enumerate(DM) if x['ma'][:2]==p);DM.insert(i+1,d);moi+=1
    d['video']=r['video'];mo=m.get('mo') or r.get('ta')
    if mo: d['mo']=mo
    d.update(tep=f"tai-san/anh-mau/{d['ma']}.webp",diem=diem,cach_cham='máy đo + chấm mắt trên ảnh tĩnh')
json.dump(DM,open(P,'w',encoding='utf8'),ensure_ascii=False,indent=0)
print('thêm',moi,'món, kho có',len(DM),'| mã mới:',','.join(CO_['ma'] for CO_ in DM if CO_['ten'] in DIEM))
