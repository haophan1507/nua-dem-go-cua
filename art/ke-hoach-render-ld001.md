# Kế hoạch dựng hoạt hình ld001 và render nhân vật theo kiểu mới

> **2026-12-08:** đã chuyển sang nét phẳng, nhân vật vẽ bằng code (`art/ke-hoach-doan-phang.md`). Ảnh nhân vật Gemini, bảng tham chiếu và công cụ sửa mặt (`ghep-mat*.mjs`, `mat-ld001.tsv`) đã xóa. Các mục về ảnh nhân vật, sửa mặt, tư thế bên dưới chỉ còn là lịch sử.

Lập 2026-12-07 theo `episodes/linh-di/ld001-nua-chiec-kieu-hoa/script/ch01..ch09.tts.txt`. Chuẩn chuyển động: `references/edit-yeu-cau.md` mục "Chuyển động" (hình liền khối, thở, đung đưa, chớp mắt, ngả người cùng đổi mặt).

**Trạng thái:** ảnh đã tạo xong (xem `art/ban-giao-hoat-hinh.md`). File này chỉ giữ cảnh và gói render từng nhân vật để dựng. Các quyết định mặc định đã chốt: giữ ảnh ông Tần, thầy Thạch, cô Hà; quản gia là vai `dv-quan-gia`; Đồng lúc sáu tuổi dùng `dv-be-gai` hoặc cận cảnh tay cha; Hạnh bộ áo thô là vai `dv-co-gai-lang`.

## 1. Kiểu render mới cho mỗi nhân vật

Mỗi tư thế dùng trong video là **một hình liền khối** và cần một "gói" nhỏ:

| Thành phần | Khi nào cần | Cách làm |
|---|---|---|
| Hình gốc (mắt mở, mặt trung tính) | Mọi tư thế | Cắt từ bảng `tu-the-n` bằng `cat-hang-loat.mjs`, ra `public/kho/<mã-vai>/tu-the-<n>-<k>.webp` |
| Mắt nhắm | Tư thế nào đứng hơn 3 giây và thấy mặt | Gemini sửa riêng mắt, ghép bằng `ghep-mat.mjs` |
| Biểu cảm theo truyện (lo, khóc, sững, cười...) | Chỉ khi lời kể đổi cảm xúc ở tư thế đó | Gemini sửa riêng mặt, ghép bằng `ghep-mat.mjs` |
| Bản lật trái phải | Khi nhân vật phải quay về hướng ngược lại | Code (`scaleX(-1)`), không tốn ảnh |

Quy tắc kèm theo:

- Một tư thế dùng ít thì chỉ cần hình gốc. Không tạo biểu cảm "để dành".
- Hồn ma (ông Mạc, cậu Tần khi hiện hồn) làm bằng hiệu ứng code trên hình diễn viên, không tốn ảnh riêng.
- Lời nói của nhân vật không nhép miệng. Cảnh ai nói thì giữ tư thế, thở và đung đưa; chỉ bác Lương mở miệng ở chương 9 cần một ảnh miệng mở.
- Hai người chạm nhau (ông Tần nắm tay Đồng, Hạnh nắm tay cậu Tần) làm bằng **ảnh cận cảnh riêng**, không ghép hai hình liền khối.

## 2. Các cảnh (địa điểm liền khung) của ld001

Thời lượng ước tính theo số chữ (khoảng 266 chữ/phút, ước tính cũ; giọng thật đo được 239). Cột "Trạng thái": **xong** là bản thử đã duyệt; còn lại chưa làm.

