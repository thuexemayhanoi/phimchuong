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
| Giọng thật và khẩu hình từng tiếng | `giong.py` | `ra/giong/*.wav`, `ra/giong.json` |
| Thời gian biểu bám theo tiếng nói, phụ đề rời | `lap.mjs` | `ra/phim.json`, `ra/phim.srt` |
| Soát chuyển động trước khi quay | `soat.mjs` | `ra/soat.json` |
| Trộn giọng, tiếng động, nhạc | `tron.py` | `ra/tieng.wav`, `ra/bus/`, `ra/am.json` |
| Quay bằng CPU, nối tiếp được, chia máy được | `quay.mjs` (`--phan 0/4`) | `ra/khung/` |
| Ghép | `ghep.py` | MP4, không chèn phụ đề |
| QA bản đã ghép | `qa.py` | `ra/qa.json` |
| Đo chuyển động thật, tự kiểm máy đo | `do_dong.py --tu-kiem` | |
| Đo cử động của cả kho tài sản | `do-tai-san.mjs` | `tai-san/do-chuyen-dong.json` |

## Engine hình (`may/`)

- `dien-vien.js`: chồng nhiều lớp diễn: 67 động tác của kho hòa vào nhau, đi và chạy khớp quãng đường nên không trượt chân, quay đầu theo người đang nói, thở, chớp mắt, nét mặt, nhép miệng. Nhân vật có râu che miệng thì cả đầu và ria rung theo tiếng.
- `khung-khac.js`: con vật bốn chân, có cánh, bò sát, đám đông.
- `mieng.js`: miệng vẽ lại từng khung theo khẩu hình tiếng Việt (mở, bè, tròn, khép môi, chạm răng).
- `may-quay.js`: máy quay đi thật trong không gian; 12 kiểu có sẵn hoặc tự đặt khóa; bám người, rung có chủ đích.
- `hieu-ung.js`: chưởng, tụ lực, nổ, vệt lao, hào quang, chữ khối, CTA; `kho:<tên>` gọi 243 hiệu ứng của Làng Chưởng.
- `san-khau.js`: dựng cảnh một lần, diễn lại đúng mọi thứ của giây bất kỳ. Cùng một giây luôn ra cùng một hình.
- `may-chup.js`: nhòe chuyển động thật bằng cách vẽ nhiều thời điểm trong một khung; `giam-luoi.js` bớt lưới cho đám đông và cây.
- `co-nguoi.js`, `luat-co-tuong.js`: bàn cờ người và bộ kiểm luật cờ tướng. Nước sai luật là dừng, không dựng.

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

1. Không video một ảnh, không phóng lia ảnh tĩnh giả chuyển động, không đồ giữ chỗ. `soat.mjs` bắt góc máy không có ai cử động; `do_dong.py` trừ hết phép phóng, lia, nghiêng rồi mới đo phần còn lại.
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
