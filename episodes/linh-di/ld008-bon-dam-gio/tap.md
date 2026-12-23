# ld008: Bốn đám giỗ

<!-- Mẫu hồ sơ tập. Chép thành episodes/<thể-loại>/<mã>-slug/tap.md khi mở tập mới.
     Ô trống = chưa quyết. Ghi "gợi ý: ..." khi đã đề xuất nhưng chưa chốt. -->

- **Truyện nguồn**: ld008, stories/linh-di/ld008-bon-dam-gio.md
- **Bước hiện tại**: 3 xong, 4 đã soát máy và đọc lướt (chờ người dùng duyệt chương 2–8)
- **Cập nhật**: 2026-12-23

## Quyết định

| Mục | Giá trị |
|---|---|
| Thể loại (`ld` / `hm` / `pa`) | `ld` |
| Series: tên, tập số (hoặc truyện lẻ) | truyện lẻ |
| Điểm: hook / twist / độ dài / dễ nghe / luật và không khí (≥ 15/25) | 5 / 5 / 3 / 4 / 5 = 22/25 |
| Kênh khác đã kể (ngày dò, nơi dò, bản tìm được) | Tự sáng tác. Dò YouTube 2026-12-22 (chưa đăng nhập): bốn đám giỗ, giỗ người còn sống, bài vị tên bố, đắm đò nhận nhầm con, đứa trẻ về đòi tên. Không có bản trùng ý; bản gần nhất 110 nghìn lượt là giỗ giả lừa ma. TikTok mới tìm qua web, chưa dò trong ứng dụng. Chi tiết ở `outline.md` |
| Luật cấm hoặc nghi lễ trung tâm (một câu, nguyên văn) | "Giỗ thứ tư, không ai được gọi tên bố." |
| Văn án (câu chốt) | không tóm tắt, mở bằng câu đố "Nhà tôi một năm làm bốn đám giỗ, nhưng chỉ có ba người mất." |
| Tiêu đề YouTube (một câu) | `BỐN ĐÁM GIỖ: nhà tôi chỉ có ba người mất, mâm thứ tư ghi tên bố tôi \| Truyện linh dị` |
| Nhân vật: tên → cách gọi cố định | xem bảng tên trong `outline.md` |
| Bối cảnh | Việt Nam, làng ven sông Bắc Bộ (người dùng chốt làm tập Việt 2026-12-22) |
| Độ dài: số chương, phút; cách đủ độ dài | 8 chương, khoảng 7.200 chữ, khoảng 32 phút ở tempo 1,0 |
| Chia phần TikTok | 2 phần (chương 1–4, 5–8) |
| Giọng: dịch vụ, model, giọng, tốc độ (nguồn chính: `voice` trong `episode.json`) | gợi ý: giọng nữ, tempo 1,0, chậm hơn các tập trước; chọn giọng khi nghe thử chương 1 |
| Bìa: khoảnh khắc vẽ (`thumbCode` trong `src/tap/bia-code.tsx`); chữ = tên truyện trong tiêu đề | gợi ý: Ngần cầm bài vị khăn đỏ ngoài hiên, trong hốc dưới hiên có hai bàn chân trẻ con ướt |
| Teaser TikTok 60–90 giây | |

## Tiến độ

- [x] 1. Chọn truyện
- [x] 2. Dàn ý: `outline.md`, có mục "Khác biệt"
- [x] 3. Viết chương: `script/chNN.tts.txt`
- [x] 4. Soát TTS: báo cáo `normalize-vi.mjs` sạch; đã đọc lướt bắt lỗi theo mục 4B (`san-xuat.md` 1), ghi nhật ký
- [ ] 5. Giọng: `audio/chNN.mp3`
- [ ] 6. Dựng, render: `src/tap/<mã>/`, `out/`

## Nhật ký

- 2026-12-22: mở tập. Người dùng chọn "Bốn đám giỗ" trong ba ý tưởng tập Việt. Viết dàn ý nháp lần 1, chờ duyệt dàn ý, tên, tiêu đề.
- 2026-12-22: người dùng duyệt dàn ý, tên, tiêu đề. Viết chương 1 (khoảng 1.030 chữ), `normalize-vi` sạch, chờ duyệt. Ngần xưng "cháu" với bà, xưng "con" với bố mẹ.
- 2026-12-23: sửa chương 1 theo ba nhận xét: rút gọn đoạn cơm cháy (giữ manh mối cho chương 4 và 6), "con đê" thành "bờ đê", "gầm hiên" thành "cái hốc" dưới hiên. Các chương sau dùng đúng hai cách gọi này.
- 2026-12-23: người dùng duyệt chương 1. Viết chương 2–8 (cả tập khoảng 7.300 chữ), `normalize-vi` sạch, đọc lướt và sửa logic: cách bố tìm ra mộ, vì sao bà dời sang bên này sông, bà nói được gì sau đêm bốn. Lập `bang-canh.md` (63 cảnh, khoảng 33 phút ở 223 chữ/phút). Chưa gen giọng.
- 2026-12-23: sửa theo bốn nhận xét của người dùng. Ngần không giận bà, bài vị cất về tủ thay vì giấu trong thùng gạo, bà giữ tay không cho bóc giấy đỏ (chương 2) rồi gật đầu cho bóc (chương 8); bà nhận ra nhầm con ngay khi soi đèn (chương 6); "lấm" thành "lấm lem bùn đất". Chương 2 đổi tên thành "Cúng người còn sống".

## Hiệu suất

Ghi sau 7 ngày đăng (số lấy từ YouTube Studio; dùng để chọn thể loại và sửa hook/bìa cho tập sau):

| Mốc | Lượt xem | CTR hiển thị | Giữ chân trung bình | Ghi chú |
|---|---|---|---|---|
| 7 ngày | | | | |