| # | Chương | Cảnh | Nền | Nhân vật, tư thế | Ảnh riêng, đạo cụ |
|---|---|---|---|---|---|
| 1 | 1 | Trong kho, kiệu rung, tiếng ho (mở đầu) | `nen-kho` | Đồng: đứng, nhắm, lo, **chạm tay lên màn** | `dc-kieu-hoa` (có) |
| 2 | 1 | Gọi điện từ thành phố | nền mới `nen-tiem-hang-ma-tp` | Đồng ngồi cắt giấy, cầm điện thoại | điện thoại, giấy, kéo |
| 3 | 1 | Đầu trấn, xe đen | `nen-pho-tran` | Đồng đứng, quản gia cúi chào | `dc-xe-den` (mới) |
| 4 | 1 | Mặt tiền tiệm cháy, đôi giày giấy | nền mới `nen-tiem-chay` | Đồng đứng rồi ngồi xổm | `dc-giay-giay` (mới, cận cảnh) |
| 5 | 2 | Bác Lương đến, xem tay, nhặt giày | `nen-tiem-chay` | Bác Lương: đứng xách xô, cúi nhặt, bỏ đi; Đồng đứng, đưa tay | xô gỗ |
| 6 | 2 | Ông Tần đến, kể chuyện cậu cả | `nen-tiem-chay` | Ông Tần: đứng, ngồi ghế, cười thật; Đồng ngồi hoặc đứng nghe | phong bì, ghế gỗ |
| 7 | 2 | Nắm ngón út, đọc đơn | `nen-tiem-chay` | Cận cảnh nắm tay; Đồng đọc đơn | `cc-nam-tay`, `dc-don-dat-hang` (chữ thêm bằng code) |
| 8 | 3 | Trở lại kho, đọc chữ cha, khóc | `nen-kho` | Đồng: cầm đèn, ngồi xổm, khóc, bịt miệng | `cc-dong-chu` |
| 9 | 3 | Nhớ lại cha đốt đồ năm Đồng sáu tuổi | `nen-tiem-chay` hoặc cận cảnh chậu lửa | Cha cầm gậy khều giấy; Đồng bé (xem mục 6, điểm 5) | chậu lửa |
| 10 | 3 | Kiệu rung ba tiếng, tiếng người ngoài kho | `nen-kho` | Đồng đứng sững; bóng thầy Thạch qua khe cửa (chỉ silhouette) | |
| 11 | 4 | Rời phủ Tần buổi sớm | `nen-pho-tran` | Đồng đi | |
| 12 | 4 | Nhà cô Hà, hỏi chuyện hàn y | `nen-nha-san` (ban ngày) | Cô Hà ngồi cầm bát thuốc; Đồng đứng; bác Lương hiện sau lưng; thầy Thạch đi ngang ngõ (xa) | bát thuốc |
| 13 | 4 | Hộp biên lai | cận cảnh | | `cc-bien-lai` (chữ thêm bằng code) |
| 14 | 5 | Sân sau tiệm cũ, bộ khung cô dâu | `nen-tiem-chay` (sân sau) | Đồng đứng nhìn; bác Lương quét sân | `dc-khung-co-dau` (mới) |
| 15 | 5 | Tìm tờ canh thiếp | cận cảnh | | `cc-canh-thiep` |
| 16 | 5 | Cô Hà quỳ xin lỗi, kể chuyện Kiều Hạnh | `nen-nha-san` | Cô Hà quỳ, khóc; Đồng đứng | |
| 17 | 5 | Bờ sông sương, thấy bác Lương có chìa khóa | `nen-ben-song` | Đồng nấp; bác Lương đi lẩn, mang chìa | chùm chìa khóa |
| 18 | 5 | Bác Lương viết lên cát | `nen-tiem-chay` | Bác Lương ngồi xổm; cận cảnh nét chữ trên cát | `cc-chu-tren-cat` |
| 19 | 6 | Lẻn vào kho đêm | `nen-kho` | Đồng cầm đèn đi vào; bác Lương đứng ngoài canh | |
| 20 | 6 | Đốt giấy vàng, tro xếp chữ | `nen-kho` | Đồng ngồi xổm, quỳ, bịt miệng; chữ tro, lửa xanh bằng code | `dc-chau-sanh`, giấy vàng, nhang |
| 21 | 6 | Bóng cha trong kiệu, gió ấm, Đồng khóc cười | `nen-kho` | Ông Mạc: ngồi lưng còng, hiệu ứng ma; Đồng ngồi bệt | |
| 22 | 7 | Ông Tần mời về phủ | `nen-tiem-chay` | Ông Tần đứng cầm hộp bánh; Đồng, bác Lương, cô Hà | hộp bánh trà |
| 23 | 7 | Khách phòng, hai người hầu | `nen-phong-ngu` | Hai người hầu đứng canh; Đồng ngồi giường | |
| 24 | 7 | Thầy Thạch đo người bằng chỉ đỏ | `nen-phong-ngu` | Thầy Thạch đứng đo; Đồng đứng chịu | cuộn chỉ đỏ |
| 25 | 7 | Lò đốt ở sân sau, đế giày "Hạnh" | `nen-nha-san` (đêm, gần ao) | Đồng ngồi xổm bới tro; bác Lương hiện ra, đưa giày, đưa cuộn chỉ | `dc-lo-dot`, `cc-de-giay` |
| 26 | 7 | Tiếng chân trần trên sàn ướt | `nen-phong-ngu` hoặc hành lang | Đồng đứng sững, cuộn chỉ nóng lên (hiệu ứng) | |
| 27 | 8 | Sân phủ Tần đêm hạ nguyên, giới thiệu | nền mới `nen-san-phu-tan` | Dân làng làm đám đông; ông Tần ngồi bàn chính; cô Hà góc bàn; cậu Tần nằm giường tre | hai kiệu, cô dâu giấy áo cưới, giường tre |
| 28 | 8 | Thầy Thạch đọc, Đồng bước lên khấn, tráo lụa | `nen-san-phu-tan` | Thầy Thạch đứng, cầm lụa; Đồng cúi vái (lưng quay) rồi buộc lụa vào kiệu | lụa đỏ có chữ (cận cảnh, chữ thêm bằng code) |
| 29 | 8 | Kiệu bùng lửa trắng, Kiều Hạnh bước ra, nắm tay cậu Tần | `nen-san-phu-tan` | Hạnh: đứng, đi, cúi nắm tay; đám đông giật mình; bóng cha sau Đồng | `cc-hanh-nam-tay-cau-tan`, lửa trắng bằng code |
| 30 | 8 | Ông Tần lao tới, bị lửa liếm; thầy Thạch hất bát; cô Hà chắn | `nen-san-phu-tan` | Ông Tần: gào, ngã ôm tay; Thạch: hất bát; Cô Hà: dang tay chắn, ngã | bát gỗ nước đen |
| 31 | 8 | Cô Hà trong tay Đồng, cậu Tần mở mắt, cười, buông tay | `nen-san-phu-tan` | Đồng quỳ ôm cô Hà; cậu Tần mở mắt, cười hiền | |
| 32 | 9 | Quản gia khai ở đồn công an | `nen-don-cong-an` | Quản gia ôm sổ; công an ngồi ghi | `dc-so-bia-da` |
| 33 | 9 | Ông Tần lên xe công an, nhìn tiệm cũ | `nen-pho-tran` | Ông Tần ngồi trống rỗng | `dc-xe-cong-an` (hoặc dùng lại `dc-xe-den`) |
| 34 | 9 | Bệnh viện, nói với cô Hà | `nen-benh-vien` | Cô Hà nằm giường (liệt tay, môi lệch); Đồng ngồi cạnh | |
| 35 | 9 | Đêm thứ tư trước tiệm: bác Lương, Hạnh quỳ lạy, bác nói "Con" | `nen-tiem-chay` (đêm) | Bác Lương ngồi, đứng, **mở miệng**; Hạnh bộ áo thô, quỳ lạy, mỉm cười, tan thành hơi nước; Đồng ngồi bậc cửa | `dc-giay-giay` quay ra ngoài |
| 36 | 9 | Đốt nửa kiệu, cha tan vào lửa, nhặt mảnh giấy | `nen-tiem-chay` (trong tiệm) | Đồng quỳ; ông Mạc ngồi (ma), gật đầu | lửa bằng code, mảnh giấy móng tay |
| 37 | 9 | Câu kết, cửa tiệm hé | `nen-tiem-chay` (đêm) | Đồng ngồi bậc cửa | |

