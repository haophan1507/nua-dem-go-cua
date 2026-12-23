# Kho hình vẽ bằng code

Nhân vật, bối cảnh, đạo cụ và ảnh bìa đều vẽ bằng code SVG, không dùng ảnh (chốt 2026-12-12). Chuẩn nét và cử động: `references/edit-yeu-cau.md`. Sổ vai: `art/doan-dien-vien.md`.

## 1. Kho hiện có

| Loại | Số lượng (2026-12-12) | Ở đâu | Bảng duyệt |
|---|---|---|---|
| Vai | 116 vai, 26 vai gốc và ba nhóm thêm `tre`, `lon`, `nghe-ma` | `src/hoat-hinh/phang/vai.ts`, `vai-them/` | `BangDoanPhang` (tham số `nhom`: `cu`, `tre`, `lon`, `nghe-ma`, `tat-ca`) |
| Kiểu tóc, mũ, râu, phụ kiện đầu | 40, 20, 8, 12 | `toc.tsx`, `toc-co-so.tsx`, `toc-them.tsx`, `mu.tsx`, `rau-them.tsx`, `phu-dau.tsx` | `BangToc` |
| Kiểu áo, phụ kiện thân | 30, 10 | `ao.tsx`, `ao-them.tsx`, `phu-than.tsx` | `BangAo` |
| Tư thế | 16 | `ao.tsx`, `tu-the.tsx`, `NguoiPhang.tsx` | `BangTuThePhang` |
| Biểu cảm | 26 | bảng `BC` trong `bieu-cam.tsx` | `BangBieuCam` |
| Bối cảnh | 82 | `canh/bo/*.tsx`, ghép từ khối trong `canh/khoi/` | `BangCanh` (mỗi cảnh ở bốn giờ) |
| Đạo cụ cầm tay | 221 | `dao-cu.tsx`, `kho-do/*.tsx` | `BangDaoCu` |
| Đồ lớn (xe, giường, quan tài, bàn thờ, kiệu) | 68 | `canh/khoi/do-lon.tsx`, `do-lon-2.tsx` | `BangDoLon` (lọc theo `nhom`, `ten`) |
| Bìa | một component mỗi tập | `src/tap/bia-code.tsx` | `npx remotion still src/index.ts Thumbnail` |

Series Tiếng Gõ Nửa Đêm (2026-12-21, chưa cộng vào số ở bảng): vai, đạo cụ, đồ lớn đều ở nhóm `pha-an`; cảnh ở `canh/bo/pha-an.tsx`, khối ở `canh/khoi/pha-an.tsx`, vật chứng ở `kho-do/pha-an.tsx`; đồ nhỏ và đồ lớn vẽ theo bảng cảnh pa001 ở nhóm `pha-an-2` (`kho-do/pha-an-2.tsx`, `canh/khoi/pha-an-2.tsx`, có `KhungTiVi` phủ khung ti vi nhiễu và đồng hồ quay phim lên cả cảnh); cảnh bổ sung ở `canh/bo/pha-an-2.tsx`, đồ nhóm `pha-an-3`; phòng làm việc của đồn trong series dùng `don-khong-co`; vai riêng tập 1 ở nhóm `pa001`.

Mọi đường dẫn ở bảng tính từ `src/hoat-hinh/phang/`, trừ dòng bìa. Xem một bảng: `npx remotion still src/index.ts BangCanh .tmp/bang-canh.png --props='{"ma":"tiem-hang-ma"}'`. Thử bối cảnh trong khung thật: `npx remotion still src/index.ts ThuNenCode`.

## 2. Thêm vai

