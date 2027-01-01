# Kiểm kê theo ULTRA STUDIO V1 (bản tạm)

Bản tạm. Không tìm thấy bản gốc "ULTRA STUDIO V1" với 20 giai đoạn trong các đoạn chat, trong repo này, hoathinh, youtube-phimtruong và 14 repo khác của chủ kênh. Danh sách này rút từ lệnh ngày 01/01/2027 và AGENTS.md; có bản gốc thì thay.

| Số | Hạng mục | Trạng thái | Bằng chứng | Còn thiếu |
|---|---|---|---|---|
| 1 | Bảo toàn nguồn | XONG | 200 kịch bản, 1.301 tài sản, 25 giọng vai, Matrix giữ nguyên từ commit b19dfb3. Không tệp nào trong tai-san/kho, tai-san/am, kich-ban bị sửa; checksum ở manifest/SHA256SUMS, soát lại bằng cong-cu/kiem-ke.py --soat. | — |
| 2 | Kịch bản thành cảnh quay | MỘT PHẦN | xuong/dich.py dịch được 200/200 kịch bản: 3.027 cảnh, 23.489 góc máy. xuong/lap.mjs lập được thời gian biểu cho cả 200. Đã xem thử hình của S006. | Bản dịch là nháp. Từng tập vẫn cần đạo diễn sửa; 219 chỉ dẫn máy chưa hiểu, được liệt kê trong can_dao_dien của từng bản nháp. |
| 3 | Nhân vật | XONG | 132 nhân vật và 28 biến thể diễn được bằng engine: đứng, nói, đi, quay đầu, chớp mắt. Đo được cử động 160/160. | Điểm hình do AI chấm trên ảnh tĩnh; chủ kênh chưa chấm. |
| 4 | Con vật, đám đông | XONG | 31 con vật, 11 đám đông có bộ diễn riêng (bốn chân, hai chân, cánh, nhiều chân, nhóm). Đo được cử động 42/42. | — |
| 5 | Bối cảnh, giờ trong ngày | MỘT PHẦN | 54 bối cảnh. Giờ ghi trong kịch bản tự đổi trời: sáng, chiều, đêm. | Phía sau lưng nhiều cảnh không có gì để quay ngược; phải bày thêm bằng mục "them" như clip cờ người. Chưa có mưa, bão tự động theo kịch bản. |
| 6 | Đồ vật, đạo cụ | MỘT PHẦN | 480 món đặt cảnh, cầm tay, xê dịch theo khóa được. Bản nháp tự tìm chỗ đặt. | Là món tĩnh. Cầm vừa tay hay không phải chỉnh từng món khi quay. |
| 7 | Diễn xuất, hoạt hình | XONG | 67/67 động tác có cử động khi diễn bằng engine. Hòa thế, đi khớp quãng đường, chân không lún đất, nhìn theo người nói. Khi đo mới thấy 18 động tác gốc gần như đứng im, engine đã bù. | — |
| 8 | Máy quay | XONG | 12 kiểu máy và đường máy tự đặt, đi thật trong không gian. soat.mjs soát 17.536 khung bản nháp L21: 0 chỗ giật. Từ 01/01/2027 soát thêm việc cùng một giây phải ra cùng một hình; đã sửa hai lỗi làm người và mèo lệch ở chỗ nối. | — |
| 9 | Kỹ xảo | XONG | 14 hiệu ứng chạy theo thời gian thật và 243 hiệu ứng của kho. Đo được cử động 241/243. | HU082 Khói bếp, HU199 Trăng nồi đồng gần như đứng im, cần làm lại khi có tập dùng tới. |
| 10 | Thời gian biểu | XONG | Mốc viết theo từng tiếng nói, đổi giọng thì hình chạy theo. Sai mốc, chồng lời, góc máy quá ngắn là báo lỗi trước khi quay. | — |
| 11 | Giọng đọc | XONG | MC Bi đã khóa và 25 giọng vai, chạy offline. Câu MC không đạt khóa thì dừng, không tự đổi giọng. Clip: 10/10 câu đạt. | — |
| 12 | Nhép miệng | XONG | Khẩu hình đo từ tiếng thật, từng tiếng một. Clip: 5/5 câu thoại có nhép, lúc im thì miệng khép. | Nhân vật có ria che miệng thì thấy qua đầu và ria rung. |
| 13 | Nhạc, tiếng động, trộn | XONG | Ba bus riêng, nhạc tự né lời. Clip: -14,0 LUFS, đỉnh -1,5 dBTP, lời hơn nhạc từ 12,8 dB. Máy nghe lại bản trộn cuối sai 9,2% chữ; nhờ bước này mà ba câu khó nghe đã được viết lại. | Chưa có người nghe chấm. 255 tiếng và nhạc của kho cũng chưa có người nghe. |
| 14 | Quay bằng CPU | XONG | Không card đồ họa, không API. Nối tiếp được, chia máy được (--phan), quay lại riêng một đoạn (--lai), Chrome chết thì tự mở lại. Đo ngày 01/01/2027: 0,71 giây một khung 1080×1920 trên máy 2 nhân (trước đó 2,5). | Một Short 168 giây còn khoảng 1 giờ quay. Muốn nhanh hơn thì chia máy. |
| 15 | Ghép MP4, phụ đề rời | XONG | H.264 1080×1920 30 fps bt709, không chèn và không nhúng phụ đề; SRT trùng từng chữ với lời. | — |
| 16 | Xác minh chuyển động thật | XONG | do_dong.py trừ hết phép phóng, lia, nghiêng rồi đo phần còn lại. Tự kiểm: 12 video giả làm từ ảnh tĩnh đều bị đánh trượt (cao nhất 1,2%), phim thật 22%. | Không bắt được ảnh tĩnh tách nhiều lớp (2,5D); chỗ đó dựa vào soat.json đo tọa độ khớp. |
| 17 | QA không tự sinh điểm | XONG | qa.py chỉ ghi số đo được, 27 mục. Phần hay, đẹp để trống cho người xem ở qa-xem.json. | Chủ kênh chưa chấm clip thử. |
| 18 | Checkpoint, manifest, checksum | XONG | CHECKPOINT.json, manifest/tai-san.json, kich-ban.json, giong.json, SHA256SUMS. Đều do máy ghi từ trạng thái thật. | — |
| 19 | Đồng bộ Excel theo nhóm | XONG | Trang Tài sản thêm cột cử động và checksum; thêm trang Nghiệm thu theo 10 nhóm và trang 20 hạng mục. | — |
| 20 | Thành phẩm phát hành | CHƯA | Chưa làm vì chưa có lệnh sản xuất. | Công cụ ảnh bìa, JSON SEO, kịch bản cuối cho từng ID (AGENTS.md mục 2). |

