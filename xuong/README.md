# Xưởng phim Làng Chưởng

Biến kịch bản và 1.301 tài sản thành phim hoàn chỉnh trên máy thường: chỉ dùng CPU, không cần card đồ họa, không gọi API trả phí.

```sh
sh xuong/lam.sh xuong/thu/co-nguoi-30s            # trọn một phim: giọng → thời gian biểu → soát → trộn → quay → ghép → QA
sh xuong/lam.sh xuong/thu/co-nguoi-30s --nhanh    # xem thử bố cục, khung nhỏ, khoảng một phút rưỡi
```

Khâu nào xong rồi thì bỏ qua, ngắt giữa chừng chạy lại là nối tiếp. Cài một lần: `cd tai-san/kho && npm i`, `sh cong-cu/vieneu/scripts/install.sh --precision fp32 --with-asr --asr-model small`, Google Chrome, ffmpeg, `pip install numpy scipy soundfile opencv-python openpyxl`.

## Dây chuyền

| Khâu | Lệnh | Ra |
|---|---|---|
| Dịch kịch bản thành bản dàn cảnh nháp | `python3 xuong/dich.py S006 --ra production/S006` | `kich.json` có dấu `nhap` |
| Đạo diễn: chỗ đứng, động tác, góc máy, đồ vật theo từng câu | `python3 xuong/dao_dien.py L01 [--chot]`, lời chỉ đạo ở `xuong/dao-dien/L01.txt` | `kich.json`; `--chot` bỏ dấu `nhap` sau khi đã xem thử hết phim |
| Giọng thật và khẩu hình từng tiếng | `giong.py`; câu chưa đạt thì `giong.py <phim> --lam-lai 6` | `ra/giong/*.wav`, `ra/giong.json` |
| Thu giọng cả lô trên máy GitHub | `may_chu.py giong <phim…>`, `may_chu.py lay-giong` | như trên |
| Thời gian biểu bám theo tiếng nói, phụ đề rời | `lap.mjs` | `ra/phim.json`, `ra/phim.srt` |
| Soát chuyển động trước khi quay | `soat.mjs` | `ra/soat.json` |
| Trộn giọng, tiếng động, nhạc | `tron.py` | `ra/tieng.wav`, `ra/bus/`, `ra/am.json` |
| Quay bằng CPU, nối tiếp được, chia máy được | `quay.mjs` (`--phan 0/4`) | `ra/khung/` |
| Nhờ máy GitHub quay hộ | `may_chu.py gui`, `may_chu.py lay` | `ra/doan/` |
| Ghép | `ghep.py` | MP4, không chèn phụ đề; phim dài khoảng 300 MB |
| QA bản đã ghép | `qa.py` | `ra/qa.json` |
| Ảnh bìa | `node xuong/bia.mjs L01`, cảnh bìa ở mục `[bìa]` | `L01.jpg` |
| Đóng gói giao: SRT, JSON SEO, kịch bản cuối, báo cáo QA | `python3 xuong/giao.py production/L01`, lời SEO ở mục `[seo]` | `L01.srt`, `L01.json`, `L01-script.md`, `L01-qa.json` |
| Đo chuyển động thật, tự kiểm máy đo | `do_dong.py --tu-kiem` | |
| Đo cử động của cả kho tài sản | `do-tai-san.mjs` | `tai-san/do-chuyen-dong.json` |

## Engine hình (`may/`)

- `dien-vien.js`: chồng nhiều lớp diễn: 67 động tác của kho hòa vào nhau, đi và chạy khớp quãng đường nên không trượt chân, quay đầu theo người đang nói, thở, chớp mắt, nét mặt, nhép miệng. Nhân vật có râu che miệng thì cả đầu và ria rung theo tiếng.
- `khung-khac.js`: con vật bốn chân, có cánh, bò sát, đám đông.
- `mieng.js`: miệng vẽ lại từng khung theo khẩu hình tiếng Việt (mở, bè, tròn, khép môi, chạm răng).
- `may-quay.js`: máy quay đi thật trong không gian; 12 kiểu có sẵn hoặc tự đặt khóa; bám người, rung có chủ đích.
- `hieu-ung.js`: chưởng, tụ lực, nổ, vệt lao, hào quang, chữ khối, CTA; `kho:<tên>` gọi 243 hiệu ứng của Làng Chưởng.
- `san-khau.js`: dựng cảnh một lần, diễn lại đúng mọi thứ của giây bất kỳ. Cùng một giây luôn ra cùng một hình.
- `may-chup.js`: mỗi khung là ba hình ở ba thời điểm, lệch nhau một phần điểm ảnh, rồi ghép lại: vừa nhòe chuyển động thật vừa mịn cạnh. `giam-luoi.js` bớt lưới cho đám đông và cây.
- `co-nguoi.js`, `luat-co-tuong.js`: bàn cờ người và bộ kiểm luật cờ tướng. Nước sai luật là dừng, không dựng.

## Quay nhanh tới đâu

