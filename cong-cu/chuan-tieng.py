#!/usr/bin/env python3
"""chuan-tieng.py <file...>: đổi từ miền Nam sang cách nói chung/miền Bắc cho hợp giọng đọc (phần lớn giọng Bắc). Chỉ sửa dòng lời, không đụng dòng '## ', '=== ', tiêu đề."""
import re,sys
B=r'(?<![\wÀ-ỹ])';E=r'(?![\wÀ-ỹ])'
R=[
(r'hồi nào tới giờ','xưa nay'),(r'từ hồi nào tới giờ','xưa nay'),(r'từ nhỏ tới giờ','từ bé tới giờ'),(r'hồi giờ','xưa nay'),(r'xưa giờ','xưa nay'),(r'hồi nãy','lúc nãy'),
(r'đậu phộng','lạc'),(r'bịch lạc','gói lạc'),(r'bịch kim chỉ','gói kim chỉ'),
(r'làm vầy','làm thế này'),(r'như vầy','thế này'),(r'lệch vầy','lệch thế này'),(r'nắng vầy','nắng thế này'),(r'nấu vầy','nấu thế này'),(r'ngồi vầy','ngồi thế này'),(r'vầy','thế này'),
(r'dữ vậy','thế'),(r'dữ quá','quá'),
(r'vậy hả','thế à'),(r'vậy trời','thế này trời ơi') ,
(r'sao vậy','sao thế'),(r'gì vậy','gì thế'),(r'đâu vậy','đâu thế'),(r'nào vậy','nào thế'),(r'ai vậy','ai thế'),(r'làm chi','làm gì'),(r'bao giờ vậy','bao giờ thế'),(r'hay vậy','hay thế'),(r'giỏi vậy','giỏi thế'),(r'mấy vậy','mấy thế'),(r'hoài vậy','mãi thế'),
(r'tụi bay','chúng bay'),(r'tụi con','chúng con'),(r'tụi tôi','chúng tôi'),(r'tụi em','bọn em'),(r'tụi ta','bọn ta'),(r'tụi nó','chúng nó'),(r'tụi mình','bọn mình'),(r'tụi tao','bọn tao'),(r'tụi','bọn'),
(r'tui','tôi'),(r'ổng','ông ấy'),(r'bả','bà ấy'),
(r'nha','nhé'),(r'nè','này'),
(r'vô(?! (địch|thức|ích|lý|lí|tình|cớ|số|sự|cùng))','vào'),
(r'thiệt(?! hại)','thật'),(r'giùm','hộ'),
(r'coi(?! (như|chừng|thường|sao))','xem'),
(r'(mấy|bảy|hai|ba|mười|sáu|chín) bữa nay',r'\1 hôm nay'),(r'bữa (nay|đó|trước|kia|nọ|hổm)',r'hôm \1'),(r'từ bữa','từ hôm'),(r'có bữa','có hôm'),
(r'kế bên','bên cạnh'),(r'người kế tiếp','người tiếp theo'),(r'kế tiếp','tiếp theo'),
(r'hoài','mãi'),(r'rớt','rơi'),(r'ráng','cố'),(r'mai mốt','mai kia'),(r'mốt tính sau','ngày kia tính sau'),(r'xài','dùng'),
(r'chút xíu','một tí'),(r'một chút xíu','một tí'),(r'lẹ lên','nhanh lên'),(r'lẹ đi','nhanh đi'),(r'lẹ','nhanh'),
(r'(đứa|thằng|con) nhỏ',r'\1 bé'),(r'(lũ|bọn) nhỏ',r'\1 trẻ'),(r'hồi nhỏ','hồi bé'),
(r'lận(?! đận)','cơ'),(r'ủa','ơ'),(r'chừng nào','bao giờ'),(r'chừng đó','ngần ấy'),(r'quá trời','quá'),(r'hông','không'),(r'hổng','không'),
(r'dòm','nhòm'),(r'quýnh lên','cuống lên'),(r'xỉu','ngất'),(r'ngất ngất','ngất xỉu'),
(r'trái (bưởi|mít|dưa|cau|bóng|cây)',r'quả \1'),(r'heo','lợn'),(r'muỗng','thìa'),
(r'thối lại tiền','trả lại tiền thừa'),(r'thối lại','trả lại tiền thừa'),(r'bánh ú','bánh gio'),(r'xui cho','đen cho'),
(r'(ta|tôi|em|cháu|con|bác|ông|bà|hắn|anh|chú|mình) tính (làm|chờ|đánh|về|dọn|đúc|nấu|đi|vô|vào|bán)',r'\1 định \2'),
(r'lu','chum') if False else (r'__','__'),
(r'hèn gì','hèn nào'),(r'ướt nhẹp','ướt sũng'),(r'trên lầu','trên gác'),(r'chuồng heo','chuồng lợn'),(r'nhức đầu','đau đầu'),(r'la lên','kêu lên'),(r'ghe','thuyền'),(r'hò ơ','hò ơi'),(r'nhột','ngứa'),(r'chút chút','một tí'),(r'rầy','mắng'),
]
def doi(s):
    for a,b in R:
        def f(m,b=b):
            r=m.expand(b)
            return r[0].upper()+r[1:] if m.group(0)[0].isupper() else r
        s=re.sub(B+'(?:'+a+')'+E if '(' not in a else B+a+E,f,s,flags=re.I)
    return s
if __name__=='__main__':
    n=0
    for p in sys.argv[1:]:
        L=open(p).read().split('\n');o=[]
        for i,l in enumerate(L):
            if l.startswith(('## ','=== ')) or (i==0 and ' | ' in l): o.append(l);continue
            k=doi(l);n+=k!=l;o.append(k)
        open(p,'w').write('\n'.join(o))
    print('đổi',n,'dòng')
