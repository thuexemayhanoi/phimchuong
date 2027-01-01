"""Đo chuyển động THẬT trong một video: phân biệt nhân vật, vật thể tự cử động với ảnh tĩnh bị phóng, lia, rung.

  python3 xuong/do_dong.py video.mp4 [--json ra.json]
  python3 xuong/do_dong.py --tu-kiem video.mp4     # dựng video giả từ một khung ảnh (zoom, lia, rung, phóng hai lớp) và đòi máy đo phải đánh trượt

Cách đo: lấy luồng quang học giữa hai khung cách nhau 1/10 giây, tìm phép phẳng (homography) khớp nhất với cả khung hình rồi trừ đi.
Ảnh tĩnh dù phóng hay lia kiểu nào cũng chỉ là một phép phẳng, nên phần còn lại gần bằng 0. Vật cử động thật, hoặc máy quay đi trong không gian có gần có xa, thì phần còn lại lớn.
"""
import sys, json, subprocess, tempfile, os
import numpy as np, cv2
W = 270; NGUONG, NGUONG_GIAY = .040, .020; TINH_NGAN, TINH_DAI = (.08, 2), (.20, 5)   # (tỉ lệ số giây lặng, chuỗi lặng dài nhất): phim ngắn và phim trên 5 phút. Phim kể chuyện 10 phút có đoạn nhân vật ngồi nghe, ngồi nghĩ; ảnh tĩnh giả thì giây nào cũng lặng nên vẫn trượt
#  # xem --tu-kiem: ảnh tĩnh giả phải nằm dưới, phim thật nằm trên rất xa
def khung(f, fps=20):
    J = json.loads(subprocess.check_output(['ffprobe', '-v', 'error', '-select_streams', 'v', '-show_entries', 'stream=width,height', '-of', 'json', f]))['streams'][0]; h = int(W * J['height'] / J['width']) // 2 * 2
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', f, '-vf', f'fps={fps},scale={W}:{h}:flags=area,format=gray', '-f', 'rawvideo', '-'], stdout=subprocess.PIPE); K = []
    while True:
        b = p.stdout.read(W * h)
        if len(b) < W * h: break
        K.append(np.frombuffer(b, np.uint8).reshape(h, W))
    return K, fps
def cap(a, b, dis):
    """một cặp khung → (tỉ lệ diện tích cử động ngoài phép phẳng, độ lớn phần dư, độ lớn tổng, có phải cú cắt không)"""
    cat = np.abs(a.astype(int) - b).mean() > 38; q = dis.calc(a, b, None); h, w = a.shape; y, x = np.mgrid[6:h - 6:9, 6:w - 6:9]; s = np.stack([x.ravel(), y.ravel()], 1).astype(np.float32); d = s + q[y.ravel(), x.ravel()]; M, _ = cv2.findHomography(s, d, cv2.USAC_MAGSAC, .6, maxIters=3000, confidence=.999)
    if M is None: return 0, 0, 0, cat
    Y, X = np.mgrid[0:h, 0:w].astype(np.float32); z = M[2, 0] * X + M[2, 1] * Y + M[2, 2]; rx = q[..., 0] - ((M[0, 0] * X + M[0, 1] * Y + M[0, 2]) / z - X); ry = q[..., 1] - ((M[1, 0] * X + M[1, 1] * Y + M[1, 2]) / z - Y); r = np.hypot(rx, ry)
    # sai khác ảnh sau khi đã nắn theo phép phẳng: ảnh tĩnh nắn xong thì trùng khít
    nan = cv2.warpPerspective(b, M, (w, h), flags=cv2.INTER_LINEAR | cv2.WARP_INVERSE_MAP, borderMode=cv2.BORDER_REPLICATE); du = cv2.GaussianBlur(np.abs(nan.astype(np.float32) - a), (5, 5), 0)[6:-6, 6:-6]; dong = (r[6:-6, 6:-6] > .9) & (du > 8)
    return float(dong.mean()), float(np.percentile(r[6:-6, 6:-6], 95)), float(np.hypot(q[..., 0], q[..., 1]).mean()), bool(cat)
