# Võ Lâm Luận Kiếm — Master Matrix 720

- 60 ngày × 12 video/ngày: 660 Shorts và 60 video dài. 12 nhóm nội dung × 60 chủ đề/nhóm.
- File XLSX: dùng để xem, lọc và quản lý trạng thái. CSV UTF-8 cùng 720 ID: dùng làm hàng đợi tự động.
- Giờ đăng là đề xuất (giờ Việt Nam), ngày 1 do chủ kênh chọn. Ưu tiên sản xuất minh họa 2D, TTS tiếng Việt, đồ họa biểu tượng, zoom/pan/parallax, không phụ thuộc diễn hoạt nhân vật.
- Short: 40–60 giây, 1080×1920. Long: 8–12 phút, 1920×1080. Cả hai 30 FPS.
- Mỗi ID: MP4, SRT, JPG, SEO JSON, nguồn đối chiếu và báo cáo QA. Cập nhật trạng thái, chỉ PASS khi có bằng chứng thực. Không cần sản xuất trùng trên các nhánh.
- Dữ liệu là đề xuất chủ đề và góc phân tích, **chưa phải kịch bản được kiểm chứng**. Các so tài, xếp hạng, giả thuyết và tiểu phẩm phải được gắn nhãn rõ. Với nội dung tác phẩm, đối chiếu đúng nguyên tác hoặc phiên bản phim và nguồn đáng tin cậy trước khi viết. Hình, nhạc, lời bình và đồ họa nguyên bản hoặc có quyền sử dụng.

## Lệnh triển khai Muse

Đọc Excel/CSV trong thư mục này, lấy ID theo ngày/slot, xây pipeline sản xuất video bình luận CPU-first; ưu tiên 12 ID ngày 1 làm pilot. Tạo lời bình riêng, hình ảnh/đồ họa minh họa nguyên bản, TTS tiếng Việt, phụ đề SRT, thumbnail, SEO JSON, QA từng video. Tự sửa lỗi và xác minh sản phẩm trước khi PASS. Ghi checkpoint theo ID; commit/push tài sản và manifest có đường dẫn kiểm chứng. Khi 12 video đầu đã được QA, tiếp tục các lô 12 video theo thứ tự; không tự đặt lịch công khai khi chưa có cấu hình kênh, ngày bắt đầu và quyền đăng phù hợp.
