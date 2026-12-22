# Sổ vai

Sổ đăng ký 26 vai gốc dùng chung cho mọi tập hoạt hình. Mỗi vai vẽ bằng code, khai báo ở `src/hoat-hinh/phang/vai.ts`, gọi bằng `<NguoiPhang vai="dv-..." />`. Ngoài 26 vai gốc còn 90 vai thêm (`vai-them/`: trẻ, người lớn, nghề và ma); xem cả đoàn bằng `BangDoanPhang` (tham số `nhom`). Cách thêm vai: `art/kho-code.md`.

## Quy tắc

- Mỗi vai một mã `dv-*`. Nhân vật trong truyện chỉ là nhãn gắn vào vai; hình lấy theo mã vai.
- Phân vai ở bước 2 (dàn ý): ghi bảng "tên nhân vật và mã vai" vào `outline.md`, rồi cập nhật cột "Các tập đã dùng" ở đây.
- **Không để một vai đóng hai vai trái ngược** (kẻ ác và nạn nhân) ở hai tập liền nhau. Cần thì đổi sang vai dự phòng cùng nhóm tuổi (ví dụ `dv-co-gai-tre-2`).
- Hồn ma là hiệu ứng `ma` trên vai đang đóng, không vẽ riêng. Ngoại lệ: `dv-ma-nu-ao-do` vẽ sẵn kiểu ma.
- Cần vai chưa có: thêm vào `vai.ts` hoặc `vai-them/` trước, rồi ghi một dòng ở đây.
- Biến thể của một truyện (già đi, đổi áo) khai ở `src/tap/<mã>/phang/vai-<mã>.ts`, không đưa vào sổ chung.
- ld002 (2026-12-12, Claude chọn, chờ người dùng duyệt): Nha `dv-thieu-nu` (chân trần), mẹ Quế `dv-phu-nu-tre` (già đi một bậc), bà dì Lục `dv-me-chong-kho-tinh` (tóc bạc trắng, da tái), bà Bạch `dv-ba-cu-2` (tóc ngắn, bỏ nón), em Hai `dv-be-gai-2`, em Ba `dv-be-gai`, em Tư `dv-be-gai-5-tuoi`, bên nội `dv-dan-lang-nam`, cha `dv-dan-ong-trung-nien`. Biến thể ở `src/tap/ld002/phang/vai-ld002.ts`. Không vai nào trái phía với ld001.
- ld003 (2026-12-17, người dùng đã chốt): Thư `dv-hs-tieu-hoc-nu`, mẹ `dv-nong-dan-vo`, bố `dv-bo-vo`, anh Khải `dv-hs-cap-ba-nam` (tai nghe), Thư lớn `dv-sinh-vien-nu`, con gái Thư `dv-be-gai-bim-ma-nhat`, ông Nhẫn `dv-cu-ong-chong-gay`, chú Hiển `dv-cong-an`, anh Vũ `dv-trung-uy-tre`, chị Loan `dv-co-gai-thanh-pho`, bà bán rau `dv-ba-ban-hang-cho`, anh giao hàng `dv-shipper`, chú xe ôm `dv-ong-xe-om`. Mã và chỗ đổi: `src/tap/ld003/phang/vai-ld003.ts`.

## Đoàn diễn viên (26 vai gốc)

