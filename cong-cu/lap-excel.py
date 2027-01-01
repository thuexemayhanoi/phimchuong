"""Lập lại Excel Làng Chưởng từ matrix/du-lieu và tai-san/danh-muc.json.
    python3 cong-cu/lap-excel.py matrix/Lang-Chuong-200-chu-de-va-tai-san.xlsx
File ghi công thức chưa có giá trị; mở bằng Excel hoặc LibreOffice là tự tính. Trạng thái đã sửa tay trong Excel sẽ mất khi lập lại."""
import json,sys,os,collections
GOC=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'));sys.argv[1:]=[os.path.abspath(a) for a in sys.argv[1:]]
sys.path.insert(0,GOC+'/matrix/du-lieu');os.chdir(GOC+'/matrix/du-lieu')
import gom
from openpyxl import Workbook
from openpyxl.styles import Font,PatternFill,Alignment,Border,Side
from openpyxl.utils import get_column_letter as CL
from openpyxl.formatting.rule import CellIsRule,FormulaRule
from openpyxl.worksheet.datavalidation import DataValidation
DM=json.load(open(GOC+'/tai-san/danh-muc.json'));AMV=json.load(open(GOC+'/tai-san/am-theo-video.json'));RA=sys.argv[1]
T={(d['nhom'],d['ten']):d for d in DM};MA={d['ma']:d for d in DM}
F='Arial';DO_='8A1F22';VG='FFF4D6';XAM='F3EEE4';mong=Side(style='thin',color='DDD3C2');VIEN=Border(top=mong,bottom=mong,left=mong,right=mong)
W=Workbook();W.remove(W.active)
def tr(ten,tab=DO_): s=W.create_sheet(ten);s.sheet_view.showGridLines=False;s.sheet_properties.tabColor=tab;return s
def dau(s,h,o,rong,cao=32):
    for i,t in enumerate(o,1):
        c=s.cell(h,i,t);c.font=Font(name=F,bold=True,color='FFFFFF',size=10);c.fill=PatternFill('solid',fgColor=DO_);c.alignment=Alignment(wrap_text=True,vertical='center',horizontal='center');c.border=VIEN
    for i,r in enumerate(rong,1): s.column_dimensions[CL(i)].width=r
    s.row_dimensions[h].height=cao
def o(s,h,c,v,dam=False,giua=False,nen=None,mau='000000',so=None,goi=True,co=10):
    x=s.cell(h,c,v);x.font=Font(name=F,bold=dam,size=co,color=mau);x.alignment=Alignment(wrap_text=goi,vertical='top',horizontal='center' if giua else None);x.border=VIEN
    if nen: x.fill=PatternFill('solid',fgColor=nen)
    if so: x.number_format=so
    return x
def td(s,t,p,c=8):
    x=s.cell(1,1,t);x.font=Font(name=F,bold=True,size=15,color=DO_);y=s.cell(2,1,p);y.font=Font(name=F,size=10,color='555555');y.alignment=Alignment(wrap_text=True,vertical='top');s.merge_cells(start_row=2,start_column=1,end_row=2,end_column=c);s.row_dimensions[2].height=44
