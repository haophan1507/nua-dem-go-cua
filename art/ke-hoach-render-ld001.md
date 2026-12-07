# Kế hoạch dựng hoạt hình ld001 và render nhân vật theo kiểu mới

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

Thời lượng ước tính theo số chữ (khoảng 266 chữ/phút). Cột "Trạng thái": **xong** là bản thử đã duyệt; còn lại chưa làm.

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

Tổng ảnh sửa mặt: khoảng 50. Lượt làm: mỗi ảnh một lần sửa trên Gemini, một lần chạy `ghep-mat.mjs`, một lần xem bằng mắt.

## 4. Bảng tra tư thế (đối chiếu 2026-12-07)

Tên file viết tắt: `4-1` là `public/kho/<mã-vai>/tu-the-4-1.webp`. Dấu **(mờ)**: hình lấy từ bảng 8 hình, cao khoảng 600–730 px, phóng to sẽ nhòe (người dùng chọn tạm để vậy). **Tạm**: dùng được nhưng chưa đúng ý cảnh. **Thiếu**: không có hình nào dùng được.

### Có sẵn

| Vai | Tư thế cần | File | Cảnh |
|---|---|---|---|
| Đồng `dv-co-gai-tre` | đứng | `1-1` | 1, 3, 4, 5, 10, 12, 14, 16, 24, 26 |
| | đi | `1-2` | 11 |
| | ngồi xổm (bới tro, nhìn giày) | `1-3` | 4, 8, 20, 25 |
| | quỳ | `1-4`; quỳ ngước nhìn `4-7` (mờ) | 20, 36 |
| | đứng sững, sợ co rúm | `2-3` | 10, 26 |
| | ngồi giường, ngồi ghế | `3-1` | 6, 23, 34 |
| | đứng cầm đèn | `4-1` (mờ) | 8 |
| | ngồi ôm gối khóc | `4-2` (mờ) | 8 |
| | bịt miệng | `4-3` (mờ) | 8, 20 |
| | ngồi bệt | `4-6` (mờ) | 21 |
| | ngồi bậc cửa | `4-8` (mờ, ngồi trên khối hộp) | 35, 37 |
| Cô Hà `dv-phu-nu-trung-nien` | đứng | `1-1` | 22 |
| | quỳ (khóc, xin lỗi) | `2-3`; quỳ ngước `3-7` (mờ) | 16 |
| | ngồi ghế | `2-2` | 27 |
| | dang tay chắn | `3-5` (mờ) | 30 |
| | ngã ngồi bệt | `3-6` (mờ) | 30 |
| Bác Lương `dv-ong-cu` | đứng (canh ngoài kho, hiện sau lưng) | `1-1` | 12, 19, 25 |
| | bỏ đi, đi lẩn | `1-2` | 5, 17 |
| | chỉ tay | `1-3` | |
| | ngồi bậc cửa | `3-8` (mờ) | 35 |
| Ông Tần `dv-dai-gia` | đứng cười | `1-1`; cầm tràng hạt `3-1` (mờ) | 6, 22 |
| | ngồi ghế, ngồi bàn tiệc | `2-2` | 6, 27 |
| | lao tới gào | `3-5` (mờ) | 30 |
| | ngã ôm tay bỏng | `3-4` (mờ) | 30 |
| | ngồi trống rỗng | `3-8` (mờ) | 33 |
| Thầy Thạch `dv-thay-cung` | đứng, đi ngang ngõ | `1-1`, `1-2` | 10, 12, 28 |
| | cầm lụa đỏ và bút | `3-2` (mờ) | 28 |
| | cầm bát | `3-1` (mờ) | 30 |
| Kiều Hạnh `dv-ma-nu-ao-do` | đứng ướt, đi, bước ra đưa tay | `1-1`, `1-2`, `1-3` | 29 |
| Hạnh áo thô `dv-co-gai-lang` | đứng mỉm cười, quỳ lạy | `1-1`, `1-4` (đều mờ) | 35 |
| Ông Mạc `dv-dan-ong-gay` | ngồi nhìn nghiêng, đứng | `2-2`, `1-1` | 21, 29, 36 |
| Cậu Tần `dv-chang-trai-quyen-quy` | nằm nhắm mắt, nằm mở mắt | `3-1`, `3-2` (mờ; hình nằm chéo, xoay bằng code cho nằm ngang) | 27, 31 |
| Quản gia `dv-quan-gia` | cúi chào, đứng, ôm sổ, đứng canh | `1-3`, `1-1`, `2-4`, `2-6` (đều mờ) | 3, 23, 32 |
| Công an `dv-cong-an` | ngồi (sổ ghi để trên bàn ở nền) | `2-2` | 32 |
| Dân làng, người hầu | đứng, nhìn, giật mình, ngồi xổm | `dv-dan-lang-nam` và `dv-dan-lang-nu` `1-1` đến `1-8` (mờ) | 23, 27, 29 |
| Đồng lúc sáu tuổi `dv-be-gai` | đứng nhìn | `1-1` | 9 |

