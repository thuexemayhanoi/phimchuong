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
import subprocess,re
for c in('soat-kich-ban','bo-sung'): subprocess.run([sys.executable,f'{GOC}/cong-cu/{c}.py'],stdout=subprocess.DEVNULL,check=True)
BS=json.load(open(GOC+'/kich-ban/can-bo-sung.json'));THEM=collections.defaultdict(list)
for r in BS:
    if r['trang_thai']=='QA_PASS': [THEM[v].append((r['nhom'],r['ma'])) for v in r['video']]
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
# thứ tự làm
US='S002 S005 S006 S013 S014 S016 S031 S033 S036 S038 S049 S053 S066 S076 S081 S094 S111 S122 S138 S150'.split();UL='L01 L21 L09 L31 L46'.split()
SS=US+[v['id'] for v in gom.V if v['id'][0]=='S' and v['id'] not in US];LL=UL+[v['id'] for v in gom.V if v['id'][0]=='L' and v['id'] not in UL]
# Chủ kênh chốt 23:00 ngày 01/01/2027: làm hết phim dài trước, từng lô 10 phim, theo số thứ tự; riêng L31 (Tết) đẩy lên đầu lô 2 cho kịp Tết. Rồi mới tới Shorts, mỗi lô 15.
LL=[f'L{i:02d}' for i in range(1,11)]+['L31']+[f'L{i:02d}' for i in range(11,51) if i!=31]
LO={i:n//10+1 for n,i in enumerate(LL)}|{i:n//15+6 for n,i in enumerate(SS)};TT={i:n+1 for n,i in enumerate(LL)}|{i:n+51 for n,i in enumerate(SS)}
# Trạng thái lấy từ thành phẩm trong production/, không gõ tay: đủ SRT, JPG, JSON và báo cáo QA thì đọc qa_status của nó
def _sp(i):
    from pathlib import Path as Q_
    D=Q_(GOC)/'production'/i
    if not (D/f'{i}-qa.json').exists(): return None
    j=json.loads((D/f'{i}.json').read_text('utf8'));q=json.loads((D/f'{i}-qa.json').read_text('utf8'));return dict(j,q=q,srt=(D/f'{i}.srt').exists(),jpg=(D/f'{i}.jpg').exists())
SP={i:x for i in LL+SS if (x:=_sp(i))}
tk=tr('Tổng kết');cd=tr('200 chủ đề');kb=tr('Kịch bản');bs=tr('Cần bổ sung','C46A1A');ts=tr('Tài sản','3A6AB5');tv=tr('Tài sản theo video','3A6AB5');nv=tr('Nhân vật','3A6AB5');gd=tr('Giọng đọc','4F8A3A');lo=tr('Thứ tự làm','4F8A3A');nt=tr('Nghiệm thu','C46A1A');hm=tr('20 hạng mục','C46A1A');gc=tr('Ghi chú','777777')
# ---- Tài sản theo video
LOAI=[('nv','Nhân vật',('Nhân vật','Con vật','Đám đông')),('bt','Biến thể',('Biến thể nhân vật',)),('bc','Bối cảnh',('Bối cảnh',)),('do','Đồ vật',('Đồ vật, binh khí','Con vật')),('hu','Hiệu ứng',('Hiệu ứng hình',))]
td(tv,'Tài sản theo từng video','Mỗi dòng là một món của một video, dùng để lọc theo mã video khi dựng. Điểm QA lấy từ trang Tài sản. Món ở trang Cần bổ sung được ghép theo chữ trong lời kịch bản.',5)
dau(tv,4,['ID video','Nhóm','Mã tài sản','Tên tài sản','QA'],[10,16,13,40,8]);R=5;thieu=[]
nD=len(DM)+4
for v in gom.V:
    Q=[]
    for k,n,ng in LOAI:
        for x in dict.fromkeys(v[k]):
            d=next((T[(g,x)] for g in ng if (g,x) in T),None)
            if d is None: thieu.append((v['id'],k,x));continue
            Q.append((n,d))
    co={d['ma'] for _,d in Q};Q+=[(n,MA[m]) for n,m in THEM[v['id']] if m not in co]
    Q+=[('Nhạc' if MA[m]['nhom']=='Nhạc' else 'Âm thanh',MA[m]) for m in AMV['theo_video'][v['id']]]
    for n,d in Q:
        for c,x in enumerate((v['id'],n,d['ma'],d['ten']),1): o(tv,R,c,x,goi=False)
        o(tv,R,5,f"=INDEX('Tài sản'!$H$5:$H${nD},MATCH(C{R},'Tài sản'!$A$5:$A${nD},0))",giua=True,so='0.0',mau='008000');R+=1
assert not thieu,thieu
nT=R-1;tv.freeze_panes='A5';tv.auto_filter.ref=f'A4:E{nT}'
# ---- Tài sản
td(ts,'Kho tài sản Làng Chưởng','Một dòng một món. Cột "Số video dùng" đếm từ trang Tài sản theo video. Kết quả so với ngưỡng đặt ở trang Tổng kết (ô màu vàng).',11)
dau(ts,4,['Mã','Nhóm','Loại','Tên','Nguồn','Số video dùng','Mô tả, ghi chú','Điểm QA','Kết quả','Cách chấm','Tệp trong repo','Cử động (máy đo)','Checksum (12 ký tự đầu)'],[9,18,20,32,17,11,62,9,10,40,34,16,18])
from pathlib import Path as P_
DO_DONG=json.loads(P_(GOC+'/tai-san/do-chuyen-dong.json').read_text('utf8'))['mon'] if os.path.exists(GOC+'/tai-san/do-chuyen-dong.json') else {}
MAN={m['ma']:m for m in json.loads(P_(GOC+'/manifest/tai-san.json').read_text('utf8'))['mon']} if os.path.exists(GOC+'/manifest/tai-san.json') else {}
TINH={'Đồ vật, binh khí','Bối cảnh'}
NEN_={d['ten'] for d in DM if d['ma'][:2]=='NV' and not d['video']}
for i,d in enumerate(DM,5):
    mo=d.get('mo','') or ''
    if d['ma'][:2]=='NV' and not d['video']: mo+=' — Dân nền: đứng trong cảnh chợ, xóm, ruộng; chưa có vai riêng trong 200 chủ đề.'
    if d['ma'][:2]=='DT': mo='Dùng chung cho mọi nhân vật, chọn khi viết phân cảnh.'
    for c,x in enumerate((d['ma'],d['nhom'],d['con'],d['ten'],d['nguon']),1): o(ts,i,c,x,goi=c==4)
    o(ts,i,6,f"=COUNTIF('Tài sản theo video'!$C$5:$C${nT},A{i})",giua=True,so='0;-0;-');o(ts,i,7,mo.strip(' —') or None);o(ts,i,8,d['diem'],giua=True,so='0.0',mau='0000FF')
    o(ts,i,9,f"=IF(H{i}>='Tổng kết'!$C$5,\"ĐẠT\",\"LÀM LẠI\")",giua=True);o(ts,i,10,d['cach_cham']);o(ts,i,11,d['tep'],goi=False);q=DO_DONG.get(d['ma']);o(ts,i,12,'CÓ' if q and q['co_cu_dong'] else 'CHƯA THẤY' if q else 'món tĩnh' if d['nhom'] in TINH else 'âm thanh' if d['nhom'] in('Âm thanh','Nhạc') else 'chưa đo',giua=True);o(ts,i,13,(MAN.get(d['ma'],{}).get('sha256') or '')[:12] or None,giua=True,goi=False)
ts.freeze_panes='E5';ts.auto_filter.ref=f'A4:M{nD}'
ts.conditional_formatting.add(f'I5:I{nD}',CellIsRule(operator='equal',formula=['"ĐẠT"'],fill=PatternFill('solid',bgColor='D9EAD3')));ts.conditional_formatting.add(f'I5:I{nD}',CellIsRule(operator='equal',formula=['"LÀM LẠI"'],fill=PatternFill('solid',bgColor='F4CCCC')))
# ---- 200 chủ đề
td(cd,'200 chủ đề: 150 Shorts và 50 phim dài','Mỗi chủ đề có luật riêng, leo thang, cú lật và câu chốt riêng. Trạng thái lấy từ thành phẩm trong repo: OWNER_REVIEW là phim đã xong, chờ chủ kênh xem và đăng; TODO là chưa làm.',12)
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
    o(cd,i,23,f'=IF(V{i}=U{i},"ĐỦ","THIẾU")',giua=True);o(cd,i,24,LO[v['id']],giua=True,mau='0000FF');o(cd,i,25,SP[v['id']]['qa_status'] if v['id'] in SP else 'TODO',giua=True,mau='0000FF')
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
CO={nv.cell(h,1).value for h in range(5,i)}
for d in DM:
    if d['ma'][:2] in('NV','DD') and d['ma'] not in CO:
        for c,x in enumerate((d['ma'],d['ten'],'Đám đông' if d['ma'][:2]=='DD' else d['con'],d.get('mo'),None,None,None),1): o(nv,i,c,x,dam=c==2)
        i+=1
for h in range(5,i):
    o(nv,h,8,f"=INDEX({A('F')},MATCH(A{h},{A('A')},0))",giua=True,mau='008000',so='0;-0;-');o(nv,h,9,f"=INDEX({A('H')},MATCH(A{h},{A('A')},0))",giua=True,mau='008000',so='0.0')
nv.freeze_panes='C5';nv.auto_filter.ref=f'A4:I{i-1}'
# ---- Giọng đọc
td(gd,'Giọng đọc: giọng MC của Bi cho cả Shorts và phim dài','Tốc độ đo từ 100 kịch bản Shorts và 30 phim dài đã có giọng thật của kênh Bi. Sửa ô chữ xanh thì số tiếng ở trang 200 chủ đề đổi theo.',3)
dau(gd,4,['Thông số','Giá trị','Giải thích'],[36,18,92])
for h,(a,b,c) in enumerate([('Short: giây từ',160,'2 phút 40 giây, theo yêu cầu của chủ kênh'),('Short: giây đến',175,'2 phút 55 giây, vẫn dưới 3 phút của Shorts'),('Phim dài: giây từ',600,'10 phút'),('Phim dài: giây đến',900,'15 phút'),('Tốc độ Short (tiếng/phút)',289,'Đo trên 100 Shorts của Bi: trung bình 747 tiếng trong 155,1 giây'),('Tốc độ phim dài (tiếng/phút)',266,'Đo trên 30 phim dài của Bi: trung bình 2.820 tiếng trong 636,9 giây')],5):
    o(gd,h,1,a,dam=True);o(gd,h,2,b,giua=True,mau='0000FF',so='#,##0');o(gd,h,3,c)
for h,(a,c) in enumerate([('Người kể','Một giọng duy nhất: giọng MC Bi, chủ kênh đã duyệt 26/12/2026 (Giọng B). Giọng pha từ hai giọng tổng hợp có sẵn: Adam bựa 61% và Ngọc Huyền 39%, không sao chép người thật.'),('Công cụ','VieNeu-TTS v3 Turbo (Apache-2.0), chạy offline trên CPU, không tốn phí API.'),('Khóa giọng','Cao độ chuẩn 178 Hz, temperature 0,85, nghỉ giữa câu 0,30 giây, giữa đoạn 0,55 giây, giọng −15 LUFS, cả phim −14 LUFS.'),('Tệp cấu hình','tai-san/giong-bi/giong-mc.json trong repo này (chép từ bi-video).'),('Nhãn AI','Khi đăng phải bật nhãn nội dung tổng hợp và ghi trong mô tả là giọng AI.'),('Câu thoại ngắn','Nhân vật nói câu ngắn bằng kho giọng tai-san/giong-doc (25 giọng mang từ xalo2097), người kể luôn là giọng Bi. Chủ kênh cho dùng bảng dưới trong video ngày 01/01/2027.')],12):
    o(gd,h,1,a,dam=True);o(gd,h,2,None);o(gd,h,3,c)
dau(gd,19,['Nhân vật','Giọng','Cách đọc'],[36,18,92])
GV=json.load(open(GOC+'/tai-san/giong-doc/vai.json'))['vai'];GB={q['ma']:q for q in json.load(open(GOC+'/tai-san/giong-doc/giong.json'))['giong_vai']}
for h,(a,v) in enumerate(GV.items(),20):
    g=GB.get(v['giong']);o(gd,h,1,a,dam=True);o(gd,h,2,f"{v['giong']} · {g['giong_goc']}" if g else v['giong']);o(gd,h,3,f"{v['cam'].capitalize()}. Câu thử: {v['cau']}" if 'cam' in v else 'Thêm khi làm phim dài')
# ---- Thứ tự làm
td(lo,'Thứ tự làm: 50 phim dài trước (5 lô, mỗi lô 10 phim), rồi 150 Shorts (10 lô, mỗi lô 15)','Dòng nền xanh là phim đã làm xong và đã gửi chủ kênh. SRT, JPG, JSON nằm ở thư mục production trong repo; MP4 gửi trong chat vì nặng. OWNER_REVIEW: máy đo đạt, chờ chủ kênh xem và tải lên.',13)
dau(lo,4,['Lô','Thứ tự','ID','Loại','Tên truyện','Trạng thái','Độ dài (phút)','MP4 (MB)','SRT','Ảnh bìa','JSON SEO','Máy đo đạt','Tiêu đề đăng YouTube','Ngày xong'],[7,9,9,12,44,16,11,10,8,9,10,11,78,13]);h=5
for i in LL+SS:
    k=LO[i];x=SP.get(i);o(lo,h,1,k,giua=True,nen=VG if k%2 else None);o(lo,h,2,TT[i],giua=True);o(lo,h,3,i,giua=True,dam=True);o(lo,h,4,'Short' if i[0]=='S' else 'Phim dài')
    o(lo,h,5,f"=INDEX('200 chủ đề'!$D$5:$D${n2},MATCH(C{h},'200 chủ đề'!$A$5:$A${n2},0))",mau='008000');o(lo,h,6,f"=INDEX('200 chủ đề'!$Y$5:$Y${n2},MATCH(C{h},'200 chủ đề'!$A$5:$A${n2},0))",giua=True,mau='008000')
    if x:
        o(lo,h,7,round(x['duration_seconds']/60,2),giua=True,so='0.0');o(lo,h,8,round(x['video_bytes']/1e6),giua=True,so='#,##0')
        for c,y in ((9,x['srt']),(10,x['jpg']),(11,True)): o(lo,h,c,'CÓ' if y else 'THIẾU',giua=True)
        o(lo,h,12,x['q']['dat_may'],giua=True);o(lo,h,13,x['title']);o(lo,h,14,x['q']['ngay'],giua=True)
        for c in range(1,15): lo.cell(h,c).fill=PatternFill('solid',fgColor='D9EAD3')
    h+=1
lo.freeze_panes='F5';lo.auto_filter.ref=f'A4:N{h-1}'
# ---- Kịch bản và tài sản cần bổ sung
ra=subprocess.run([sys.executable,GOC+'/cong-cu/soat-kich-ban.py']+[v['id'] for v in gom.V],capture_output=True,text=True).stdout
KB=re.findall(r'^([SL]\d+) (\d+)s kể (\d+) thoại (\d+) cảnh (\d+) \| thiếu: [^|\n]*(?:\| LỖI: (.*))?$',ra,re.M)
td(kb,'200 kịch bản','Mỗi dòng một kịch bản, lời đầy đủ nằm trong tệp ở thư mục kich-ban. Giây là máy ước tính từ số tiếng và tốc độ đọc của MC Bi, chưa phải giọng thật.',8)
dau(kb,4,['ID','Loại','Tiêu đề','Số cảnh','Tiếng lời kể','Tiếng lời thoại','Giây ước tính','Phút ước tính','Máy soát'],[9,12,70,10,13,14,13,13,24])
for h,(i,g,a,b,c,l) in enumerate(KB,5):
    o(kb,h,1,i,dam=True,giua=True);o(kb,h,2,'Short' if i[0]=='S' else 'Phim dài');o(kb,h,3,f"=INDEX('200 chủ đề'!$D$5:$D${n2},MATCH(A{h},'200 chủ đề'!$A$5:$A${n2},0))",mau='008000')
    for k,x in ((4,c),(5,a),(6,b),(7,g)): o(kb,h,k,int(x),giua=True,so='#,##0')
    o(kb,h,8,f'=G{h}/60',giua=True,so='0.0');o(kb,h,9,l or 'Không lỗi')
e=5+len(KB);o(kb,e,1,'TỔNG',dam=True,nen=VG);o(kb,e,2,None,nen=VG);o(kb,e,3,None,nen=VG);o(kb,e,9,None,nen=VG)
for k in (4,5,6,7,8): o(kb,e,k,f'=SUM({CL(k)}5:{CL(k)}{e-1})',dam=True,giua=True,nen=VG,so='#,##0')
kb.freeze_panes='D5';kb.auto_filter.ref=f'A4:I{e-1}'
td(bs,'Tài sản bổ sung cho 200 kịch bản','Trạng thái QA_PASS là đã dựng và đạt từ 7,5/10. Đợt 1 là món có từ 8 kịch bản nhắc tới, hoặc cảnh đã ghi tên mà kho chưa có. Đợt 2 từ 3 đến 7. Đợt 3 chỉ 1 hoặc 2. Máy đếm theo chữ trong lời, nên có chỗ chỉ nhắc miệng, không cần hiện hình.',10)
dau(bs,4,['STT','Đợt','Nhóm','Tên tài sản','Số kịch bản','Kịch bản','Tả hình','Trạng thái','Mã','Điểm QA'],[7,8,13,34,12,60,56,14,10,10])
for h,r in enumerate(BS,5):
    v=r['video'];o(bs,h,1,h-4,giua=True);o(bs,h,2,r['dot'],giua=True,nen=VG if r['dot']==1 else None);o(bs,h,3,r['nhom']);o(bs,h,4,r['ten'],dam=True);o(bs,h,5,r['so'],giua=True);o(bs,h,6,', '.join(v));o(bs,h,7,(MA[r['ma']].get('mo') if r['ma'] else None) or r['ta'] or None);o(bs,h,8,r['trang_thai'],giua=True);o(bs,h,9,r['ma'] or None,giua=True);o(bs,h,10,f"=IFERROR(INDEX({A('H')},MATCH(I{h},{A('A')},0)),\"\")" if r['ma'] else None,giua=True,so='0.0',mau='008000')
e=4+len(BS);d=DataValidation(type='list',formula1='"TODO,IN_PROGRESS,QA_PASS,BO_QUA"',allow_blank=False);bs.add_data_validation(d);d.add(f'H5:H{e}')
for k,t in enumerate(('Đợt 1','Đợt 2','Đợt 3'),1): o(bs,e+1+k,4,t,dam=True,nen=XAM);o(bs,e+1+k,5,f'=COUNTIF($B$5:$B${e},{k})',dam=True,giua=True,nen=XAM)
o(bs,e+5,4,'TỔNG',dam=True,nen=VG);o(bs,e+5,5,f'=SUM(E{e+2}:E{e+4})',dam=True,giua=True,nen=VG)
bs.freeze_panes='E5';bs.auto_filter.ref=f'A4:J{e}';o(bs,e+6,4,'Đã đạt QA',dam=True,nen=XAM);o(bs,e+6,5,f'=COUNTIF($H$5:$H${e},"QA_PASS")',dam=True,giua=True,nen=XAM)
# ---- Nghiệm thu theo nhóm tài sản
td(nt,'Nghiệm thu từng nhóm tài sản','Tách rõ ba lớp: máy đo được gì, điểm do ai chấm và chấm trên cái gì, còn thiếu bước nào. Máy không tự cho điểm.',9)
dau(nt,4,['Nhóm','Số món','Đạt từ ngưỡng QA','Có tệp và checksum','Có cử động (máy đo)','Chưa thấy cử động','Món tĩnh hoặc âm thanh','Điểm do ai chấm, trên cái gì','Còn thiếu để gọi là nghiệm thu xong'],[28,10,14,16,16,14,18,62,62],46)
AI='AI xem ảnh tĩnh có mã rồi chấm; chưa có người chấm';CT={'Nhân vật':(AI,'Chủ kênh xem trong phim thật'),'Con vật':(AI,'Chủ kênh xem trong phim thật'),'Đám đông':(AI,'Chủ kênh xem trong phim thật'),'Biến thể nhân vật':(AI,'Chủ kênh xem trong phim thật'),'Đồ vật, binh khí':(AI,'Thử cầm tay, đặt cảnh khi quay từng tập'),'Bối cảnh':(AI,'Xem khi máy quay đi vòng; phía sau lưng cảnh có thể trống'),'Hiệu ứng hình':(AI,'Chủ kênh xem trong phim thật'),'Động tác':(AI,'Chủ kênh xem trong phim thật'),'Âm thanh':('205 tiếng giữ điểm của kho Bi, tiếng mới do máy đo và máy nghe; chưa có người nghe','Người nghe chấm lại'),'Nhạc':('Giữ điểm của kho Bi; chưa có người nghe','Người nghe chấm lại')}
for i,(n,_) in enumerate(G,5):
    o(nt,i,1,n,dam=True);o(nt,i,2,f"=COUNTIF({A('B')},A{i})",giua=True,so='#,##0');o(nt,i,3,f"=COUNTIFS({A('B')},A{i},{A('H')},\">=\"&'Tổng kết'!$C$5)",giua=True,so='#,##0');o(nt,i,4,f"=COUNTIFS({A('B')},A{i},{A('M')},\"?*\")",giua=True,so='#,##0')
    for c,k in((5,'CÓ'),(6,'CHƯA THẤY')): o(nt,i,c,f"=COUNTIFS({A('B')},A{i},{A('L')},\"{k}\")",giua=True,so='#,##0;-#,##0;-')
    o(nt,i,7,f"=COUNTIFS({A('B')},A{i},{A('L')},\"món tĩnh\")+COUNTIFS({A('B')},A{i},{A('L')},\"âm thanh\")",giua=True,so='#,##0;-#,##0;-');o(nt,i,8,CT[n][0]);o(nt,i,9,CT[n][1])
e=5+len(G);o(nt,e,1,'TỔNG',dam=True,nen=VG);o(nt,e,8,None,nen=VG);o(nt,e,9,None,nen=VG)
for c in range(2,8): o(nt,e,c,f'=SUM({CL(c)}5:{CL(c)}{e-1})',dam=True,giua=True,nen=VG,so='#,##0')
nt.freeze_panes='B5'
# ---- 20 hạng mục
HM=json.loads(P_(GOC+'/docs/kiem-20-muc.json').read_text('utf8'));td(hm,'20 hạng mục ULTRA STUDIO V1 (bản tạm)',HM['ghi_chu'],5);dau(hm,4,['Số','Hạng mục','Trạng thái','Bằng chứng','Còn thiếu'],[7,34,14,90,70])
for h,m in enumerate(HM['muc'],5):
    o(hm,h,1,h-4,giua=True);o(hm,h,2,m['ten'],dam=True);o(hm,h,3,m['trang_thai'],giua=True,nen={'XONG':'D9EAD3','MỘT PHẦN':'FFF2CC','CHƯA':'F4CCCC'}.get(m['trang_thai']));o(hm,h,4,m['bang_chung']);o(hm,h,5,m['con_thieu'] or None)
e=5+len(HM['muc'])
for k,t in enumerate(('XONG','MỘT PHẦN','CHƯA')): o(hm,e+1+k,2,t,dam=True,nen=XAM);o(hm,e+1+k,3,f'=COUNTIF($C$5:$C${e-1},B{e+1+k})',dam=True,giua=True,nen=XAM)
hm.freeze_panes='C5'
# ---- Ghi chú
td(gc,'Ghi chú và giới hạn','Đọc trước khi dùng số liệu.',2);dau(gc,4,['Mục','Nội dung'],[30,120])
for h,(a,b) in enumerate([('Điểm hình','Máy kiểm tra dựng không lỗi, không số hỏng, ảnh không trống. Sau đó Claude chấm bằng mắt trên ảnh tĩnh có mã. Đây chưa phải điểm khi đã vào phim.'),('Điểm tiếng mới (AL)','5 điểm đo kỹ thuật (độ lớn, đỉnh, khoảng lặng đầu, cân hai tai) và 5 điểm do mô hình nghe CED-tiny chấm xem có nhận ra đúng loại. Chưa có người nghe.'),('Điểm tiếng, nhạc dùng lại (AT, NH)','Lấy nguyên điểm QA của kho Bi. Hai tiếng của Bi dưới 7,5 (AT003, AT044) đã bỏ, thay bằng AT042 và AT336.'),('Nguồn hình','Toàn bộ dựng bằng mã three.js, không dùng ảnh hay mô hình của bên khác. 58 đồ vật và 40 động tác dùng lại từ kho Bi; 9 món hiện đại của Bi được dựng lại theo kiểu làng.'),('Âm thanh và nhạc theo video','Ghép tự động theo bối cảnh, hiệu ứng, con vật và nhóm chủ đề. Khi dựng từng phim cần chọn lại cho khớp cảnh.'),('Dàn 300 minh chủ','Mẫu dựng một nhóm, khi vào phim được nhân bản cho đủ số đông.'),('Chủ đề S139','Đã đổi sang chuyện viết thư khất nợ, vì ý cũ đùa về thư tuyệt mệnh, dễ bị hạn chế và không hợp khán giả nhỏ tuổi.'),('Chính sách YouTube','Mỗi chủ đề có cơ chế gây cười riêng để tránh bị coi là nội dung lặp khuôn. Khi viết kịch bản vẫn phải kiểm tra trùng.'),('Trạng thái sản xuất','Đã viết đủ 200 kịch bản (trang Kịch bản). Chưa dựng và chưa đăng video nào của bộ này. Cột Trạng thái đang là TODO.'),('Tài sản theo video','Trang này lập từ bảng chủ đề, cộng 94 món bổ sung ghép theo chữ trong lời kịch bản. Khi dựng thì lấy danh sách ở dòng đầu mỗi cảnh trong tệp kịch bản.')],5):
    o(gc,h,1,a,dam=True);o(gc,h,2,b)
for s in W:
    s.page_setup.orientation='landscape';s.page_setup.fitToWidth=1;s.page_setup.fitToHeight=0;s.sheet_properties.pageSetUpPr.fitToPage=True
W.save(RA);print('dòng theo video',nT-4,'tài sản',len(DM))
