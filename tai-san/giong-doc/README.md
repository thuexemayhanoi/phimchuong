# Kho giọng đọc

Mang từ repo `thuexemayhanoi/xalo2097` (nhánh main, commit `0565d39`) ngày 01/01/2027. **Người kể của kênh vẫn là giọng MC Bi**, tốc độ hiện tại đã được chủ kênh chốt. Kho này dành cho câu thoại của nhân vật.

- 25 giọng nhân vật, mỗi giọng có 10 câu mẫu, 5 cảm xúc đã làm mẫu; riêng giọng 001 có thêm bản V3.
- 17 cảm xúc dùng được cho mọi giọng.
- 25 giọng gốc của VieNeu-TTS, gọi thẳng bằng tên.

## Đọc câu mới

```sh
sh cong-cu/vieneu/scripts/install.sh --precision fp32 --with-asr --asr-model small   # cài một lần
PY=~/.vieneu-tts/venv/bin/python
$PY -m pip install pyworld "setuptools<81"                                            # cho giọng 006 và 022
$PY tai-san/giong-doc/doc-vai.py giong                                                # xem danh sách
$PY tai-san/giong-doc/doc-vai.py cau "Tèo" "Tránh ra!" --cam "căng thẳng" --ra teo.wav
$PY tai-san/giong-doc/doc-vai.py loat cau.json --ra thu-muc
```

Cần `ffmpeg` có bộ lọc rubberband. Cảm xúc: bình tĩnh, căng thẳng, quyết đoán, mệt mỏi, buồn, ấm áp, vui, lạnh lùng, đe dọa, giận dữ, sợ hãi, lo lắng, mỉa mai, bí ẩn, tò mò, yếu ớt, nhiễu lệnh.

## Bảng giọng

Chủ kênh cho dùng bảng này trong video ngày 01/01/2027. Đổi vai thì sửa [vai.json](vai.json). Hai vai dùng thẳng giọng gốc: Gà là Adam bựa cao thêm 2,5 nửa cung, Bà Vịt là Mỹ Duyên thấp hơn 0,8 nửa cung.

| Mã | Vai trong làng | Vai cũ ở xalo2097 | Giọng gốc | Giới, miền | Cảm xúc đang chọn | QA cũ |
|---|---|---|---|---|---|---:|
| 001 | Đệ Tử Cả | Khải | Thiện Minh | nam, Bắc | quyết đoán | 8,3 |
| 002 | Cô Dâu | An | Ngọc Huyền | nữ, Bắc | giận dữ | 7,9 |
| 003 | Râu Cong | Ông Bảy | Thiền Tâm Đức | nam, Bắc | bình tĩnh | 8,3 |
| 004 | Cô Ngại | Linh | Ngọc Linh | nữ, Bắc | sợ hãi | 8,1 |
| 005 | Trâu Đồng | Trâu Sắt | Xuân Vĩnh | nam, Bắc | bình tĩnh | 7,3 |
| 006 | Kiếm Lười | Điều Phối | Minh Đức | nam, Bắc | mệt mỏi | 8,8 |
| 007 | Thầy Đồ | Thầy Lâm | Đức Trí | nam, Nam | buồn | 8,3 |
| 008 | Ông Thủ Từ | Người gác đèo | Quang Sơn | nam, Trung | bình tĩnh | 7,5 |
| 009 | Bà Mối | Kỹ sư ngủ đông | Thục Đoan | nữ, Nam | vui | 8,1 |
| 010 | Bộ Đầu Chậm | Cha của Khải | Thiện Minh | nam, Bắc | căng thẳng | 8,3 |
| 011 | Hắc Y Nhân | Vị khách bí ẩn | Thanh Bình | nam, Bắc | lạnh lùng | 8,0 |
| 012 | Bá Hộ | Trưởng băng thu phí | Minh Triết | nam, Nam | mỉa mai | 7,6 |
| 013 | Cụ Trầu | Trưởng làng | Kim Thanh | nữ, Nam | ấm áp | 8,1 |
| 014 | Cô Bảy | Bác sĩ đoàn | Mai Anh | nữ, Bắc | bình tĩnh | 8,3 |
| 015 | Bà Bán Cá | Nữ tài xế xe số 7 | Đoan Trang | nữ, Bắc | căng thẳng | 7,7 |
| 016 | Tèo | Tài xế xe số 9 | Hải Đăng | nam, Bắc | lo lắng | 8,3 |
| 017 | Cô Hai Rau Răm | Con gái Robot Số 0 | Trúc Ly | nữ, Bắc | ấm áp | 8,1 |
| 018 | Thầy Lang | Thị trưởng thị trấn | Thái Sơn | nam, Nam | mệt mỏi | 8,2 |
| 019 | Ông Đô Vật | Robot Số 0 | Quốc Tuấn | nam, Bắc | quyết đoán | 8,4 |
| 020 | Tổ Sư | Thống chế Drovik | Adam | nam, Nam | đe dọa | 7,5 |
| 021 | Bà Thầy Bói | Thủ lĩnh Mặt Trăng | Thùy Dung | nữ, Nam | bình tĩnh | 7,5 |
| 022 | Cu Hỏi | Robot trẻ em | Quỳnh Anh | nữ, Bắc | tò mò | 7,9 |
| 023 | Chú Hóng | Người hàng xóm | Hải Đăng | nam, Bắc | vui | 7,8 |
| 024 | Cướp Râu Xanh | Người đòi đuổi bớt người | Xuân Vĩnh | nam, Bắc | giận dữ | 7,9 |
| 025 | Minh chủ | Chỉ huy Đội Đất | Quốc Tuấn | nam, Bắc | quyết đoán | 7,6 |

QA cũ do máy chấm ở `xalo2097`, thang 10, lời thoại phim khoa học viễn tưởng. Ở đó cũng ghi là chưa có người nghe. Giọng 005 dưới 7,5 nhưng vẫn mang về theo lệnh lấy hết.

Khi đọc câu hài của Làng Chưởng ngày 01/01/2027, máy nghe lại kém rõ chữ nhất ở: 008 (Ông Thủ Từ), 011 (Hắc Y Nhân), 021 (Bà Thầy Bói). Nên nghe kỹ ba giọng này trước khi dùng.

## Trong thư mục

| Mục | Nội dung |
|---|---|
| `giong.json` | Danh mục, thông số từng giọng |
| `vai.json` | Nhân vật nào dùng giọng nào, câu thử |
| `mau/GIONG-xxx/` | Mẫu gốc đổi từ WAV sang FLAC 24 bit, không mất chất lượng, kèm `voice.json`, `status.json` |
| `may/` | Mã diễn cảm nguyên bản của `xalo2097` |
| `manh/` | Bộ đọc giận và gấp gáp mạnh hơn (VieNeu-TTS-Rust). Chưa chạy thử trong repo này |
| `voice_director/` | Danh mục 31 giọng có 9 giọng Qwen3-TTS cho tiếng Anh, Trung, Nhật, Hàn. Chưa cài và chưa chạy thử trong repo này |

Không mang về bản nháp V1, vì quy định của `xalo2097` cấm dùng bản đó trong phim.

## Giấy phép

- VieNeu-TTS v3 Turbo và giọng dựng sẵn: Apache-2.0, Phạm Nguyễn Ngọc Bảo. Không nhân bản giọng người thật. Mô tả video ghi: "Giọng đọc: VieNeu-TTS (Phạm Nguyễn Ngọc Bảo), Apache-2.0".
- Phim nào dùng `manh/` phải ghi công dữ liệu ViSEC (CC-BY 4.0).
- Đăng YouTube phải bật nhãn nội dung tổng hợp.
