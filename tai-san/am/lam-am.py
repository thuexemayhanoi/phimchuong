"""Âm thanh riêng của Làng Chưởng (AL001–AL050), tính bằng công thức trên đồ nghề ban.py của kho Bi; không dùng bản thu của ai.
    python3 lam-am.py            ra tep/*.ogg và do-am.json"""
import json, pathlib, sys, numpy as np, soundfile as sf
from scipy.signal import lfilter
from ban import *
G = pathlib.Path(__file__).resolve().parent; RA = G / 'tep'; RA.mkdir(exist_ok=True)
def L(*a):  # chồng nhiều tiếng: (x, t, mức, lệch)
    d = max(t + np.atleast_2d(x).shape[1] / SR for x, t, *_ in a) + .05; n = trong(d)
    for x, t, *r in a: dat(n, x, t, *(r or [1.]))
    return n
def V(x, t=1.0, u=.2, toi=6000): return vang(x, t, u, toi=toi)
def bum(f=60, d=.8, c=.5, sd=0): return trongDa(f, d, c, 2.4, sd) + loc(nhieu(d, sd, 'nau'), 40, 400) * tat(d, d * .6) * 1.6
def no(d=.6, sd=1, lo=200, hi=5000): return loc(nhieu(d, sd), lo, hi) * tat(d, d * .8) * 3
def um(d, f1, f2, m=.5): # khí ù ù dâng lên
    f = duong(d, [(0, f1), (1, f2)]); t = T(d)[:len(f)]; return (rang(f, 14, 1.3) * .35 + song(f * .5, (1, .4))) * (1 + .35 * np.sin(PI2 * 9 * t)) * m
def dam(x, *h): return x * duong(len(x) / SR, list(h))[:len(x)]
def keng(f=2100, d=1.2, sd=0): return moc(f, d, [(1, 1, d * .9), (1.47, .7, d * .7), (2.09, .6, d * .5), (2.56, .4, d * .4), (3.9, .25, d * .25)], sd, .5)
def go_(f=420, d=.18, sd=0): return moc(f, d, [(1, 1, .09), (2.3, .5, .05), (3.9, .3, .03)], sd, .6)
def ngoi(sd=0): r = R(sd); return moc(r.uniform(900, 1700), .25, [(1, 1, .10), (1.7, .7, .07), (2.9, .5, .04)], sd, 1.)
def ga(d=1.5, sd=0):
    f = duong(d, [(0, 420), (.10, 640), (.16, 560), (.24, 820), (.34, 700), (.45, 1050), (.70, 980), (1, 520)]); x = giong(f, [(0, 'o'), (.2, 'o'), (.4, 'a'), (.8, 'o'), (1, 'o')], 1.7, .9, .05, sd, .02)
    return x * duong(d, [(0, 0), (.04, 1), (.13, .9), (.17, .1), (.21, 1), (.33, .9), (.37, .15), (.42, 1), (.85, .8), (1, 0)])[:len(x)]
BI = BD = RA  # các tiếng AT của kho Bi dùng làm lớp nằm cùng thư mục
def bi(ma):  # tiếng đã duyệt của kho Bi, dùng làm lớp
    f = BI / f'{ma}.ogg'; f = f if f.exists() else BD / f'{ma}.ogg'; return sf.read(f)[0].T
