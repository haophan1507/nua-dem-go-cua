# ld008: Bốn đám giỗ

<!-- Mẫu hồ sơ tập. Chép thành episodes/<thể-loại>/<mã>-slug/tap.md khi mở tập mới.
     Ô trống = chưa quyết. Ghi "gợi ý: ..." khi đã đề xuất nhưng chưa chốt. -->

- **Truyện nguồn**: ld008, stories/linh-di/ld008-bon-dam-gio.md
- **Bước hiện tại**: 6 (đã render xong YouTube và TikTok; TikTok chưa đăng)
- **Cập nhật**: 2026-12-28

## Quyết định

| Mục | Giá trị |
|---|---|
| Thể loại (`ld` / `hm` / `pa`) | `ld` |
| Series: tên, tập số (hoặc truyện lẻ) | truyện lẻ |
| Điểm: hook / twist / độ dài / dễ nghe / luật và không khí (≥ 15/25) | 5 / 5 / 3 / 4 / 5 = 22/25 |
| Kênh khác đã kể (ngày dò, nơi dò, bản tìm được) | Tự sáng tác. Dò YouTube 2026-12-22 (chưa đăng nhập): bốn đám giỗ, giỗ người còn sống, bài vị tên bố, đắm đò nhận nhầm con, đứa trẻ về đòi tên. Không có bản trùng ý; bản gần nhất 110 nghìn lượt là giỗ giả lừa ma. TikTok mới tìm qua web, chưa dò trong ứng dụng. Chi tiết ở `outline.md` |
| Luật cấm hoặc nghi lễ trung tâm (một câu, nguyên văn) | "Giỗ thứ tư, không ai được gọi tên bố." |
| Văn án (câu chốt) | không tóm tắt, mở bằng câu đố "Nhà tôi một năm làm bốn đám giỗ, nhưng chỉ có ba người mất." |
| Tiêu đề YouTube (một câu) | `[Truyện linh dị] BỐN ĐÁM GIỖ: mâm thứ tư ghi tên bố tôi, bố vẫn còn sống` |
| Nhân vật: tên → cách gọi cố định | xem bảng tên trong `outline.md` |
| Bối cảnh | Việt Nam, làng ven sông Bắc Bộ (người dùng chốt làm tập Việt 2026-12-22) |
| Độ dài: số chương, phút; cách đủ độ dài | 8 chương, khoảng 7.900 chữ, 30 phút ở tempo 1,2 (đo trên giọng thật) |
| Chia phần TikTok | 2 phần (chương 1–4, 5–8) |
| Giọng: dịch vụ, model, giọng, tốc độ (nguồn chính: `voice` trong `episode.json`) | GenMax MiniMax speech-2.8-hd, giọng Huyền Anh (22c9410f-1a4d-4530-9611-d9d427a8f0c7), gen tốc độ 1,0, tempo 1,2 (người dùng chốt tempo 2026-12-23) |
| Bìa: khoảnh khắc vẽ (`thumbCode` trong `src/tap/bia-code.tsx`); chữ = tên truyện trong tiêu đề | đã duyệt 2026-12-25 (`ld008`): Ngần cầm bài vị khăn đỏ ngoài hiên, trong hốc dưới hiên có hai bàn chân trẻ con ướt; màu nhấn đỏ, vật sau tên truyện là bát hương |
| Teaser TikTok 60–90 giây | |

## Tiến độ

- [x] 1. Chọn truyện
- [x] 2. Dàn ý: `outline.md`, có mục "Khác biệt"
- [x] 3. Viết chương: `script/chNN.tts.txt`
- [x] 4. Soát TTS: báo cáo `normalize-vi.mjs` sạch; đã đọc lướt bắt lỗi theo mục 4B (`san-xuat.md` 1), ghi nhật ký
- [x] 5. Giọng: `audio/chNN.mp3`
- [x] 6. Dựng, render: `src/tap/<mã>/`, `out/`

