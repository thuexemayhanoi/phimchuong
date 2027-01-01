# AGENTS.md — Võ Lâm Luận Kiếm, Làng Chưởng

> **Trạng thái 01/01/2027:** Matrix 720 đã bỏ, không sản xuất hay đăng ID VL-0001 đến VL-0720 (bản cũ nằm ở commit `adf5d0b`).
> Hướng hiện tại: 150 Shorts và 50 phim dài về Làng Chưởng, truyện võ công hài hư cấu, làm theo cách của repo `bi-video`.
> Chủ kênh đã duyệt kiểu nhân vật khối và đủ tài sản.
> **Lệnh sản xuất 23:00 ngày 01/01/2027:** làm hết 50 phim dài trước, từng lô 10 phim, lô đầu là L01–L10. Phim MP4 gửi chủ kênh trong chat; SRT, JPG, JSON SEO đưa lên repo. Chủ kênh tự tải phim lên YouTube. **Chưa có lệnh đăng**, không tự đăng. Xong mỗi lô thì đánh dấu việc đã làm trong Excel và giữ đúng thứ tự.

## 1. Phạm vi và nguồn công việc

- Repository: `thuexemayhanoi/phimchuong`. Kênh: **Võ Lâm Luận Kiếm**. Chủ kênh chốt ngày 01/01/2027: repo này chỉ làm cho kênh đó.
- Phim cờ không thuộc repo này. Clip cờ người 30 giây (`xuong/thu/co-nguoi-30s`) là phim thử engine, không tính vào 200 ID, không đăng lên Võ Lâm Luận Kiếm. Muốn đem sang kênh cờ thì phải thay lời và chữ mời đăng ký trước.
- Các repo khác (`hoathinh`, `youtube-phimtruong`, `bi-video`) chỉ mượn cách làm, không sửa. Giữ kiểu nhân vật khối và 30 khung hình mỗi giây của Làng Chưởng.
- Nguồn chủ đề và tài sản: `matrix/Lang-Chuong-200-chu-de-va-tai-san.xlsx`. ID Shorts là S001 đến S150, phim dài là L01 đến L50. Dữ liệu gốc ở `matrix/du-lieu/`.
- Thứ tự làm ở trang "Thứ tự làm": 50 phim dài trước (5 lô, mỗi lô 10 phim), rồi 150 Shorts (10 lô, mỗi lô 15). Nối từ checkpoint mới nhất, không làm lại ID đã xong.
- Kho tài sản ở `tai-san/`, danh mục `tai-san/danh-muc.json`, cách dùng ở `tai-san/README.md`. Chỉ dùng món có QA từ 7,5. Món mới phải chấm QA trước khi đưa vào repo.
- Người kể mặc định bắt buộc là giọng MC của Bi cho cả Shorts và phim dài, theo mục 7.1.
- Mỗi video phải giữ luật, leo thang, cú lật và câu chốt riêng trong Excel. Không thay tên nhân vật rồi dùng lại một truyện: YouTube không cho kiếm tiền với nội dung lặp khuôn.
- Truyện là hư cấu hài, hợp với trẻ em xem cùng gia đình: không máu me, không đùa về tự tử, không chế giễu khuyết tật, tôn giáo, vùng miền. Không dùng nhân vật, tên chiêu đặc trưng, hình hay nhạc của phim và truyện kiếm hiệp có bản quyền.

## 2. Bộ sản phẩm bắt buộc cho mỗi ID

Mỗi video lưu cùng ID trong một thư mục sản xuất, ví dụ `production/S001/`:

| Tệp | Yêu cầu |
|---|---|
| `S001.mp4` | Video hoàn chỉnh; Shorts dọc 1080×1920, 2 phút 40 đến 2 phút 55 giây (160–175 giây); phim dài ngang 1920×1080, 10–15 phút; 30 FPS. |
| `S001.srt` | Phụ đề khớp 100% nội dung lời thoại thực tế, bao gồm CTA cuối clip. |
| `S001.jpg` | Thumbnail thiết kế riêng cho nội dung của video; Shorts dọc 1080×1920; long ngang 1280×720. |
| `S001.json` | Metadata SEO hoàn chỉnh: tiêu đề, mô tả, từ khóa, tags, hashtag, ngôn ngữ, danh mục, định dạng, thời lượng, ID và thông tin sản phẩm. |
| `S001-script.md` | Kịch bản/lời kể cuối cùng, ghi nguồn và phân biệt dữ kiện với giả định. |
| `S001-qa.json` | Báo cáo QA có bằng chứng thực tế, kết quả từng tiêu chí và lỗi cần sửa. |