def AL():
    r = R(7); D = {}
    D['Chưởng tụ lực'] = lambda: V(dam(um(1.8, 70, 260, .6), (0, 0), (.85, 1), (1, .2)) + dam(vut(1.8, 300, 3200, 2., .9, 1), (0, .2), (1, 1)) * .5, .6)
    D['Chưởng phóng ra'] = lambda: V(L((vut(.55, 900, 260, 1.4, .18, 2), 0, 1.3), (bum(75, .5, .4, 2), .02, .8), (dam(um(.7, 260, 90, .5), (0, 1), (1, 0)), .02, .9)), .9, .25)
    D['Chưởng trúng đích'] = lambda: V(L((bum(52, 1.0, .9, 3), 0, 1.1), (no(.5, 3), 0, .5), (vut(.5, 1800, 200, 1.2, .1, 4), .02, .5)), 1.3, .3)
    D['Chưởng xì hơi tắt ngúm'] = lambda: L((dam(um(.5, 200, 140, .4), (0, 1), (1, .2)), 0, .7), (dam(loc(nhieu(1.1, 5), 1800, 7000), (0, 0), (.08, 1), (.5, .5), (1, 0)) * 1.6, .35, .7), (song(duong(.5, [(0, 320), (1, 110)]), (1, .5, .3)) * tat(.5, .5) * .5, 1.05, .7))
    D['Hai chưởng đấu nhau'] = lambda: V(dam(um(2.4, 90, 180, .5) + um(2.4, 133, 190, .4) + loc(nhieu(2.4, 6), 500, 5000) * (1 + np.sin(PI2 * 17 * T(2.4))) * .8, (0, 0), (.1, .8), (.9, 1), (1, 0)), .7)
    D['Chưởng lệch bay vòng'] = lambda: np.vstack([(y := vut(1.5, 400, 1400, 1.8, .5, 8) * (1 + .6 * np.sin(PI2 * 5 * T(1.5))) + dam(song(duong(1.5, [(0, 300), (.5, 760), (1, 240)]), (1, .3)), (0, 0), (.3, .5), (1, 0)) * .6) * duong(1.5, [(0, 1), (1, .25)]), y * duong(1.5, [(0, .25), (1, 1)])])
    D['Chưởng rẽ nước'] = lambda: V(L((vut(.6, 900, 300, 1.3, .2, 9), 0, 1.), (dam(loc(nhieu(1.8, 10), 300, 4200), (0, 0), (.2, 1), (1, 0)) * 2.2, .15, .8), *[(giot(r.uniform(500, 1300), .08), .5 + r.uniform(0, 1.3), .35, r.uniform(-.7, .7)) for _ in range(16)]), .8)
    D['Vận công ù ù'] = lambda: V(dam(um(3.0, 62, 96, .8) + loc(nhieu(3.0, 11, 'hong'), 120, 900) * .8, (0, 0), (.25, .8), (.8, 1), (1, 0)), 1.0)
    D['Thu công hạ tay'] = lambda: V(L((dam(um(1.5, 190, 55, .7), (0, 1), (1, 0)), 0, .9), (vut(1.3, 1600, 240, 1.5, .2, 12), 0, .6), (gloc(523, 1.2), 1.15, .3)), 1.0)
    D['Truyền công lực'] = lambda: V(L((dam(um(2.2, 110, 330, .5), (0, 0), (.5, 1), (1, .1)), 0, .8), *[(gloc(f, .9), .2 + i * .22, .28, (i - 4) * .2) for i, f in enumerate([392, 440, 523, 587, 659, 784, 880, 1047])]), 1.1)
    D['Hút công lực xoáy'] = lambda: V(L((dam(vut(1.9, 260, 2600, 2.4, .85, 13) * (1 + .7 * np.sin(PI2 * np.cumsum(duong(1.9, [(0, 4), (1, 22)])) / SR)), (0, .2), (.06, .6), (.9, 1), (1, 0)) * 1.5 + dam(song(duong(1.9, [(0, 180), (1, 900)]), (1, .4)), (0, 0), (.9, .5), (1, 0)) * .5, 0, 1.), (vut(.35, 500, 1500, 1.6, .15, 213), 0, .7)), .6)
    D['Khinh công vút lên'] = lambda: V(L((vut(.9, 350, 2600, 1.6, .45, 14), 0, 1.2), (loc(nhieu(.5, 15), 200, 1400) * np.abs(np.sin(PI2 * 13 * T(.5))) * tat(.5, .5) * 1.8, .05, .5), (song(duong(.6, [(0, 300), (1, 980)]), (1, .2)) * tat(.6, .5) * .3, .05, .8)), .7)
    D['Đáp đất nhẹ như lông'] = lambda: L((vut(.5, 1800, 300, 1.4, .3, 16), 0, .8), (bum(90, .25, .2, 17), .42, .5), (loc(nhieu(.3, 18), 500, 3000) * tat(.3, .25) * 1.5, .44, .35))
    D['Chạy trên mặt nước'] = lambda: L(*[(loc(nhieu(.14, 20 + i), 600, 5000) * tat(.14, .12) * 2.4, i * .17, .7, (-.4 if i % 2 else .4)) for i in range(9)], *[(giot(700 + 90 * (i % 4), .1), i * .17 + .04, .6, (-.4 if i % 2 else .4)) for i in range(9)])
    D['Rút kiếm khỏi vỏ'] = lambda: V(L((dam(loc(nhieu(.55, 30), 2500, 9000), (0, .1), (.8, 1), (1, .1)) * 1.8 + dam(song(duong(.55, [(0, 1700), (1, 3300)]), (1, .6, .4)), (0, 0), (.8, .25), (1, .1)), 0, .8), (keng(2650, 1.6, 31), .5, .55)), .9)
    D['Kiếm chém gió'] = lambda: L((vut(.32, 700, 4200, 2.2, .55, 32), 0, 1.3), (vut(.30, 4200, 900, 2.2, .3, 33), .36, 1.1))
    D['Kiếm chạm kiếm'] = lambda: V(L((keng(1900, 1.1, 34), 0, .9), (keng(2830, .9, 35), .004, .6), (no(.07, 36, 2000, 12000), 0, .5), (keng(2350, .9, 37), .33, .7)), .8)
    D['Kiếm thần ngân dài'] = lambda: V(dam(sum(a * np.sin(PI2 * f * T(3.2) + .6 * np.sin(PI2 * 5.2 * T(3.2))) for f, a in [(880, .6), (1320, .4), (1763, .3), (2640, .18)]), (0, 0), (.1, 1), (.5, .6), (1, 0)) * .5, 1.6, .35)
    D['Kiếm oặt xuống'] = lambda: L((keng(1500, .4, 38), 0, .4), (song(duong(1.1, [(0, 620), (.3, 380), (.45, 430), (.7, 230), (.8, 260), (1, 120)]), (1, .5, .35, .2)) * tat(1.1, 1.0) * .6, .12, .9))
    D['Đao gãy rắc'] = lambda: V(L((no(.09, 39, 900, 9000), 0, .9), (keng(1250, .8, 40), .01, .8), (ngoi(41), .42, .5), (keng(2900, .5, 42), .62, .4), (keng(2700, .4, 43), .78, .25)), .7)
    D['Kim châm phóng loạt'] = lambda: L(*[(vut(.16, 2600, 7200, 3., .3, 50 + i), i * .085, .9, r.uniform(-.7, .7)) for i in range(8)], *[(go_(1500 + 80 * i, .07, 60 + i), .25 + i * .085, .35, .3) for i in range(8)])
    D['Roi rau quất vút'] = lambda: L((vut(.28, 500, 5200, 2.2, .8, 70), 0, 1.3), (no(.06, 71, 1500, 12000), .25, 1.), (loc(nhieu(.3, 72), 2000, 7000) * tat(.3, .25) * 1.2, .28, .4))
    D['Gậy gỗ va côm cốp'] = lambda: V(L(*[(go_(f, .2, 80 + i), t, .9, p) for i, (f, t, p) in enumerate([(520, 0, -.3), (640, .17, .3), (480, .34, -.2), (700, .46, .2), (560, .58, 0), (820, .80, 0)])]), .4, .15)
    D['Nồi đồng úp đầu'] = lambda: V(L((dong(330, 2.6, 2.2), 0, .9), (go_(260, .15, 90), 0, .6)), 1.0)
    D['Nắp nồi đỡ chiêu'] = lambda: V(L((dong(620, 1.8, 1.5), 0, .8), (keng(1900, .8, 91), .01, .5), (bum(80, .3, .3, 92), 0, .5)), .8)
    D['Điểm huyệt tạch'] = lambda: L((go_(900, .08, 93), 0, .9), (gloc(1568, .9), .03, .5), (song(duong(.35, [(0, 900), (1, 240)]), (1, .3)) * tat(.35, .3) * .4, .22, .6))
    D['Gà gáy nội công'] = lambda: L((bi('AT076'), 0, 1.), (V(um(1.5, 60, 90, .5) * duong(1.5, [(0, 0), (.5, 1), (1, 0)]), .8), .4, .16), (bum(60, .7, .2, 95), 1.15, .25))
    D['Trâu rống công lực'] = lambda: V(L((bi('AT097'), 0, 1.), (um(1.6, 50, 70, .5) * tat(1.6, 1.6), .15, .35)), 1.0, .22)
    D['Mõ làng rao việc'] = lambda: V(L(*[(go_(430 if i % 2 else 520, .2, 100 + i), t, 1., 0) for i, t in enumerate([0, .42, .84, 1.05, 1.26, 1.47, 1.62, 1.75, 1.86, 1.95])]), .8, .2)
    D['Trống đình ba hồi'] = lambda: V(L(*[(trongDa(78, .9, .7, 1.8, 110 + i), t, .9 if i < 3 else .55 + .03 * i, 0) for i, t in enumerate([0, .55, 1.1, 1.6, 1.82, 2.02, 2.2, 2.36, 2.5, 2.63, 2.75, 3.1])]), 1.2, .25)
    D['Chiêng khai cuộc tỉ võ'] = lambda: V(L((dong(150, 4.5, 4.2), 0, 1.), (trongDa(60, .7, .4, 1.6, 120), 0, .6)), 1.8, .3)
    D['Chuông đình ngân'] = lambda: V(L((dong(262, 4.5, 4.4), 0, .9), (go_(200, .2, 121), 0, .4)), 2.2, .35)
    def loa():
        x = giong(duong(1.6, [(0, 210), (.2, 330), (.6, 300), (1, 220)]), [(0, 'a'), (.4, 'o'), (.7, 'ơ'), (1, 'a')], 1.1, .9, .02, 122, .01) * duong(1.6, [(0, 0), (.08, 1), (.45, .9), (.5, .2), (.56, 1), (1, 0)])
        x = np.tanh(loc(x, 500, 3200) * 5) * .4; rit = np.sin(PI2 * 2450 * T(.7)) * duong(.7, [(0, 0), (.8, .5), (1, 0)]); return V(L((rit, 0, .5), (x, .55, 1.), (x, .88, .4), (x, 1.2, .18), (loc(nhieu(2.4, 123), 1500, 6000), 0, .08)), .9, .25)
    D['Loa làng hú và rè'] = loa
    D['Mắm sôi ọc ọc'] = lambda: L((bi('AT454')[:, :int(2.6 * SR)], 0, .55), *[(song(duong(.10, [(0, f), (1, f * 2.6)])) * hinh(int(.10 * SR), .004, .06), t, r.uniform(.15, .4), p) for f, t, p in [(r.uniform(180, 520), r.uniform(0, 2.3), r.uniform(-.5, .5)) for _ in range(26)]])
    D['Mùi mắm lan tới'] = lambda: V(L((song(duong(1.8, [(0, 140), (.3, 175), (.5, 150), (.8, 190), (1, 120)]) * (1 + .03 * np.sin(PI2 * 6 * T(1.8))), (1, .7, .5, .35, .2)) * duong(1.8, [(0, 0), (.3, 1), (1, 0)]) * .4, 0, 1.), (vut(1.8, 300, 900, 1.3, .5, 125), 0, .5)), .7)
    D['Tiền đồng rơi'] = lambda: L(*[(keng(r.uniform(2600, 4300), .5, 130 + i), t, .55, r.uniform(-.6, .6)) for i, t in enumerate(np.cumsum(np.r_[0, r.uniform(.03, .16, 13)]))])
    D['Dấu mộc đóng cộp'] = lambda: V(L((bum(110, .25, .9, 140), 0, 1.), (go_(210, .14, 141), 0, .9), (loc(nhieu(.2, 142), 1500, 6000) * tat(.2, .15) * 1.5, .22, .25)), .35, .15)
    D['Bàn tính gảy lách cách'] = lambda: L(*[(go_(r.uniform(1300, 2300), .06, 150 + i), t, .8, r.uniform(-.3, .3)) for i, t in enumerate(np.cumsum(np.r_[0, r.choice([.07, .09, .12, .22], 17)]))])
    D['Giấy nợ bay phần phật'] = lambda: L(*[(loc(nhieu(.14, 170 + i), 900, 7000) * np.sin(np.pi * np.linspace(0, 1, int(.14 * SR))) ** 2 * 2.2, i * .11 + r.uniform(0, .05), r.uniform(.4, .9), r.uniform(-.8, .8)) for i in range(14)])
    D['Phân thân bụp bụp'] = lambda: L(*[(L((no(.13, 190 + i, 300, 4000), 0, .8), (song(duong(.14, [(0, 260 + 70 * i), (1, 620 + 90 * i)]), (1, .3)) * hinh(int(.14 * SR), .004, .09), 0, .8)), i * .16, .9) for i in range(5)])
    D['Bóng tổ sư hiện về'] = lambda: V(L((dam(sum(np.sin(PI2 * f * T(3.4) + i) for i, f in enumerate([220, 277.2, 329.6, 440, 660])) * .14, (0, 0), (.35, 1), (1, 0)), 0, 1.), *[(gloc(f, 1.6), .3 + i * .28, .22, (i - 3) * .25) for i, f in enumerate([880, 1109, 1319, 1760, 1319, 2217, 1760])]), 2.4, .45)
    D['Cửa thời gian mở'] = lambda: V(L((dam(um(2.6, 50, 420, .6), (0, 0), (.8, 1), (1, 0)), 0, .9), (np.flip(vut(1.4, 300, 3800, 1.8, .2, 200)), .9, 1.), (chuong(1480, 1.6), 2.2, .3), *[(go_(1800, .05, 201 + i), i * .30 * (1 - i * .05), .5) for i in range(8)]), 1.5, .35)
    D['Ngói rơi loảng xoảng'] = lambda: V(L(*[(ngoi(210 + i), t, r.uniform(.5, 1.), r.uniform(-.6, .6)) for i, t in enumerate(np.cumsum(np.r_[0, r.uniform(.04, .17, 13)]))], (bum(90, .3, .3, 225), .2, .4)), .5)
    def loRen():  # lửa than của kho Bi lặp vòng, bễ thổi, búa nện đe ba nhịp
        d = 14; n = trong(d); q = R(320); l = bi('AT035'); h = vang(moc(1200, 1.0, [(1, 1, .5), (2.32, .8, .35), (4.25, .7, .25), (6.6, .5, .15)], 3, 3.), .6, .15); k = l.shape[1]; w = np.sin(np.pi * np.arange(k) / k) ** .6
        for i in range(int(d * SR / (k * .7)) + 1): dat(n, l * w, (i * k * .7 / SR) % d, .5, 0, True)
        for i in range(7): dat(n, loc(nhieu(1.3, 330 + i, 'hong'), 200, 1500) * np.sin(np.pi * np.linspace(0, 1, int(1.3 * SR))) ** 2, i * 2., .5, -.4, True)
        for i, t in enumerate([1., 1.5, 2., 4.9, 5.4, 5.9, 8.8, 9.3, 9.8, 12.2, 12.7]): dat(n, h, t, .30 + .04 * (i % 3), .35, True)
        return n
    D['Nền lò rèn đỏ lửa'] = loRen
    D['Vách thủng rầm'] = lambda: V(L((bum(62, .8, 1., 230), 0, 1.), (no(.5, 231, 300, 6000), 0, .7), *[(go_(r.uniform(260, 620), .16, 232 + i), .08 + i * .07 + r.uniform(0, .05), .6, r.uniform(-.7, .7)) for i in range(10)]), .7)
    D['Đất nứt rền'] = lambda: V(L((dam(loc(nhieu(2.2, 240, 'nau'), 30, 260), (0, .2), (.4, 1), (1, 0)) * 3.2, 0, 1.), *[(no(.07, 241 + i, 500, 5000), .1 + i * .13 + r.uniform(0, .08), r.uniform(.3, .8), r.uniform(-.8, .8)) for i in range(13)]), .9)
    D['Chữ tên chiêu hiện ra'] = lambda: V(L((vut(.3, 500, 3200, 1.8, .8, 260), 0, .9), (trongDa(84, .5, .6, 1.8, 261), .26, 1.), (dong(440, 1.6, 1.3), .27, .5)), .9, .25)
    def hieu():  # nhạc hiệu kênh: trống, tranh, chiêng, mõ nhại
        N = [(0, 392), (.18, 440), (.36, 523), (.54, 587), (.72, 784), (1.08, 659), (1.26, 784), (1.62, 1047)]
        return V(L(*[(trongDa(80, .5, .6, 1.8, 270 + i), t, .9) for i, t in enumerate([0, .36, .72, 1.08, 1.26, 1.62])], *[(dayBat(f, 1.4, .8, None, i), t, .8, (i % 3 - 1) * .3) for i, (t, f) in enumerate(N)], *[(dayBat(f / 2, 1.4, .6, None, 20 + i), t, .4) for i, (t, f) in enumerate(N) if i % 2 == 0], (dong(196, 2.6, 2.4), 1.62, .6), (go_(520, .2, 290), 2.35, .8), (go_(430, .2, 291), 2.53, .8)), 1.1, .25)
    D['Nhạc hiệu Võ Lâm Luận Kiếm'] = hieu
    def nenL(d, lop):
        n = trong(d); q = R(300)
        for f, t, g, p in lop(q): dat(n, f, t, g, p, True)
        return n
    def nenBi(ma, lop):  # lấy nền đã duyệt của kho Bi rồi rải thêm tiếng của làng
        n = bi(ma).copy(); q = R(300); d = n.shape[1] / SR
        for f, t, g, p in lop(q, d): dat(n, f, t, g, p, True)
        return n
    D['Nền chợ Làng Chưởng'] = lambda: nenBi('AT009', lambda q, d: [(go_(q.uniform(400, 900), .15, i), q.uniform(0, d - 1), .05, q.uniform(-.8, .8)) for i in range(7)] + [(bi('AT076'), 5.2, .05, .8), (V(dong(620, 1.4, 1.1), .6), 9.5, .05, -.6)])
    D['Nền sân đình đại hội'] = lambda: nenBi('AT169', lambda q, d: [(trongDa(78, .8, .6, 1.8, 313 + i), t, .10, .5) for i, t in enumerate([2., 2.5, 3., d - 4, d - 3.5, d - 3.])] + [(V(dong(150, 3., 2.6), 1.), 6.5, .05, -.4)])
    return D