CC={'A':'Phóng đại dây chuyền','B':'Hiểu nhầm, sai chữ','C':'Đảo vai','D':'Đồ vật có tính người','E':'Con vật thắng người','F':'Mặc cả, kinh tế','G':'Luật tự chống luật','H':'Quan liêu, giấy tờ','I':'Sự thật quá tầm thường','J':'Thời gian lệch','K':'Cơ thể biến dạng','L':'Cả làng bắt chước'}
# thứ tự làm: 10 lô, mỗi lô 15 Shorts + 5 phim dài
US='S002 S005 S006 S013 S014 S016 S031 S033 S036 S038 S049 S053 S066 S076 S081 S094 S111 S122 S138 S150'.split();UL='L01 L21 L09 L31 L46'.split()
SS=US+[v['id'] for v in gom.V if v['id'][0]=='S' and v['id'] not in US];LL=UL+[v['id'] for v in gom.V if v['id'][0]=='L' and v['id'] not in UL]
LO={i:n//15+1 for n,i in enumerate(SS)}|{i:n//5+1 for n,i in enumerate(LL)};TT={i:n+1 for n,i in enumerate(SS)}|{i:n+1 for n,i in enumerate(LL)}
tk=tr('Tổng kết');cd=tr('200 chủ đề');ts=tr('Tài sản','3A6AB5');tv=tr('Tài sản theo video','3A6AB5');nv=tr('Nhân vật','3A6AB5');gd=tr('Giọng đọc','4F8A3A');lo=tr('Thứ tự làm','4F8A3A');gc=tr('Ghi chú','777777')
# ---- Tài sản theo video
LOAI=[('nv','Nhân vật',('Nhân vật','Con vật','Đám đông')),('bt','Biến thể',('Biến thể nhân vật',)),('bc','Bối cảnh',('Bối cảnh',)),('do','Đồ vật',('Đồ vật, binh khí','Con vật')),('hu','Hiệu ứng',('Hiệu ứng hình',))]
td(tv,'Tài sản theo từng video','Mỗi dòng là một món của một video, dùng để lọc theo mã video khi dựng. Điểm QA lấy từ trang Tài sản.',5)
dau(tv,4,['ID video','Nhóm','Mã tài sản','Tên tài sản','QA'],[10,16,13,40,8]);R=5;thieu=[]
nD=len(DM)+4
for v in gom.V:
    Q=[]
    for k,n,ng in LOAI:
        for x in dict.fromkeys(v[k]):
            d=next((T[(g,x)] for g in ng if (g,x) in T),None)
            if d is None: thieu.append((v['id'],k,x));continue
            Q.append((n,d))
    Q+=[('Nhạc' if MA[m]['nhom']=='Nhạc' else 'Âm thanh',MA[m]) for m in AMV['theo_video'][v['id']]]
    for n,d in Q:
        for c,x in enumerate((v['id'],n,d['ma'],d['ten']),1): o(tv,R,c,x,goi=False)
        o(tv,R,5,f"=INDEX('Tài sản'!$H$5:$H${nD},MATCH(C{R},'Tài sản'!$A$5:$A${nD},0))",giua=True,so='0.0',mau='008000');R+=1
assert not thieu,thieu
nT=R-1;tv.freeze_panes='A5';tv.auto_filter.ref=f'A4:E{nT}'
# ---- Tài sản
td(ts,'Kho tài sản Làng Chưởng','Một dòng một món. Cột "Số video dùng" đếm từ trang Tài sản theo video. Kết quả so với ngưỡng đặt ở trang Tổng kết (ô màu vàng).',11)
dau(ts,4,['Mã','Nhóm','Loại','Tên','Nguồn','Số video dùng','Mô tả, ghi chú','Điểm QA','Kết quả','Cách chấm','Tệp trong repo'],[9,18,20,32,17,11,62,9,10,40,34])
NEN_={d['ten'] for d in DM if d['ma'][:2]=='NV' and not d['video']}
for i,d in enumerate(DM,5):
    mo=d.get('mo','') or ''
    if d['ma'][:2]=='NV' and not d['video']: mo+=' — Dân nền: đứng trong cảnh chợ, xóm, ruộng; chưa có vai riêng trong 200 chủ đề.'
    if d['ma'][:2]=='DT': mo='Dùng chung cho mọi nhân vật, chọn khi viết phân cảnh.'
    for c,x in enumerate((d['ma'],d['nhom'],d['con'],d['ten'],d['nguon']),1): o(ts,i,c,x,goi=c==4)
    o(ts,i,6,f"=COUNTIF('Tài sản theo video'!$C$5:$C${nT},A{i})",giua=True,so='0;-0;-');o(ts,i,7,mo.strip(' —') or None);o(ts,i,8,d['diem'],giua=True,so='0.0',mau='0000FF')
    o(ts,i,9,f"=IF(H{i}>='Tổng kết'!$C$5,\"ĐẠT\",\"LÀM LẠI\")",giua=True);o(ts,i,10,d['cach_cham']);o(ts,i,11,d['tep'],goi=False)
ts.freeze_panes='E5';ts.auto_filter.ref=f'A4:K{nD}'
ts.conditional_formatting.add(f'I5:I{nD}',CellIsRule(operator='equal',formula=['"ĐẠT"'],fill=PatternFill('solid',bgColor='D9EAD3')));ts.conditional_formatting.add(f'I5:I{nD}',CellIsRule(operator='equal',formula=['"LÀM LẠI"'],fill=PatternFill('solid',bgColor='F4CCCC')))
# ---- 200 chủ đề
td(cd,'200 chủ đề: 150 Shorts và 50 phim dài','Mỗi chủ đề có luật riêng, leo thang, cú lật và câu chốt riêng. Trạng thái để TODO tới khi có lệnh sản xuất; đổi bằng danh sách chọn ở cột cuối.',12)
H=['ID','Loại','Nhóm','Tiêu đề','Số ký tự','Luật (Shorts) hoặc tiền đề (phim dài)','Leo thang','Cú lật','Câu chốt hoặc cái giá','Kiểu hài','Nhân vật','Bối cảnh','Đồ vật','Hiệu ứng','Biến thể','Âm thanh và nhạc (mã)','Giây từ','Giây đến','Số tiếng từ','Số tiếng đến','Số món','Món đạt QA','Đủ tài sản?','Lô','Trạng thái']
dau(cd,4,H,[7,8,20,38,8,34,44,34,34,18,26,18,30,30,18,30,8,8,9,9,8,8,10,6,13],46)
ds=sorted(gom.V,key=lambda v:(v['id'][0]!='S',v['id']));n2=len(ds)+4
for i,v in enumerate(ds,5):
    s=v['id'][0]=='S';k=' + '.join(CC.get(a,a) for a in v['cc'].replace(' ','').replace('+','').replace(',','').replace('/',''))
    for c,x in enumerate((v['id'],'Short' if s else 'Phim dài',v['nhom'],v['ten'],f'=LEN(D{i})',v['luat'],v['leo'].replace(';',' → '),v['lat'],v['chot'] if s else v['gia'],k,'; '.join(v['nv']),'; '.join(v['bc']),'; '.join(v['do']),'; '.join(v['hu']),'; '.join(v['bt']) or None,' '.join(AMV['theo_video'][v['id']])),1): o(cd,i,c,x,dam=c==4,giua=c in(1,2,5),nen=None if s else VG if c<5 else None)
    g="'Giọng đọc'!";a,b=(5,6) if s else (7,8)
    o(cd,i,17,f"={g}$B${a}",giua=True,mau='008000');o(cd,i,18,f"={g}$B${b}",giua=True,mau='008000');sp=f"{g}$B${9 if s else 10}"
    o(cd,i,19,f"=ROUND(Q{i}*{sp}/60,0)",giua=True,so='#,##0');o(cd,i,20,f"=ROUND(R{i}*{sp}/60,0)",giua=True,so='#,##0')
    o(cd,i,21,f"=COUNTIF('Tài sản theo video'!$A$5:$A${nT},A{i})",giua=True);o(cd,i,22,f"=COUNTIFS('Tài sản theo video'!$A$5:$A${nT},A{i},'Tài sản theo video'!$E$5:$E${nT},\">=\"&'Tổng kết'!$C$5)",giua=True)
    o(cd,i,23,f'=IF(V{i}=U{i},"ĐỦ","THIẾU")',giua=True);o(cd,i,24,LO[v['id']],giua=True,mau='0000FF');o(cd,i,25,'TODO',giua=True,mau='0000FF')
cd.freeze_panes='E5';cd.auto_filter.ref=f'A4:Y{n2}';dv=DataValidation(type='list',formula1='"TODO,IN_PROGRESS,QA_PASS,PUBLISHED,MONITORING,BLOCKED,OWNER_REVIEW"');cd.add_data_validation(dv);dv.add(f'Y5:Y{n2}')
cd.conditional_formatting.add(f'W5:W{n2}',CellIsRule(operator='equal',formula=['"ĐỦ"'],fill=PatternFill('solid',bgColor='D9EAD3')));cd.conditional_formatting.add(f'W5:W{n2}',CellIsRule(operator='equal',formula=['"THIẾU"'],fill=PatternFill('solid',bgColor='F4CCCC')))
# ---- Tổng kết
td(tk,'Võ Lâm Luận Kiếm — Làng Chưởng','200 chủ đề và kho tài sản. Số trên trang này là công thức, tự tính lại khi sửa các trang sau.',8)
o(tk,4,1,'Ngưỡng',dam=True,nen=XAM);o(tk,4,2,'Ý nghĩa',dam=True,nen=XAM);o(tk,4,3,'Giá trị',dam=True,nen=XAM)
o(tk,5,1,'QA đạt');o(tk,5,2,'Điểm thấp nhất được đưa lên repo (chủ kênh đặt 01/01/2027). Sửa ô này thì kết quả đổi theo.');x=o(tk,5,3,7.5,dam=True,giua=True,nen='FFFF00',mau='0000FF',so='0.0')
dau(tk,7,['Nhóm tài sản','Mã','Số món','Dựng mới','Dùng lại kho Bi','QA trung bình','QA thấp nhất','Đạt ngưỡng'],[30,52,12,12,16,14,14,14])
G=[('Nhân vật','NV'),('Con vật','SV'),('Đám đông','DD'),('Biến thể nhân vật','BT'),('Đồ vật, binh khí','DO'),('Bối cảnh','BC'),('Hiệu ứng hình','HU'),('Động tác','DT'),('Âm thanh','AL, AT'),('Nhạc','AT, NH')]
A=lambda c:f"'Tài sản'!${c}$5:${c}${nD}"
for i,(n,m) in enumerate(G,8):
    o(tk,i,1,n,dam=True);o(tk,i,2,m);o(tk,i,3,f"=COUNTIF({A('B')},A{i})",giua=True,so='#,##0');o(tk,i,4,f"=COUNTIFS({A('B')},A{i},{A('E')},\"Dựng mới\")",giua=True,so='#,##0;-#,##0;-');o(tk,i,5,f"=COUNTIFS({A('B')},A{i},{A('E')},\"Dùng lại kho Bi\")",giua=True,so='#,##0;-#,##0;-')
    o(tk,i,6,f"=AVERAGEIF({A('B')},A{i},{A('H')})",giua=True,so='0.00');o(tk,i,7,f"=_xlfn.MINIFS({A('H')},{A('B')},A{i})",giua=True,so='0.0');o(tk,i,8,f"=COUNTIFS({A('B')},A{i},{A('H')},\">=\"&$C$5)",giua=True,so='#,##0')
e=8+len(G);o(tk,e,1,'TỔNG',dam=True,nen=VG);o(tk,e,2,None,nen=VG)
for c in (3,4,5,8): o(tk,e,c,f'=SUM({CL(c)}8:{CL(c)}{e-1})',dam=True,giua=True,nen=VG,so='#,##0')
o(tk,e,6,f"=AVERAGE({A('H')})",dam=True,giua=True,nen=VG,so='0.00');o(tk,e,7,f"=MIN({A('H')})",dam=True,giua=True,nen=VG,so='0.0')
r=e+2
for i,(n,m,f,s_) in enumerate([('Shorts','Số chủ đề Shorts',f"=COUNTIF('200 chủ đề'!$B$5:$B${n2},\"Short\")",'0'),('Phim dài','Số chủ đề phim dài',f"=COUNTIF('200 chủ đề'!$B$5:$B${n2},\"Phim dài\")",'0'),('Video đủ tài sản','Mọi món cần dùng đều đạt ngưỡng QA',f"=COUNTIF('200 chủ đề'!$W$5:$W${n2},\"ĐỦ\")",'0'),('Số món trung bình một Short','Tính cả âm thanh',f"=AVERAGEIF('200 chủ đề'!$B$5:$B${n2},\"Short\",'200 chủ đề'!$U$5:$U${n2})",'0.0'),('Số món trung bình một phim dài','Tính cả âm thanh',f"=AVERAGEIF('200 chủ đề'!$B$5:$B${n2},\"Phim dài\",'200 chủ đề'!$U$5:$U${n2})",'0.0'),('Nhân vật chưa có vai riêng','Dùng làm dân nền trong cảnh đông người',f"=COUNTIFS({A('A')},\"NV*\",{A('F')},0)",'0')]):
    o(tk,r+i,1,n,dam=True);o(tk,r+i,2,m);o(tk,r+i,3,f,giua=True,so=s_)
# ---- Nhân vật
td(nv,'Nhân vật và đám đông','Hồ sơ từng người trong Làng Chưởng. Số video tính từ trang Tài sản.',9)
dau(nv,4,['Mã','Tên','Nhóm','Nghề, vai','Võ công','Tật (chỗ gây cười)','Nhận ra nhờ','Số video','Điểm QA'],[9,24,18,30,34,34,38,10,10])
LOP={'C':'Chính','H':'Hay xuất hiện','L':'Dân làng','K':'Khách'};i=5
for n in gom.NV:
    if n[1]=='tên': continue
    d=T.get(('Nhân vật',n[1])) or T[('Con vật',n[1])]
    for c,x in enumerate((d['ma'],n[1],LOP.get(n[0],n[0]),n[2],n[3],n[4],n[5]),1): o(nv,i,c,x,dam=c==2,nen=VG if n[0]=='C' and c<4 else None)
    i+=1
for n in gom.DD:
    d=T[('Đám đông',n[0])]
    for c,x in enumerate((d['ma'],n[0],'Đám đông',' / '.join(n[1:]),None,None,None),1): o(nv,i,c,x,dam=c==2)
    i+=1
for h in range(5,i):
    o(nv,h,8,f"=INDEX({A('F')},MATCH(A{h},{A('A')},0))",giua=True,mau='008000',so='0;-0;-');o(nv,h,9,f"=INDEX({A('H')},MATCH(A{h},{A('A')},0))",giua=True,mau='008000',so='0.0')
nv.freeze_panes='C5';nv.auto_filter.ref=f'A4:I{i-1}'
# ---- Giọng đọc
td(gd,'Giọng đọc: giọng MC của Bi cho cả Shorts và phim dài','Tốc độ đo từ 100 kịch bản Shorts và 30 phim dài đã có giọng thật của kênh Bi. Sửa ô chữ xanh thì số tiếng ở trang 200 chủ đề đổi theo.',3)
dau(gd,4,['Thông số','Giá trị','Giải thích'],[36,18,92])
for h,(a,b,c) in enumerate([('Short: giây từ',160,'2 phút 40 giây, theo yêu cầu của chủ kênh'),('Short: giây đến',175,'2 phút 55 giây, vẫn dưới 3 phút của Shorts'),('Phim dài: giây từ',600,'10 phút'),('Phim dài: giây đến',900,'15 phút'),('Tốc độ Short (tiếng/phút)',289,'Đo trên 100 Shorts của Bi: trung bình 747 tiếng trong 155,1 giây'),('Tốc độ phim dài (tiếng/phút)',266,'Đo trên 30 phim dài của Bi: trung bình 2.820 tiếng trong 636,9 giây')],5):
    o(gd,h,1,a,dam=True);o(gd,h,2,b,giua=True,mau='0000FF',so='#,##0');o(gd,h,3,c)
for h,(a,c) in enumerate([('Người kể','Một giọng duy nhất: giọng MC Bi, chủ kênh đã duyệt 26/12/2026 (Giọng B). Giọng pha từ hai giọng tổng hợp có sẵn: Adam bựa 61% và Ngọc Huyền 39%, không sao chép người thật.'),('Công cụ','VieNeu-TTS v3 Turbo (Apache-2.0), chạy offline trên CPU, không tốn phí API.'),('Khóa giọng','Cao độ chuẩn 178 Hz, temperature 0,85, nghỉ giữa câu 0,30 giây, giữa đoạn 0,55 giây, giọng −15 LUFS, cả phim −14 LUFS.'),('Tệp cấu hình','tai-san/giong-bi/giong-mc.json trong repo này (chép từ bi-video).'),('Nhãn AI','Khi đăng phải bật nhãn nội dung tổng hợp và ghi trong mô tả là giọng AI.'),('Câu thoại ngắn','Nhân vật được nói câu ngắn bằng giọng dựng sẵn của VieNeu, người kể luôn là giọng Bi. Bảng dưới là đề xuất, chưa có người nghe duyệt.')],12):
    o(gd,h,1,a,dam=True);o(gd,h,2,None);o(gd,h,3,c)
dau(gd,19,['Nhân vật','Giọng dựng sẵn','Cách đọc (đề xuất)'],[36,18,92])
for h,(a,b,c) in enumerate([('Tèo','Hải Đăng','Cao 1,2 lần, nhanh: hăng hái, hay hụt hơi cuối câu'),('Râu Cong','Thiện Minh','Trầm, chậm: đạo mạo rồi lật tẩy'),('Bà Bán Cá','Quỳnh Anh','Nhanh, dứt khoát'),('Minh chủ','Đức Trí','Trầm, có vang nhẹ: tự phong oai'),('Gà','Adam bựa','Cao 1,2 lần, gắt'),('Kiếm Lười','Minh Triết','Chậm, ngái ngủ'),('Cô Bảy','Ngọc Linh','Giọng phát thanh, có lớp loa rè'),('Thầy Đồ','Minh Đức','Rành rọt'),('Thầy Lang','Xuân Vĩnh','Nhẩn nha'),('Bá Hộ','Thanh Bình','Ngọt, kéo dài'),('Cu Hỏi','Quốc Tuấn','Cao 1,25 lần, hỏi dồn'),('Trâu Đồng','Thái Sơn','Rất trầm, chậm')],20):
    o(gd,h,1,a,dam=True);o(gd,h,2,b);o(gd,h,3,c)
# ---- Thứ tự làm
td(lo,'Thứ tự làm: 10 lô, mỗi lô 15 Shorts và 5 phim dài','Lô 1 và phần đầu lô 2 là 20 Shorts và 5 phim dài được chọn từ nghiên cứu: dễ hiểu ngay ở câu đầu, ít món phải dựng thêm.',6)
dau(lo,4,['Lô','Thứ tự','ID','Loại','Tiêu đề','Trạng thái'],[7,9,9,12,70,16]);h=5
for k in range(1,11):
    for D in (SS,LL):
        for i in D:
            if LO[i]!=k: continue
            o(lo,h,1,k,giua=True,nen=VG if k%2 else None);o(lo,h,2,TT[i],giua=True);o(lo,h,3,i,giua=True,dam=True);o(lo,h,4,'Short' if i[0]=='S' else 'Phim dài')
            o(lo,h,5,f"=INDEX('200 chủ đề'!$D$5:$D${n2},MATCH(C{h},'200 chủ đề'!$A$5:$A${n2},0))",mau='008000');o(lo,h,6,f"=INDEX('200 chủ đề'!$Y$5:$Y${n2},MATCH(C{h},'200 chủ đề'!$A$5:$A${n2},0))",giua=True,mau='008000');h+=1
lo.freeze_panes='A5';lo.auto_filter.ref=f'A4:F{h-1}'
# ---- Ghi chú
td(gc,'Ghi chú và giới hạn','Đọc trước khi dùng số liệu.',2);dau(gc,4,['Mục','Nội dung'],[30,120])
for h,(a,b) in enumerate([('Điểm hình','Máy kiểm tra dựng không lỗi, không số hỏng, ảnh không trống. Sau đó Claude chấm bằng mắt trên ảnh tĩnh có mã. Đây chưa phải điểm khi đã vào phim.'),('Điểm tiếng mới (AL)','5 điểm đo kỹ thuật (độ lớn, đỉnh, khoảng lặng đầu, cân hai tai) và 5 điểm do mô hình nghe CED-tiny chấm xem có nhận ra đúng loại. Chưa có người nghe.'),('Điểm tiếng, nhạc dùng lại (AT, NH)','Lấy nguyên điểm QA của kho Bi. Hai tiếng của Bi dưới 7,5 (AT003, AT044) đã bỏ, thay bằng AT042 và AT336.'),('Nguồn hình','Toàn bộ dựng bằng mã three.js, không dùng ảnh hay mô hình của bên khác. 58 đồ vật và 40 động tác dùng lại từ kho Bi; 9 món hiện đại của Bi được dựng lại theo kiểu làng.'),('Âm thanh và nhạc theo video','Ghép tự động theo bối cảnh, hiệu ứng, con vật và nhóm chủ đề. Khi dựng từng phim cần chọn lại cho khớp cảnh.'),('Dàn 300 minh chủ','Mẫu dựng một nhóm, khi vào phim được nhân bản cho đủ số đông.'),('Chủ đề S139','Đã đổi sang chuyện viết thư khất nợ, vì ý cũ đùa về thư tuyệt mệnh, dễ bị hạn chế và không hợp khán giả nhỏ tuổi.'),('Chính sách YouTube','Mỗi chủ đề có cơ chế gây cười riêng để tránh bị coi là nội dung lặp khuôn. Khi viết kịch bản vẫn phải kiểm tra trùng.'),('Trạng thái sản xuất','Chưa làm và chưa đăng video nào của bộ này. Cột Trạng thái đang là TODO.')],5):
    o(gc,h,1,a,dam=True);o(gc,h,2,b)
for s in W:
    s.page_setup.orientation='landscape';s.page_setup.fitToWidth=1;s.page_setup.fitToHeight=0;s.sheet_properties.pageSetUpPr.fitToPage=True
W.save(RA);print('dòng theo video',nT-4,'tài sản',len(DM))
