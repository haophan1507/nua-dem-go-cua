# Bàn giao: chuyển kênh sang hoạt hình, tập ld001

> **2026-12-08:** đã chuyển sang nét phẳng, nhân vật vẽ bằng code (`art/ke-hoach-doan-phang.md`). Ảnh nhân vật Gemini, bảng tham chiếu và công cụ sửa mặt (`ghep-mat*.mjs`, `mat-ld001.tsv`) đã xóa. Các mục về ảnh nhân vật, sửa mặt, tư thế bên dưới chỉ còn là lịch sử.

Lập 2026-12-07 để mở session mới làm tiếp. Đọc file này trước, rồi mở các file nó trỏ tới. Chuẩn hình luôn ở `references/edit-yeu-cau.md` (mục "Hoạt hình 2D" và "Chuyển động").

## Đã chốt

- Cả kênh chuyển từ footage sang hoạt hình 2D cắt ghép, phong cách A (bán chibi). Kho hình dùng chung: đoàn diễn viên (`dv-*`), nền (`nen-*`), đạo cụ (`dc-*`), ảnh riêng của tập.
- **Nhân vật là một hình liền khối của tư thế, không cắt khớp** (bản con rối bị chê, chốt bỏ 2026-12-07). Chuyển động: thở, đung đưa dưới 0,5 độ, giật mình nhẹ, chớp mắt 3 đến 6 giây một lần. Đổi cảm xúc lớn: ngả người 3 độ, lùi 18 px, mặt hòa sang biểu cảm mới trong 12 khung hình, vẫn quay về phía vật đang nói tới. Không hòa tan sang tư thế khác giữa cảnh.
- Bản thử được duyệt: `src/ThuConRoi.tsx`, render ở `episodes/linh-di/ld001-nua-chiec-kieu-hoa/out/thu-con-roi-10.mp4` (cảnh kho, câu 3 và 4, khoảng 7,9 giây, giọng tạm của macOS).
- Công cụ ảnh chỉ dùng Node và `sharp`, để chạy được trên Windows: `scripts/anh/cat-nen.mjs` (tách nền, cắt hình), `scripts/anh/ghep-mat.mjs` (ghép biểu cảm vào hình liền khối), `scripts/anh/ghep-mat-hang-loat.mjs` (ghép cả bảng sửa mặt). Đã ghi ở `SKILL.md` mục Lệnh.
- Kế hoạch dựng ld001 và gói render từng nhân vật: `art/ke-hoach-render-ld001.md` (37 cảnh). Các điểm mặc định đã được người dùng chọn (ghi ở đầu file đó): giữ ảnh ông Tần, thầy Thạch, cô Hà; tạo vai quản gia mới; Đồng lúc sáu tuổi dùng `dv-be-gai` hoặc chỉ cận cảnh tay cha; Hạnh bộ áo thô là vai riêng `dv-co-gai-lang`.

## Đã làm xong

**Ảnh** (gốc Gemini đã cắt hết vào `public/kho/`, `public/ld001/` và `public/kho/tham-chieu/`, rồi xóa `raw/` ngày 2026-12-08; không lên git)

| Nhóm | Có |
|---|---|
| Vai đợt 1 và 2 | Gần như mọi vai trong sổ `art/doan-dien-vien.md`: bảng xoay, biểu cảm, 2 bảng tư thế; bộ tang cho 4 vai |
| Vai đợt 3 (2026-12-07) | `dv-quan-gia` (xoay, biểu cảm, 2 tư thế), `dv-dan-lang-nam` và `dv-dan-lang-nu` (xoay, 1 bảng tư thế đám đông), `dv-co-gai-lang` (xoay, biểu cảm, 1 tư thế) |
| Tư thế bù (đợt 3) | `dv-co-gai-tre-tu-the-4`, `dv-phu-nu-trung-nien-tu-the-3`, `dv-ong-cu-tu-the-3`, `dv-dai-gia-tu-the-3`, `dv-thay-cung-tu-the-3`, `dv-chang-trai-quyen-quy-tu-the-3` |
| Nền | Kho nền đợt 2 (`kho-chung/nen-*`), thêm đợt 3: `nen-tiem-hang-ma-dem`, `nen-tiem-chay-dem`, `nen-san-tiec-dem` |
| Đạo cụ | `dc-bang-01` đến `dc-bang-11`, `dc-ngua-giay` |
| Cận cảnh ld001 (`public/ld001/`) | `cc-bat-tay`, `cc-giay-bac-cua`, `cc-hanh-buoc-ra`, `cc-tay-man-kieu`, `cc-dong-chu`, `cc-chu-tren-cat`, `cc-de-giay`, `cc-chau-tro`, `cc-hanh-nam-tay-cau-tan`, `cc-lua-do-buoc-kieu`, `dc-kieu-hoa`, `dc-giay-giay`, `bia-ld001` |
| Biểu cảm cho cảnh kho | `dv-co-gai-tre-dung-nham`, `dv-co-gai-tre-dung-lo` (đã ghép thành `public/thu-hoat-hinh/gai-1-nham.png`, `gai-1-lo.png`) |

