# Đoàn diễn viên và kho bối cảnh

Sổ đăng ký vai và nền dùng chung cho mọi tập hoạt hình 2D. Nguyên tắc: `references/edit-yeu-cau.md` mục "Kho hình dùng chung". Prompt tạo ảnh nền và đạo cụ: `art/mau-anh-ai.html`.

**Từ 2026-12-08 nhân vật vẽ bằng code** (`src/hoat-hinh/phang/vai.ts`, mục "Bản nét phẳng" cuối file). Ảnh nhân vật Gemini đã xóa; các cột ảnh và tư thế bên dưới chỉ còn là lịch sử.

Cập nhật lần cuối: 2026-12-06. Cột "Ảnh có sẵn" ghi theo nhật ký ở `art/nhat-ky/`; chưa kiểm được thì ghi "đang tạo".

## Quy tắc

- Mỗi vai một mã `dv-*`. Nhân vật trong truyện chỉ là nhãn gắn vào vai; hình lấy theo mã vai.
- Phân vai ở bước 2 (dàn ý): ghi bảng "tên nhân vật → mã vai" vào `outline.md`, rồi cập nhật cột "Các tập đã dùng" ở đây.
- **Không để một diễn viên đóng hai vai trái ngược** (kẻ ác và nạn nhân) ở hai tập liền nhau. Cần thì đổi sang vai dự phòng cùng nhóm tuổi (ví dụ `dv-co-gai-tre-2`).
- Hồn ma làm bằng code từ ảnh diễn viên. Ngoại lệ: `dv-ma-nu-ao-do` có ảnh vẽ riêng.
- Một tập cần vai hoặc nền chưa có trong sổ này: đăng ký thêm một dòng ở đây trước, rồi mới tạo ảnh.
- Trang phục: hiện chỉ có bộ thường ngày. Về sau mỗi diễn viên thêm 2–3 bộ (cưới, tang); chưa làm.

## Đoàn diễn viên