def do(f, fps=20):
    K, fps = khung(f, fps); dis = cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM); L = [cap(K[i], K[i + 2], dis) for i in range(0, len(K) - 2)]; D = np.array([x[0] for x in L]); cat = np.array([x[3] for x in L], bool); n1 = fps; giay = []
    for i in range(0, len(D), n1):
        g = ~cat[i:i + n1]; d = D[i:i + n1][g]; giay.append(round(float(d.mean()) if len(d) else 0, 4))
    tinh = [i for i, g in enumerate(giay) if g < NGUONG_GIAY]; dai = mx = 0
    for g in giay: dai = dai + 1 if g < NGUONG_GIAY else 0; mx = max(mx, dai)
    r = dict(tep=os.path.basename(f), giay=round(len(K) / fps, 2), dien_tich_cu_dong_trung_binh=round(float(D[~cat].mean()), 4), dien_tich_cu_dong_trung_vi=round(float(np.median(D[~cat])), 4), tung_giay=giay, giay_khong_co_cu_dong_that=tinh, chuoi_tinh_dai_nhat=mx, so_cu_cat=int((cat & ~np.r_[False, cat[:-1]]).sum()))
    tl, ch = TINH_DAI if len(giay) > 300 else TINH_NGAN; r['nguong_giay_lang'] = [tl, ch]; r['dat'] = bool(r['dien_tich_cu_dong_trung_binh'] >= NGUONG and len(tinh) <= max(1, len(giay) * tl) and mx <= ch); return r
def tu_kiem(f):
    """video giả làm từ đúng một khung của video thật; máy đo phải cho TRƯỢT hết, còn video thật phải ĐẠT"""
    c = cv2.VideoCapture(f); n = int(c.get(7)); A = []; r = {}
    for k in (.2, .5, .85):
        c.set(1, int(n * k)); ok, a = c.read(); A.append(cv2.resize(a, (540, int(540 * a.shape[0] / a.shape[1]) // 2 * 2)))
    c.release(); h, w = A[0].shape[:2]
    with tempfile.TemporaryDirectory() as d:
        for ten in ('phóng vào ảnh tĩnh', 'lia ảnh tĩnh', 'phóng và rung ảnh tĩnh', 'ảnh tĩnh nghiêng phối cảnh'):
            L = []
            for a in A:
                p = f'{d}/a.mp4'; o = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{w}x{h}', '-r', '30', '-i', '-', '-pix_fmt', 'yuv420p', '-crf', '18', p], stdin=subprocess.PIPE, stderr=subprocess.DEVNULL)
                for i in range(150):
                    u = i / 149; z = 1.05 + .35 * u if 'phóng' in ten else 1.25; dx = (u - .5) * .2 * w if 'lia' in ten else 0; dy = 0
                    if 'rung' in ten: dx += 7 * np.sin(i * 1.9); dy += 7 * np.cos(i * 2.3)
                    M = np.array([[z, 0, w / 2 - z * w / 2 + dx], [0, z, h / 2 - z * h / 2 + dy], [0, 0, 1.]])
                    if 'nghiêng' in ten: M[2, 0] = (u - .5) * .0006; M[2, 1] = (u - .5) * .0002
                    o.stdin.write(cv2.warpPerspective(a, M, (w, h), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE).tobytes())
                o.stdin.close(); o.wait(); L.append(do(p))
            r[ten] = dict(dat=any(q['dat'] for q in L), cu_dong_cao_nhat=max(q['dien_tich_cu_dong_trung_binh'] for q in L))
    q = do(f); r['video thật'] = dict(dat=q['dat'], cu_dong=q['dien_tich_cu_dong_trung_binh']); r['may_do_dung'] = q['dat'] and not any(v['dat'] for k, v in r.items() if k != 'video thật'); return r
if __name__ == '__main__':
    a = [x for x in sys.argv[1:] if not x.startswith('--')]
    if '--tu-kiem' in sys.argv: print(json.dumps(tu_kiem(a[0]), ensure_ascii=False, indent=1))
    else:
        r = do(a[0]); print(json.dumps(r, ensure_ascii=False))
        if '--json' in sys.argv: json.dump(r, open(a[1], 'w', encoding='utf8'), ensure_ascii=False, indent=1)