Nhật ký từng ảnh (link cuộc trò chuyện Gemini, đánh giá): `art/nhat-ky/` (doan-dien-vien, doan-dien-vien-dot-2, kho-chung, kho-chung-dot-2, ld001).

**Kiểm tra ảnh đợt 3 (2026-12-07)**: tên file và thư mục đúng; 29 ảnh mới đều 2752×1536; nội dung khớp tên. Trang phục các vai trong bảng tư thế bù khớp với bảng xoay gốc.

**Code**
- `src/ThuConRoi.tsx`: cảnh kho hình liền khối. Đã bỏ phần con rối (`Puppet`, `idle`).
- `src/Root.tsx`: còn composition `ThuConRoi`; đã bỏ `ThuHoatHinh` (bản thử bị loại) và xóa `src/ThuHoatHinh.tsx`.
- Python đã bỏ hoàn toàn; chỉ còn Node (`npm install` là đủ).

**Dọn dẹp 2026-12-07**: xóa ảnh bộ phận con rối (`dv-co-gai-tre-bo-phan-*`), ảnh `public/thu-hoat-hinh/` của bản thử cũ (còn giữ `gai-1`, `gai-1-nham`, `gai-1-lo`, `kieu-1`, `giong.wav`, `nen/nen-kho-dem.png`...), các video thử cũ (còn giữ `thu-con-roi-10.mp4`), file thử trong `.tmp/`, file Gemini dư trong Downloads.

## Chưa làm

1. **Cắt ảnh**: đã chốt cắt một lượt vào kho chung (2026-12-07). Chạy `node scripts/anh/cat-hang-loat.mjs` (thêm `--chay-thu` để xem trước). Ra `public/kho/<mã-vai>/tu-the-<n>-<k>.webp`, `public/kho/dc/`, `public/kho/nen/`, `public/ld001/`. Ảnh WebP near-lossless 90 (lệch tối đa 1 mức, nhẹ hơn PNG khoảng 3,4 lần). Cách tách nền (sửa 2026-12-07 theo góp ý): tô loang từ mép, dừng ở nét viền sẫm và ở vải sáng; lỗ trong hình chỉ bỏ khi phần lớn mép là nét viền; mảng không có viền (khói rời) bỏ luôn. Đã sửa lỗi mất chân `dv-co-gai-lang`, vỡ hình `dv-co-gai-tre-tang`, đục thủng áo tang, vụn nền trong vòng hoa, tràng hạt, chìa khóa. Cần xem bằng mắt các hình đã cắt và ghi tên tư thế.
2. **Tạo bù tư thế**: xong (đợt 4, 2026-12-07, 13 ảnh). Bảng tra tư thế nào dùng file nào: mục 4 của `art/ke-hoach-render-ld001.md`.
3. **Ảnh sửa mặt**: xong 23/23 (2026-12-08). Danh sách `art/mat-ld001.tsv`, cách làm ở mục "Sửa mặt" cuối `art/ke-hoach-render-ld001.md`.
   - Việc sau ld001: làm **bảng biểu cảm cho các tư thế cơ bản** của diễn viên chính (đứng, đi, ngồi xổm, quỳ, ngồi ghế; mỗi tư thế một bảng 2×2: nhắm, lo, khóc, sững) để các tập sau dùng lại, không gọi Gemini. Mỗi bảng sửa trên chính hình tư thế đó; không ghép mặt chéo giữa các tư thế khác góc đầu.
