# Kế hoạch âm thanh và hình cho series Tiếng Gõ Nửa Đêm

Lập ngày 2026-12-21, **chờ người dùng duyệt**. Chưa tải file âm thanh nào, chưa vẽ hình nào. Danh sách lấy từ kịch bản bản cuối của pa001–pa010. Muốn bỏ món nào thì gạch dòng đó.

## 1. Tóm tắt

| Phần | Đang có | Cần thêm cho mười tập |
|---|---|---|
| Hiệu ứng âm thanh | 67 tiếng | 54 tên mốc còn thiếu, gom lại thành **33 nhóm gốc**; thêm 2 tiếng đề xuất |
| Vai chung của series | chưa có bộ cố định | **9 vai** |
| Bối cảnh | 82 | **37 cảnh** (6 cảnh dùng chung, 31 cảnh riêng từng tập) |
| Đồ lớn | 68 (số ghi ngày 2026-12-12) | **14 món** |
| Đạo cụ cầm tay, cận cảnh | 221 (số ghi ngày 2026-12-12) | **64 món** |
| Phụ kiện mặc | xem `phu-dau.tsx`, `phu-than.tsx`, `ao-them.tsx` | **11 món** |
| Tư thế, thời tiết | 16 tư thế; chưa có tuyết | **3 tư thế và tuyết** |

Cách làm: xong trọn pa001 trước, rồi mới làm các tập sau theo mục 5.

## 2. Âm thanh

### Nguyên tắc

- Nguồn là Freesound, chỉ lấy file ghi giấy phép CC0 (dùng thương mại được, không phải ghi tên). Đã mở từng trang gốc của các file ở bảng dưới ngày 2026-12-21, tất cả ghi CC0. **Chưa nghe file nào**, chỉ chọn theo tên, lời mô tả và độ dài.
- Tải bản nghe thử mp3 như ba tập trước, giữ `goc.mp3`, ghi `sfx-giay-phep.md` cho từng tập.
- Mỗi nhóm có file A và phần lớn có file B dự phòng. Tải cả hai, cắt xong thì làm một trang nghe thử để người dùng chọn.
- Một thứ trong truyện chỉ có một file gốc cho cả series. Xa, gần, bí, vang là xử lý từ cùng file đó.

### Bốn tiếng phải làm đúng, vì truyện dựa vào chúng

1. **Chùm chìa khóa của chú Hứa.** Mọi tập dùng đúng một bản, để tập 10 nghe tiếng là nhận ra người. Từ tập 7 chương 3 chùm chìa đã bọc vải, nên sau mốc đó không phát bản lanh canh khi chú đi lại. Bản lanh canh ở tập 10 chương 7 là tiếng của đêm hai mươi hai năm trước.
2. **Hai nhát gõ rồi kéo lê.** Tập 1 chương 10 và tập 10 dùng cùng một bản. Bước chân của Bình An là một nặng một nhẹ, bước chân của mẹ là một bước một lê; hai tiếng phải khác hẳn nhau.
3. **Điệu huýt sáo.** Ba bản cùng một giai điệu: hai nốt, hai nốt cao hơn, ba nốt liền, một nốt ngân, một nốt cuối. Bản đúng thả nốt cuối xuống, bản sai hất nốt cuối lên.
4. **Tiếng gọi dê.** Bản của mẹ hay, bản của A Lựu vỡ giọng. Người nghe phải phân biệt được hai người gọi.

### Danh sách 33 nhóm

Số là mã file trên Freesound, mở bằng `https://freesound.org/s/<số>/`.