## Nhật ký

- 2026-12-22: mở tập. Người dùng chọn "Bốn đám giỗ" trong ba ý tưởng tập Việt. Viết dàn ý nháp lần 1, chờ duyệt dàn ý, tên, tiêu đề.
- 2026-12-22: người dùng duyệt dàn ý, tên, tiêu đề. Viết chương 1 (khoảng 1.030 chữ), `normalize-vi` sạch, chờ duyệt. Ngần xưng "cháu" với bà, xưng "con" với bố mẹ.
- 2026-12-23: sửa chương 1 theo ba nhận xét: rút gọn đoạn cơm cháy (giữ manh mối cho chương 4 và 6), "con đê" thành "bờ đê", "gầm hiên" thành "cái hốc" dưới hiên. Các chương sau dùng đúng hai cách gọi này.
- 2026-12-23: người dùng duyệt chương 1. Viết chương 2–8 (cả tập khoảng 7.300 chữ), `normalize-vi` sạch, đọc lướt và sửa logic: cách bố tìm ra mộ, vì sao bà dời sang bên này sông, bà nói được gì sau đêm bốn. Lập `bang-canh.md` (63 cảnh, khoảng 33 phút ở 223 chữ/phút). Chưa gen giọng.
- 2026-12-23: sửa theo bốn nhận xét của người dùng. Ngần không giận bà, bài vị cất về tủ thay vì giấu trong thùng gạo, bà giữ tay không cho bóc giấy đỏ (chương 2) rồi gật đầu cho bóc (chương 8); bà nhận ra nhầm con ngay khi soi đèn (chương 6); "lấm" thành "lấm lem bùn đất". Chương 2 đổi tên thành "Cúng người còn sống".
- 2026-12-23: thêm bốn chỗ cho gay cấn hơn (liệt kê ở `outline.md`), Ngần đi làng Vực sau trưa thay vì sáng sớm để khớp giờ. Chờ người dùng xem thay đổi.
- 2026-12-23: người dùng góp ý thiếu hiệu ứng và chưa hợp hoạt hình. Thêm 8 mốc âm trong kịch bản, 6 tiếng nhấn trong `sfx-moc.json`; đổi lời kể gián tiếp thành thoại; chương 6 bố vừa vót đũa vừa kể, chương 5 ông Chắt úp tay lên chén nước. Còn thiếu file `nhai-com-chay`; các tiếng khác chưa nghe thử trong tập này.
- 2026-12-23: người dùng chốt kịch bản 8 chương. Sang bước 5.
- 2026-12-23: gen chương 1 và ba lời chuyển phần bằng giọng Huyền Anh (22c9410f-1a4d-4530-9611-d9d427a8f0c7), speed 1,0. Đo được 228 chữ/phút ở tempo 1,0. Bản nghe thử ở `out/ld008/nghe-thu/`, chờ người dùng duyệt giọng và tốc độ.
- 2026-12-23: người dùng nghe thử 1,0, 1,1 và 1,2, chốt tempo 1,2 (khoảng 274 chữ/phút).
- 2026-12-23: gen đủ chương 2–8 (29.961 credit). Khớp câu cả tập: 30 phút, 8 mốc âm đều rơi đúng khoảng lặng. Tải tiếng nhai cơm cháy (CC0, `sfx-giay-phep.md`), trộn đủ 14 hiệu ứng. Bản nghe: `out/ld008/nghe-thu/ld008-ca-tap.mp3`. Người dùng duyệt giọng cả tập, cho dựng chương 1.
- 2026-12-23: dựng hình chương 1 (7 cảnh, 84 nhịp, 3:45) ở `src/tap/ld008/phang/`: 5 vai riêng, 3 bối cảnh riêng (hiên nhìn từ sông, hiên nhìn ra, buồng bà), thêm biểu cảm `liet`, `lietKhoc` vào kho. Bản xem thử `out/ld008/hoat-hinh-1-7.mp4`, chờ người dùng duyệt trước khi dựng chương 2–8.
- 2026-12-23: người dùng duyệt hình chương 1, không góp ý thêm. Dựng chương 2–8 (cảnh 8–64) theo cùng cách làm, soát ảnh tĩnh từng nhịp và sửa. Thêm biểu cảm `lietCuoi` vào kho cho đoạn bà cười ở chương 8. Render cả tập, chờ người dùng xem.
- 2026-12-23: người dùng duyệt hình cả tập. Vẽ bìa YouTube và hai bìa phần TikTok (`BiaLd008`), chờ duyệt. Sửa `parts[].chapters` trong `episode.json` về dạng [đầu, cuối], cách chia phần không đổi.
- 2026-12-23: xuất lại `out/thumb.png` theo mẫu bìa B (thêm thẻ nhãn thể loại, bỏ nút SUBSCRIBE). Tranh bìa còn theo lối cũ (Ngần còn má hồng, giọt mồ hôi, miệng gợn sóng), chưa vẽ lại.
- 2026-12-25: vẽ lại tranh bìa theo tiêu chí mới (bỏ má hồng, giọt mồ hôi, miệng gợn sóng; hai bàn chân trong hốc to hơn), xuất lại ba bìa. Viết `dang-bai.md`, đổi câu móc phần 1 trong `episode.json` cho trùng tiêu đề. Người dùng duyệt bìa, tiêu đề và giờ đăng. Cài đặt và lên lịch YouTube công khai 19:00 ngày 26/12/2026 (GMT+7): https://youtu.be/f7G6XSvGeH4. Các ô theo `references/dang-bai.md` mục 9; riêng màn hình kết thúc bắt đầu từ 29:52 (12 giây thay vì 20) để không che cảnh năm bức ảnh thờ, nút đăng ký hạ thấp để không đè chữ. Chưa làm: câu hỏi ghim, Short, TikTok.
- 2026-12-28: làm hai phần TikTok từ clip cảnh có sẵn: phần 1 cảnh 1–30 (13:18), phần 2 cảnh 31–64 (16:46), `--tong=2 --khong-loi-ket`. Người dùng cho bỏ lời kết `part-end` ở phần 2 vì trùng lời kết trong chương 8. Đã kiểm giải mã, ảnh trích đầu cuối, độ to -14 LUFS; chưa nghe hết từ đầu đến cuối. Thêm mục "Caption TikTok" vào `dang-bai.md`. Chưa đăng.
- 2026-12-28: cắt hai Short ở `out/short/` bằng lệnh mới `scripts/cat-short.mjs`, nguồn `hoat-hinh-1-30.mp4`: tiếng dạ (55,7 giây, `--doan=0-2.85,44.5-52.05,171.55-183.6,191.45-224.7`), tiếng nhai dưới bếp (66 giây, `--doan=708.6-774.6 --giu-dau=0.8`). Tiêu đề, mô tả ở `dang-bai.md`. Người dùng duyệt và chọn giờ 18:00. Đã lên lịch (GMT+7): Short 1 lúc 18:00 ngày 28/12/2026 (https://youtube.com/shorts/m_PzgP4xKp0), Short 2 lúc 18:00 ngày 29/12/2026 (https://youtube.com/shorts/gWXaBkuU-sw). Khai báo: không dành cho trẻ em, không quảng cáo trả tiền, có dùng AI. Chưa gắn được "Video có liên quan" vì YouTube đòi chủ kênh xác minh.

## Hiệu suất

Ghi sau 7 ngày đăng (số lấy từ YouTube Studio; dùng để chọn thể loại và sửa hook/bìa cho tập sau):

| Mốc | Lượt xem | CTR hiển thị | Giữ chân trung bình | Ghi chú |
|---|---|---|---|---|
| 7 ngày | | | | |