if __name__ == '__main__':
    import importlib.util
    def locD(c): return loc(c, 28, None)
    def kw(x):
        y = lfilter([1.53512485958697, -2.69169618940638, 1.19839281085285], [1, -1.69065929318241, .73248077421585], x); y = lfilter([1, -2, 1], [1, -1.99004745483398, .99007225036621], y); n = int(.4 * SR); h = n // 4; y = np.pad(y, ((0, 0), (0, max(0, n - y.shape[1]))))
        P = np.array([(y[:, i:i + n] ** 2).mean(1).sum() for i in range(0, y.shape[1] - n + 1, h)]); A = -.691 + 10 * np.log10(P + 1e-12); P1 = P[A > -70]
        if not len(P1): return -99.
        g = -.691 + 10 * np.log10(P1.mean()) - 10; return float(-.691 + 10 * np.log10(P[(A > -70) & (A > g)].mean()))
    dt = lambda x: float(20 * np.log10(max(np.max(np.abs(resample_poly(c, 4, 1))) for c in x) + 1e-9)); O = []
    for i, (ten, f) in enumerate(AL().items(), 1):
        ma = f'AL{i:03d}'; vong = ten.startswith('Nền'); x = np.atleast_2d(f()); x = np.vstack([x, x]) if x.shape[0] == 1 else x; x = np.nan_to_num(x); muc = -27. if vong else -16.
        if not vong:
            x = np.vstack([locD(c) for c in x]); e = np.max(np.abs(x), 0); k = np.nonzero(e > e.max() * 10 ** (-52 / 20))[0]; x = x[:, max(0, k[0] - 240):min(x.shape[1], k[-1] + 2400)].copy(); q = min(2400, x.shape[1] // 4); x[:, -q:] *= np.linspace(1, 0, q); x[:, :48] *= np.linspace(0, 1, 48)
        x *= 10 ** ((muc - kw(x)) / 20); tr = -3. if ma in ("AL020", "AL037", "AL045", "AL046", "AL029", "AL023", "AL043") else -2.; p = 10 ** (tr / 20)
        for _ in range(3):
            if dt(x) <= tr: break
            k = p * .7; a = np.abs(x); x = np.where(a > k, np.sign(x) * (k + (p * .97 - k) * np.tanh((a - k) / (p * .97 - k))), x); d = dt(x)
            if d > tr: x *= 10 ** ((tr - d) / 20)
        with sf.SoundFile(RA / f'{ma}.ogg', 'w', SR, 2, 'VORBIS', format='OGG') as o:
            o.title = ten; o.comment = 'Am thanh do may tao bang cong thuc'; y = x.T.astype(np.float32); [o.write(y[j:j + SR]) for j in range(0, len(y), SR)]
        y, _ = sf.read(RA / f'{ma}.ogg'); y = y.T; lang = int(np.argmax(np.max(np.abs(y), 0) > .01) / 48); O.append({"lang_dau_ms": lang, 'ma': ma, 'ten': ten, 'giay': round(y.shape[1] / SR, 2), 'lufs': round(kw(y), 1), 'dinh': round(dt(y), 1), 'kb': (RA / f'{ma}.ogg').stat().st_size // 1024, 'vong': vong, 'im': round(float((np.max(np.abs(y), 0) < .002).mean()), 2), 'lech': round(float(10 * np.log10((y[0] ** 2).mean() / ((y[1] ** 2).mean() + 1e-12))), 1)}); print(O[-1], flush=True)
    (G / 'do-am.json').write_text(json.dumps(O, ensure_ascii=False, indent=0), 'utf8')