| Mã | Mô tả ngắn | Ảnh có sẵn | Các tập đã dùng |
|---|---|---|---|
| `dv-co-gai-tre` | Cô gái trẻ 24 tuổi, tóc đen dài ngang vai, mắt bình tĩnh mệt mỏi. Vai chính hay người kể | đang tạo; bộ tang có đủ 3 ảnh, đợt 2 | ld001 (Mạc Đồng) |
| `dv-co-gai-tre-2` | Cô gái trẻ khác kiểu: tóc ngắn, nhanh nhẹn. Dự phòng để tránh trùng vai | đang tạo | chưa dùng |
| `dv-chang-trai-tre` | Chàng trai trẻ giản dị, dáng gầy | đang tạo; bộ tang có đủ 3 ảnh (xoay, 2 tư thế), đợt 2 | chưa dùng |
| `dv-chang-trai-quyen-quy` | Chàng trai trẻ con nhà giàu, ăn mặc chỉn chu, mặt lạnh | đang tạo | ld001 (cậu Tần, thêm hiệu ứng ma) |
| `dv-dan-ong-gay` | Đàn ông gầy khoảng 50 tuổi, má hóp, râu ria lún phún | đang tạo; bảng xoay làm lại đợt 2 (điếu cày liền một thanh) | ld001 (ông Mạc, thêm hiệu ứng ma) |
| `dv-phu-nu-trung-nien` | Phụ nữ khoảng 45 tuổi, mặt tròn, tóc ngắn uốn, hay lo lắng | đang tạo; bộ tang có đủ 3 ảnh, đợt 2 | ld001 (cô Hà) |
| `dv-dai-gia` | Đàn ông phục phịch khoảng 60 tuổi, tóc bạc vuốt ngược, cười lịch sự nhưng lạnh | đang tạo | ld001 (ông Tần) |
| `dv-ong-cu` | Ông cụ khoảng 70 tuổi, đầu hói, chỏm tóc bạc mỏng, áo xám rộng | đang tạo; tư thế làm lại đợt 2 (vẫn hơi trẻ, sẹo cổ mờ); bộ tang có đủ 3 ảnh, mặt giả hơn bản thường | ld001 (bác Lương) |
| `dv-ba-cu` | Bà cụ khoảng 70 tuổi, tóc bạc búi, áo bà ba nâu, lưng còng | đang tạo | chưa dùng |
| `dv-thay-cung` | Thầy cúng gầy khoảng 55 tuổi, râu dê thưa, áo thụng đen, khăn xếp đen | đang tạo | ld001 (thầy Thạch) |
| `dv-cong-an` | Cán bộ công an khoảng 35 tuổi, đồng phục xanh, dáng nghiêm | có đủ 4 ảnh, làm lại đợt 2 (bản đợt 1 bị thay) | chưa dùng |
| `dv-can-bo-xa` | Cán bộ xã khoảng 50 tuổi, áo sơ mi trắng ngắn tay, kính, cặp hồ sơ | đang tạo | chưa dùng |
| `dv-be-gai` | Bé gái khoảng 7 tuổi, hai bím tóc | đang tạo | chưa dùng |
| `dv-be-trai` | Bé trai khoảng 8 tuổi, tóc húi cua | đang tạo | chưa dùng |
| `dv-ma-nu-ao-do` | Ma nữ áo đỏ: cô gái trẻ chết đuối, tóc dài ướt che nửa mặt, da xám xanh, áo dài đỏ ướt. **Vẽ riêng, không dùng hiệu ứng code** | đang tạo | ld001 (Kiều Hạnh) |
| `dv-thieu-nu` | Thiếu nữ 16–17 tuổi quê, một bím tóc đen, áo cánh xanh sage, quần nâu | có đủ 4 ảnh (xoay, biểu cảm, 2 tư thế), đợt 2 | chưa dùng (dành cho ld002, Nha) |
| `dv-be-gai-2` | Bé gái khoảng 12 tuổi, tóc ngắn mái bằng, áo thun vàng nghệ, quần sọt xanh | có đủ 4 ảnh, đợt 2 | chưa dùng (dành cho ld002) |
| `dv-ba-cu-2` | Bà cụ rắn rỏi khoảng 65, da sạm, nón lá, áo nâu bạc; khác `dv-ba-cu` | có đủ 4 ảnh, đợt 2 | chưa dùng (dành cho ld002, bà Bạch) |
| `dv-phu-nu-tre` | Phụ nữ khoảng 32, búi tóc thấp, áo bà ba xanh nhạt | có đủ 4 ảnh, đợt 2 | chưa dùng |
| `dv-dan-ong-trung-nien` | Đàn ông khoảng 42, nông dân, da sạm, áo sơ mi xanh bạc, quần nâu xắn gấu | có đủ 4 ảnh, đợt 2 | chưa dùng |
| `dv-su-thay` | Nhà sư khoảng 60, đầu cạo, áo nâu tay rộng, tràng hạt gỗ | có đủ 4 ảnh, đợt 2 (tư thế thay ghế bằng ngồi thiền) | chưa dùng |
| `dv-dan-lang` | Dân làng làm đám đông, nón lá hoặc áo nâu; vẽ vài biến thể | đang tạo | chưa dùng |
| `dv-quan-gia` | Quản gia hoặc tài xế nhà giàu khoảng 45, áo vest tối, tóc chải dầu, dáng lễ độ, mặt tỉnh bơ. Thêm 2026-12-07 | có đủ 4 ảnh (xoay, biểu cảm, 2 tư thế), đợt 3 | ld001 (quản gia nhà Tần) |
| `dv-dan-lang-nam` | Dân làng nam trung niên và lớn tuổi, áo nâu hoặc áo sơ mi bạc, nón lá; dùng cho đám đông. Thêm 2026-12-07 | có xoay và 1 bảng tư thế đám đông, đợt 3 | ld001 (khách dự lễ) |
| `dv-dan-lang-nu` | Dân làng nữ trung niên, áo bà ba, khăn mỏ quạ hoặc nón lá. Thêm 2026-12-07 | có xoay và 1 bảng tư thế đám đông, đợt 3 | ld001 (khách dự lễ, người hầu) |
| `dv-co-gai-lang` | Cô gái làng khoảng 18–19, mặt tròn, mắt cong, tóc búi gọn, áo vải thô bạc màu, chân trần. Hiền, không ma. Thêm 2026-12-07 | có xoay, biểu cảm, 1 bảng tư thế (tỉ lệ các hình lệch), đợt 3 | ld001 (Kiều Hạnh sau khi được giải thoát) |

Ghi chú: ld002 chưa phân vai. Khi phân, đối chiếu quy tắc tránh vai trái ngược với ld001: `dv-dai-gia`, `dv-chang-trai-quyen-quy`, `dv-thay-cung` đóng phía ác; `dv-co-gai-tre`, `dv-dan-ong-gay`, `dv-ma-nu-ao-do` đóng phía nạn nhân.

### Phân vai ld001