4. **Dựng cảnh ld001**: đang làm. Cảnh 1–7 (chương 1–2) người dùng duyệt 2026-12-08; cảnh 8–13 (chương 3–4) duyệt 2026-12-08; cảnh 14–21 (chương 5–6) duyệt 2026-12-08; cảnh 22–26 (chương 7) đã dựng, bản thử ngắn `out/ld001/thu-ngan-4.mp4` chờ duyệt. Dựng hết bằng giọng tạm; render cuối chạy sau khi chọn giọng (chốt 2026-12-08).
   - Khung: `src/hoat-hinh/` (`cau.ts` neo câu, `Canh.tsx` máy quay và thị sai, `NhanVat.tsx`, `hieu-ung.tsx`, `HoatHinh.tsx` composition). Dữ liệu cảnh: `src/tap/ld001/`.
   - Không làm phụ đề (người dùng dặn 2026-12-08).
   - Lệnh: `node scripts/moc-cau.mjs ld001 [--giong-tam]`, `node scripts/render-canh.mjs ld001 [--canh=1-7]`. Cách làm ở `san-xuat.md` mục 5, chuẩn ở `edit-yeu-cau.md` mục "Dựng cảnh".
   - Còn: cảnh 22–37 (chương 7–9); hiệu ứng tan thành hơi nước. Đã có: `Lua` (cam, xanh, trắng), `GiayViet`, `TroChu` (chữ tro), hồn ma (`NhanVat ma`).
   - Khớp giọng thật: đã làm 2026-12-08 bằng dò khoảng lặng (`moc-cau --giong-that`), không cần Whisper. Chương 1: 90 câu, 170 khoảng lặng, chỉ câu "Cạch." lệch tốc độ.
   - Bản thử gửi người dùng: chỉ 1–2 phút (người dùng chê bản 10 phút dài).
5. **Giọng thật**: chưa có `.env`, bản thử dùng giọng macOS tạm. Cần cấu hình GenMax rồi gen giọng cho 9 chương. **Điểm còn bỏ ngỏ**: giọng thật ra mỗi chương một mp3, chưa có mốc từng câu. Cách đề xuất: gen từng câu rồi ghép (giống `moc-cau --giong-tam`), hoặc dò khoảng lặng giữa câu.
6. **Đổi tên bước 6 từ "Footage" thành "Cảnh hoạt hình"** trong `SKILL.md`, các file hướng dẫn, `scripts/status.mjs` và script liên quan. Mục Footage và Khung YouTube trong `edit-yeu-cau.md` vẫn áp dụng cho tới khi dựng xong tập hoạt hình đầu tiên.
7. **Thử chạy script ảnh trên Windows** (`npm install`, thử một ảnh).
8. **Ghi chuẩn khung hình hoạt hình cho YouTube, TikTok dọc và phụ đề trên hình** (đang ghi "chưa chốt" trong `edit-yeu-cau.md`).

## Ảnh còn lỗi, đã chấp nhận dùng (người dùng duyệt 2026-12-07)