Thời lượng: khoảng 36 phút, chia cho 37 cảnh thì trung bình hơn 58 giây mỗi cảnh. Mỗi cảnh là một khung liền, nhân vật cử động theo chuẩn mới, không có các cú cắt cận mặt.

### Cảnh 1–7 đã dựng (2026-12-08): ảnh tạm và ảnh còn thiếu

| Cảnh | Tạm dùng | Nên tạo thêm |
|---|---|---|
| 1 | Đèn dầu `kho/dc/bang-01-1`; kiệu, giày tách nền từ `dc-kieu-hoa`, `dc-giay-giay` thành `public/ld001/kieu-hoa.webp`, `giay-giay.webp` | |
| 2 | Nền `nen-tiem-hang-ma-dem` (đêm, đèn bàn) thay tiệm ở thành phố; tư thế `5-3` đã có điện thoại kẹp tai | `nen-tiem-hang-ma-tp` nếu muốn khác tiệm ở trấn |
| 3 | Xe `kho/dc/bang-09-3` (xe sedan đen nhìn ngang); nhãn "Tần Thị" vẽ bằng code ở kính trước; quản gia `3-1` cúi chào | Xe đen nhìn chéo 3/4 thấy kính chắn gió |
| 4–7 | Nền `nen-tiem-chay-dem` chỉnh sang ngày bằng code | Bản ngày của nền tiệm cháy |
| 6 | Ghế gỗ vẽ bằng code (SVG); phong bì `kho/dc/bang-11-1` | `dc-ghe-go` |
| 7 | Bắt tay `cc-bat-tay` thay cận cảnh nắm ngón út; đơn đặt hàng vẽ bằng code (chữ viết tay Dancing Script); Đồng đọc đơn `2-1` kèm tờ giấy vẽ bằng code | `cc-nam-ngon-ut` (tay ông Tần miết ngón út cong) |
| 14 | Bộ khung tre người `kho/dc/bang-09-1` thay `dc-khung-co-dau` | `dc-khung-co-dau` (khung tre cô dâu đúng cỡ người) |
| 15 | Canh thiếp vẽ bằng code (giấy đỏ, chữ đen) | |
| 16 | Sân nhà cô Hà: `nen-san-nha-que-ngay` | |
| 17 | Bờ sông: `nen-ben-song-dem` chỉnh sáng, sương bằng code; Đồng nấp bằng tư thế `2-3` | |
| 18 | Chữ trên cát vẽ bằng code đè lên `cc-chu-tren-cat`; bác Lương đưa chìa bằng tư thế `5-1` | |
| 20 | Chậu sành và giấy vàng `kho/dc/bang-10-1`; hồi ức đêm cháy dựng từ `nen-tiem-chay-dem`, dân làng mờ, ông Tần đứng cuối | |
| 21 | Bóng cha: `dv-dan-ong-gay/tu-the-3-2` qua hiệu ứng hồn ma | |
| 22 | Ông Tần `4-2` cầm hộp bánh có sẵn trong tư thế | |
| 23 | Hai người hầu: `dv-thieu-nu 1-1`, `dv-dan-lang-nu 1-1` đứng ở hành lang `nen-san-tiec-dem` (cận cảnh ngắn) | Người hầu riêng của phủ Tần, mặc đồng phục |
| 24 | Chỉ đỏ đo người vẽ bằng code giữa tay thầy Thạch `4-1` và Đồng | |
| 25–26 | Nền `nen-ho-sen-dem` thay sân sau; lò đốt `kho/dc/bang-10-2`; Đồng cầm cuộn chỉ `2-1` (chỉ là quầng sáng đỏ bằng code); dấu chân ướt vẽ bằng code; cảnh 26 ở bờ ao thay hành lang | `dc-cuon-chi-do` nếu muốn thấy cuộn chỉ |

