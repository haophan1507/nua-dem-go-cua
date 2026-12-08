# Kế hoạch dựng lại ld001 theo nét phẳng

Lập 2026-12-08, sau khi duyệt đoàn diễn viên nét phẳng (`art/ke-hoach-doan-phang.md`). Chuẩn hình: `references/edit-yeu-cau.md` mục "Nét phẳng" (thắng các mục cũ khi trái nhau). Bảng 37 cảnh theo địa điểm vẫn lấy ở `art/ke-hoach-render-ld001.md` mục 2; bỏ qua các cột về ảnh tư thế.

**Phân công:** Claude lập kế hoạch, viết đặc tả từng gói, review bằng ảnh tĩnh và sửa lỗi nhỏ. Sonnet (subagent) viết code từng gói. Không commit khi người dùng chưa bảo.

## 1. Số liệu (kiểm 2026-12-08)

| Mục | Giá trị | Nguồn |
|---|---|---|
| Kịch bản | 9 chương, khoảng 9.500 chữ | `episodes/linh-di/ld001-nua-chiec-kieu-hoa/script/` |
| Câu kể | 856 câu, dài 45 phút 35 giây (giọng tạm, tempo 1,1) | `public/ld001/cau.json` |
| Nhịp cần có | Một thay đổi mỗi 3–6 giây, tức khoảng **550–650 nhịp** cho cả tập | quy tắc Nhịp |
| Bản thử đã duyệt | 14 nhịp trong khoảng 1 phút, 276 dòng code viết tay | `src/hoat-hinh/phang/ThuPhang.tsx` |
| Thời gian render | Bộ khuôn (2–3 người mỗi khung) chạy CPU chỉ 6–8 khung/giây; bật GPU (`--gl=angle`, 8 luồng) đạt khoảng **31 khung/giây**, cả tập 82 nghìn khung chừng **45 phút** | đo trên `ThuKhuon` 2026-12-08; `render-canh.mjs` đã bật mặc định |

Viết tay như bản thử thì cả tập khoảng 12 nghìn dòng, quá nặng để review. Vì vậy **phải làm bộ khuôn nhịp trước**, rồi mỗi chương chủ yếu là một danh sách dữ liệu.

## 2. Cách dựng

- **Cảnh** giữ như cũ: 37 cảnh theo địa điểm, neo vào câu mở cảnh, render từng cảnh bằng `scripts/render-canh.mjs` rồi nối. Composition `HoatHinh` và `chiaCanh` dùng lại.
- **Nhịp** là đơn vị mới bên trong cảnh: mỗi nhịp neo vào một câu (`neo` là mấy chữ đầu câu, `#2` khi câu lặp), kéo dài tới nhịp sau. Một cảnh là một mảng nhịp. Nhịp chọn một **khuôn** và truyền tham số; nhịp khó thì viết component riêng.
- Neo theo chữ nên khi thay giọng thật và căn lại (`moc-cau --giong-that`), mọi nhịp tự khớp, không phải sửa số khung.
- Cảnh 1 lấy lại 14 nhịp của `ThuPhang` (chuyển sang dạng khuôn), không làm lại từ đầu.

### Bộ khuôn nhịp (gói A)

| Khuôn | Dùng cho | Tham số chính |
|---|---|---|
| `DungNoi` | Một hoặc hai người trong khung, ai nói thì mấp máy miệng, người kia nhìn sang | nền, máy quay, danh sách người (vai, vị trí, hướng, biểu cảm theo câu) |
| `CanMat` | Cận mặt nhân vật khi lời kể đổi cảm xúc (sợ, khóc, sững) | vai, biểu cảm, run, mồ hôi, nền mờ |
| `CanVat` | Cận một đồ vật, máy đẩy chậm vào | đạo cụ code hoặc ảnh, chữ viết thêm bằng code |
| `DiQua` | Nhân vật đi vào hoặc ra khung, bước chân tự chạy | vai, hướng, điểm đầu, điểm cuối |
| `HoiUc` | Bong bóng hồi ức hoặc cả khung nhuộm nâu cũ | nội dung (người, đồ vật) |
| `ChuDong` | Chữ tiếng động bật lên trên một khuôn khác | chữ, vị trí, thời điểm theo câu |
| `ChuyenCanh` | Đen dần, mờ chéo, lóe sáng khi đổi địa điểm | kiểu, độ dài |

Máy quay dùng chung một chuẩn cho mọi khuôn: trôi chậm, cảnh căng thì đẩy vào nhanh hơn.

### Thêm cho khung người và đạo cụ (gói A)