| # | Nhóm gốc | Mốc trong kịch bản | Tập | File A | File B | Cách xử lý |
|---|---|---|---|---|---|---|
| 1 | Búa đóng đinh | `bua-dong-dinh`, `bay-nhat-bua`, `bua-xa`, `bay-nhat-bua-trong` | 1 | 496267 | 707525 | Xếp sáu nhát chắc, nghỉ, một nhát nhẹ và lệch. Bản trong quan tài: thêm trầm, dội ngắn |
| 2 | Nắp chai | `nap-chai`, `nap-chai-qua-go`, `nap-chai-chay`, `nap-chai-trong` | 1 | 188226 | 591596 (đồng xu trong lọ) | Lắc ba cái, nghỉ, lắc tiếp. Bản qua gỗ lọc cao; bản cháy bỏ tiếng ngân |
| 3 | Chùm chìa khóa | `chum-chia-khoa`, `chia-khoa-chum`, `chia-khoa-xa`, `chia-khoa-gan` | 1, 5, 10 | 444267 | 574101 | Hai mốc đầu dùng chung một bản. Bản gần thêm tiếng đặt xuống bàn (394944) |
| 4 | Bước chân nặng nhẹ, kéo lê | `tieng-chan-tap-tenh`, `keo-le-chan` | 1, 10 | 221650 | 616305 | Tiếng bước thường cắt từ `chan-giay-da-gach` đang có |
| 5 | Hai nhát gõ cửa | `hai-nhat-go`, `hai-nhat-go-keo-le` | 1, 10 | cắt từ `go-cua-ba-tieng` đang có | 243786 | Nhát sau nhẹ hơn; bản dài nối thêm nhóm 4 |
| 6 | Điện thoại bàn | `dien-thoai-ban`, `dien-thoai-ban-reo` | 1, 8 | 332073 | 870608 | Cắt một hồi chuông |
| 7 | Kèn trống đám tang | `ken-dam-tang` | 1 | 453003 (đám tang ở Bangkok, có cả tiếng người) | 514114 (kèn suona, một đoạn nhạc vui) | Chọn đoạn có kèn trống, lọc như phát qua loa ti vi. **Nhóm khó chọn**, phải nghe mới biết dùng được không |
| 8 | Gõ ống sắt | `go-ong-bon-mot`, `go-ong-lien-hoi` | 2 | 530216 | 649246 | Bốn nhát xa, nghỉ, một nhát; rồi một nhát sát tai. Thêm vang trong lò |
| 9 | Quẹt diêm | `quet-diem` | 3, 4 | 423811 | 160485 | Cắt |
| 10 | Chuông xe đạp | `chuong-xe-dap`, `chuong-xe-dap-re` | 3, 7 | 78969 | 688055 | Tiếng rè ghép thêm 78971, cùng tác giả với file A |
| 11 | Mài dao | `da-mai-dao` | 3 | 759963 | 126488 | Đều tay, dừng giữa đường |
| 12 | Đổ thóc | `thoc-do-bao` | 3 | 199930 (đổ gạo vào xô) | 137243 (đổ hạt) | Lọc trầm như nghe qua vách |
| 13 | Đài hết pin | `dai-re` | 4 | 881759 | 203255 | Kéo chậm dần rồi tắt |
| 14 | Hát ru không lời | `hat-ru-khe` | 4 | 646179 | 816688 | Cắt sáu giây. Trước khi dùng phải nghe xem có phải giai điệu của bài có tác giả không |
| 15 | Thìa khuấy ca men | `thia-khuay-ca-men` | 4 | 628849 | 365505 | Giữ tiếng gọn và trong |
| 16 | Lá mía | `la-mia-xao-xac` | 4 | 613567 (đi trong ruộng ngô) | 483123 | Cắt hai giây |
| 17 | Pháo giao thừa | `phao-giao-thua` | 4 | 534908 | 140710 | Lọc cao như nghe trong phòng đóng kín |
| 18 | Mưa mái ngói | `mua-mai-ngoi`, `mua-rao-mai-ngoi` | 5, 9 | 698924 | 466241 | Hai mức to nhỏ |
| 19 | Lên dây cót ngược | `day-cot-nguoc` | 5 | 125320 | 545311 | Từng nấc một, chậm |
| 20 | Lật trang | `lat-trang` | 5 | 414555 | 397552 | Cắt một trang |
| 21 | Bấm băng | `bam-bang` | 5 | 572138 | 624637 | Cắt |
| 22 | Đồng hồ tích tắc | `dong-ho-tich-tac` | 5 | 458627 (đã có, CC BY 4.0, phải ghi công trong mô tả) | 42139 | Lặp |
| 23 | Bàn tính | `ban-tinh` | 6 | 461167 (bánh răng gỗ) | 489471 (hạt gỗ) | Không tìm được tiếng bàn tính thật có giấy phép CC0, phải ghép từ gỗ chạm nhau |
| 24 | Gọi dê | `goi-de-gan`, `goi-de-xa`, `goi-de-do`, `goi-de-yeu` | 6 | 787732 (lối gọi gia súc cổ của Thụy Điển) | **thu người thật** | Xem mục cần quyết |
| 25 | Chân trên tuyết | `buoc-chan-tuyet`, `buoc-chan-tuyet-nhe` | 6 | 450844 (nhiều người), 790539 (một người) | 613849 | Bản trẻ con: nhanh, nhẹ, cao hơn |
| 26 | Băng nứt | `bang-nut` | 6 | 342546 | 665084 | Cắt, thêm trầm |
| 27 | Huýt sáo | `huyt-sao-dung`, `huyt-sao-tap`, `huyt-sao-sai` | 7 | tự tạo bằng code | **thu người thật** | Giai điệu tự đặt, có hơi gió |
| 28 | Tàu hỏa | `tau-hoa-qua` | 7 | 187738 | 396983 | Từ xa tới, qua, nhỏ dần rồi hết |
| 29 | Cười qua kẽ răng | `cuoi-khe-rang` | 7 | 481816 | 790713 | Hai tiếng ngắn, một hơi hít |
| 30 | Kìm bấm vé | `kim-bam-ve` | 8 | 330269 (dập lỗ giấy) | 248034 | Một tiếng tách |
| 31 | Ngỗng rít | `ngong-rit` | 8 | 740196 | 805297 | Kéo gắt hơn |
| 32 | Trẻ khóc xa | `tre-khoc-xa` | 9 | 824913 (người lớn giả tiếng trẻ) | 763348 | Đẩy xa, chìm trong mưa |
| 33 | Vồ gỗ gõ then | `go-then-hai` | 9 | 535629 | 584941 | Hai nhát |