- Một vai là một khai báo `VaiPhang` (kiểu ở đầu `vai.ts`: màu da, kiểu tóc, mũ, râu, áo, quần, giày, dáng `cao`, `rong`, `gu`, `tuoi`). Khung người chung `NguoiPhang.tsx` vẽ mọi vai theo cùng tỉ lệ, tư thế và biểu cảm là tham số, không vẽ riêng từng cảnh.
- Mã `dv-<mô tả ngắn>`. Vai dùng chung nhiều truyện: thêm vào file nhóm trong `vai-them/`; trùng mã thì `vai.ts` báo lỗi lúc nạp.
- Vai riêng của một truyện (biến thể già đi, đổi áo): khai ở `src/tap/<mã>/phang/vai-<mã>.ts` bằng cách chép từ vai gốc (`DOAN['ld001-co-ha'] = {...DOAN['dv-phu-nu-trung-nien-gia'], ...}`) rồi nạp file đó ở `index.ts` của tập. Mã riêng bắt đầu bằng mã tập.
- Hồn ma: prop `ma` từ 0 đến 1 của `NguoiPhang` (da xám xanh, mờ, chân tan thành tro, viền sáng lạnh), dùng cho mọi vai.
- Mặt trơn: prop `tron` từ 0 đến 1 (mặt nhẵn không mắt mũi miệng, thêm 2026-12-12 cho ld002). Vệt trắng thái dương: prop `vet` từ 0 đến 1 (thêm 2026-12-14). Cả hai nhận mốc theo thời gian trong nhịp (`tron: [[0, 0], [2, 1]]`), mặc định 0.
- Quay lưng: prop `lung` (thêm 2026-12-17 cho ld003): không mặt, thấy tóc sau và lưng áo trơn; trong khuôn nhịp đặt `lung: true` ở dàn người. `tayT` là tay trái thật của nhân vật.
- Ngồi ghế: dùng `tu: 'ghe'` với y = sàn - 96 và đặt `GheTua` (trong `do-ld003.tsx`) ở cùng x, y = sàn. Không dùng `tu: 'ngoi'` khi không có đồ che chân, vì chân trông như dị tật (người dùng góp ý 2026-12-17).
- Vui: biểu cảm `vui` (cười khép miệng), tai nghe: phụ kiện đầu `taiNghe` (cùng ngày). Không dùng `haHoc` cho cảnh vui, vì trông như hoảng sợ.
- Nền và đồ riêng của ld003 (nhà ống, buồng, kho, quán phở đồ chơi, khung nóc tủ, cận tay nắm cửa): `src/tap/ld003/phang/nen-ld003.tsx`, `do-ld003.tsx`.
- Biểu cảm `rungRung` (thêm 2026-12-19): xúc động, bất ngờ, mắt long lanh ngấn nước mà chưa khóc. Mắt đục một bên: `matDuc: -1 | 1` trong vai.
- Cười lộ răng (vẽ lại 2026-12-19, người dùng duyệt): miệng lưỡi liềm, răng một dải trắng không kẻ sọc. `cuoiTuoi`: mắt cong vòm, má hồng, miệng vừa, dùng cho cười vui. `cuoiToe`: như trên, miệng rộng hơn (bà Bạch ld002). `cuoiGan`: mắt mở trừng, miệng ngoác, chỉ dùng cho cười rợn.
- Liệt nửa mặt (2026-12-23, ld008, đã duyệt qua chương 1): `liet`, `lietKhoc`, một bên mép xệ xuống, nói thì miệng lệch. `lietCuoi` (chờ duyệt): cười, một bên mép kéo lên.
- Người tan chảy (thêm 2026-12-19): `tan: [đầu, cuối, nâng]` trong chi tiết người, thân chìm và sẫm thành bùn đen. Nhịp sau đặt `doi: {<người>: {an: true}}`. `nâng` là số px đưa vũng bùn lên khi mạn đò che chân (ld002: 62).
- Biểu cảm `dai` (thêm 2026-12-17 cho ld003): mắt mở to, dại, không chớp. Dùng cho người bị dẫn vào quán.
- Biểu cảm sợ (thêm 2026-12-17): `hoangSo` (mắt trợn, miệng méo run, trán tái, mồ hôi lạnh) cho lúc rợn; `kinhHai` (mắt trắng to, miệng há hết cỡ) cho cao trào. `lo` và `so` giữ cho mức nhẹ.
- Đũa gắp: đầu đũa dừng ở mặt nước dùng trong lòng bát, không vắt qua thành bát; cẳng tay khuất sau mặt quầy hoặc có khuỷu rõ.
- Cánh tay vẽ riêng (cầm đũa, bưng bát) thì ẩn tay gốc bằng `anTay: {P: true}` trong chi tiết người, nếu không sẽ thành ba cánh tay.
- Tay đưa lên mặt (lau mồ hôi, lau miệng, vã nước): dùng `tayMat: {P: [[giây, 0..1], ...]}`, tay gập khuỷu áp má. Không giơ `tayP` quá 110 độ để giả động tác này.
- Đồ treo tường (lịch, tranh) khai `tuong: true` để đi cùng lớp nền; nếu không, máy phóng là đồ trượt khỏi tường.
- Nhịp có bát, bóng vẽ riêng theo từng người thì thêm `giuNguoi: true` cho `dungNoi`, vì khuôn tự ẩn người sát mép khung.
- Quán phở thật của ld003: nền `nen-quan.tsx`; quầy, bát phở, người đứng bếp (mũ kéo thấp, tóc mái che mắt, chỉ lộ mũi miệng; không làm nhòe mặt), khách ăn, cái bóng, khung chia đôi tay trái tay phải ở `do-quan.tsx`; chăn trùm, tóc ướt, ba bát đặt xuống ở `do-chuong-4.tsx`; hai dàn quán `quanA` (nhìn từ ngưỡng cửa), `quanB` (nhìn từ sau quầy) và `doiDan` ở `chung.tsx`.
- Bộ phận mới (tóc, áo, phụ kiện) thêm vào file bộ phận rồi gọi bằng tên trong `VaiPhang`. Sau khi thêm, vai cũ **không được đổi hình**: so bảng duyệt trước và sau.
- Tên vai trong truyện chỉ là nhãn; phân vai ở `outline.md`, cập nhật sổ vai.