| File | Lỗi |
|---|---|
| `dv-co-gai-lang-tu-the-1` | Hình 1 to gấp rưỡi các hình khác, hình 4 cắt chân, còn bóng đổ; mặt hình 1 không có búi tóc như bảng xoay |
| `dv-chang-trai-quyen-quy-tu-the-3` | Các hình nằm nghiêng chéo như lơ lửng, hình ngồi dậy ngồi bệt đất; Gemini từ chối tạo lại 4 lần |
| `dv-phu-nu-trung-nien-tu-the-3` | Đèn dầu hình 1 có thêm ngọn lửa ở vòi |
| `dv-thay-cung-tu-the-3` | Hình 8 vẽ cái bục gỗ |
| `cc-hanh-nam-tay-cau-tan` | Đèn lồng còn một tua đỏ, mắt cậu Tần mở hé |
| `cc-dong-chu` | Dải lót trống hơi rộng |
| `dc-bang-09` | Bốn vật xếp so le, có bóng đổ dưới đất |
| `nen-tiem-hang-ma-dem` | Bàn cắt giấy to ở góc dưới phải, khoảng trống giữa phía dưới chỉ vừa đủ |
| Mọi ảnh Gemini | Dấu sao ở góc dưới phải: `cat-nen.mjs` tự bỏ trên bảng nhân vật; `bo-sao.mjs` bỏ trên ảnh toàn khung (30/50 ảnh trừ ngược sạch; 20 ảnh nền nhiều chi tiết phải tô che nên còn vệt nhòe mềm ở góc, nhìn kỹ mới thấy) |
| `dv-dai-gia-xoay` (đợt 1, phát hiện khi kiểm) | Có dòng chữ lạ ở trên đầu ảnh ("Mr. Tan, tunnarourd"); cắt bỏ khi dùng hoặc tạo lại |
| Bảng 8 hình (`dv-co-gai-tre-tu-the-4` và 10 bảng tư thế bù khác) | Mỗi hình chỉ cao khoảng 600–730 px nên phóng to bị nhòe. Đợt 4 đã làm lại mọi tư thế ld001 dùng; còn dùng hình mờ: dân làng (đám đông đứng xa) |
| `dc-bang-09` hình giường | Khe đầu giường và dưới thành giường còn mảng xám sáng (khoảng 220, sáng hơn nền 205), chưa rõ là nền lọt qua hay tấm giấy dán |
| `dc-bang-08` vòng hoa | Một vệt xám nhỏ ở đỉnh vòng, bỏ qua được |
| `dv-quan-gia-tu-the-2` | Hình lái xe vẽ lơ lửng; hình "ngoái lại" chỉ nhìn nghiêng, không thấy từ sau lưng |

## Cách tạo ảnh bằng Gemini (đã chạy tốt, để session mới khỏi dò lại)

- Hai tài khoản Gemini: "Thị Hương Trà Nguyễn" ở `https://gemini.google.com/u/1/app` và "Phan Văn Hào" ở `/u/0/app`. Chia việc cho hai tài khoản để chia hạn mức (hạn mức một ngày khoảng 95 ảnh, ước tính chưa kiểm chứng).
- Làm song song bằng subagent, mỗi subagent một tab Chrome riêng; gắn ảnh bằng `file_upload` (không dùng clipboard vì các tác tử tranh nhau; giới hạn khoảng 10 MB mỗi lần, mỗi lần một ảnh).
- Prompt chuẩn (STYLE.A, AVOID, ISO, STAGE) ở `art/mau-anh-ai.html`. Bảng 8 tư thế chung dùng cho vai chính (đứng cầm đèn nhỏ; ngồi đất ôm gối khóc; hai tay che miệng; cúi vái chắp tay; dang hai tay che chắn; ngồi bệt tựa một tay; quỳ ngước nhìn; ngồi bậc thấp nhìn xuống đất) gắn bảng xoay của vai, 4x2, cùng tỉ lệ, không bóng đổ. Ảnh phong cách tham chiếu: `raw/art/doan-dien-vien/dv-co-gai-tre-xoay.png`.
- Tải bản gốc 2752 px: chặn `fetch` lấy phản hồi có `=s0-d-I`, nhấn nút "Tải hình ảnh có kích thước đầy đủ xuống" (tiếng Anh: "Download full size image"), lưu bằng `<a download>`. Phải chờ ảnh mới hiện (số nút tải tăng thêm một) rồi mới tải, kẻo tải nhầm ảnh cũ.
- Gemini có lúc treo hoặc trả lời bằng chữ: tải lại trang hoặc mở chat mới gắn lại ảnh; mở đầu prompt bằng "Generate a new image" khi bị từ chối.
- Ảnh sửa mặt: gắn đúng hình đã cắt của tư thế, yêu cầu chỉ đổi biểu cảm, giữ nguyên mọi thứ khác.
- Ảnh tải về là ảnh Gemini tạo, chỉ nhận ảnh tự tạo; không đưa ảnh lạ vào script cắt.
