"""Đồ nghề tổng hợp âm thanh: mọi tiếng được tính bằng công thức, không dùng bản thu hay bộ mẫu của người khác."""
import numpy as np
from scipy.signal import lfilter, butter, sosfilt, fftconvolve, iirpeak, resample_poly
SR = 48000
PI2 = 2 * np.pi
def R(s): return np.random.default_rng(s)
def T(d): return np.arange(int(d * SR)) / SR
def loc(x, lo=None, hi=None, bac=2):
    if lo and hi: s = butter(bac, [lo, min(hi, SR * .49)], 'bandpass', fs=SR, output='sos')
    elif lo: s = butter(bac, lo, 'highpass', fs=SR, output='sos')
    else: s = butter(bac, min(hi, SR * .49), 'lowpass', fs=SR, output='sos')
    return sosfilt(s, x)
def nhieu(d, sd=0, mau='trang'):
    n = int(d * SR); x = R(sd).standard_normal(n)
    if mau == 'trang': return x * .3
    F = np.fft.rfft(x); f = np.fft.rfftfreq(n, 1 / SR); f[0] = f[1]
    F *= f ** (-.5 if mau == 'hong' else -1.0); y = np.fft.irfft(F, n); return y / (np.std(y) + 1e-9) * .3
def nhieuVong(d, g, sd=0):
    """tiếng ồn lặp vòng không vấp: g(f) là độ lớn theo tần số"""
    n = int(d * SR); f = np.fft.rfftfreq(n, 1 / SR); r = R(sd)
    F = g(np.maximum(f, 1)) * np.exp(1j * r.uniform(0, PI2, len(f))); y = np.fft.irfft(F, n); return y / (np.std(y) + 1e-9)
def dai(lo, hi, do=1.): return lambda f: 1 / np.sqrt(1 + (lo / f) ** (4 * do)) / np.sqrt(1 + (f / hi) ** (4 * do)) * f ** -.35
def hinh(n, a=.005, r=.05, cong=1.):
    """bao biên độ: vào nhanh, tắt mềm"""
    e = np.ones(n); A = max(1, int(a * SR)); r_ = max(1, int(r * SR)); A = min(A, n); r_ = min(r_, n)
    e[:A] *= np.linspace(0, 1, A) ** cong; e[-r_:] *= np.linspace(1, 0, r_) ** 1.5; return e
def tat(d, t60, a=.002):
    t = T(d); e = 10 ** (-3 * t / t60); k = int(a * SR); e[:k] *= np.linspace(0, 1, k); return e
def duong(d, L):
    """đường gấp khúc trơn: [(t,giá trị),...] với t trong 0..1"""
    t = np.linspace(0, 1, int(d * SR)); x = np.array([p[0] for p in L]); y = np.array([p[1] for p in L], float); i = np.clip(np.searchsorted(x, t, 'right') - 1, 0, len(x) - 2)
    u = np.clip((t - x[i]) / np.maximum(x[i + 1] - x[i], 1e-9), 0, 1); u = u * u * (3 - 2 * u); return y[i] + (y[i + 1] - y[i]) * u
def pha(f): return PI2 * np.cumsum(f) / SR
def song(f, hai=(1,), d=None):
    p = pha(f if np.ndim(f) else np.full(int(d * SR), f)); return sum(a * np.sin(p * (i + 1)) for i, a in enumerate(hai))
def rang(f, N=30, doc=1.0):
    """sóng răng cưa giới hạn băng tần theo tần số thay đổi"""
    p = pha(f); m = float(np.max(f)); K = min(N, int(SR * .45 / max(m, 20))); return sum(np.sin(p * k) / k ** doc for k in range(1, K + 1))
def cong_huong(x, L):
    """bộ cộng hưởng (formant): L = [(tần số, Q, độ lớn)]; tần số có thể là mảng -> chia khối"""
    y = np.zeros(len(x)); B = 480
    for f, q, a in L:
        if np.ndim(f) == 0:
            b, c = iirpeak(min(f, SR * .45), q, SR); y += a * lfilter(b, c, x)
        else:
            z = np.zeros(2); o = np.empty(len(x))
            for i in range(0, len(x), B):
                b, c = iirpeak(float(np.clip(f[min(i, len(f) - 1)], 40, SR * .45)), q, SR); o[i:i + B], z = lfilter(b, c, x[i:i + B], zi=z)
            y += a * o
    return y