- Lối viết gọn của ld003 (chương 5–10): `src/tap/ld003/phang/gon.tsx` có `D` (đứng nói), `M` (cận mặt), `C` (cận vật), `H` (hồi ức), `E` (đổi dàn); đồ của các chương sau ở `do-sau.tsx`. Tập mới muốn dùng thì chép `gon.tsx` sang và đổi dàn.
- Vai tóc bím to che mất tay: ẩn tay gốc bằng `anTay`, vẽ tay ở lớp trước (mẫu `tayBe` trong `chuong-10.tsx`).

## 3. Thêm bối cảnh

- Bối cảnh là danh sách khối chia ba lớp: `Sau` (tường, sàn, đồ phía sau người), `Quang` (quầng sáng, giữa nền và người), `Truoc` (đồ đứng trước người, chỉ ở mép trái, phải để không che mặt). Kiểu `BoiCanh` ở `canh/kieu.ts`, có `san` (y của mặt đất) và `diem` (điểm đặt sẵn như cửa, ghế, bàn).
- Mã kebab-case, không tiền tố `nen-`. Thêm vào file nhóm trong `canh/bo/` (`tiem-hang-ma` ở `canh/ds-canh.tsx` là mẫu), file nhóm đã được nạp vào `BOI_CANH`.
- Khối dùng chung ở `canh/khoi/` (nhà, tâm linh, đèn, ngoài trời, làng, phố, nội thất, thiên nhiên). Khối chỉ lấy màu từ bảng màu `canh/mau.tsx`, nên ngày, chiều, đêm, đêm trăng, mưa, sương chỉ đổi bảng màu, không vẽ lại.
- Nét viền nền mảnh hơn nhân vật (3 so với 5), màu nhạt hơn để nhân vật nổi lên. Người đứng ở y 1030, `s` 1,2 (cao khoảng 516 px), đường chân trời khoảng y 600–760.

## 4. Thêm đạo cụ

- **Cầm tay, mặc, đặt sát người**: một `MonDo` (`kho-do/kieu.ts`: `C`, `nhan`, `khung`, `nhom`) trong file nhóm ở `kho-do/`, rồi nạp ở `kho-do/index.ts`. Gốc ở điểm cầm, cỡ người lớn `s` = 1, viền đậm cùng màu viền nhân vật, màu phẳng, không vân, không đổ bóng. Gọi bằng tên trong `cam` của người: `cam: {T: 'toCatHangMa', P: 'keo'}`.
- **Đồ lớn**: component trong `canh/khoi/do-lon*.tsx`, gốc ở giữa đáy, nét và bảng màu của bối cảnh. Đặt trong dàn cảnh bằng `vat: {kieu: {do: 'kieuHoa', x, y, cao}}`. Đồ lớn dùng được cả làm đồ cầm lẫn khối bối cảnh.
- Bàn tay mọi nhân vật là hình tròn; đồ cầm nằm trong lòng tay (`edit-yeu-cau.md` mục Nét phẳng).
- Đạo cụ nhỏ phải đọc được ở cỡ thật: render một khung thật rồi kiểm, bảng duyệt phóng to dễ đánh lừa.

## 5. Dựng một tập bằng khuôn nhịp

Cảnh là một địa điểm liền khung, nhịp là một thay đổi trong cảnh (3–6 giây), mỗi nhịp neo vào một câu kể. Nhịp chọn một **khuôn** (`khuon.tsx`) và truyền tham số; bộ chạy `nhip.tsx` tìm mốc từng nhịp, tự nối trạng thái giữa các nhịp (ai đã đi tới đâu, đang cầm gì, mặt hướng đâu).

| Khuôn | Dùng cho |
|---|---|
| `dungNoi` | Một hai người trong khung; ai nói thì mấp máy miệng, người kia nhìn sang. Cũng dùng cho đi (`diQua`) và đổi địa điểm (`chuyenCanh`) |
| `canMat` | Cận mặt khi lời kể đổi cảm xúc (sợ, khóc, sững) |
| `canVat` | Cận bàn tay, đồ vật, tờ giấy có chữ viết bằng code |
| `hoiUc` | Bong bóng hồi ức hoặc cả khung nhuộm nâu cũ |
| `tay` | Nhịp khó: component tự viết, vẫn dùng `Khung` để có nền, người, máy quay |

