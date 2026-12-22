# pa008: Chín khách, mười vé

<!-- Mẫu hồ sơ tập. Chép thành episodes/<thể-loại>/<mã>-slug/tap.md khi mở tập mới.
     Ô trống = chưa quyết. Ghi "gợi ý: ..." khi đã đề xuất nhưng chưa chốt. -->

- **Truyện nguồn**: pa008, stories/pha-an/pa008-chin-khach-muoi-ve.md
- **Bước hiện tại**: 4
- **Cập nhật**: 2026-12-21

## Quyết định

| Mục | Giá trị |
|---|---|
| Thể loại (`ld` / `hm` / `pa`) | `pa` |
| Series: tên, tập số (hoặc truyện lẻ) | Tiếng Gõ Nửa Đêm, tập 8/10 |
| Điểm: hook / twist / độ dài / dễ nghe / luật và không khí (≥ 15/25) | |
| Kênh khác đã kể (ngày dò, nơi dò, bản tìm được) | chưa dò |
| Luật cấm hoặc nghi lễ trung tâm (một câu, nguyên văn) | "Nghe thì nghe, đừng mở cửa." Cánh cửa của tập này là cửa xe |
| Văn án (câu chốt) | Không văn án; mở ngay ở bến xe, chín người xếp hàng lên lại chuyến xe đã chạy ba hôm trước |
| Tiêu đề YouTube (một câu) | CHÍN KHÁCH, MƯỜI VÉ: ai xuống ở bến không còn nữa? / Tiếng Gõ Nửa Đêm 8 / Truyện phá án tâm linh (chưa duyệt) |
| Nhân vật: tên → cách gọi cố định | Lã Thành → bác Lã; Đới Xuân → ông Đới, sau khi lộ gọi Đới Xuân, hắn; khách gọi theo món đồ mang theo |
| Bối cảnh | Huyện Thạch Kiều (hư cấu), đầu hè, một chuyến xe buýt đêm |
| Độ dài: số chương, phút; cách đủ độ dài | 10 chương, khoảng 12.000 chữ, khoảng 45 phút |
| Chia phần TikTok | 1–3, 4–7, 8–10 |
| Giọng: dịch vụ, model, giọng, tốc độ (nguồn chính: `voice` trong `episode.json`) | |
| Bìa: khoảnh khắc vẽ (`thumbCode` trong `src/tap/bia-code.tsx`); chữ = tên truyện trong tiêu đề | |
| Teaser TikTok 60–90 giây | |

## Tiến độ

- [ ] 1. Chọn truyện
- [ ] 2. Dàn ý: `outline.md`, có mục "Khác biệt"
- [ ] 3. Viết chương: `script/chNN.tts.txt`
- [ ] 4. Soát TTS: báo cáo `normalize-vi.mjs` sạch; đã đọc lướt bắt lỗi theo mục 4B (`san-xuat.md` 1), ghi nhật ký
- [ ] 5. Giọng: `audio/chNN.mp3`
- [ ] 6. Dựng, render: `src/tap/<mã>/`, `out/`

## Nhật ký

- 2026-12-21: mở tập.
- 2026-12-21: viết xong dàn ý và mười chương, đã đọc lại, chạy `normalize-vi` và `soat-doc`. **Chưa duyệt**: dàn ý, chương 1, tiêu đề.
- 2026-12-21: sửa sau bốn người đọc: giấu Đới Xuân, chuyển nghi ngờ sang anh phụ xe, rút chương 3 và 6, bỏ đoạn tổng kết ở chương 9.
- 2026-12-21: hai vòng đọc độc lập (logic, liền mạch, độ cuốn), đã sửa theo góp ý. Chờ người dùng duyệt.
- 2026-12-21: người dùng duyệt chú Hứa là kẻ đứng sau cả series.
- 2026-12-22: sửa lỗi hợp lý theo `stories/pha-an/ra-soat-va-loi-dan.md` mục 2 (người dùng duyệt): ch05 chị Ôn nêu dấu vết dưới cổ áo.
- 2026-12-22: người dùng duyệt lời dẫn đầu video, ghi ở `script/loi-dan.tts.txt` (chỉ bản YouTube, chưa gen giọng).

## Hiệu suất

Ghi sau 7 ngày đăng (số lấy từ YouTube Studio; dùng để chọn thể loại và sửa hook/bìa cho tập sau):

| Mốc | Lượt xem | CTR hiển thị | Giữ chân trung bình | Ghi chú |
|---|---|---|---|---|
| 7 ngày | | | | |