## 3. Gói render từng nhân vật

Đếm theo số **ảnh mới cần tạo trên Gemini** (sửa mặt hoặc tạo mới), không tính ảnh đã có trong bảng tư thế. "Hình gốc" là tư thế đã cắt trong `public/kho/<mã-vai>/`; file cụ thể cho từng tư thế ở mục 4.

| Nhân vật (mã vai) | Tư thế cần | Ảnh sửa mắt nhắm | Ảnh biểu cảm | Tổng ảnh mới |
|---|---|---|---|---|
| Đồng (`dv-co-gai-tre`) | đứng (**xong**), cầm đèn, đi, ngồi xổm, quỳ, ngồi bệt, chạm tay, bịt miệng khóc, cúi vái (lưng quay), ngồi bậc cửa | 8 (đứng đã có) | khóc ×3, sững ×2, cười mếu ×1, ánh mắt dứt khoát ×1; lo, sợ đã có cho tư thế đứng | khoảng 15 |
| Cô Hà (`dv-phu-nu-trung-nien`) | ngồi cầm bát, quỳ, đứng, dang tay chắn, nằm giường bệnh | 4 | sợ ×1, khóc ×2, thều thào ×1, ân hận ×1 | khoảng 9 |
| Bác Lương (`dv-ong-cu`) | đứng xách xô, cúi nhặt, chỉ tay, ngồi xổm viết, ngồi bậc cửa, đứng ôm | 4 | khóc ×2, sợ ×1, **miệng mở nói** ×1 | khoảng 8 |
| Ông Tần (`dv-dai-gia`) | đứng cười, ngồi ghế, ngồi bàn tiệc, gào, ngã ôm tay, ngồi trống rỗng | 3 | cười thật ×1, tái nhợt hoảng ×1, gào ×1, trống rỗng ×1 | khoảng 7 |
| Thầy Thạch (`dv-thay-cung`) | đứng, cầm lụa và bút, đo chỉ, hất bát | 1 | hoảng ×1 | khoảng 2 |
| Kiều Hạnh (`dv-ma-nu-ao-do`) | đứng ướt, đi, cúi nắm tay | 0 (mắt mở, không chớp) | thương xót ×1 | 1; thêm bộ áo thô là vai `dv-co-gai-lang` (đã có) |
| Hạnh bộ áo thô | đứng, quỳ lạy, mỉm cười | 1 | cười ×1, rơi lệ ×1 | khoảng 3, vai `dv-co-gai-lang` đã có |
| Ông Mạc (`dv-dan-ong-gay`) | ngồi lưng còng nhìn nghiêng, đứng, gật đầu | 0 | mỉm cười ×1 | khoảng 1 |
| Cậu Tần (`dv-chang-trai-quyen-quy`) | nằm trên giường (mắt nhắm), nằm mở mắt, mỉm cười hiền | 0 | mở mắt ×1, cười hiền ×1 | khoảng 2 |
| Quản gia (**vai mới**) | cúi chào, đứng, ôm sổ, đứng canh | 1 | lo âu ×1 | khoảng 2, vai `dv-quan-gia` đã có |
| Công an (`dv-cong-an`) | ngồi ghi lời khai | 0 | 0 | 0 |
| Dân làng, người hầu (`dv-dan-lang`) | đứng, đứng nhìn, giật mình (3–5 biến thể) | 0 | 0 | 0 (đã có vai `dv-dan-lang-nam`, `dv-dan-lang-nu`) |