Cách viết (mẫu: `src/tap/ld001/phang/chuong-1.tsx`):
1. Mỗi cảnh có một dàn cảnh `DanCanh` (nền, giờ, mặt đất `y`, cỡ người `s`, danh sách `nguoi` và `vat` đặt sẵn) và một mảng `Nhip[]`. Cảnh xuất thành `<CanhNhip dan={...} nhip={...} />`.
2. Nhịp ghi `neo` là mấy chữ đầu câu kể (thêm `#2` nếu câu lặp), `lech` là giây lệch, `ten` là tên nhịp. Mọi thời điểm trong nhịp ghi bằng neo câu hoặc giây kể từ đầu nhịp, không ghi số khung; đổi giọng thì chạy lại `moc-cau`, nhịp tự khớp.
3. `doi` đổi trạng thái ở đầu nhịp và kéo sang nhịp sau; `nguoi` chỉnh từng người (biểu cảm `bieu`, hướng nhìn `nhin`, miệng `noi`, tay `tayT` và `tayP`, đi `di`, cầm `cam`, run, giật mình); `them` gắn hiệu ứng (chữ tiếng động, quầng đèn, tro, vệt mùi); `cang` cho cảnh căng (máy đẩy nhanh hơn).
4. Khai danh sách cảnh ở `src/tap/<mã>/phang/index.ts` (`{id, ten, neo, C}`, neo là câu mở cảnh), nạp vào `src/tap/index.ts`.
   - **Ánh sáng** (quy tắc: `edit-yeu-cau.md` mục Ánh sáng; code: `anh-sang.tsx`): khai một lần ở dàn cảnh, lấy từ bảng `SANG` (`trang`, `denVang`, `denBan`, `denTuyp`, `kheCua`, `sauLung`, `nuocToi`). Đèn ở một chỗ rõ thì ghi `anhSang: {...SANG.denBan, nguon: [x, y]}`, tọa độ lấy từ `QuangSang` của nền, mỗi người tự sáng ở phía quay về đèn. Đổi hướng: `huong`. Riêng một người: `anhSang` trong `nguoi` (`null` là không ăn theo). Riêng một nhịp: `anhSang` ở nhịp. Người vẽ thẳng bằng `<NguoiPhang>` trong `canVat` cũng ăn theo.
   - Đồ lớn và cận bàn tay chưa ăn theo ánh sáng; đồ cầm thì có, nên đèn hay nến cầm tay bị sẫm theo người. Cần thì gắn thêm quầng `den` trong `them`.
5. Khuôn tự báo lỗi lúc dựng khi hai người đứng chồng nhau hoặc mặt rơi ra ngoài vùng 25–60% chiều cao khung. Thiếu khuôn hoặc đạo cụ thì ghi lại, không sửa file chung giữa chừng một chương.
6. Soát: `node scripts/xem-nhip.mjs <mã> <cảnh> [--thong-ke]` render một ảnh tĩnh giữa mỗi nhịp và ghép bảng (mỗi cảnh mở bằng dòng `// @@canh N`, mỗi nhịp viết dạng `neo: '...', ten: '...'`). Hướng nhìn, đồ trên tay, ai nói thì người đó mấp máy, nhịp không quá 6 giây trừ khi có chuyển động liên tục.
7. Render: `node scripts/render-canh.mjs <mã> [--canh=1-7]` render từng cảnh ra `out/<mã>/canh/` (GPU `angle`, khoảng 30 khung/giây), ffmpeg nối và ghép audio. Không render cả tập trong một lần chạy Remotion.

## 6. Quy trình thêm hàng loạt

- Làm theo lô 10–20 món. Mỗi lô một bảng duyệt; render bảng ra ảnh và soát bằng mắt trước khi báo xong (không khối lơ lửng, không lệch sàn, đúng cỡ so với bàn tay).
- Giao cho subagent theo nhóm file riêng để không ghi đè nhau; người điều phối soát lại ảnh bảng duyệt.
- Phong cách mới hoặc bối cảnh khác hẳn: làm một mẫu và để người dùng duyệt trước khi làm cả lô.

## 7. Còn yếu

- Chòi canh đê và bếp rơm còn giống nhà tranh, đống rơm; đỉnh thác nước phẳng.
- Ghế khi ngồi chỉ thấy lưng ghế sau thân; chưa có dáng ngồi trên yên xe; cúi nhặt đồ đang dùng ngồi xổm thay cho động tác cúi thật.
- Hai người đi ra cùng lúc ở mép khung thì chồng lên nhau.