### Hai tiếng đề xuất thêm

Cả hai đã có trong lời kể tập 10 chương 7 nhưng chưa có mốc, và đều là chi tiết nhận ra người ngoài cửa.

- `chia-khoa-boc-vai`: tiếng lục cục của chùm chìa bọc vải, làm từ nhóm 3, không phải tải thêm.
- `giay-sat-dat`: tiếng giấy sột soạt sát khe cửa, file 727348.

### Kiểm tra trước khi coi là xong

- [ ] Nghe riêng từng tiếng, rồi nghe lại khi đã trộn với giọng kể.
- [ ] Mốc trong kịch bản đủ giây cho tiếng (ví dụ `bay-nhat-bua` có tám giây cho bảy nhát).
- [ ] Không tiếng nào là nền chạy dưới lời kể (`references/edit-yeu-cau.md`).

## 3. Hình

### Chín vai chung

Vẽ một lần, giữ cho cả mười tập. Chi tiết **in đậm** là kịch bản đã nói, phải vẽ đúng; phần còn lại là đề xuất.

| Mã dự kiến | Nhân vật | Hình | Các bản cần có |
|---|---|---|---|
| `dv-khuong-duc` | Khương Dực | **25 tuổi ở tập 1, 28 tuổi từ tập 7**, **gầy**. Đề xuất: mắt hiền hơn `dv-trung-uy-tre`, tóc hơi dài | Cảnh phục, áo thường ở phòng, áo khoác mùa đông, áo mưa, đội mũ xuống lò |
| `dv-nghiem-bach` | Sư phụ Nghiêm Bách | **Gần 60, tóc bạc, kính đeo hay tháo, bao diêm luôn trong tay** | Cảnh phục; cảnh phục đã tháo phù hiệu (tập 3); áo thợ thuyền; **sơ mi trắng cài đến cúc cổ** (tập 10); hai tay quấn băng (tập 2) |
| `dv-chu-hua` | Chú Hứa | **Ngoài 50, ống tay áo bọc vải xanh, chùm chìa bên hông, kính trễ xuống mũi khi dán hồ sơ**. Đề xuất: mặt tròn, mắt cười, người đậm | Chìa trần (tập 1–6); chìa bọc vải bông xanh (từ tập 7 chương 3); **áo len xám cũ** (tập 10) |
| `dv-ba-ngoai` | Bà ngoại | **Hơn 70, búi tóc gọn, ngón tay cong, mắt đục** | Áo ở nhà; **áo nhung xanh** (tập 9); **tóc xổ, chân đất** |
| `dv-khuong-tinh` | Mẹ, Khương Tĩnh | **31 tuổi, cao 1 mét 55, tóc cặp cao, áo len xanh khuỷu tay phải vá miếng màu khác, quần tối màu, giày vải** | Một bản; trước tập 10 chỉ vẽ từ sau lưng hoặc bàn tay |
| `dv-doi-truong-loi` | Đội trưởng Lôi | **Ngoài 40, mặt cau có**. Đề xuất: vai ngang, lông mày rậm | Cảnh phục; áo may ô; áo khoác mùa đông |
| `dv-anh-phung` | Anh Phùng | **To béo, nặng gần gấp rưỡi Dực** | Cảnh phục cởi cúc cổ; áo khoác mùa đông. Tập 1 anh là "anh trực ban" |
| `dv-chi-on` | Chị Ôn | **Gầy, hơn Dực chừng 10 tuổi, túi áo luôn có đồ ăn** | Áo blouse; áo khoác đi hiện trường. Tập 1 chị là "chị pháp y" |
| `dv-duc-sau-tuoi` | Dực lúc sáu tuổi | **Đeo chiếc chìa đồng nhỏ ở cổ** | Một bản, dùng ở tập 9, 10 |