Nguồn: bảng tên trong `episodes/linh-di/ld001-nua-chiec-kieu-hoa/outline.md`.

| Nhân vật | Mã vai | Hiệu ứng thêm bằng code |
|---|---|---|
| Mạc Đồng | `dv-co-gai-tre` | không |
| Cô Hà | `dv-phu-nu-trung-nien` | không |
| Bác Lương | `dv-ong-cu` | không |
| Ông Tần (Tần Trọng Sơn) | `dv-dai-gia` | không |
| Thầy Thạch | `dv-thay-cung` | không |
| Kiều Hạnh | `dv-ma-nu-ao-do` (cảnh lễ, áo cưới ướt); `dv-co-gai-lang` (cảnh cuối, áo thô) | không (ảnh vẽ riêng) |
| Quản gia nhà Tần | `dv-quan-gia` | không |
| Khách dự lễ, người hầu | `dv-dan-lang`, `dv-dan-lang-nam`, `dv-dan-lang-nu` | không |
| Công an | `dv-cong-an` | không |
| Ông Mạc | `dv-dan-ong-gay` | hiệu ứng ma: da xám xanh, mờ, chân tan thành tro, viền sáng lạnh |
| Cậu Tần | `dv-chang-trai-quyen-quy` | hiệu ứng ma như trên |

Chi tiết riêng của truyện (ngón út của Mạc Đồng bị cong, vết bỏng ở cổ bác Lương, nhẫn ngọc của ông Tần) không có trong ảnh diễn viên; thêm bằng ảnh cận cảnh riêng của tập hoặc ghi chú trong `outline.md`.

## Kho bối cảnh

Nền không người, bản đêm vẽ trước. Cột "Bản ngày" ghi "dự kiến" cho nền ngoài trời có thể cần ánh sáng khác hẳn; chưa chốt, mặc định chỉnh màu bằng code.

| Mã | Cảnh | Bản ngày | Ảnh có sẵn |
|---|---|---|---|
| `nen-pho-tran` | Phố chính của thị trấn nhỏ miền Bắc | dự kiến | đang tạo |
| `nen-nha-ong` | Gian nhà ông bà: bàn thờ, ghế gỗ, bộ ấm chén | không | đang tạo |
| `nen-nha-san` | Sân nhà quê, giếng, cây cau | dự kiến | đang tạo |
| `nen-bep` | Bếp củi nhà quê | không | đang tạo |
| `nen-phong-ngu` | Phòng ngủ có giường, màn, cửa sổ | không | đang tạo |
| `nen-kho` | Kho cũ, bao tải, một bóng đèn | không | đang tạo |
| `nen-san-dinh` | Sân đình làng, cây đa | dự kiến | đang tạo |
| `nen-mieu` | Miếu nhỏ ven đường | không | đang tạo |
| `nen-chua` | Sân và cổng chùa | dự kiến | đang tạo |
| `nen-nghia-dia` | Nghĩa địa làng, mộ đất | dự kiến | đang tạo |
| `nen-rung` | Rừng hoặc lối mòn vào rừng | dự kiến | đang tạo |
| `nen-ben-song` | Bến sông, bậc đá, thuyền | dự kiến | đang tạo |
| `nen-duong-lang` | Đường làng, ruộng hai bên | dự kiến | đang tạo |
| `nen-cho` | Chợ quê | dự kiến | đang tạo |
| `nen-don-cong-an` | Phòng làm việc đồn công an | không | đang tạo |
| `nen-benh-vien` | Hành lang hoặc phòng bệnh | không | đang tạo |

Nền thêm 2026-12-07 cho ld001, đều dùng lại được cho tập khác (chốt: đăng ký vào kho chung, không để riêng của tập):

| Mã | Cảnh | Bản ngày | Ảnh có sẵn |
|---|---|---|---|
| `nen-tiem-hang-ma` | Tiệm hàng mã nhỏ trong thành phố: bàn cắt giấy, giấy màu, keo hồ, mô hình giấy treo | không | có ảnh, đợt 3 |
| `nen-tiem-chay` | Mặt tiền tiệm hàng mã đã cháy: mái sập nửa, tường đen, khung cửa cháy xém, bậc cửa, cỏ mọc | code chỉnh màu | có ảnh, đợt 3 |
| `nen-san-tiec` | Sân lớn nhà giàu đêm có tiệc hoặc lễ: đèn lồng đỏ giăng, bàn trải khăn đỏ, bậc tam cấp, nhà chính ở phía sau | không | có ảnh, đợt 3 |

