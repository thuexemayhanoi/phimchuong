# Kho tài sản Làng Chưởng

1.301 món cho 200 kịch bản, đều đạt QA từ 7,5/10. Tên, mã, điểm và video dùng của từng món: [danh-muc.json](danh-muc.json) hoặc trang "Tài sản" trong [Excel](../matrix/Lang-Chuong-200-chu-de-va-tai-san.xlsx).

| Nhóm | Mã | Số món | Dựng mới | Dùng lại kho Bi | QA trung bình | Xem |
|---|---|---:|---:|---:|---:|---|
| Nhân vật | NV | 132 | 132 | 0 | 8,6 | [1](bang/NV-1.jpg) · [2](bang/NV-2.jpg) |
| Con vật | SV | 31 | 31 | 0 | 8,7 | [1](bang/SV-1.jpg) |
| Đám đông | DD | 11 | 11 | 0 | 8,5 | [1](bang/DD-1.jpg) |
| Biến thể nhân vật | BT | 28 | 28 | 0 | 8,6 | [1](bang/BT-1.jpg) |
| Đồ vật, binh khí | DO | 480 | 422 | 58 | 8,5 | [1](bang/DO-1.jpg) · [2](bang/DO-2.jpg) · [3](bang/DO-3.jpg) · [4](bang/DO-4.jpg) · [5](bang/DO-5.jpg) |
| Bối cảnh | BC | 54 | 54 | 0 | 8,7 | [1](bang/BC-1.jpg) · [2](bang/BC-2.jpg) |
| Hiệu ứng hình | HU | 243 | 243 | 0 | 8,3 | [1](bang/HU-1.jpg) · [2](bang/HU-2.jpg) · [3](bang/HU-3.jpg) · [4](bang/HU-4.jpg) |
| Động tác | DT | 67 | 27 | 40 | 8,0 | [1](bang/DT-1.jpg) |
| Âm thanh | AL, AT | 228 | 50 | 178 | 8,7 | [tệp](am/tep) |
| Nhạc | AT, NH | 27 | 0 | 27 | 8,0 | [tệp](am/tep) |

Mã AL là tiếng mới của làng, AT và NH là tiếng, nhạc lấy từ kho `bi-video`, giữ nguyên mã cũ.

## Chạy thử

```sh
cd tai-san/kho && npm install && cd ../..      # three.js và phông chữ, chỉ cần một lần
node cong-cu/chup.mjs ra NV001,DO020,BC        # chụp mã lẻ hoặc cả nhóm; cần Playwright và Chrome
python3 cong-cu/bang.py DO 432 480 bang.jpg 8 210   # ghép ảnh mẫu thành bảng có mã
python3 tai-san/am/lam-am.py                   # sinh lại 50 tiếng AL; cần numpy, scipy, soundfile
```

## Dùng trong phim

Mã dựng của làng ở `kho/lang/`, phần máy dựng dùng chung lấy từ `bi-video` ở `kho/`.

```js
import {NV,VAT,CANH,HU} from './kho/lang/tong.js';   // bảng tra theo tên
const teo=NV['Tèo']();                               // {g, J, doiMat}: nhóm hình, khớp, đổi nét mặt
teo.doiMat({mieng:'het'});
import {dienDT} from './kho/lang/dong-tac.js';
dienDT(teo,'Tung chưởng một tay',t);                 // t là giây
import {bienThe} from './kho/lang/khung.js';         // đổi áo, mũ, cỡ của một nhân vật có sẵn
// HU['Chưởng cam lệch'].ve(u, S): u từ 0 đến 1; S.phim=true bỏ phông mẫu, S.khongNguoi=true bỏ diễn viên mẫu
```

Con vật cũng nằm trong `NV`, ví dụ `NV['Chó làng']()`. Nhóm nhiều con (`Vịt và vịt con`, `Chim mẹ và chim non`) có `J.con` là từng con riêng để diễn.

Âm thanh theo từng video: [am-theo-video.json](am-theo-video.json), ghép tự động theo bối cảnh, hiệu ứng, con vật và nhóm chủ đề.

## QA

- **Hình:** máy kiểm tra dựng không lỗi, không số hỏng, ảnh không trống. Sau đó Claude chấm bằng mắt trên bảng ảnh. Đây là điểm trên ảnh tĩnh, chưa phải điểm khi vào phim.
- **Tiếng AL:** 5 điểm đo kỹ thuật, 5 điểm mô hình nghe CED-tiny nhận đúng loại tiếng. Tiếng cách điệu tối đa 7,5. **Chưa có người nghe.**
- **Tiếng AT, NH:** giữ điểm QA của kho Bi. AT003 và AT044 dưới 7,5 nên không đưa vào.
