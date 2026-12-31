# Võ Lâm Luận Kiếm — Master Matrix 720

- 60 lô × 12 video: 660 Shorts và 60 video dài. 12 nhóm nội dung × 60 chủ đề/nhóm.
- File XLSX: dùng để xem, lọc và quản lý trạng thái. CSV UTF-8 cùng 720 ID: dùng làm hàng đợi tự động.
- Cột ngày, giờ và slot chỉ dùng để phân lô. Đăng công khai ngay từng video đạt QA, không hẹn giờ. Ưu tiên sản xuất minh họa 2D, TTS tiếng Việt, đồ họa biểu tượng, zoom/pan/parallax, không phụ thuộc diễn hoạt nhân vật.
- Short: 40–60 giây, 1080×1920. Long: 8–12 phút, 1920×1080. Cả hai 30 FPS.
- Mỗi ID: MP4, SRT, JPG, SEO JSON, nguồn đối chiếu và báo cáo QA. Cập nhật trạng thái, chỉ PASS khi có bằng chứng thực. Không cần sản xuất trùng trên các nhánh.
- Dữ liệu là đề xuất chủ đề và góc phân tích, **chưa phải kịch bản được kiểm chứng**. Các so tài, xếp hạng, giả thuyết và tiểu phẩm phải được gắn nhãn rõ. Với nội dung tác phẩm, đối chiếu đúng nguyên tác hoặc phiên bản phim và nguồn đáng tin cậy trước khi viết. Hình, nhạc, lời bình và đồ họa nguyên bản hoặc có quyền sử dụng.

## Lệnh triển khai Muse

Đọc [AGENTS.md](../AGENTS.md), đặc biệt mục 7.1, 7.2, 8 và 9. Quy định này thay thế lịch gợi ý và bước hẹn giờ trong workbook. Chạy liên tục từ checkpoint tới VL-0720. Với mỗi ID, viết kịch bản, dựng, QA rồi đăng công khai ngay lên đúng kênh Võ Lâm Luận Kiếm khi đã xác minh quyền và ID kênh. Không chờ đủ 12 video, không đăng trùng. Lưu URL và trạng thái thực tế ngay sau mỗi lượt. Hoàn tất Matrix thì triển khai SEO Hub, kiểm tra liên kết và gửi báo cáo cuối cùng theo mục 9.
