# AGENTS.md — Võ Lâm Luận Kiếm

> **DỪNG — chủ kênh đã bỏ Matrix 720 (01/01/2027).**
> Không sản xuất, không đăng bất kỳ ID VL-0001 đến VL-0720 nào. Mọi lệnh gắn với Matrix 720 trong file này (mục 1, 8, 9) hết hiệu lực.
> Hướng mới: làng võ công hài, truyện giả tưởng, làm theo cách của repo `bi-video`. Kế hoạch dự kiến 150 Shorts và 50 video dài, đang nghiên cứu.
> Chưa có matrix mới được chủ kênh duyệt thì chưa dựng, chưa đăng gì.
> Matrix cũ vẫn xem lại được trong lịch sử git, ở commit `adf5d0b`.

## 1. Phạm vi và nguồn công việc

- Repository: `thuexemayhanoi/phimchuong`.
- Đọc `matrix/Vo-Lam-Luan-Kiem-Matrix-720.xlsx`, CSV cùng tên và `matrix/README-Matrix-720.md` trước khi sản xuất.
- Duy trì đúng 720 ID (VL-0001 đến VL-0720), 660 Shorts và 60 video dài; 60 lô quản lý, mỗi lô 12 video (11 Shorts, 1 long). Tiếp tục từ checkpoint mới nhất, không làm lại các ID đã PASS.
- MC/TTS bình luận mặc định bắt buộc là Hải Đăng, tuân thủ gate mục 7.1.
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
- Mọi Short và video dài phải có CTA bằng chính giọng TTS Hải Đăng và chữ xuất hiện trên video, được ghi vào SRT đúng thời điểm.
- CTA ngắn, tự nhiên, nằm trong 3–6 giây cuối; không kéo dài thời lượng ngoài giới hạn. Video dài có thể thêm một lời mời ngắn ở giữa khi phù hợp.
- Ví dụ: “Nếu yêu thích phim chưởng, hãy đăng ký kênh Võ Lâm Luận Kiếm nhé!”
- Biến thể: “Đăng ký Võ Lâm Luận Kiếm để cùng luận bàn những cao thủ tiếp theo!”
- CTA có thể biến đổi theo chủ đề, nhưng luôn phải có lời mời **đăng ký kênh** rõ ràng. Không chỉ nhắc like hoặc bình luận.
- CTA chữ đặt trong vùng an toàn, dễ đọc trên điện thoại, không che nội dung chính hoặc phụ đề. Không làm giọng đọc bị nhạc nền lấn át.
- Không bịa số người đăng ký, thành tích hoặc hứa thưởng; không sử dụng nút/link giả.
- QA thất bại nếu thiếu CTA lời đọc, chữ hiển thị hoặc cue SRT tương ứng.

## 4. QA SRT — phụ đề rời, không chèn vào MP4

- Áp dụng cho cả Shorts và video dài. Xuất MP4 không có phụ đề lời bình chèn cứng và không nhúng track phụ đề. Không cần hiển thị từng câu thoại trên hình. Giữ CTA đăng ký kênh bằng chữ và giọng Hải Đăng theo mục 3. Tiêu đề, tên nhân vật và nhãn đồ họa vẫn được phép.
- Xuất tệp SRT riêng cùng ID, bao gồm cả CTA. Tải SRT lên YouTube dưới dạng phụ đề tiếng Việt có thể bật/tắt khi được hỗ trợ. Khi xem không bật phụ đề, việc không thấy chữ lời bình là đúng yêu cầu.
- QA bản cuối: kiểm tra MP4 bằng ffprobe để phát hiện track phụ đề, xem hình với phụ đề tắt để phát hiện chữ lời bình chèn cứng. Nếu có, xuất lại MP4 sạch trước khi PASS. Sau đó nạp SRT rời để kiểm tra đồng bộ. Ghi kết quả vào báo cáo QA.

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
- Không tự gọi video đã xuất bản nếu chưa có xác minh từ nền tảng; các trường ngày, giờ và slot chỉ phục vụ phân lô. Không hẹn giờ.

## 7. QA video, âm thanh và nghiệm thu