Vai riêng từng tập (người bị hại, kẻ xấu, người làng) dùng kho 116 vai, chỉ đổi tóc, áo, màu ở `src/tap/<mã>/phang/vai-<mã>.ts`; bảng phân vai lập cùng `bang-canh.md` của từng tập.

### Phụ kiện mặc: 11 món

| # | Món | Tập |
|---|---|---|
| 1 | Áo bông khoác ngoài | 1, 2, 3, 4, 6 |
| 2 | Áo thọ gấm đen thêu vàng, có bản ống tay ngắn | 1 |
| 3 | Mũ sắt xuống lò có đèn | 2 |
| 4 | Mũ lông trùm tai | 6 |
| 5 | Mũ người đưa thư | 7 |
| 6 | Bút chì cài búi tóc | 5 |
| 7 | Khăn len quấn che nửa mặt | 4 |
| 8 | Ống tay áo bọc vải xanh | cả series |
| 9 | Băng trắng quấn hai bàn tay | 2 |
| 10 | Còng tay đeo trên hai cổ tay | 1, 2, 4, 6, 7, 10 |
| 11 | Găng tay | 4, 6, 8, 10 |

### Bối cảnh: 37 cảnh mới

| # | Mã dự kiến | Cảnh | Tập |
|---|---|---|---|
| 1 | `phong-tap-the` | Phòng Dực: cửa có then treo nắp chai, khe sáng dưới cửa, bàn, giường | cả series |
| 2 | `kho-luu-tru` | Kho của chú Hứa: kệ giấy tới trần, bàn đèn, bếp dầu, hòm gỗ đựng trà | cả series |
| 3 | `hanh-lang-don` | Hành lang đồn: ghế băng, phòng trực, máy điện thoại bàn | cả series |
| 4 | `phong-hoi-cung` | Bàn, hai ghế, quạt trần; dùng lại làm phòng gặp ở trại giam | 1, 3, 4 |
| 5 | `nha-ba-ngoai` | Trong nhà bà ban đêm: đèn dầu, cửa hai then, cửa sổ chấn song | 5, 9, 10 |
| 6 | `trong-xe-canh-sat` | Trong xe: hai ghế trước, hàng ghế sau, kính chắn gió | 4, 6, 10 |
| 7 | `xuong-moc` | Xưởng quan tài: quan tài trên hai con ngựa gỗ, áo thọ treo hàng, móc mũ đỏ | 1 |
| 8 | `trong-quan-tai` | Nhìn từ trong quan ra: tối, khe nắp hắt viền sáng | 1 |
| 9 | `san-hoa-tang` | Sân sau nhà hỏa táng: thùng tôn, luống cúc vàng | 1 |
| 10 | `tiem-anh` | Tiệm ảnh có ti vi: ảnh cưới bên trái, ảnh thờ bên phải | 1 |
| 11 | `mieng-lo-than` | Miệng lò lưng núi tuyết, hai thanh ray | 2 |
| 12 | `duong-lo` | Trong lò: ống sắt gỉ dọc vách, ngách tối, chỉ sáng quanh đèn mũ | 2 |
| 13 | `cong-trai-giam` | Cổng trại, cây hòe | 3 |
| 14 | `hien-kho-thoc` | Hiên kho thóc đêm mưa | 3 |
| 15 | `phong-tam-giuong` | Phòng ký túc tám giường, bàn gấp, bát thủy tiên trên bậu cửa | 4 |
| 16 | `san-xuong-may` | Sân xưởng, dãy chậu quất | 4 |
| 17 | `phong-tho-rang` | Nhà ông thợ răng ở bến phà | 4 |
| 18 | `ruong-mia` | Ruộng mía đêm, mấy chục ngọn đèn pin | 4 |
| 19 | `lo-duong` | Lò nấu đường: dãy chảo gang, đống bã mía bốc hơi | 4 |
| 20 | `nha-manh-tu-ngon` | Giàn hoa giấy, bức chữ treo sau lưng, bàn trà | 5 |
| 21 | `nha-tro-vong-giang` | Đầu cầu thang gỗ tầng hai, đồng hồ quả lắc, cửa phòng số ba | 5 |
| 22 | `thu-vien` | Tủ kính giữa gian, chân dung nhà văn | 5 |
| 23 | `ben-can` | Bến sông cạn, đò nằm bùn, tông màu riêng cho đoạn truyện trong truyện | 5 |
| 24 | `nha-ba-ta` | Nhà bà mai: tường ảnh cưới, giá sổ bìa xanh | 6 |
| 25 | `nha-ban-hong` | Hồng khô treo xà, lò than | 6 |
| 26 | `nha-ep-dau` | Ổ rơm, cửa sổ bịt ván, tuyết trên nóc tan | 6 |
| 27 | `suoi-bang` | Suối đóng băng, cầu gỗ, chòi gác rừng | 6 |
| 28 | `bep-con-en` | Bếp bà Nga: lỗ con én trên cửa, vệt nắng hình én trên nền | 7 |
| 29 | `buu-dien` | Bảng thông báo ngoài cổng, dãy xe đạp | 7 |
| 30 | `toa-tau` | Trong toa tàu; dùng lại làm kho cảnh sát đường sắt | 7 |
| 31 | `xuong-go` | Xưởng gỗ sát sông, có bản bày tiệc | 7 |
| 32 | `bai-thuyen-ha-khe` | Bãi thuyền và hiên nhà sư phụ | 7, 10 |
| 33 | `trong-xe-buyt-sau` | Trong xe buýt đêm nhìn về băng cuối | 8 |
| 34 | `trong-xe-buyt-truoc` | Cùng xe, nhìn lên người lái, cửa xe, dây chuông | 8 |
| 35 | `ben-xuong-su` | Bến Xưởng Sứ: cột nghiêng, mái sập, vũng nước đất trắng | 8 |
| 36 | `mieng-ho` | Hố cạnh lò gạch dưới bốn bóng đèn | 9 |
| 37 | `day-ho` | Từ đáy hố nhìn lên ô cửa sổ chấn song | 9 |