Ước tính ban đầu khoảng 50 ảnh sửa mặt; thực tế cần 23 (2026-12-08), vì các tư thế đợt 4 đã vẽ sẵn biểu cảm đúng cảnh (Đồng sợ, khóc ôm gối; cô Hà quát, ngã, nằm rơi lệ; ông Tần gào, đau, trống rỗng; cậu Tần nhắm, mở, cười; Hạnh áo thô cười, rơi lệ). Danh sách và trạng thái: `art/mat-ld001.tsv`.

## 4. Bảng tra tư thế (đối chiếu 2026-12-07, cập nhật sau đợt 4 cùng ngày)

Tên file viết tắt: `5-1` là `public/kho/<mã-vai>/tu-the-5-1.webp`. Dấu **(mờ)**: hình lấy từ bảng 8 hình, cao khoảng 600–730 px, phóng to sẽ nhòe. **Tạm**: dùng được nhưng chưa đúng ý cảnh. Đợt 4 (bảng 4 hình, rõ nét) đã tạo bù tư thế thiếu và làm lại phần lớn hình mờ; nhật ký ở `art/nhat-ky/doan-dien-vien-dot-2.md`.

### Có sẵn

| Vai | Tư thế cần | File | Cảnh |
|---|---|---|---|
| Đồng `dv-co-gai-tre` | đứng | `1-1` | 1, 3, 4, 5, 10, 12, 14, 16, 24, 26 |
| | đi | `1-2` | 11 |
| | ngồi xổm (bới tro, nhìn giày) | `1-3` | 4, 8, 20, 25 |
| | quỳ | `1-4` | 20, 36 |
| | đứng sững, sợ co rúm | `2-3` | 10, 26 |
| | ngồi giường, ngồi ghế | `3-1` | 6, 23, 34 |
| | đi cầm đèn | `5-1` | 19 |
| | đứng cầm đèn | `5-2` | 8 |
| | ngồi ghế đẩu cắt giấy (điện thoại kẹp tai, nhỏ) | `5-3` | 2 |
| | cúi vái, lưng quay | `5-4` | 28 |
| | bịt miệng | `6-1` | 8, 20 |
| | ngồi ôm gối khóc | `6-2` | 8 |
| | ngồi bệt | `6-3` | 21 |
| | ngồi bậc cửa | `6-4` | 35, 37 |
| Cô Hà `dv-phu-nu-trung-nien` | đứng | `1-1` | 22 |
| | quỳ (khóc, xin lỗi) | `2-3` | 16 |
| | ngồi ghế | `2-2` | 27 |
| | ngồi ghế cầm bát thuốc | `4-1` | 12 |
| | dang tay chắn | `4-2` | 30 |
| | ngã ngồi bệt | `4-4` | 30 |
| | nằm (giường bệnh ở nền) | `4-5` | 34 |
| Bác Lương `dv-ong-cu` | đứng (canh ngoài kho, hiện sau lưng) | `1-1` | 12, 19, 25 |
| | bỏ đi, đi lẩn | `1-2` | 5, 17 |
| | xách xô | `4-1` | 5 |
| | cầm chổi quét | `4-2` | 14 |
| | cúi nhặt giày | `4-3` | 5 |
| | ngồi xổm viết cát | `4-4` | 18 |
| | đưa đồ bằng hai tay | `5-1` | 25 |
| | ngồi bậc cửa | `5-2` | 35 |
| | đứng nói, mắt ướt (miệng mở) | `5-3` | 35 |
| Ông Tần `dv-dai-gia` | đứng cười | `1-1` | 6 |
| | ngồi ghế, ngồi bàn tiệc | `2-2` | 6, 27 |
| | lao tới gào | `4-1` | 30 |
| | đứng cầm hộp bánh | `4-2` | 22 |
| | ngã ôm tay bỏng | `4-3` | 30 |
| | ngồi ghế dài trống rỗng | `4-4` | 33 |
| Thầy Thạch `dv-thay-cung` | đứng, đi ngang ngõ | `1-1`, `1-2` | 10, 12, 28 |
| | căng chỉ đỏ đo người | `4-1` | 24 |
| | cầm lụa đỏ và bút | `4-2` | 28 |
| | cầm bát (hai tay) | `4-3` | 30 |
| | hất bát | `4-4` | 30 |
| Kiều Hạnh `dv-ma-nu-ao-do` | đứng ướt, đi, bước ra đưa tay | `1-1`, `1-2`, `1-3` | 29 |
| Hạnh áo thô `dv-co-gai-lang` | đứng chắp tay mỉm cười, đi, đứng cúi nhìn rơi lệ, lạy sát đất | `2-1`, `2-2`, `2-3`, `2-4` | 35 |
| Ông Mạc `dv-dan-ong-gay` | cầm gậy khều giấy | `3-1` | 9 |
| | ngồi lưng còng | `3-2`; ngồi nhìn nghiêng `2-2` | 21, 36 |
| | đứng | `1-1` | 29 |
| Cậu Tần `dv-chang-trai-quyen-quy` | nằm ngửa nhắm mắt, mở mắt, mỉm cười | `4-1`, `4-2`, `4-3` | 27, 31 |
| Quản gia `dv-quan-gia` | cúi chào (cúi nhẹ, khăn trắng vắt tay), đứng, ôm sổ, đứng canh tay sau lưng | `3-1`, `3-2`, `3-3`, `3-4` | 3, 23, 32 |
| Công an `dv-cong-an` | ngồi (sổ ghi để trên bàn ở nền) | `2-2` | 32 |
| Dân làng, người hầu | đứng, nhìn, giật mình, ngồi xổm | `dv-dan-lang-nam` và `dv-dan-lang-nu` `1-1` đến `1-8` (mờ, đám đông đứng xa nên giữ) | 23, 27, 29 |
| Đồng lúc sáu tuổi `dv-be-gai` | đứng nhìn | `1-1` | 9 |
| Cận cảnh | Đồng ôm cô Hà | `public/ld001/cc-dong-om-co-ha.webp` (ngồi chứ không quỳ, lửa cam) | 31 |
| Cận cảnh | tay buộc lụa đỏ vào cột kiệu | `public/ld001/cc-buoc-lua.webp` (đã cắt viền giấy kem quanh khung bằng tay; chạy lại `cat-hang-loat --lai` sẽ mất bước này) | 28 |