| Việc | Lý do |
|---|---|
| **Khe cầm đồ ở bàn tay**: `NguoiPhang` nhận `cam` (đạo cụ code) và tự đặt đúng vào bàn tay trái hoặc phải theo góc tay | Lỗi "đôi giày ở khuỷu tay" không thể xảy ra nữa |
| **Hai người chạm tay**: hàm trả vị trí bàn tay để tay người kia với tới | Ông Tần nắm ngón út Đồng, Hạnh nắm tay cậu Tần |
| **Tư thế nằm** (giường, đất) và **chạy** | Cậu Tần trên giường tre, cô Hà nằm viện, Đồng chạy |
| **Hồn ma lạnh**: da xám xanh, mờ, chân tan thành tro, viền sáng lạnh | Ông Mạc, cậu Tần |
| **Trang phục**: áo cưới đỏ ướt (Hạnh khi là ma), áo thô (Hạnh cuối), áo tang nếu kịch bản cần | Phân vai ld001 |
| **Bàn tay cận cảnh** nét phẳng | Thay các ảnh cận cảnh tay vẽ kiểu thật |

**Đạo cụ cầm tay vẽ bằng code** (theo quy tắc "Đạo cụ cầm, mặc"): điện thoại, kéo, giấy cắt, xô gỗ, phong bì, đơn đặt hàng, đèn dầu cầm tay, chùm chìa khóa, gậy khều, bát thuốc, biên lai, canh thiếp, giấy vàng, nhang, hộp bánh, cuộn chỉ đỏ, đôi giày giấy, lụa đỏ, bát gỗ nước đen, sổ, mảnh giấy. Khoảng 21 món, để trong `src/hoat-hinh/phang/dao-cu.tsx`, dùng lại mọi truyện.

**Đạo cụ lớn giữ ảnh**, làm mờ và giảm màu gần bằng nền: kiệu, xe đen, khung cô dâu, lò đốt, chậu sành, giường tre, bàn tiệc, cô dâu giấy, xe công an.

**Ảnh cận cảnh của ld001** (`public/ld001/cc-*`, 12 ảnh): ảnh có tay hoặc người vẽ kiểu thật (`cc-tay-man-kieu`, `cc-bat-tay`, `cc-chu-tren-cat`, `cc-hanh-nam-tay-cau-tan`, `cc-dong-om-co-ha`...) thì làm lại bằng code. Ảnh chỉ có đồ vật (`cc-dong-chu`, `cc-de-giay`...) thì giữ, qua bộ lọc như đạo cụ lớn. Gói A soát từng ảnh và ghi danh sách.

## 3. Các gói việc

| Gói | Nội dung | Ai làm | Xong khi |
|---|---|---|---|
| A | Bộ khuôn nhịp, khe cầm đồ, chạm tay, nằm, chạy, hồn ma, trang phục, 21 đạo cụ code, soát ảnh cận cảnh; bảng duyệt `BangDaoCu` | 1 Sonnet | `tsc` sạch; Claude xem bảng đạo cụ và một bảng thử mọi khuôn |
| B | **Chương 1 trọn vẹn** (cảnh 1–4) bằng bộ khuôn | 1 Sonnet | Claude soát ảnh tĩnh mọi nhịp; **người dùng xem cả chương** rồi mới làm tiếp |
| C | Chương 2–5 (cảnh 5–18) | 2 Sonnet song song, mỗi người một file chương | Claude soát từng chương |
| D | Chương 6–9 (cảnh 19–37) | 2 Sonnet song song | Claude soát từng chương; chương 8 (lễ, đám đông, lửa) soát kỹ nhất |
| E | Render cả tập, xem lướt đầu cuối và các chỗ chuyển cảnh, xóa code cảnh cũ và `NhanVat.tsx` | Claude | `status` sạch, người dùng duyệt |

Gói B đứng một mình vì đó là chỗ phát hiện khuôn thiếu gì. Sửa khuôn xong mới mở gói C, để hai người viết song song không phải sửa chung một file khuôn.

### Đặc tả gửi Sonnet cho mỗi chương

- Đọc kịch bản chương đó và code cảnh cũ tương ứng (`src/tap/ld001/canh-*.tsx`) để lấy neo câu, bố cục và hướng nhìn đã soát.
- Chia nhịp: mỗi 1–2 câu một nhịp, không nhịp nào dài quá 6 giây trừ khi đang có chuyển động liên tục (đi, lửa cháy, máy đẩy).
- Ghi file mới `src/tap/ld001/phang/chuong-N.tsx`, chỉ dùng khuôn và đạo cụ có sẵn. Thiếu khuôn thì ghi vào cuối báo cáo, không tự sửa file chung.
- Tự kiểm: `tsc`, rồi render ảnh tĩnh giữa mỗi nhịp thành bảng ghép để Claude xem.

### Review của Claude cho mỗi chương

- Hướng nhìn, đồ trên tay, ai đang nói thì người đó mấp máy.
- Nhịp đúng 3–6 giây, không đứng yên lâu.
- Nhân vật đúng vai, đúng trang phục theo cảnh; tông rùng rợn, không lố.
- Xem thử một đoạn 1–2 phút có tiếng ở chỗ khó nhất của chương.