Dùng lại cảnh có sẵn: `don-cong-an`, `hanh-lang-chung-cu`, `nha-que`, `san-nha-que`, `nha-xac`, `benh-vien`, `dam-tang`, `gian-tho`, `nghia-dia`, `bai-tha-ma`, `gieng`, `ben-xe`, `ben-song`, `tren-do`, `duong-deo`, `de-song`, `gam-cau`, `ban-lang-vung-cao`, `nha-tho-ho`, `quoc-lo-dem`, `lo-gach-bo-hoang`, `kho`, `van-phong`, `phong-tro`. Cảnh ngoài trời của tập 2 và tập 6 cần thêm tuyết.

### Đồ lớn: 14 món

| # | Món | Tập |
|---|---|---|
| 1 | Cửa có then, khe sáng dưới cửa: bản liền một dải, bản đứt làm ba khúc vì hai bóng chân, bản then nằm phía ngoài | cả series |
| 2 | Xe cảnh sát nhìn từ ngoài | 2, 4, 6, 10 |
| 3 | Hộp gỗ dài số mười một | 6, 10 |
| 4 | Xe hòm đen đuôi dài | 1 |
| 5 | Quan tài mở nắp, bảy lỗ đinh | 1, 6 |
| 6 | Xe tải than | 2 |
| 7 | Thuyền úp trên bãi | 2, 7, 10 |
| 8 | Ghế mài dao, có mặt trên và mặt dưới khắc chữ | 3 |
| 9 | Chậu quất | 4 |
| 10 | Xe trượt có con la kéo | 6 |
| 11 | Đàn dê | 6 |
| 12 | Xe buýt nhìn từ ngoài | 8 |
| 13 | Xuồng máy | 9 |
| 14 | Gà trống | 9 |