| Mã | Mô tả ngắn | Các tập đã dùng |
|---|---|---|
| `dv-co-gai-tre` | Cô gái trẻ 24 tuổi, tóc đen dài ngang vai, mắt bình tĩnh mệt mỏi. Vai chính hay người kể | ld001 (Mạc Đồng) |
| `dv-co-gai-tre-2` | Cô gái trẻ khác kiểu: tóc ngắn, nhanh nhẹn. Dự phòng để tránh trùng vai | chưa dùng |
| `dv-chang-trai-tre` | Chàng trai trẻ giản dị, dáng gầy | chưa dùng |
| `dv-chang-trai-quyen-quy` | Chàng trai trẻ con nhà giàu, ăn mặc chỉn chu, mặt lạnh | ld001 (cậu Tần, thêm hiệu ứng ma) |
| `dv-dan-ong-gay` | Đàn ông gầy khoảng 50 tuổi, má hóp, râu ria lún phún | ld001 (ông Mạc, thêm hiệu ứng ma) |
| `dv-phu-nu-trung-nien` | Phụ nữ khoảng 45 tuổi, mặt tròn, tóc ngắn uốn, hay lo lắng | ld001 (cô Hà) |
| `dv-dai-gia` | Đàn ông phục phịch khoảng 60 tuổi, tóc bạc vuốt ngược, cười lịch sự nhưng lạnh | ld001 (ông Tần) |
| `dv-ong-cu` | Ông cụ khoảng 70 tuổi, đầu hói, chỏm tóc bạc mỏng, áo xám rộng | ld001 (bác Lương) |
| `dv-ba-cu` | Bà cụ khoảng 70 tuổi, tóc bạc búi, áo bà ba nâu, lưng còng | chưa dùng |
| `dv-thay-cung` | Thầy cúng gầy khoảng 55 tuổi, râu dê thưa, áo thụng đen, khăn xếp đen | ld001 (thầy Thạch) |
| `dv-cong-an` | Cán bộ công an khoảng 35 tuổi, đồng phục xanh, dáng nghiêm | chưa dùng |
| `dv-can-bo-xa` | Cán bộ xã khoảng 50 tuổi, áo sơ mi trắng ngắn tay, kính, cặp hồ sơ | chưa dùng |
| `dv-be-gai` | Bé gái khoảng 7 tuổi, hai bím tóc | chưa dùng |
| `dv-be-trai` | Bé trai khoảng 8 tuổi, tóc húi cua | chưa dùng |
| `dv-ma-nu-ao-do` | Ma nữ áo đỏ: cô gái trẻ chết đuối, tóc dài ướt che nửa mặt, da xám xanh, áo dài đỏ ướt. **Vẽ riêng, không dùng hiệu ứng code** | ld001 (Kiều Hạnh) |
| `dv-thieu-nu` | Thiếu nữ 16–17 tuổi quê, một bím tóc đen, áo cánh xanh sage, quần nâu | chưa dùng (dành cho ld002, Nha) |
| `dv-be-gai-2` | Bé gái khoảng 12 tuổi, tóc ngắn mái bằng, áo thun vàng nghệ, quần sọt xanh | chưa dùng (dành cho ld002) |
| `dv-ba-cu-2` | Bà cụ rắn rỏi khoảng 65, da sạm, nón lá, áo nâu bạc; khác `dv-ba-cu` | chưa dùng (dành cho ld002, bà Bạch) |
| `dv-phu-nu-tre` | Phụ nữ khoảng 32, búi tóc thấp, áo bà ba xanh nhạt | chưa dùng |
| `dv-dan-ong-trung-nien` | Đàn ông khoảng 42, nông dân, da sạm, áo sơ mi xanh bạc, quần nâu xắn gấu | chưa dùng |
| `dv-su-thay` | Nhà sư khoảng 60, đầu cạo, áo nâu tay rộng, tràng hạt gỗ | chưa dùng |
| `dv-dan-lang` | Dân làng làm đám đông, nón lá hoặc áo nâu; vẽ vài biến thể | chưa dùng |
| `dv-quan-gia` | Quản gia hoặc tài xế nhà giàu khoảng 45, áo vest tối, tóc chải dầu, dáng lễ độ, mặt tỉnh bơ. | ld001 (quản gia nhà Tần) |
| `dv-dan-lang-nam` | Dân làng nam trung niên và lớn tuổi, áo nâu hoặc áo sơ mi bạc, nón lá; dùng cho đám đông. | ld001 (khách dự lễ) |
| `dv-dan-lang-nu` | Dân làng nữ trung niên, áo bà ba, khăn mỏ quạ hoặc nón lá. | ld001 (khách dự lễ, người hầu) |
| `dv-co-gai-lang` | Cô gái làng khoảng 18–19, mặt tròn, mắt cong, tóc búi gọn, áo vải thô bạc màu, chân trần. Hiền, không ma. | ld001 (Kiều Hạnh sau khi được giải thoát) |
- Series Tiếng Gõ Nửa Đêm, pa001–pa010 (2026-12-21, người dùng đã duyệt): chín vai riêng ở `vai-them/pha-an.ts`, dùng suốt mười tập, xem bằng `npx remotion still BangDoanPhang --props='{"nhom":"pha-an"}'`: Khương Dực `dv-khuong-duc`, Nghiêm Bách `dv-nghiem-bach`, chú Hứa `dv-chu-hua`, bà ngoại `dv-ba-ngoai`, mẹ Khương Tĩnh `dv-khuong-tinh`, đội trưởng Lôi `dv-doi-truong-loi`, anh Phùng `dv-anh-phung`, chị Ôn `dv-chi-on`, Dực sáu tuổi `dv-duc-sau-tuoi`.

### Phân vai ld001

Nguồn: bảng tên trong `episodes/linh-di/ld001-nua-chiec-kieu-hoa/outline.md`.

| Nhân vật | Mã vai | Hiệu ứng thêm bằng code |
|---|---|---|
| Mạc Đồng | `dv-co-gai-tre` | không |
| Cô Hà | `dv-phu-nu-trung-nien` | không |
| Bác Lương | `dv-ong-cu` | không |
| Ông Tần (Tần Trọng Sơn) | `dv-dai-gia` | không |
| Thầy Thạch | `dv-thay-cung` | không |
| Kiều Hạnh | `dv-ma-nu-ao-do` (cảnh lễ, áo cưới ướt); `dv-co-gai-lang` (cảnh cuối, áo thô) | không (`dv-ma-nu-ao-do` vẽ sẵn kiểu ma) |
| Quản gia nhà Tần | `dv-quan-gia` | không |
| Khách dự lễ, người hầu | `dv-dan-lang`, `dv-dan-lang-nam`, `dv-dan-lang-nu` | không |
| Công an | `dv-cong-an` | không |
| Ông Mạc | `dv-dan-ong-gay` | hiệu ứng ma: da xám xanh, mờ, chân tan thành tro, viền sáng lạnh |
| Cậu Tần | `dv-chang-trai-quyen-quy` | hiệu ứng ma như trên |

Chi tiết riêng của truyện (ngón út của Mạc Đồng bị cong, vết bỏng ở cổ bác Lương, nhẫn ngọc của ông Tần) không nằm trong vai chung; thêm bằng đạo cụ, bàn tay cận cảnh hoặc ghi chú trong `outline.md`. Các biến thể riêng của ld001 (ông Tần, thầy Thạch, cô Hà già đi, Kiều Hạnh hai bộ áo, cậu Tần) khai ở `src/tap/ld001/phang/vai-ld001.ts`.