- Kiểm tra MP4 bằng ffprobe: giải mã được, đúng tỷ lệ, khung hình, thời lượng, có video và audio.
- Âm thanh giọng đọc rõ, không mất câu, không clipping; mục tiêu -14 LUFS và true peak tối đa -1 dBTP. Nhạc/SFX không lấn giọng.
- Kiểm tra khung hình đen, đứng hình bất thường, lỗi cắt chữ, lỗi hình ảnh, nội dung lặp, giọng đọc và CTA. Minh họa tĩnh có chủ ý kèm nhịp dựng phù hợp không phải lỗi đứng hình.
- Chính xác nội dung và lời bình là ưu tiên. Mục tiêu bình luận 9/10, chất lượng tổng thể ít nhất 7,5/10. Điểm phải dựa trên bằng chứng xem/nghe và tiêu chí đã công bố, không tự bịa.
- Báo cáo QA riêng cho MP4, SRT, JPG, JSON, CTA, nội dung, quyền sử dụng và trùng lặp; ghi rõ check nào tự động, check nào cần đánh giá trực tiếp.
- Gate bắt buộc: **chỉ PASS khi đủ MP4 + SRT + JPG + JSON, CTA đăng ký kênh đầy đủ, gate TTS Hải Đăng mục 7.1 và gate nhạc/SFX mục 7.2 đạt PASS, cùng từng mục QA bắt buộc**. Nếu thiếu tệp, giả dữ liệu, sai phụ đề, thumbnail hỏng, SEO thiếu hoặc CTA thiếu, đặt HOLD/FAILED, sửa rồi chạy QA lại.
- Không đếm video chỉ có tên, prompt, JSON rỗng, thumbnail placeholder hoặc MP4 chưa render.

## 7.1. HARD GATE QA — MC/TTS Hải Đăng bắt buộc

**MC Hải Đăng là người bình luận chính thống nhất cho toàn bộ 720 video Võ Lâm Luận Kiếm. Không được chuyển sang sản xuất hàng loạt khi chưa xác minh và tích hợp được giọng TTS Hải Đăng.**

### Nguồn TTS và nhận diện

- Tìm tài sản MC Hải Đăng và giọng TTS Hải Đăng hiện có trong các repository/kho tài sản của chủ kênh mà agent được cấp quyền. Tái sử dụng đúng nguồn đã được phép sử dụng. Không tự tạo giọng mới rồi đặt tên Hải Đăng.
- Khóa cấu hình người bình luận mặc định là `HAI_DANG` (alias nội bộ), ánh xạ tới voice ID/model/preset thực tế đã xác minh. Lưu nguồn repo hoặc đường dẫn, phiên bản/model ID, quyền sử dụng và mẫu audio chuẩn trong voice manifest.
- Toàn bộ kịch bản bình luận, kể chuyện, phân tích, giả định, hài hước, mở đầu, chuyển ý, kết luận và CTA đăng ký kênh phải được đọc bằng chính TTS Hải Đăng. Không sử dụng voice mặc định của engine, không phát sinh fallback sang giọng khác.
- Mỗi đoạn lời bình trong script/timeline bắt buộc khai báo `speaker=HAI_DANG` và `voice_variant`. Các khách mời hoặc thoại hư cấu nếu có chỉ là phần phụ ghi rõ, không được thay thế giọng MC Hải Đăng.
- Hình MC nếu sử dụng phải nhất quán với tài sản Hải Đăng đã được xác minh, không buộc phải xuất hiện toàn bộ thời lượng.

### Biến thể giọng được phép

Tạo và kiểm thử các preset trên cùng giọng Hải Đăng (không thay đổi danh tính người đọc):
- `HAI_DANG_NEUTRAL` — bình luận rõ ràng, tự nhiên, mặc định.
- `HAI_DANG_HAO_SANG` — hào sảng, nhấn câu, phù hợp tỷ võ và luận kiếm.
- `HAI_DANG_KICH_TINH` — tăng cường nhịp, ngắt nghỉ có chủ đích ở cao trào.
- `HAI_DANG_HUYEN_BI` — chậm hơn, trầm tĩnh, phù hợp bí ẩn giang hồ.
- `HAI_DANG_HAI_HUOC` — dí dỏm, linh hoạt, không biến giọng thành nhân vật khác.

Chỉ điều chỉnh tốc độ, cường độ, ngữ điệu, ngắt nghỉ và sắc thái mà TTS thực tế hỗ trợ. Không bắt buộc dùng tất cả preset trong một clip. Mỗi biến thể phải có mẫu âm thanh thật và QA xác nhận giữ nguyên nhận diện Hải Đăng. Nếu engine không hỗ trợ một preset, đánh dấu HOLD cho preset đó, sử dụng preset Hải Đăng đã PASS thay vì dùng giọng khác.