Đường dẫn có thể thay đổi theo kiến trúc repo, nhưng phải nhất quán qua manifest, không mất liên kết giữa các tệp cùng ID. Tệp lớn có thể nằm trong kho lưu trữ được cấp quyền; ghi link, checksum và dung lượng thực tế.

## 3. CTA đăng ký kênh — BẮT BUỘC MỖI CLIP

- Tên kênh chính xác: **Võ Lâm Luận Kiếm**.
- Mọi Short và video dài phải có CTA bằng chính giọng TTS MC Bi và chữ xuất hiện trên video, được ghi vào SRT đúng thời điểm.
- CTA ngắn, tự nhiên, nằm trong 3–6 giây cuối; không kéo dài thời lượng ngoài giới hạn. Video dài có thể thêm một lời mời ngắn ở giữa khi phù hợp.
- Ví dụ: “Thích chuyện Làng Chưởng thì đăng ký kênh Võ Lâm Luận Kiếm nhé!”
- Biến thể: “Đăng ký Võ Lâm Luận Kiếm để xem Làng Chưởng gây chuyện gì tiếp!”
- CTA có thể biến đổi theo chủ đề, nhưng luôn phải có lời mời **đăng ký kênh** rõ ràng. Không chỉ nhắc like hoặc bình luận.
- CTA chữ đặt trong vùng an toàn, dễ đọc trên điện thoại, không che nội dung chính hoặc phụ đề. Không làm giọng đọc bị nhạc nền lấn át.
- Không bịa số người đăng ký, thành tích hoặc hứa thưởng; không sử dụng nút/link giả.
- QA thất bại nếu thiếu CTA lời đọc, chữ hiển thị hoặc cue SRT tương ứng.

## 4. QA SRT — phụ đề rời, không chèn vào MP4

- Áp dụng cho cả Shorts và video dài. Xuất MP4 không có phụ đề lời kể chèn cứng và không nhúng track phụ đề. Không cần hiển thị từng câu thoại trên hình. Giữ CTA đăng ký kênh bằng chữ và giọng MC Bi theo mục 3. Tiêu đề, tên nhân vật và nhãn đồ họa vẫn được phép.
- Xuất tệp SRT riêng cùng ID, bao gồm cả CTA. Tải SRT lên YouTube dưới dạng phụ đề tiếng Việt có thể bật/tắt khi được hỗ trợ. Khi xem không bật phụ đề, việc không thấy chữ lời kể là đúng yêu cầu.
- QA bản cuối: kiểm tra MP4 bằng ffprobe để phát hiện track phụ đề, xem hình với phụ đề tắt để phát hiện chữ lời kể chèn cứng. Nếu có, xuất lại MP4 sạch trước khi PASS. Sau đó nạp SRT rời để kiểm tra đồng bộ. Ghi kết quả vào báo cáo QA.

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
  "id": "S001",
  "channel": "Võ Lâm Luận Kiếm",
  "format": "SHORT",
  "language": "vi",
  "category": "Giải trí, hoạt hình hài",
  "title": "Tiêu đề riêng phản ánh chính xác chủ đề",
  "description": "Mô tả riêng, nêu luận điểm chính, thông tin cần thiết, nguồn khi phù hợp và lời mời đăng ký kênh Võ Lâm Luận Kiếm.",
  "primary_keyword": "từ khóa chính theo chủ đề",
  "keywords": ["từ khóa liên quan"],
  "tags": ["từ khóa tag phù hợp"],
  "hashtags": ["#VoLamLuanKiem", "#KiemHiep"],
  "duration_seconds": 168,
  "scheduled_day": 1,
  "scheduled_slot": 1,
  "cta": "Đăng ký kênh Võ Lâm Luận Kiếm",
  "content_type": "HÀI HƯỚC, HƯ CẤU",
  "sources": [],
  "rights_notes": "Nguồn và quyền sử dụng tài sản",
  "video_file": "S001.mp4",
  "subtitle_file": "S001.srt",
  "thumbnail_file": "S001.jpg",
  "qa_status": "UNVERIFIED"
}
```

- Title riêng, ưu tiên 45–85 ký tự, tối đa 100 ký tự; chính xác, hấp dẫn tự nhiên; các kết quả giả định ghi rõ là giả định.
- Description có mở đầu theo đúng chủ đề, tóm tắt truyện không lộ cú lật, CTA đăng ký kênh, nguồn tham khảo khi cần; không spam.
- Từ khóa/tags liên quan trực tiếp; hashtag đề xuất 3–5 hashtag phù hợp, tối thiểu có `#VoLamLuanKiem`; tránh nhồi từ khóa và tag không liên quan.
- Tên kênh, format, ID, thời lượng, metadata phải khớp MP4/SRT/JPG và Master Matrix. Không điền dữ liệu giả, không để placeholder như “Tiêu đề riêng...” trong sản phẩm thực.
- Không sao chép nguyên xi metadata giữa các video. Kiểm tra title trùng và mô tả gần trùng trước khi nghiệm thu.
- JSON cập nhật sau lần render cuối cùng; chỉ gán `qa_status: PASS` khi toàn bộ tiêu chí đã đạt.
- Không tự gọi video đã xuất bản nếu chưa có xác minh từ nền tảng; các trường ngày, giờ và slot chỉ phục vụ phân lô. Không hẹn giờ.