### Đạo cụ: 64 món

Món ghi **(mm)** là manh mối, hình sai thì mâu thuẫn với truyện.

| # | Món | Tập |
|---|---|---|
| 1 | Nắp chai vàng in con hạc, treo trên then **(mm)** | cả series |
| 2 | Chùm chìa khóa trần **(mm)** | 1–6 |
| 3 | Chùm chìa bọc vải bông xanh **(mm)** | 7–10 |
| 4 | Phong bì ghi "Lâm Khê" **(mm)** | 2, 3, 7 |
| 5 | Tờ phiếu trình báo người mất tích, nhiều chỗ gạch **(mm)** | 1, 10 |
| 6 | Xâu nắp chai, bản mới và bản cháy **(mm)** | 1 |
| 7 | Bảy đinh quan cong vì lửa **(mm)** | 1 |
| 8 | Nẹp xương khắc số **(mm)** | 1 |
| 9 | Sổ vẽ hình của ông thợ mộc **(mm)** | 1 |
| 10 | Bốn hình vẽ bút chì **(mm)** | 1 |
| 11 | Hộp gỗ ghép mộng, nắp khắc ba mươi tư vòng tròn | 1 |
| 12 | Giấy xác nhận thi thể vô chủ, chữ "vô chủ" có nét hất cuối **(mm)** | 1, 9, 10 |
| 13 | Mũ len đỏ cầm tay **(mm)** | 1 |
| 14 | Gói trứng bọc báo | 2 |
| 15 | Thẻ tre nung hình con cá **(mm)** | 2 |
| 16 | Túi vải buộc chỉ đen và bốn món bên trong | 2 |
| 17 | Bảng đen ghi nợ | 2 |
| 18 | Hai biên lai có dấu tay **(mm)** | 2 |
| 19 | Đôi ủng cao su nhỏ | 2 |
| 20 | Đá mài | 3 |
| 21 | Bó phong bì buộc dây rơm **(mm)** | 3 |
| 22 | Sổ phát thóc có chỗ gạch **(mm)** | 3 |
| 23 | Cần câu bọc giấy đỏ | 3 |
| 24 | Bằng khen lồng kính | 3 |
| 25 | Ca men hoa mẫu đơn và chiếc thìa **(mm)** | 4 |
| 26 | Tám bát chè: bảy bát có thìa, một bát không **(mm)** | 4 |
| 27 | Cặp trẻ con may bằng vải vụn **(mm)** | 4 |
| 28 | Ảnh chụp tám cô | 4 |
| 29 | Tờ thông báo số mười bảy, ảnh cắt còn bốn ngón tay; có bản gấp thuyền giấy **(mm)** | 4 |
| 30 | Bát thủy tiên | 4 |
| 31 | Chìa đồng cánh bướm **(mm)** | 5 |
| 32 | Trang biên bản của mẹ, gạch đúng một nét **(mm)** | 5 |
| 33 | Năm tờ giấy cuộn trong gáy sách **(mm)** | 5 |
| 34 | Bản in thử lẫn mười một tờ mực tím **(mm)** | 5 |
| 35 | Bút chì đỏ | 5 |
| 36 | Ô tô sắt sơn đỏ, mất một bánh | 5 |
| 37 | Ảnh Điền Đại Đồng răng khểnh | 5 |
| 38 | Hũ sành quấn khăn len | 6 |
| 39 | Giày vải lót lông dê, chiếc phải và chiếc trái **(mm)** | 6 |
| 40 | Sổ bìa xanh **(mm)** | 6 |
| 41 | Bàn tính gỗ | 6 |
| 42 | Xâu hồng khô và mười hạt hồng **(mm)** | 6 |
| 43 | Hai chữ "Ninh Nhụy" khắc bằng răng lược **(mm)** | 6 |
| 44 | Thùng thiếc đựng thư | 7 |
| 45 | Lá thư mực xanh | 7 |
| 46 | Ba chữ ký "Minh" **(mm)** | 7 |
| 47 | Con én đồng **(mm)** | 7 |
| 48 | Phiếu lưu thẻ có ảnh dán đè **(mm)** | 7 |
| 49 | Hộp mười chín lá thư trẻ con **(mm)** | 7 |
| 50 | Tờ mười vé, lỗ bấm khuyết một bên **(mm)** | 8 |
| 51 | Kìm bấm vé mẻ một góc **(mm)** | 8 |
| 52 | Túi vải bạt to của trưởng bến | 8 |
| 53 | Lồng tre có con ngỗng | 8 |
| 54 | Sổ hành trình **(mm)** | 8 |
| 55 | Bóng đèn hàng ghế thứ tư có vệt ngón tay **(mm)** | 8 |
| 56 | Khúc khung cửa ba vạch khắc **(mm)** | 9 |
| 57 | Chày giã gạo làm then **(mm)** | 9 |
| 58 | Hộp thuốc lá sắt dẹt **(mm)** | 9 |
| 59 | Tay nải vải nâu **(mm)** | 9 |
| 60 | Tờ khai bà tự viết tên | 9 |
| 61 | Tờ danh sách của mẹ **(mm)** | 10 |
| 62 | Hai bản báo cáo: bản gốc có chỗ gạch, bản sạch **(mm)** | 10 |
| 63 | Trang bảy mươi hai **(mm)** | 10 |
| 64 | Chìa đồng nhỏ của mẹ **(mm)** | 9, 10 |