## Sáu chỗ xung đột, chủ kênh cho sửa ngày 01/01/2027

| Số | Việc | Trước đó | V1 đòi | Kết quả |
|---|---|---|---|---|
| 1 | Khối lượng so với CPU | Đo thật: 2,5 giây một khung ở 1080×1920 (900 khung hết 37 phút, máy 2 nhân). Một Short 168 giây là 5.040 khung, khoảng 3 giờ rưỡi. 150 Shorts khoảng 22 ngày chạy liên tục. 50 phim dài từ 10 phút, mỗi phim 18.000 khung, khoảng 26 ngày. | "CPU-first, không bắt buộc GPU" cho cả 200 tập | ĐÃ SỬA. Quay nhanh hơn 3,5 lần (0,71 giây một khung, 30 giây phim hết 10 phút 41 giây trên máy 2 nhân), hình gần bản chuẩn 15 mẫu hơn bản cũ. Chia được cho nhiều máy bằng xuong/may_chu.py. Không cần hạ phim dài xuống 720p. |
| 2 | Minh họa tĩnh | AGENTS.md mục 7 cho phép "minh họa tĩnh có chủ ý kèm nhịp dựng phù hợp". | Cấm video một ảnh và zoom ảnh giả chuyển động. | ĐÃ SỬA. AGENTS.md mục 7 cấm ảnh tĩnh giả chuyển động; phim không qua do_dong.py là FAILED. |
| 3 | Điểm QA của kho | 1.046 món hình có điểm do AI xem ảnh tĩnh chấm. 205 tiếng giữ điểm có sẵn của kho Bi, nhiều món 10/10 mà chưa ai nghe. | Cấm điểm QA tự sinh. | ĐÃ SỬA. AGENTS.md mục 7: điểm chính thức chỉ lấy từ chủ kênh hoặc người được giao; điểm AI cũ giữ để tham khảo, ghi rõ ai chấm. |
| 4 | Clip cờ tướng nằm ngoài Matrix | Matrix chỉ có S001–S150 dài 160–175 giây và L01–L50. Clip này 30 giây. | Không áp dụng | ĐÃ SỬA. Clip cờ là phim thử engine, không tính vào 200 ID. Repo này chỉ làm cho Võ Lâm Luận Kiếm nên không mở mã cờ. |
| 5 | Kênh đăng clip cờ tướng | CTA trong clip mời đăng ký Võ Lâm Luận Kiếm, theo AGENTS.md. Chủ kênh còn có kênh cờ riêng. | Không áp dụng | ĐÃ SỬA. Không đăng clip cờ lên Võ Lâm Luận Kiếm. Đem sang kênh cờ thì phải thay lời và chữ mời đăng ký. |
| 6 | Chuẩn của kho mượn | youtube-phimtruong làm người thật 24 fps; hoathinh có phim ngang 16:9. Làng Chưởng là người khối, 30 fps, Shorts dọc. | "Tận dụng /hoathinh và /youtube-phimtruong" | ĐÃ SỬA. AGENTS.md mục 1: chỉ mượn cách làm, giữ nhân vật khối và 30 khung hình mỗi giây. |

## Việc kế tiếp

1. Chủ kênh gửi bản gốc ULTRA STUDIO V1 (nếu có) để đối chiếu lại 20 hạng mục.
2. Chủ kênh xem clip cờ người, chấm vào qa-xem.json hoặc nhắn điểm.
3. Khi có lệnh sản xuất: làm trọn S002 trước làm mẫu, rồi mới tới lô 1.
4. Làm công cụ ảnh bìa và JSON SEO trước khi giao tập đầu tiên.
5. Làm lại HU082, HU199; nghe chấm 255 tiếng và nhạc.

Tệp này do `cong-cu/checkpoint.py` ghi từ `docs/kiem-20-muc.json`; sửa ở tệp JSON.