## 7. QA video, âm thanh và nghiệm thu

- Kiểm tra MP4 bằng ffprobe: giải mã được, đúng tỷ lệ, khung hình, thời lượng, có video và audio.
- Âm thanh giọng đọc rõ, không mất câu, không clipping; mục tiêu -14 LUFS và true peak tối đa -1 dBTP. Nhạc/SFX không lấn giọng.
- Kiểm tra khung hình đen, đứng hình bất thường, lỗi cắt chữ, lỗi hình ảnh, nội dung lặp, giọng đọc và CTA. **Cấm** video một ảnh, ảnh tĩnh phóng hay lia giả chuyển động, đồ giữ chỗ. Phim phải qua `xuong/do_dong.py`; không qua thì FAILED, không được giao.
- Truyện dễ hiểu, buồn cười và đúng luật của chủ đề là ưu tiên. Mục tiêu kịch bản 9/10, chất lượng tổng thể ít nhất 7,5/10. Điểm phải dựa trên bằng chứng xem/nghe và tiêu chí đã công bố, không tự bịa. Điểm chính thức của từng tập chỉ lấy từ chủ kênh hoặc người được chủ kênh giao xem, nghe. Máy và AI chỉ ghi số đo được; điểm cũ của kho tài sản do AI chấm, giữ lại để tham khảo và phải ghi rõ ai chấm.
- Báo cáo QA riêng cho MP4, SRT, JPG, JSON, CTA, nội dung, quyền sử dụng và trùng lặp; ghi rõ check nào tự động, check nào cần đánh giá trực tiếp.
- Gate bắt buộc: **chỉ PASS khi đủ MP4 + SRT + JPG + JSON, CTA đăng ký kênh đầy đủ, gate TTS MC Bi mục 7.1 và gate nhạc/SFX mục 7.2 đạt PASS, cùng từng mục QA bắt buộc**. Nếu thiếu tệp, giả dữ liệu, sai phụ đề, thumbnail hỏng, SEO thiếu hoặc CTA thiếu, đặt HOLD/FAILED, sửa rồi chạy QA lại.
- Không đếm video chỉ có tên, prompt, JSON rỗng, thumbnail placeholder hoặc MP4 chưa render.

## 7.1. HARD GATE QA — giọng MC Bi bắt buộc

Chủ kênh chọn ngày 01/01/2027: **dùng giọng MC của Bi cho cả video ngắn và video dài.** Quy định cũ về TTS Hải Đăng hết hiệu lực.