### Tư thế và thời tiết

- **Ba tư thế mới**: đạp xe (tập 3, 7, 8), cõng người (tập 6, 9), cúi nhặt và cúi sát khe cửa (cả series). Kho code đã ghi chưa có dáng ngồi yên xe và cúi thật.
- **Tuyết**: tuyết rơi và lớp phủ trắng trên nền cho cảnh ngoài trời. Tập 2 và tập 6 không dựng được nếu thiếu.

### Hình không được lộ trước truyện

- **Chú Hứa** vẽ hiền ở mọi tập trước tập 10 chương 7: không ánh sáng tối trên mặt, không cận mắt, không nhạc hay nhịp căng khi chú vào cảnh.
- **Người ngoài cửa** không vẽ người, chỉ vẽ cánh cửa, vệt sáng và bóng chân, cho tới khi lời kể gọi được tên.
- **Khe cửa** ở tập 1 chương 10 và tập 10 dùng đúng một khung hình.
- **Mẹ** không lộ mặt trước tập 10.
- **Ông chủ xưởng gỗ** (tập 7) phải cao lớn. Trác Minh thật thấp hơn bà Nga nửa cái đầu; người tinh ý sẽ thấy, nhưng hình không nhấn vào.
- **Xe buýt** (tập 8): đèn hàng bốn hỏng, ngỗng ngồi hàng đầu, không vẽ người thứ mười.
- **Bà cụ Giản** (tập 9) không vẽ mặt, vì mỗi người làng tả một kiểu.

