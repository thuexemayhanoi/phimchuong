# AGENTS.md — Võ Lâm Luận Kiếm

## 1. Phạm vi và nguồn công việc

- Repository: `thuexemayhanoi/phimchuong`.
- Đọc `matrix/Vo-Lam-Luan-Kiem-Matrix-720.xlsx`, CSV cùng tên và `matrix/README-Matrix-720.md` trước khi sản xuất.
- Duy trì đúng 720 ID (VL-0001 đến VL-0720), 660 Shorts và 60 video dài; lô 12 video/ngày (11 Shorts, 1 long). Tiếp tục từ checkpoint mới nhất, không làm lại các ID đã PASS.
- Ưu tiên bình luận, phân tích võ hiệp, minh họa 2D, TTS tiếng Việt, hiệu ứng zoom/pan/parallax/đồ họa nhẹ. Không cần chuyển động nhân vật phức tạp.
- Kiểm chứng dữ kiện theo tác phẩm và phiên bản; ghi rõ nhận định, xếp hạng chủ quan, so tài giả định và tình huống hài hư cấu. Tự sáng tác lời bình và minh họa; chỉ dùng hình ảnh, âm thanh, nhạc có quyền sử dụng hoặc do chính hệ thống tạo nguyên bản.

## 2. Bộ sản phẩm bắt buộc cho mỗi ID

Mỗi video lưu cùng ID trong một thư mục sản xuất, ví dụ `production/VL-0001/`:

| Tệp | Yêu cầu |
|---|---|
| `VL-0001.mp4` | Video hoàn chỉnh; Shorts dọc 1080×1920, 40–60 giây; long ngang 1920×1080, 8–12 phút; 30 FPS. |
| `VL-0001.srt` | Phụ đề khớp 100% nội dung lời thoại thực tế, bao gồm CTA cuối clip. |
| `VL-0001.jpg` | Thumbnail thiết kế riêng cho nội dung của video; Shorts dọc 1080×1920; long ngang 1280×720. |
| `VL-0001.json` | Metadata SEO hoàn chỉnh: tiêu đề, mô tả, từ khóa, tags, hashtag, ngôn ngữ, danh mục, định dạng, thời lượng, ID và thông tin sản phẩm. |
| `VL-0001-script.md` | Kịch bản/lời bình cuối cùng, ghi nguồn và phân biệt dữ kiện với giả định. |
| `VL-0001-qa.json` | Báo cáo QA có bằng chứng thực tế, kết quả từng tiêu chí và lỗi cần sửa. |

Đường dẫn có thể thay đổi theo kiến trúc repo, nhưng phải nhất quán qua manifest, không mất liên kết giữa các tệp cùng ID. Tệp lớn có thể nằm trong kho lưu trữ được cấp quyền; ghi link, checksum và dung lượng thực tế.

## 3. CTA đăng ký kênh — BẮT BUỘC MỖI CLIP

- Tên kênh chính xác: **Võ Lâm Luận Kiếm**.
- Mọi Short và video dài phải có CTA bằng giọng đọc và chữ xuất hiện trên video, được ghi vào SRT đúng thời điểm.
- CTA ngắn, tự nhiên, nằm trong 3–6 giây cuối; không kéo dài thời lượng ngoài giới hạn. Video dài có thể thêm một lời mời ngắn ở giữa khi phù hợp.
- Ví dụ: “Nếu yêu thích phim chưởng, hãy đăng ký kênh Võ Lâm Luận Kiếm nhé!”
- Biến thể: “Đăng ký Võ Lâm Luận Kiếm để cùng luận bàn những cao thủ tiếp theo!”
- CTA có thể biến đổi theo chủ đề, nhưng luôn phải có lời mời **đăng ký kênh** rõ ràng. Không chỉ nhắc like hoặc bình luận.
- CTA chữ đặt trong vùng an toàn, dễ đọc trên điện thoại, không che nội dung chính hoặc phụ đề. Không làm giọng đọc bị nhạc nền lấn át.
- Không bịa số người đăng ký, thành tích hoặc hứa thưởng; không sử dụng nút/link giả.
- QA thất bại nếu thiếu CTA lời đọc, chữ hiển thị hoặc cue SRT tương ứng.

