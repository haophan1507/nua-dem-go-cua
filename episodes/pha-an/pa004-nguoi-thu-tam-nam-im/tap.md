# pa004: Người thứ tám nằm im

<!-- Mẫu hồ sơ tập. Chép thành episodes/<thể-loại>/<mã>-slug/tap.md khi mở tập mới.
     Ô trống = chưa quyết. Ghi "gợi ý: ..." khi đã đề xuất nhưng chưa chốt. -->

- **Truyện nguồn**: pa004, stories/pha-an/pa004-nguoi-thu-tam-nam-im.md
- **Bước hiện tại**: 4 (chờ người dùng duyệt dàn ý và kịch bản)
- **Cập nhật**: 2026-12-21

## Quyết định

| Mục | Giá trị |
|---|---|
| Thể loại (`ld` / `hm` / `pa`) | `pa` |
| Series: tên, tập số (hoặc truyện lẻ) | Tiếng Gõ Nửa Đêm, tập 4/10 |
| Điểm: hook / twist / độ dài / dễ nghe / luật và không khí (≥ 15/25) | |
| Kênh khác đã kể (ngày dò, nơi dò, bản tìm được) | chưa dò |
| Luật cấm hoặc nghi lễ trung tâm (một câu, nguyên văn) | "Nghe thì nghe, đừng mở cửa." |
| Văn án (câu chốt) | không dùng văn án; mở bằng trò điểm danh của tám cô gái (chưa duyệt) |
| Tiêu đề YouTube (một câu) | gợi ý: NGƯỜI THỨ TÁM NẰM IM: nửa đêm có người đếm đủ tám (chưa duyệt) |
| Nhân vật: tên → cách gọi cố định | Liễu Chi (Tám), chị Doãn, Cao Quế (Cả), Trịnh Sương (Ba), Kiều Yến (Bảy) (chưa duyệt) |
| Bối cảnh | Huyện Thạch Kiều và làng Giá Lĩnh, huyện Vọng Sơn (hư cấu), giáp Tết |
| Độ dài: số chương, phút; cách đủ độ dài | 10 chương, khoảng 15.000 chữ, khoảng 56 phút (chưa duyệt) |
| Chia phần TikTok | gợi ý: chương 1–3 / 4–6 / 7–10 (chưa duyệt) |
| Giọng: dịch vụ, model, giọng, tốc độ (nguồn chính: `voice` trong `episode.json`) | |
| Bìa: khoảnh khắc vẽ (`thumbCode` trong `src/tap/bia-code.tsx`); chữ = tên truyện trong tiêu đề | gợi ý: tấm ảnh cắt, trên vai cô gái còn bốn ngón tay của người khác (chưa duyệt) |
| Teaser TikTok 60–90 giây | |

## Tiến độ

- [ ] 1. Chọn truyện (chưa dò kênh khác, chưa chấm điểm)
- [x] 2. (chưa duyệt) Dàn ý: `outline.md`, có mục "Khác biệt"
- [x] 3. (chưa duyệt) Viết chương: `script/chNN.tts.txt`
- [x] 4. Soát TTS: báo cáo `normalize-vi.mjs` sạch; đã đọc lướt bắt lỗi theo mục 4B (`san-xuat.md` 1), ghi nhật ký
- [ ] 5. Giọng: `audio/chNN.mp3`
- [ ] 6. Dựng, render: `src/tap/<mã>/`, `out/`

## Nhật ký

- 2026-12-21: mở tập.
- 2026-12-21: viết dàn ý và đủ 10 chương theo khung series, đọc lại cả tập, chạy `normalize-vi` và `soat-doc`. Chưa có người duyệt. Dài hơn mức dự tính của series (khoảng 15.000 chữ so với 9.000–13.000).
- 2026-12-21: sửa sau góp ý của bốn người đọc: đọc to bảy tên ở chương 10, thêm nét riêng cho Hai, Tư, Năm, Sáu; bác bảo vệ cắt khóa tủ thay chị Doãn; giấu kỹ hơn manh mối đi tuần và bài hát ru; gọi đội trưởng Lôi là "ông"; rút ngắn chương 10. Đọc liền cả tập soát logic, sửa thêm bốn chỗ (chị Doãn ở đâu sáng 26, chị biết gì về Tám, tiếng đêm ba, thanh minh cho Tám ở Giá Lĩnh).
- 2026-12-21: hai vòng đọc độc lập (logic, liền mạch, độ cuốn), đã sửa theo góp ý. Chờ người dùng duyệt.
- 2026-12-21: người dùng duyệt chú Hứa là kẻ đứng sau cả series.
- 2026-12-22: người dùng duyệt lời dẫn đầu video, ghi ở `script/loi-dan.tts.txt` (chỉ bản YouTube, chưa gen giọng).

## Hiệu suất

Ghi sau 7 ngày đăng (số lấy từ YouTube Studio; dùng để chọn thể loại và sửa hook/bìa cho tập sau):

| Mốc | Lượt xem | CTR hiển thị | Giữ chân trung bình | Ghi chú |
|---|---|---|---|---|
| 7 ngày | | | | |