### Kiểm tra tự động và nghiệm thu mỗi video

1. **Preflight trước TTS/render:** đọc voice manifest, kiểm tra đúng mapping Hải Đăng, nguồn khả dụng, model/voice ID, từng dòng kịch bản/timeline và CTA khai báo đúng speaker/preset đã PASS.
2. **Kiểm tra sau TTS:** lưu log/manifest từng đoạn gồm ID video, segment ID, text, speaker, real voice ID, preset, tệp audio và checksum. Đối chiếu từng dòng lời bình với tệp TTS thực tế, phát hiện dòng thiếu, voice ID không khớp, fallback hoặc clip audio hỏng.
3. **Kiểm tra sau render:** nghe/xem audio final, đối chiếu mẫu Hải Đăng đã xác minh tại đầu, giữa, cao trào, kết thúc và CTA; rà sự nhất quán của tất cả đoạn, không chỉ kiểm tra tên file hoặc metadata. Kiểm tra phát âm tiếng Việt, tên Hán Việt, độ rõ và đồng bộ SRT.
4. Bắt buộc lưu vào QA JSON:
   - `mc_identity`: `HAI_DANG`
   - `tts_voice_id`: ID/model thực tế, không điền alias thay bằng chứng
   - `tts_voice_variants`: các preset thực tế đã dùng
   - `tts_expected_segments` và `tts_verified_segments`: số đoạn lời bình dự kiến/thực tế đã xác minh
   - `tts_voice_match`, `tts_no_fallback`, `tts_cta_voice_match`: PASS/HOLD/FAILED/UNVERIFIED
   - `tts_evidence`: đường dẫn log/manifest, mẫu chuẩn và kết quả kiểm tra âm thanh
   - `tts_identity_qa`: PASS/HOLD/FAILED/UNVERIFIED

### Điều kiện chặn bắt buộc

- Nếu không tìm thấy TTS Hải Đăng thật, nguồn chưa được xác minh, có dòng lời bình không dùng Hải Đăng, thiếu audio CTA Hải Đăng, dùng giọng fallback, không khớp mẫu, hoặc thiếu bằng chứng kiểm tra, **DỪNG lô sản xuất liên quan và đặt HOLD/FAILED; không được PASS, đặt lịch hoặc xuất bản.**
- Chỉ qua gate khi 100% đoạn bình luận (bao gồm CTA) có TTS Hải Đăng được xác minh, tất cả preset đã dùng được duyệt và cả `tts_identity_qa`, `tts_voice_match`, `tts_no_fallback`, `tts_cta_voice_match` đều PASS.
- Một dòng bị lỗi phải render lại chính dòng đó bằng Hải Đăng, ghép lại audio, đồng bộ SRT và chạy QA lại. Không bỏ dòng lỗi để qua QA.
- Khi chưa có asset phù hợp, báo blocker kèm nguồn đã kiểm tra; không bịa model ID, mẫu giọng hoặc điểm QA.
- Với video cũ, rà soát lại theo gate này trước khi đánh dấu QA_PASS hoặc xuất bản.

## 7.2. HARD GATE QA — nhạc nền và hiệu ứng âm thanh

Mọi Short và video dài của Võ Lâm Luận Kiếm phải có thiết kế âm thanh đầy đủ: **TTS Hải Đăng + nhạc nền phù hợp + hiệu ứng âm thanh (SFX) có chủ đích**. Ưu tiên giọng bình luận rõ ràng hơn nhạc và kỹ xảo.

### Nhạc nền

- Xây thư viện nhạc không lời nguyên bản hoặc nhạc từ thư viện được chủ kênh cấp quyền sử dụng thương mại; ghi nguồn, giấy phép/điều kiện sử dụng, file, checksum và phiên bản. Không tải hoặc tái tạo nhạc phim kiếm hiệp có bản quyền, không dùng nhạc không rõ quyền. Không mô phỏng giai điệu/hook đặc trưng của tác phẩm hiện có.
- Chuẩn bị các nhóm nhạc: cổ phong đàn tranh/sáo trúc, hào hùng luận kiếm, bí ẩn giang hồ, căng thẳng tỷ võ, bi tráng/tình cảm và hài hước nhẹ. Chọn theo chủ đề và nhịp lời bình, không lặp một bản nhạc xuyên suốt toàn bộ 720 video.
- Có thể dùng nhạc yên tĩnh hoặc khoảng lặng có chủ ý ở đoạn phân tích quan trọng. Nhạc vào/ra mượt bằng fade hoặc crossfade; không chuyển đột ngột hoặc cắt ngang câu thoại.
- CTA cuối video giữ nhạc nhẹ, tạo kết thúc rõ ràng, không che giọng Hải Đăng.
- Trước lô đầu, tạo hoặc tuyển chọn ít nhất một cue nhạc đã kiểm tra quyền cho mỗi nhóm tâm trạng phù hợp với 12 video. Mở rộng thư viện theo nhu cầu, không trì hoãn pilot để làm đủ số lượng tài sản vô ích.