- Cấu hình đã khóa: `tai-san/giong-bi/giong-mc.json` (chép nguyên từ `bi-video`, trạng thái đã duyệt 26/12/2026). VieNeu-TTS v3 Turbo, chạy offline trên CPU, pha Adam bựa 0,61 và Ngọc Huyền 0,39, 178 Hz. Mẫu chuẩn: `tai-san/giong-bi/mau-giong-mc.mp3`. Không tự đổi tỉ lệ pha, cao độ hay tốc độ.
- Tốc độ đọc hiện tại đã được chủ kênh nghe trên video mẫu 20 giây và chốt ngày 01/01/2027.
- Công cụ đọc: `cong-cu/doc-giong-mc.py` trong repo này (chép từ `bi-video`, nơi có thêm `xuong/doc.py` cho dây chuyền). Toàn bộ lời kể và CTA đọc bằng giọng này, không tự rơi về giọng khác.
- Nhân vật nói câu ngắn bằng kho giọng `tai-san/giong-doc/` (25 giọng mang từ `xalo2097`, 17 cảm xúc), đọc bằng `tai-san/giong-doc/doc-vai.py`. Nhân vật nào dùng giọng nào ghi ở `vai.json`. Chủ kênh cho dùng trong video ngày 01/01/2027. Câu nào máy nghe lại sai chữ thì đọc lại trước khi ghép. Không nhân bản giọng người thật.
- Độ dài lời: Short 160–175 giây khoảng 770–843 tiếng; phim dài 10–15 phút khoảng 2.660–3.990 tiếng.
- QA JSON ghi: `mc_identity: MC_BI`, cấu hình và phiên bản thực tế, số đoạn dự kiến và số đoạn đã kiểm, `tts_voice_match`, `tts_no_fallback`, `tts_cta_voice_match`, `tts_evidence`. Thiếu bằng chứng thì HOLD.
- Khi đăng phải bật nhãn nội dung tổng hợp của YouTube và ghi trong mô tả là giọng AI.

## 7.2. HARD GATE QA — nhạc nền và hiệu ứng âm thanh

Mọi Short và video dài của Võ Lâm Luận Kiếm phải có thiết kế âm thanh đầy đủ: **TTS MC Bi + nhạc nền phù hợp + hiệu ứng âm thanh (SFX) có chủ đích**. Ưu tiên giọng bình luận rõ ràng hơn nhạc và kỹ xảo.

### Nhạc nền

- Xây thư viện nhạc không lời nguyên bản hoặc nhạc từ thư viện được chủ kênh cấp quyền sử dụng thương mại; ghi nguồn, giấy phép/điều kiện sử dụng, file, checksum và phiên bản. Không tải hoặc tái tạo nhạc phim kiếm hiệp có bản quyền, không dùng nhạc không rõ quyền. Không mô phỏng giai điệu/hook đặc trưng của tác phẩm hiện có.
- Chuẩn bị các nhóm nhạc: cổ phong đàn tranh/sáo trúc, hào hùng tỷ võ, bí ẩn giang hồ, căng thẳng tỷ võ, bi tráng/tình cảm và hài hước nhẹ. Chọn theo chủ đề và nhịp lời kể, không lặp một bản nhạc xuyên suốt toàn bộ 200 video.
- Có thể dùng nhạc yên tĩnh hoặc khoảng lặng có chủ ý ở đoạn phân tích quan trọng. Nhạc vào/ra mượt bằng fade hoặc crossfade; không chuyển đột ngột hoặc cắt ngang câu thoại.
- CTA cuối video giữ nhạc nhẹ, tạo kết thúc rõ ràng, không che giọng MC Bi.
- Trước lô đầu, tạo hoặc tuyển chọn ít nhất một cue nhạc đã kiểm tra quyền cho mỗi nhóm tâm trạng của lô. Mở rộng thư viện theo nhu cầu, không trì hoãn pilot để làm đủ số lượng tài sản vô ích.

### Hiệu ứng âm thanh (SFX)

- Tạo/thêm thư viện SFX nguyên bản hoặc được phép sử dụng: tiếng kiếm rút, kiếm khí hư cấu, chưởng lực điện ảnh hư cấu, va chạm nhẹ, trống nhấn, whoosh, chuyển cảnh, âm báo xếp hạng, tiếng gió, mưa, rừng trúc, chuông, ambience khách điếm và hiệu ứng hài.
- Mỗi clip có SFX phù hợp ở hook, chuyển ý, tiết lộ, cao trào hoặc kết thúc. Không chèn âm thanh chiến đấu vào câu chuyện không có tình tiết tương ứng. Mọi hiệu ứng phải khớp đúng hình/timeline, không dồn dập hoặc giật mình quá mức.
- Ưu tiên cue ngắn, có fade, thay đổi phù hợp với hình ảnh 2D; SFX không cắt câu, không làm mất lời kể, không che CTA.
- Không dùng nhạc/SFX thay lời kể, không lạm dụng tiếng động. Có thể giảm hoặc tắt SFX tại một đoạn cần nghe rõ, nhưng toàn clip vẫn phải có thiết kế SFX phù hợp.