Đồ vật tách ra từ bảng tư thế: đôi giày giấy `dv-ong-cu/tu-the-4-5` dùng được làm đạo cụ. Không dùng: `dv-phu-nu-trung-nien/tu-the-4` có bóng gối thừa, đã xóa hình đó khỏi kho (chạy lại `cat-hang-loat` sẽ sinh lại `tu-the-4-3`, xóa đi).

### Tạm dùng

| Vai | Tư thế cần | Tạm dùng | Cảnh |
|---|---|---|---|
| Đồng | chạm tay lên màn kiệu | `2-2` (chỉ tay, ngón trỏ duỗi) | 1 |
| Đồng | đọc đơn | `2-1` (hai tay khum trước ngực), tờ đơn thêm bằng ảnh đạo cụ | 7 |
| Đồng | nấp | `2-3` đặt khuất sau vật ở nền | 17 |

Sửa tay trong `public/` (chạy lại `cat-hang-loat --lai` sẽ mất): `dv-phu-nu-trung-nien/tu-the-4-4` mắt phải mất tròng đen, đã chép tròng mắt trái sang. Ngày 2026-12-08 sửa thêm 9 ảnh sau đợt soát (vá quần `dv-thay-cung/tu-the-4-4`, xóa vòng mắt cũ `dv-chang-trai-quyen-quy/tu-the-4-1`, xóa 7 dấu sao Gemini): `art/nhat-ky/soat-anh-2026-12-08.md`.