### Hiệu ứng âm thanh (SFX)

- Tạo/thêm thư viện SFX nguyên bản hoặc được phép sử dụng: tiếng kiếm rút, kiếm khí hư cấu, chưởng lực điện ảnh hư cấu, va chạm nhẹ, trống nhấn, whoosh, chuyển cảnh, âm báo xếp hạng, tiếng gió, mưa, rừng trúc, chuông, ambience khách điếm và hiệu ứng hài.
- Mỗi clip có SFX phù hợp ở hook, chuyển ý, tiết lộ, cao trào hoặc kết thúc. Không chèn âm thanh chiến đấu vào câu chuyện không có tình tiết tương ứng. Mọi hiệu ứng phải khớp đúng hình/timeline, không dồn dập hoặc giật mình quá mức.
- Ưu tiên cue ngắn, có fade, thay đổi phù hợp với hình ảnh 2D; SFX không cắt câu, không làm mất lời bình, không che CTA.
- Không dùng nhạc/SFX thay nội dung bình luận, không lạm dụng tiếng động. Có thể giảm hoặc tắt SFX tại một đoạn cần nghe rõ, nhưng toàn clip vẫn phải có thiết kế SFX phù hợp.

### Trộn âm và QA

- Giữ riêng các bus audio `voice` (Hải Đăng), `music`, `sfx` trong timeline và manifest. Ưu tiên TTS, tự động duck nhạc/SFX trong lời thoại; khởi điểm nhạc thấp hơn giọng khoảng 12–18 dB, điều chỉnh bằng nghe thực tế. SFX cao trào được nhấn trong khoảng nghỉ, không át tiếng nói.
- Chuẩn hóa audio master hướng tới -14 LUFS integrated, true peak không quá -1 dBTP; kiểm tra bằng phân tích loudness/true peak sau render. Không clipping, không nhạc bỗng lớn, không tiếng động quá chói, không mất câu, không tĩnh lặng bất thường.
- Kiểm tra nghe toàn bộ Shorts và kiểm tra đoạn đầu, giữa, cao trào, CTA cùng các điểm chuyển cảnh của long. So sánh bản audio cuối với timeline và SRT; âm thanh phải sạch, rõ, tự nhiên.
- Metadata/manifest từng cue phải ghi `asset_id`, `asset_type`, `source`, `license_or_permission`, `path`, `start_ms`, `end_ms`, `gain_db` và checksum. Không kê khai cue giả hoặc chỉ ghi tên tài sản khi file chưa tồn tại.
- Mỗi QA JSON thêm `music_present`, `music_matches_topic`, `music_rights_verified`, `sfx_present`, `sfx_synced`, `sfx_rights_verified`, `tts_intelligibility`, `audio_mix_qa`, `integrated_lufs`, `true_peak_dbtp` và `audio_evidence` (log đo lường, manifest, kết quả nghe).
- Chỉ PASS khi đã có nhạc nền và SFX thực tế, có quyền sử dụng đã xác minh, giọng Hải Đăng/CTA không bị che, các hiệu ứng đồng bộ và audio master đạt yêu cầu. Thiếu nhạc hoặc SFX, không rõ quyền, mất thoại, lỗi mix hoặc chưa xác minh thì HOLD/FAILED; sửa và chạy QA lại trước khi xuất bản.

## 8. Lệnh vận hành cho Muse — sản xuất và đăng ngay từng ID

Chủ kênh đã duyệt đăng công khai ngay từng video đạt QA của Matrix 720 lên đúng kênh YouTube **Võ Lâm Luận Kiếm**. Chỉ thị này thay thế các gợi ý hẹn giờ trong Excel, CSV và tài liệu cũ. Không đặt publishAt, không chờ đủ lô, không áp hạn mức nội bộ 12 video/ngày. Tôn trọng hạn mức và quyền thực tế của nền tảng.