## 4. QA SRT — kiểm tra phụ đề

- Đối chiếu toàn bộ với audio xuất cuối cùng, không lấy bản kịch bản nháp thay cho transcript thực tế.
- UTF-8, tiếng Việt có dấu; tên riêng, môn phái và tuyệt kỹ được viết thống nhất.
- Tuân thủ SRT: số cue tuần tự, timestamp `HH:MM:SS,mmm --> HH:MM:SS,mmm`, start < end, không chồng lấn, không có cue ngoài thời lượng video.
- Không có lời thoại bị mất, lặp, cắt mất chữ hoặc cue CTA bị bỏ sót.
- Mục tiêu lệch thời điểm bắt đầu/kết thúc lời thoại không quá 0,2 giây tại các đoạn kiểm tra; rà toàn bộ lời thoại, chỉnh khi có sai lệch có thể nghe/nhìn thấy.
- Mỗi cue tối đa 2 dòng khi phù hợp với màn hình; ngắt câu theo ngữ nghĩa, tốc độ đọc hợp lý, tránh chữ che nhân vật hoặc CTA.
- Kiểm tra tự động bằng parser SRT và thời lượng ffprobe; đối chiếu nghe/xem thực tế đầu, giữa, cuối, cao trào và CTA. Chưa xác minh đồng bộ thì UNVERIFIED/HOLD, không báo PASS.

## 5. QA JPG — thumbnail

- JPG hợp lệ, mở được, đúng kích thước và tỷ lệ; rõ khi thu nhỏ trên điện thoại.
- Thiết kế phù hợp chủ đề, chữ ngắn dễ đọc, bố cục tập trung, tương phản tốt, không cắt sai khuôn hình.
- Dùng hình minh họa nguyên bản hoặc nguồn được phép; không lấy nguyên ảnh/khung hình phim khi chưa có quyền sử dụng. Không giả mạo diễn viên hoặc tạo tiêu đề/hình ảnh gây hiểu lầm về nội dung.
- Không dùng cùng một thumbnail đổi tên hàng loạt; kiểm tra khác biệt về hình, chủ đề và chữ.
- Kiểm tra file JPG thực tế (không chấp nhận placeholder, đường dẫn rỗng hoặc file hỏng). Ghi kích thước, dung lượng và kết quả QA.

## 6. QA SEO JSON — metadata từng video

JSON phải parse được bằng trình đọc JSON chuẩn, UTF-8, không có comment hoặc dấu phẩy thừa. Mỗi video có metadata riêng. Schema tối thiểu:

```json
{
  "id": "VL-0001",
  "channel": "Võ Lâm Luận Kiếm",
  "format": "SHORT",
  "language": "vi",
  "category": "Bình luận phim và giải trí",
  "title": "Tiêu đề riêng phản ánh chính xác chủ đề",
  "description": "Mô tả riêng, nêu luận điểm chính, thông tin cần thiết, nguồn khi phù hợp và lời mời đăng ký kênh Võ Lâm Luận Kiếm.",
  "primary_keyword": "từ khóa chính theo chủ đề",
  "keywords": ["từ khóa liên quan"],
  "tags": ["từ khóa tag phù hợp"],
  "hashtags": ["#VoLamLuanKiem", "#KiemHiep"],
  "duration_seconds": 50,
  "scheduled_day": 1,
  "scheduled_slot": 1,
  "cta": "Đăng ký kênh Võ Lâm Luận Kiếm",
  "content_type": "GIẢ ĐỊNH hoặc PHÂN TÍCH hoặc HÀI HƯỚC",
  "sources": [],
  "rights_notes": "Nguồn và quyền sử dụng tài sản",
  "video_file": "VL-0001.mp4",
  "subtitle_file": "VL-0001.srt",
  "thumbnail_file": "VL-0001.jpg",
  "qa_status": "UNVERIFIED"
}
```