Prompt đợt 4: `art/prompt-dot4.md` (ảnh tham chiếu: bảng xoay thu nhỏ JPEG 1600 px). Mọi tư thế ld001 cần đã có; hình mờ chỉ còn ở dân làng (đám đông đứng xa).

## Sửa mặt (biểu cảm, mắt nhắm)

Danh sách: `art/mat-ld001.tsv` (vai, tư thế, biểu cảm, ô mặt, cách ghép). Ghép cả lượt: `node scripts/anh/ghep-mat-hang-loat.mjs art/mat-ld001.tsv`. File ra: `public/kho/<vai>/tu-the-<n>-<k>-<biểu cảm>.webp`, ví dụ `dv-co-gai-tre/tu-the-1-4-khoc.webp`.

**Đã có (2026-12-08), đủ 23/23:** Đồng 1-1 nhắm, lo, dứt khoát; 1-3 khóc, nhắm; 1-4 khóc, nhắm; 3-1, 5-1, 5-2, 6-4 nhắm; 6-3 cười mếu (cả hình). Cô Hà 2-3 khóc; 2-2, 4-1 nhắm. Bác Lương 1-1, 5-2 nhắm. Ông Tần 2-2 nhắm, hoảng (cả hình). Thầy Thạch 4-2 nhắm. Quản gia 3-2, 3-3 nhắm. Ông Mạc 3-2 cười, nhắm.

Không làm: ông Tần cười (tư thế 2-2 đã cười sẵn), quản gia 3-3 lo âu (đã vẽ sẵn mặt lo).

**Cách làm trên Gemini** (chạy được 2026-12-08): mỗi tab một tài khoản (`/u/1` và `/u/0` đều chạy lại được từ chiều 2026-12-08); mở chat, gửi "Hello", chờ trả lời; bấm "+" chọn "Tạo hình ảnh" (nhãn giữ cho các lượt sau); rồi làm nối tiếp trong chat đó, mỗi lượt gắn hình tư thế trên nền trắng (cắt từ kho, thêm lề trắng 60 px). Ảnh về có viền đen dày khoảng 110–150 px: script tự cắt.

Prompt biểu cảm: "Use only the image I attached in this message. Edit this image: change only the facial expression to <biểu cảm>. Keep the pose, body, clothes, hair, colours, line art, plain white background and image size exactly the same. Do not add anything else."

Prompt mắt nhắm (giữ đầu, vì Gemini hay cúi hoặc xoay đầu): "Use only the image I attached in this message. Edit this image: close both eyes (a natural blink) and change nothing else. Do not move, tilt, turn or resize the head; keep the eyebrows, nose, mouth, face shape, hair, body, clothes, colours, line art, plain white background and image size exactly the same."

Khi Gemini xoay hay cúi đầu: ảnh biểu cảm dùng một lần thì để cách `ca-hinh` (dùng cả hình Gemini); ảnh mắt nhắm phải khớp hình gốc nên tạo lại. Mắt phía xa sát lọn tóc bị sót: thêm `--elip` và ô mặt chỉ ôm dải mắt.