## 4. Cần người dùng quyết

| Việc | Gợi ý mặc định | Lý do |
|---|---|---|
| Xem chương 1 trước khi làm tiếp | **Có**, xem cả chương 1 (khoảng 5 phút) | Sửa khuôn một lần cho cả tập rẻ hơn sửa 9 chương |
| Số Sonnet chạy song song ở gói C, D | **2** | Nhiều hơn thì review không kịp, dễ lệch nhau |
| Bản TikTok dọc của hoạt hình | **Để sau**, làm bản YouTube ngang trước | Khung dọc cần bố cục khác, chưa chốt |
| Giọng thật | Làm song song bất cứ lúc nào; đổi giọng chỉ cần căn lại câu | Nhịp neo theo chữ |

## 5. Còn bỏ ngỏ

- Nhân vật nét phẳng trên nền vẽ kỹ mới thử trong cảnh kho; các nền khác (phố, nhà sàn, sân phủ đêm có đám đông) chưa thử.
- Chương 8 cần đám đông khoảng 20 người cùng lúc; tốc độ render khi đó chưa đo.
- Chi phí token của Sonnet cho mỗi chương chưa đo; sẽ ghi sau gói B.
- Giọng tạm bị "rè" vẫn chưa xử lý; không ảnh hưởng việc dựng.

## Kết quả gói A (2026-12-08)

- **A1 khung người**: khe cầm đồ `cam`, `viTriTay`/`gocToi` (lệch dưới 1,5 px), nằm, chạy, cúi chào `cui`, tro cho hồn ma, áo cưới ướt rách của Hạnh (theo `ch08`). Không có cảnh Đồng mặc tang nên không thêm áo tang. Bàn tay cận `BanTayCan` (6 dáng, ngón út cong, nhẫn ngọc) và `HaiTayNam` (tay to khép quanh ngón út) ở `ban-tay.tsx`.
- **A2 đạo cụ**: 29 món trong `dao-cu.tsx`, gốc ở điểm cầm, bảng `BangDaoCu`. Ảnh cận cảnh phải làm lại bằng code vì có tay kiểu thật: `cc-bat-tay`, `cc-chu-tren-cat`, `cc-tay-man-kieu`, `cc-buoc-lua`, `cc-lua-do-buoc-kieu`, `cc-dong-om-co-ha`, `cc-hanh-buoc-ra`, `cc-hanh-nam-tay-cau-tan`. Giữ được (chỉ có đồ vật): `cc-chau-tro`, `cc-de-giay`, `cc-dong-chu`, `cc-giay-bac-cua`, `kieu-hoa`. Bỏ được: `giay-giay`, `dc-giay-giay`, `dc-kieu-hoa`.
- **A3 bộ khuôn**: `nhip.tsx` (bộ chạy, dàn cảnh, trạng thái nối giữa nhịp), `khuon.tsx` (`dungNoi`, `canMat`, `canVat`, `diQua`, `hoiUc`, `chuyenCanh`, `tay`). Tự báo lỗi lúc dựng khi hai người đứng chồng nhau hoặc mặt rơi ra ngoài vùng giữa khung. Bản thử `ThuKhuon` (cảnh 6–7): 62 nhịp, trung bình 3,4 giây, video `out/ld001/thu-khuon.mp4` (3 phút 33 giây).
- Còn bỏ ngỏ: ghế khi ngồi chỉ thấy lưng ghế sau thân; lúc ông Tần và quản gia cùng đi ra thì chồng lên nhau ở mép khung.

## Kết quả gói B (2026-12-08)

- Chương 1 (cảnh 1–4) dựng bằng bộ khuôn: `src/tap/ld001/phang/chuong-1.tsx`, danh sách cảnh `src/tap/ld001/phang/index.ts`; `src/tap/ld001/index.ts` đã trỏ sang bản nét phẳng (file cảnh cũ còn giữ để tham khảo). 96 nhịp, trung bình 3,1 giây, dài nhất 5,9 giây.
- Video `out/ld001/hoat-hinh-1-4.mp4` (5 phút 1 giây). Render bằng `render-canh.mjs` mất 4 phút 43 giây (22–41 khung/giây tùy cảnh).
- Thêm khi dựng: `liec` (liếc mắt), đồ lớn có `xoay`, `rung`, `sang`, `mo`; `dungNoi` đổi `gio`/`loc` theo nhịp; `VetMui` có `bien`, `mo`, `giua`; `TayTronCan` có `tuDuoi` (tay từ dưới lên, đồ lộ phía trên).
- Còn bỏ ngỏ: chưa có dáng ngồi trên yên xe và túi xách; cúi xuống nhặt đồ đang dùng ngồi xổm thay cho động tác cúi thật; kéo hơi bị giấy che khi cắt.