- Title riêng, ưu tiên 45–85 ký tự, tối đa 100 ký tự; chính xác, hấp dẫn tự nhiên; các kết quả giả định ghi rõ là giả định.
- Description có mở đầu theo đúng chủ đề, tóm tắt giá trị bình luận, CTA đăng ký kênh, nguồn tham khảo khi cần; không spam.
- Từ khóa/tags liên quan trực tiếp; hashtag đề xuất 3–5 hashtag phù hợp, tối thiểu có `#VoLamLuanKiem`; tránh nhồi từ khóa và tag không liên quan.
- Tên kênh, format, ID, thời lượng, metadata phải khớp MP4/SRT/JPG và Master Matrix. Không điền dữ liệu giả, không để placeholder như “Tiêu đề riêng...” trong sản phẩm thực.
- Không sao chép nguyên xi metadata giữa các video. Kiểm tra title trùng và mô tả gần trùng trước khi nghiệm thu.
- JSON cập nhật sau lần render cuối cùng; chỉ gán `qa_status: PASS` khi toàn bộ tiêu chí đã đạt.
- Không tự gọi video đã xuất bản nếu chưa có xác minh từ nền tảng; trường lịch đăng chỉ là kế hoạch cho tới khi đặt lịch thật.

## 7. QA video, âm thanh và nghiệm thu

- Kiểm tra MP4 bằng ffprobe: giải mã được, đúng tỷ lệ, khung hình, thời lượng, có video và audio.
- Âm thanh giọng đọc rõ, không mất câu, không clipping; mục tiêu -14 LUFS và true peak tối đa -1 dBTP. Nhạc/SFX không lấn giọng.
- Kiểm tra khung hình đen, đứng hình bất thường, lỗi cắt chữ, lỗi hình ảnh, nội dung lặp, giọng đọc và CTA. Minh họa tĩnh có chủ ý kèm nhịp dựng phù hợp không phải lỗi đứng hình.
- Chính xác nội dung và lời bình là ưu tiên. Mục tiêu bình luận 9/10, chất lượng tổng thể ít nhất 7,5/10. Điểm phải dựa trên bằng chứng xem/nghe và tiêu chí đã công bố, không tự bịa.
- Báo cáo QA riêng cho MP4, SRT, JPG, JSON, CTA, nội dung, quyền sử dụng và trùng lặp; ghi rõ check nào tự động, check nào cần đánh giá trực tiếp.
- Gate bắt buộc: **chỉ PASS khi đủ MP4 + SRT + JPG + JSON, CTA đăng ký kênh đầy đủ và từng mục QA bắt buộc đều PASS**. Nếu thiếu tệp, giả dữ liệu, sai phụ đề, thumbnail hỏng, SEO thiếu hoặc CTA thiếu, đặt HOLD/FAILED, sửa rồi chạy QA lại.
- Không đếm video chỉ có tên, prompt, JSON rỗng, thumbnail placeholder hoặc MP4 chưa render.

## 8. Checkpoint và giao lô

- Đầu tiên ưu tiên 12 ID ngày 1, kiểm thử pipeline; sau đó tiếp tục từng lô 12 ID theo Master Matrix.
- Trạng thái: PLANNED, SCRIPTED, RENDERED, QA_PASS, SCHEDULED, PUBLISHED, HOLD. QA: UNVERIFIED, PASS, HOLD, FAILED.
- Cập nhật manifest, Master Matrix/checkpoint; báo cáo số lượng thực tế theo loại video và trạng thái. Ghi lỗi, hành động sửa và commit.
- Commit/push kết quả với đường dẫn kiểm chứng; không ghi đè công việc agent khác và không tự xóa dữ liệu.
- Không tự đăng công khai khi chưa có quyền và cấu hình kênh, ngày bắt đầu hợp lệ. Không tự phát sinh chi phí.