### Tạm dùng

| Vai | Tư thế cần | Tạm dùng | Cảnh |
|---|---|---|---|
| Đồng | chạm tay lên màn kiệu | `2-2` (chỉ tay, ngón trỏ duỗi) | 1 |
| Đồng | đọc đơn | `2-1` (hai tay khum trước ngực), tờ đơn thêm bằng ảnh đạo cụ | 7 |
| Đồng | nấp | `2-3` đặt khuất sau vật ở nền | 17 |
| Ông Tần | cầm hộp bánh | `2-1` (hai tay trước ngực), hộp bánh thêm bằng ảnh đạo cụ | 22 |
| Thầy Thạch | hất bát | `3-1` cầm bát, bát bay và nước đen làm bằng code | 30 |

### Thiếu, cần tạo bù

| # | Vai | Tư thế | Cảnh | Ghi chú |
|---|---|---|---|---|
| 1 | Đồng | ngồi cắt giấy, cầm điện thoại | 2 | Hoặc thay bằng cận cảnh tay cầm điện thoại |
| 2 | Đồng | cầm đèn đi vào | 19 | Trượt hình `4-1` sang ngang trông như lướt, không dùng |
| 3 | Đồng | cúi vái, lưng quay về phía máy | 28 | `4-4` là vái mặt trước |
| 4 | Đồng | quỳ ôm cô Hà | 31 | Hai người chạm nhau: làm ảnh cận cảnh riêng `cc-dong-om-co-ha` |
| 5 | Đồng | buộc lụa vào kiệu | 28 | Nên làm cận cảnh tay `cc-buoc-lua` |
| 6 | Cô Hà | ngồi cầm bát thuốc | 12 | |
| 7 | Cô Hà | nằm giường bệnh | 34 | Liệt tay, môi lệch |
| 8 | Bác Lương | đứng xách xô | 5 | |
| 9 | Bác Lương | cúi nhặt | 5 | |
| 10 | Bác Lương | cầm chổi quét sân | 14 | |
| 11 | Bác Lương | ngồi xổm viết lên cát | 18 | Cận cảnh nét chữ đã có (`cc-chu-tren-cat`) |
| 12 | Bác Lương | đưa đồ bằng hai tay (đôi giày, cuộn chỉ) | 25 | |
| 13 | Thầy Thạch | căng chỉ đỏ đo người | 24 | |
| 14 | Ông Mạc | cầm gậy khều giấy trong chậu lửa | 9 | Hoặc chỉ cận cảnh tay cha cầm gậy |

Tổng: 14 tư thế. Số 4 và 5 là cận cảnh, 12 tư thế còn lại tạo theo bảng 4 hình (gắn bảng xoay của vai, prompt STAGE ở `art/mau-anh-ai.html`). Gợi ý gom: một bảng cho bác Lương (8 đến 12, đủ 4 hình rồi làm thêm số 12), một bảng cho Đồng (1 đến 3), một bảng cho cô Hà và thầy Thạch (6, 7, 13), cận cảnh làm riêng.

## Prompt sửa mặt (làm sau khi cắt ảnh)

Gắn đúng hình đã cắt của một tư thế: "Edit this image: change only the facial expression to <biểu cảm>. Keep the pose, body, clothes, hair, colours, line art, background and image size exactly the same." Rồi ghép bằng `node scripts/anh/ghep-mat.mjs`. Mắt nhắm: "eyes closed, relaxed". Biểu cảm chung: khóc, sợ, sững sờ, cười mếu, cười hiền, hoảng, trống rỗng, gào. Chỉ làm cho tư thế thật sự dùng.
