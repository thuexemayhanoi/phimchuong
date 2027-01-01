# Kịch bản

Mỗi bài một tệp: `S001.txt` đến `S150.txt` là Shorts (2 phút 40 đến 2 phút 55), `L01.txt` đến `L50.txt` là phim dài (10 đến 15 phút).

```
S033 | Tiêu đề, trùng với Excel

## Bối cảnh, lúc nào | Nhân vật | Đồ vật | Hiệu ứng, động tác
(Chỉ dẫn hình, không đọc thành tiếng)
Dòng thường là lời người kể, đọc bằng giọng MC Bi.
Tèo (lo lắng): Lời nhân vật, đọc bằng giọng trong tai-san/giong-doc/vai.json, trong ngoặc là cảm xúc.
!BÙM!    chữ tiếng động hiện to trên hình
```

Phim dài có thêm dòng `# Tên chương`. Câu cuối bài nào cũng là lời mời đăng ký kênh Võ Lâm Luận Kiếm.

```sh
python3 cong-cu/soat-kich-ban.py            # soát tất cả, ghi kich-ban/thieu.json: món kịch bản cần mà kho chưa có
python3 cong-cu/soat-kich-ban.py S033 L01   # soát vài bài
```

`python3 cong-cu/bo-sung.py` đếm những món lời kể có nhắc mà kho chưa có (danh sách chọn tay ở `matrix/du-lieu/bo-sung.txt`), ghi `can-bo-sung.json` kèm mã, điểm và trạng thái; món đã có trong kho thì là `QA_PASS`.

Thời lượng do máy ước tính từ tốc độ đọc đo trên 100 Shorts của Bi, chưa phải thời lượng giọng thật.

## Cách nói

Phần lớn giọng nhân vật là giọng Bắc, nên lời viết theo cách nói chung, nghiêng về miền Bắc: nhé, này, vào, thật, hộ, xem, quả, lợn. Chạy `python3 cong-cu/chuan-tieng.py kich-ban/S001.txt` để đổi những từ miền Nam lỡ viết.