1. Đọc checkpoint, đối chiếu video đã có trên kênh và công việc đang chạy. Tiếp tục từ ID chưa hoàn thành đầu tiên. Nếu repo chưa có công cụ sản xuất, xây và chạy quy trình CPU cho VL-0001 ngay, sau đó nhân rộng cho toàn bộ 720 ID. Không đợi viết xong 720 kịch bản hay xây xong thư viện chuyển động.
2. Với từng ID, kiểm chứng nguồn, viết lời bình có luận điểm và ví dụ riêng, tạo hình minh họa, thu TTS Hải Đăng, phối nhạc/SFX, chèn CTA đăng ký, dựng MP4, đồng bộ SRT, tạo JPG, SEO JSON và báo cáo theo mục 2–7.2. Kiểm tra trùng nội dung thực chất với video trước. Sửa và kiểm tra lại phần lỗi. Không bỏ QA để chạy số lượng.
3. Sau QA_PASS, đăng ngay bằng tài khoản có quyền trên đúng kênh đã đối chiếu tên và channel ID. Dùng đúng metadata, phụ đề SRT rời, thumbnail theo khả năng từng định dạng. Ghi rõ phần nào nền tảng chưa áp dụng được. Không công khai lên kênh khác, không ghi token hoặc thông tin đăng nhập vào repo, không tự phát sinh chi phí.
4. Trước khi upload, khóa ID và đối chiếu nhật ký để tránh đăng trùng. Ghi video ID ngay khi nhận được. Nếu mất kết nối, đối chiếu bản đã tải trước khi thử lại. Chỉ ghi PUBLISHED sau khi xác minh đúng kênh, YouTube đã xử lý xong và video thực sự công khai. Lưu URL, thời điểm đăng thật, bằng chứng và ID Matrix.
5. Thiếu quyền, chưa xác định đúng kênh hoặc hết hạn mức thì giữ hàng đợi QA_PASS, ghi lý do, tiếp tục sản xuất phần độc lập và nối lại khi đủ điều kiện. Nếu thiếu giọng chuẩn thì tiếp tục phần nghiên cứu, kịch bản và minh họa, không thay giọng. Không bỏ qua các ID bị HOLD. Báo sớm lỗi cần chủ kênh xử lý.
6. Ghi checkpoint sau từng ID. Đồng bộ trạng thái Excel/CSV và manifest theo lô. Commit và push dữ liệu bàn giao, kiểm tra lại trên GitHub. Trạng thái sản xuất dùng PLANNED, SCRIPTED, RENDERED, QA_PASS, PUBLISHED, HOLD. Không dùng SCHEDULED cho lượt mới.

## 9. SEO Hub và báo cáo nghiệm thu

- Làm SEO riêng cho từng video ngay trước khi đăng. Lưu mapping ID, series, tác phẩm, nhân vật và URL công khai trong suốt quá trình.
- Sau khi hoàn tất Matrix, hoàn thiện SEO Hub trên kênh. Kiểm kê playlist hiện có, dùng lại playlist phù hợp, tổ chức theo 12 series của Matrix, bổ sung nhóm tác phẩm hoặc nhân vật khi có giá trị riêng. Viết tiêu đề và mô tả tự nhiên cho từng playlist, sắp xếp video theo mạch xem. Không tạo playlist trùng, không xóa nội dung cũ.
- Ghép từng Short với video dài phù hợp nếu có bằng tính năng video liên quan khi được hỗ trợ. Bổ sung liên kết playlist liên quan trong mô tả video dài, màn hình kết thúc và các mục trên trang chủ kênh khi khả dụng. Kiểm tra bằng URL/ID thật, không điền link giả. Lưu bảng đối chiếu tại `reports/seo-hub-720.csv` gồm ID, URL video, playlist, video liên quan, trạng thái và lỗi.
- Sau khi hoàn thành, báo chủ kênh bằng tiếng Việt và push `reports/FINAL-720.md`. Tách số kịch bản, render, QA_PASS, công khai, HOLD, lỗi và số video đã liên kết Hub. Đối chiếu đủ 720 ID duy nhất, 660 Shorts và 60 video dài. Kèm link playlist, manifest, commit và các mục còn thiếu. Nếu còn thiếu hoặc bị chặn, báo tiến độ thực và checkpoint tiếp tục. Không gọi là hoàn thành toàn bộ khi chưa xác minh đủ sản phẩm và Hub.