Đo ngày 01/01/2027 trên máy 2 nhân, 8 GB, clip cờ người 900 khung 1080×1920:

| | Trước | Nay |
|---|---|---|
| Một khung | 2,5 giây | 0,71 giây |
| Cả clip 30 giây | 37 phút | 10 phút 41 giây |
| Giống bản chuẩn 15 mẫu (PSNR, cao hơn là tốt hơn) | 31,9 dB | 34,5 dB |

Một Short 168 giây vì vậy mất khoảng 1 giờ quay, phim dài 10 phút khoảng 3 giờ rưỡi.

Ba nguyên nhân chậm đã sửa, đều tìm ra bằng cách đo từng công đoạn:

1. Khử răng cưa 4 mẫu của trình vẽ CPU làm mỗi điểm ảnh bị tô hai lần và tắt việc bỏ qua điểm bị che. Nay vẽ ba hình lệch nhau ở cỡ 75% rồi ghép.
2. Mỗi khung vẽ lại bóng của cả làng. Nay bóng của cảnh đứng yên được giữ theo góc máy, chỉ vẽ thêm bóng của người và vật động, đám đông đổ bóng bằng lưới thưa.
3. three.js xếp vật theo chất liệu nên tô cả phần bị che. Nay vẽ từ gần ra xa.

`--net` quay bốn hình đủ cỡ, chậm khoảng gấp đôi, dành cho cảnh có nhiều chữ nhỏ.

## Quay bằng nhiều máy

```sh
python3 xuong/may_chu.py gui production/S002 --may 4    # đẩy nhánh quay/S002, máy GitHub tự quay
python3 xuong/may_chu.py lay production/S002            # chờ xong, tải về, ghép với tiếng, xóa nhánh
```

- Repo công khai nên máy chuẩn của GitHub miễn phí. Mỗi máy quay nhanh ngang máy 2 nhân ở trên: đo 0,72 và 0,80 giây một khung, nên 4 máy nhanh gần gấp 4, cộng khoảng một phút cài đặt.
- Máy GitHub có lúc phải xếp hàng, nhất là khi repo khác của chủ kênh cũng đang chạy.
- Chrome ở đó mặc định vẽ bằng SwiftShader, chậm gấp 6 tới 10 lần. Workflow đã trỏ sang lavapipe; `quay.mjs` in tên trình vẽ và nhắc nếu rơi lại SwiftShader.
- Luật dùng: AGENTS.md mục 8, điểm 5.

## Viết `kich.json`

Mốc giờ viết theo tiếng nói, đổi giọng thì hình tự chạy theo:

| Cách viết | Nghĩa |
|---|---|
| `"@r1"`, `"@r1.het"` | lúc câu r1 bắt đầu, dứt |
| `"@r1:Xe"` | đúng tiếng "Xe" trong câu r1 |
| `"$no+0.35"` | mốc tự đặt trong `moc` |
| `"+.5"` | nửa giây sau món cha |
| `"trung":"$no"` | động tác đánh chạm đích đúng mốc này |

Mẫu đầy đủ: `thu/co-nguoi-30s/kich.json`.

## Luật của xưởng

1. Không video một ảnh, không phóng lia ảnh tĩnh giả chuyển động, không đồ giữ chỗ. `soat.mjs` bắt góc máy không có ai cử động, và bắt chỗ cùng một giây mà vẽ lại ra hình khác (lỗi này làm người giật vài phân ở chỗ nối khi nhiều Chrome hay nhiều máy cùng quay); `do_dong.py` trừ hết phép phóng, lia, nghiêng rồi mới đo phần còn lại.
2. Máy chỉ ghi điều đo được. Điểm hay, đẹp do người xem chấm vào `qa-xem.json`, ghi rõ ai chấm và xem bằng gì.
3. Bản máy dịch còn dấu `"nhap": true` thì `quay.mjs` không quay bản đầy đủ. Đạo diễn sửa xong mới bỏ dấu.
4. Không sản xuất hàng loạt, không đăng khi chưa có lệnh (AGENTS.md mục 8).

## Nguồn mã

Không kho nguồn nào bị sửa.

| Lấy gì | Từ đâu |
|---|---|
| `khau_hinh.py` chép gần nguyên | `hoathinh` `phim/may/khau_hinh.py`, commit 4b822fe |
| Ý tưởng: mốc theo tiếng nói, soát trước khi vẽ, không kéo tiếng quá +9 dB | `hoathinh` `modules/wuxia` |
| Ý tưởng: hai hướng ánh trời gộp thành hai đèn cố định, trộn nhạc né lời | `bi-video` `xuong/` |
| Ý tưởng: cấm ảnh tĩnh phóng lia làm bằng chứng, chân phải bám đất | `youtube-phimtruong` `docs/QUY_TAC_CU_DONG_PHIM_AI.md` |
| Nét chữ quân cờ `may/chu-co.json` | Noto Serif CJK TC Bold, SIL OFL 1.1 |