Sân sau tiệm cháy, bờ ao, lò đốt: dùng `nen-nha-san` hoặc `nen-ho-sen`, thêm đạo cụ bằng code.

## Đặt tên file và thư mục

| Loại | Thư mục | Mẫu tên file | Ví dụ |
|---|---|---|---|
| Diễn viên | `raw/art/doan-dien-vien/` | `<mã-vai>-xoay.png`, `<mã-vai>-bieu-cam.png`, `<mã-vai>-<tư-thế>.png` | `dv-co-gai-tre-xoay.png`, `dv-co-gai-tre-lui.png` |
| Diễn viên, bộ trang phục khác (về sau) | `raw/art/doan-dien-vien/` | `<mã-vai>-<bộ>-<loại>.png`, bộ là `cuoi` hoặc `tang` | `dv-co-gai-tre-cuoi-xoay.png` |
| Bối cảnh | `raw/art/kho-chung/` | `<mã-nền>-dem.png`, `<mã-nền>-ngay.png` | `nen-kho-dem.png` |
| Đạo cụ chung | `raw/art/kho-chung/` | `dc-<tên>.png` | `dc-den-dau.png` |
| Ảnh riêng của tập | `raw/art/<mã-tập>/` | `cc-<tên>.png`, `dc-<tên>.png`, `bia-<mã-tập>.png` | `raw/art/ld001/cc-giay-bac-cua.png` |

- Tên tư thế: `dung`, `di`, `ngoi-xom`, `quy`, `cam`, `chi`, `lui`, `chay`, `ngoi-ghe`, `nga` (danh sách ở `art/mau-anh-ai.html`).
- Nhiều bản muốn giữ thì thêm số cuối tên: `nen-kho-dem-2.png`.
- Thư mục `raw/` chỉ là **chỗ tạm** để nhận ảnh Gemini, không đưa lên git. Cắt bằng `node scripts/anh/cat-hang-loat.mjs`, xem bằng mắt, rồi xóa ảnh trong `raw/` (đã dọn hết 2026-12-08).
- Kho dùng thật ở `public/kho/`: đạo cụ `public/kho/dc/`, nền `public/kho/nen/`; ảnh riêng của tập `public/<mã-tập>/`. Ảnh tư thế và bảng tham chiếu nhân vật đã xóa 2026-12-08.
- Nhật ký tạo ảnh (link chat Gemini, đánh giá) ở `art/nhat-ky/`, có lên git.

## Bản nét phẳng (2026-12-08)

Cả đoàn có bản vẽ bằng code, dùng chung cho mọi truyện: mô tả vai ở `src/hoat-hinh/phang/vai.ts` (bảng `DOAN`), gọi bằng `<NguoiPhang vai="dv-..." />`. Xem bảng duyệt bằng `npx remotion still BangDoanPhang` và `BangTuThePhang`. Bản nét phẳng: có, cho các vai sau.

- `dv-co-gai-tre`: bản nét phẳng: có
- `dv-co-gai-tre-2`: bản nét phẳng: có
- `dv-chang-trai-tre`: bản nét phẳng: có
- `dv-chang-trai-quyen-quy`: bản nét phẳng: có
- `dv-dan-ong-gay`: bản nét phẳng: có
- `dv-phu-nu-trung-nien`: bản nét phẳng: có
- `dv-dai-gia`: bản nét phẳng: có
- `dv-ong-cu`: bản nét phẳng: có
- `dv-ba-cu`: bản nét phẳng: có
- `dv-thay-cung`: bản nét phẳng: có
- `dv-cong-an`: bản nét phẳng: có
- `dv-can-bo-xa`: bản nét phẳng: có
- `dv-be-gai`: bản nét phẳng: có
- `dv-be-trai`: bản nét phẳng: có
- `dv-ma-nu-ao-do`: bản nét phẳng: có
- `dv-thieu-nu`: bản nét phẳng: có
- `dv-be-gai-2`: bản nét phẳng: có
- `dv-ba-cu-2`: bản nét phẳng: có
- `dv-phu-nu-tre`: bản nét phẳng: có
- `dv-dan-ong-trung-nien`: bản nét phẳng: có
- `dv-su-thay`: bản nét phẳng: có
- `dv-dan-lang`: bản nét phẳng: có
- `dv-quan-gia`: bản nét phẳng: có
- `dv-dan-lang-nam`: bản nét phẳng: có
- `dv-dan-lang-nu`: bản nét phẳng: có
- `dv-co-gai-lang`: bản nét phẳng: có