NGUYEN = {'a': (850, 1350, 2700), 'o': (500, 900, 2500), 'u': (330, 750, 2300), 'i': (300, 2300, 3000), 'e': (500, 1900, 2600), 'ơ': (520, 1250, 2500), 'm': (250, 1000, 2200)}
def giong(f0, am, he=1., sang=1.15, hoi=.03, sd=0, rung=0.):
    """giọng tổng hợp: f0 mảng, am = [(t, nguyên âm)...], he = hệ số cỡ thanh quản"""
    n = len(f0); d = n / SR; r = R(sd)
    if rung: f0 = f0 * (1 + rung * np.sin(PI2 * 5.6 * T(d)[:n] + r.uniform(0, 6)))
    f0 = f0 * (1 + .006 * np.interp(np.arange(n), np.arange(n // 2400 + 2) * 2400, r.standard_normal(n // 2400 + 2)))
    s = rang(f0, 40, sang) + hoi * r.standard_normal(n) * 3
    L = []
    for j, (q, a) in enumerate([(7, 1.), (10, .62), (14, .30)]):
        L.append((duong(d, [(t, NGUYEN[v][j] * he) for t, v in am])[:n], q, a))
    return cong_huong(s, L)
def vang(x, t60=1.2, uot=.25, sd=5, som=.02, toi=6000, vong=False):
    """vang phòng: chập với đuôi nhiễu tắt dần; stereo"""
    x = np.atleast_2d(x); x = np.vstack([x, x]) if x.shape[0] == 1 else x
    m = int((t60 * 1.1 + som) * SR); o = []
    for c in range(2):
        h = R(sd + c).standard_normal(m) * 10 ** (-3 * np.arange(m) / SR / t60); h[:int(som * SR)] = 0; h = loc(h, 180, toi, 1); h /= np.sqrt(np.sum(h ** 2)) + 1e-9
        if vong:
            n = x.shape[1]; H = np.zeros(n); 
            for i in range(0, m, n): k = h[i:i + n]; H[:len(k)] += k
            w = np.fft.irfft(np.fft.rfft(x[c]) * np.fft.rfft(H), n); o.append(x[c] * (1 - uot * .4) + w * uot)
        else:
            w = fftconvolve(x[c], h); y = w * uot; y[:x.shape[1]] += x[c] * (1 - uot * .4); o.append(y)
    return np.vstack(o)
def dat(nen, x, t, g=1., pan=0., vong=False):
    """đặt tiếng x (mono hoặc stereo) vào nền stereo ở giây t"""
    x = np.atleast_2d(x); L_, R_ = np.cos((pan + 1) * np.pi / 4) * 1.2, np.sin((pan + 1) * np.pi / 4) * 1.2
    y = np.vstack([x[0] * L_, x[-1] * R_]) * g if x.shape[0] == 1 else x * np.array([[L_], [R_]]) * g; n = nen.shape[1]; i = int(t * SR)
    if vong:
        k = (np.arange(y.shape[1]) + i) % n; 
        if y.shape[1] <= n: nen[:, k] += y
        else:
            for c in range(2): np.add.at(nen[c], k, y[c])
    else:
        e = min(n, i + y.shape[1])
        if i < n: nen[:, i:e] += y[:, :e - i]
    return nen
def trong(d): return np.zeros((2, int(d * SR)))
def dayBat(f, d=1.2, sang=.5, t60=None, sd=0):
    """dây gảy Karplus-Strong"""
    n = int(d * SR); N = SR / f; k = int(N - .5); fr = N - .5 - k; g = 10 ** (-3 / (f * (t60 or min(3.5, 240 / f + .5)))); x = np.zeros(n); b = R(sd).uniform(-1, 1, k); x[:k] = loc(np.concatenate([b, b]), None, 900 + 9000 * sang, 1)[k:]
    a = np.zeros(k + 3); a[0] = 1; a[k] -= g * (1 - fr) * .5; a[k + 1] -= g * .5; a[k + 2] -= g * fr * .5; y = lfilter([1], a, x); return loc(y, 40, None, 1) * hinh(n, .001, .08)
def moc(f, d, L, sd=0, cung=.3):
    """vật thể gõ: tổng các dao động riêng L=[(tỉ lệ, biên độ, t60)]"""
    t = T(d); r = R(sd); y = sum(a * np.sin(PI2 * f * k * t + r.uniform(0, .6)) * 10 ** (-3 * t / z) for k, a, z in L if f * k < SR * .46)
    c = int(.004 * SR); q = np.zeros(len(t)); q[:c] = r.standard_normal(c) * np.linspace(1, 0, c); return (y + cung * loc(q, 800, 9000, 1)) * hinh(len(t), .0008, .03)
marimba = lambda f, d=.9: moc(f, d, [(1, 1, .55), (3.93, .28, .16), (9.2, .10, .06)], 1, .25)
xylo = lambda f, d=.6: moc(f, d, [(1, 1, .32), (3.0, .35, .12), (6.1, .16, .06)], 2, .35)
chuong = lambda f, d=2.: moc(f, d, [(1, 1, 1.8), (2.0, .35, 1.2), (2.76, .5, .9), (5.4, .28, .45), (8.9, .12, .2)], 3, .06)
gloc = lambda f, d=1.3: moc(f, d, [(1, 1, 1.1), (2.76, .22, .5), (5.4, .12, .22)], 4, .08)
dong = lambda f, d=4., t=4.: moc(f, d, [(1, 1, t), (1.19, .55, t * .8), (1.5, .5, t * .7), (2.0, .8, t * .6), (2.74, .5, t * .4), (3.76, .3, t * .3), (5.2, .2, t * .2)], 5, .1)
def trongDa(f=70, d=.6, cung=.4, tut=1.6, sd=0): t = T(d); q = f * (1 + (tut - 1) * np.exp(-t * 28)); return np.sin(pha(q)) * tat(d, d * .8) + cung * loc(R(sd).standard_normal(len(t)), 300, 4500, 1) * tat(d, .05) * .5
def snare(d=.22, sd=0): return .6 * loc(nhieu(d, sd), 1200, 9000) * tat(d, .16) * 2.4 + .5 * np.sin(PI2 * 190 * T(d)) * tat(d, .09)
def hat_(d=.06, sd=0): return loc(nhieu(d, sd), 7000, 15000) * tat(d, d * .8) * 2.6
def lac(d=.09, sd=0): return loc(nhieu(d, sd), 4500, 11000) * np.sin(np.pi * np.linspace(0, 1, int(d * SR))) ** 2 * 2.
def vut(d, f1, f2, q=1.6, dinh=.5, sd=0):
    """vù: dải nhiễu quét tần số"""
    n = int(d * SR); x = nhieu(d, sd) * 2.4; y = cong_huong(x, [(duong(d, [(0, f1), (dinh, max(f1, f2) * 1.0 if f1 < f2 else f1), (1, f2)])[:n], q, 1.), (duong(d, [(0, f1 * 1.9), (1, f2 * 1.9)])[:n], q, .4)]); return y * duong(d, [(0, 0), (dinh, 1), (1, 0)])[:n] ** 1.4
def giot(f=900, d=.09, len_=1.9): t = T(d); return np.sin(pha(f * (1 + (len_ - 1) * (t / d) ** 1.5))) * hinh(len(t), .003, d * .7)
def loxo(d=.7, f=150, sau=9, nh=1.0): t = T(d); q = f * (1 + .9 * np.exp(-t * 3.2) * np.sin(PI2 * sau * t * (1 + t * .8)) * nh + .5 * t); return song(q, (1, .55, .4, .25, .16)) * tat(d, d * 1.0) * .5
def chim(kieu=0, sd=0):
    r = R(sd); o = []
    if kieu == 0:
        for i in range(r.integers(3, 7)): d = r.uniform(.05, .11); f = r.uniform(3200, 5200); o += [song(duong(d, [(0, f * 1.25), (.4, f * .85), (1, f * r.uniform(1., 1.35))]), (1, .12)) * hinh(int(d * SR), .01, .03), np.zeros(int(r.uniform(.03, .11) * SR))]
    elif kieu == 1:
        f = r.uniform(2300, 3000)
        for q, d in [(1, .16), (1.26, .13), (.94, .28)]: o += [song(duong(d, [(0, f * q * .92), (.3, f * q), (1, f * q * .97)]), (1, .08)) * hinh(int(d * SR), .02, .06), np.zeros(int(.05 * SR))]
    elif kieu == 2:
        d = r.uniform(.5, .9); f = r.uniform(3800, 4800); t = T(d); o = [song(f * (1 + .16 * np.sin(PI2 * r.uniform(16, 24) * t)), (1, .1)) * hinh(len(t), .06, .15)]
    else:
        for i in range(2): d = .20; f = 620; o += [song(duong(d, [(0, f * .85), (.3, f), (1, f * .88)]), (1, .35, .12)) * hinh(int(d * SR), .04, .08), np.zeros(int(.12 * SR))]
    return np.concatenate(o) * .5
def deMen(d=.35, f=4300): t = T(d); return np.sin(PI2 * f * t) * (np.sin(PI2 * 28 * t) > -.1) * np.sin(np.pi * t / d) ** .5 * .4
def ech(sd=0): r = R(sd); f = r.uniform(75, 120); d = r.uniform(.18, .32); return cong_huong(rang(np.full(int(d * SR), f), 40, .7), [(r.uniform(480, 720), 8, 1), (r.uniform(1300, 1900), 9, .7)]) * hinh(int(d * SR), .02, .08) * .6
def cuoi(d=.5, a=0): return 1
def chuan(x, dinh=.9): return x / (np.max(np.abs(x)) + 1e-9) * dinh