## 4. Cần người dùng quyết

| # | Câu hỏi | Gợi ý mặc định | Lý do |
|---|---|---|---|
| 1 | Tải âm thanh cho tập 1 trước hay cả series? | Tập 1 trước | Tập 1 cần mười ba tiếng, trong đó chùm chìa, hai nhát gõ và bước kéo lê dùng lại ở tập 10. Nghe được gu rồi tải tiếp thì đỡ phải thay. Đợt này là 14 file mp3 trên Freesound, khoảng 6 MB (ước theo độ dài, mức 128 kbps) |
| 2 | Huýt sáo và gọi dê: tạo bằng máy hay thu người thật? | Huýt sáo tạo bằng code; gọi dê nên thu người thật | Huýt sáo cần đúng nốt, máy làm được. Tiếng gọi dê cần giọng người và hai người khác nhau; file tải được chỉ có một giọng |
| 3 | Thêm `chia-khoa-boc-vai` và `giay-sat-dat` vào tập 10 chương 7? | Có | Là hai chi tiết nhận ra người ngoài cửa |
| 4 | Chú Hứa: mặt tròn, mắt cười, người đậm? | Đồng ý | Kịch bản không tả mặt, nên phải chốt một lần cho cả series |

## 5. Thứ tự làm

| Đợt | Âm thanh | Hình | Dừng để duyệt |
|---|---|---|---|
| 1 | Nhóm 1–7 | Bảng chín vai chung; mẫu hai cảnh `phong-tap-the` và `kho-luu-tru` | Nghe thử bảy nhóm; xem bảng vai và hai cảnh mẫu |
| 2 | | Phần còn lại của tập 1: cảnh 3, 4, 7–10; đồ lớn 1, 4, 5; đạo cụ 1, 2, 5–13; phụ kiện 1, 2, 8, 10; tư thế cúi | Bảng duyệt, rồi chương 1 dựng xong (cần giọng đọc) |
| 3 | Nhóm 8–17 | Tuyết, tư thế đạp xe, đồ của tập 2, 3, 4 | Bảng duyệt từng tập |
| 4 | Nhóm 18–29 | Tư thế cõng, đồ của tập 5, 6, 7 | Bảng duyệt từng tập |
| 5 | Nhóm 30–33 và hai tiếng đề xuất | Đồ của tập 8, 9, 10 | Bảng duyệt từng tập |

- Tiến độ 2026-12-21: đợt 1 đã duyệt. Đợt 2 đã vẽ xong phần hình, người dùng đã duyệt; dáng cúi dùng `khom`, `bo` và tham số `cui` có sẵn, áo bông dùng kiểu `aoPhao` có sẵn nên không vẽ thêm.
- Mỗi lô 10–20 món, có ảnh bảng duyệt, theo `art/kho-code.md` mục 6.
- Đồ dùng chung vào kho chung `src/hoat-hinh/phang/`; đồ chỉ một tập dùng thì để ở `src/tap/<mã>/phang/`.
- Trước khi vẽ đợt nào thì lập `bang-canh.md` cho tập đó, để bỏ món không thật sự lên hình.

## 6. Điểm còn bỏ ngỏ

- Chưa nghe file nào nên chưa biết chất lượng. Nhóm 7 (kèn đám tang) và nhóm 23 (bàn tính) dễ phải đổi nhất.
- Giọng đọc nam do người dùng tự chọn. Âm thanh và hình làm trước được, riêng dựng chương 1 phải chờ giọng.
- Số vai riêng từng tập chưa đếm, sẽ rõ khi lập `bang-canh.md`.