### Trộn âm và QA

- Giữ riêng các bus audio `voice` (MC Bi), `music`, `sfx` trong timeline và manifest. Ưu tiên TTS, tự động duck nhạc/SFX trong lời thoại; khởi điểm nhạc thấp hơn giọng khoảng 12–18 dB, điều chỉnh bằng nghe thực tế. SFX cao trào được nhấn trong khoảng nghỉ, không át tiếng nói.
- Chuẩn hóa audio master hướng tới -14 LUFS integrated, true peak không quá -1 dBTP; kiểm tra bằng phân tích loudness/true peak sau render. Không clipping, không nhạc bỗng lớn, không tiếng động quá chói, không mất câu, không tĩnh lặng bất thường.
- Kiểm tra nghe toàn bộ Shorts và kiểm tra đoạn đầu, giữa, cao trào, CTA cùng các điểm chuyển cảnh của long. So sánh bản audio cuối với timeline và SRT; âm thanh phải sạch, rõ, tự nhiên.
- Metadata/manifest từng cue phải ghi `asset_id`, `asset_type`, `source`, `license_or_permission`, `path`, `start_ms`, `end_ms`, `gain_db` và checksum. Không kê khai cue giả hoặc chỉ ghi tên tài sản khi file chưa tồn tại.
- Mỗi QA JSON thêm `music_present`, `music_matches_topic`, `music_rights_verified`, `sfx_present`, `sfx_synced`, `sfx_rights_verified`, `tts_intelligibility`, `audio_mix_qa`, `integrated_lufs`, `true_peak_dbtp` và `audio_evidence` (log đo lường, manifest, kết quả nghe).
- Chỉ PASS khi đã có nhạc nền và SFX thực tế, có quyền sử dụng đã xác minh, giọng MC Bi/CTA không bị che, các hiệu ứng đồng bộ và audio master đạt yêu cầu. Thiếu nhạc hoặc SFX, không rõ quyền, mất thoại, lỗi mix hoặc chưa xác minh thì HOLD/FAILED; sửa và chạy QA lại trước khi xuất bản.

## 8. Vận hành

1. Phim dài đã có lệnh sản xuất ngày 01/01/2027. Shorts chờ làm sau phim dài. Chỉ đăng khi chủ kênh ra lệnh đăng. Lệnh "đăng ngay từng ID" của Matrix 720 không áp dụng cho bộ này.
2. Khi sản xuất: làm theo lô, mỗi ID đủ bộ sản phẩm ở mục 2, qua hết các cổng QA ở mục 3 đến 7.2. Ghi checkpoint sau từng ID.
3. Trạng thái dùng: TODO, IN_PROGRESS, QA_PASS, PUBLISHED, MONITORING, BLOCKED, OWNER_REVIEW. Chỉ ghi PUBLISHED khi đã kiểm tra video công khai đúng kênh.
4. Không ghi token hay thông tin đăng nhập vào repo, không tự phát sinh chi phí.
5. Quay bằng CPU, không cần card đồ họa, không API trả phí. Cách quay mặc định và số đo nằm ở `xuong/README.md`. Cần nhanh hơn thì chia cho vài máy GitHub bằng `xuong/may_chu.py`: mỗi lần một phim, tối đa 8 máy, không chạy liên tục suốt ngày. GitHub chỉ cho dùng máy vào việc của dự án phần mềm trong repo và cấm gây tải quá mức, nên bị nhắc là dừng, quay trên máy riêng.

5. Xưởng phim ở `xuong/`, cách dùng ở `xuong/README.md`. Vào việc thì đọc `CHECKPOINT.json` trước; xong một lô thì chạy `sh cong-cu/chot-lo.sh` rồi mới commit.
6. Bản dàn cảnh do máy dịch còn dấu `"nhap": true` thì không quay bản đầy đủ.

## 9. Báo cáo

Báo bằng tiếng Việt, ngắn: đã làm, đã kiểm, còn thiếu, bị chặn vì sao, lô tiếp theo. Tách rõ việc đã làm với việc mới đề xuất. Không báo hoàn thành khi chưa có bằng chứng.
