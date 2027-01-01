"""Ghép ảnh mẫu thành bảng có mã để soi mắt.
    python3 cong-cu/bang.py <nhóm> <từ> <đến> <ra.jpg> <số cột> <cỡ ô> [tỉ lệ cao]     ví dụ: NV 0 64 tai-san/bang/NV-1.jpg 8 190 1.1
    python3 cong-cu/bang.py moi                                                        ghép lại các bảng có món bổ sung"""
import json,sys,os
from PIL import Image,ImageDraw,ImageFont
G=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'));DM=json.load(open(G+'/tai-san/danh-muc.json',encoding='utf8'))
def bang(p,a,b,ra,C,S,T=1.):
    M=[d for d in DM if d['ma'][:2]==p][a:b];F=ImageFont.truetype('DejaVuSans-Bold.ttf',12);H=int(S*T);im=Image.new('RGB',(C*S,-(-len(M)//C)*(H+20)),'#fff');g=ImageDraw.Draw(im)
    for i,d in enumerate(M):
        x,y=i%C*S,i//C*(H+20);q=Image.open(f"{G}/{d['tep']}").convert('RGB');q.thumbnail((S,H),3);im.paste(q,(x+(S-q.width)//2,y));g.text((x+2,y+H+2),f"{d['ma']} {d['ten']}"[:int(S/7.4)],fill='#111',font=F)
    im.save(ra,quality=86);print(os.path.basename(ra),len(M),im.size)
if sys.argv[1]=='moi':
    B=G+'/tai-san/bang/'
    for k in (('NV',64,999,B+'NV-2.jpg',8,190,1.1),('SV',0,99,B+'SV-1.jpg',7,240,1.1),('DD',0,99,B+'DD-1.jpg',3,480,.64),('DO',432,999,B+'DO-5.jpg',8,210,1.),('BC',24,99,B+'BC-2.jpg',4,400,.5625),('HU',180,999,B+'HU-4.jpg',8,210,.75),('DT',0,99,B+'DT-1.jpg',9,180,1.)): bang(*k)
else: a=sys.argv[1:];bang(a[0],int(a[1]),int(a[2]),a[3],int(a[4]),int(a[5]),float(a[6]) if len(a)>6 else 1.)
