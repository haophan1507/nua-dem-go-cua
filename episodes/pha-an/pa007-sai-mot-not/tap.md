# pa007: Sai một nốt

<!-- Mẫu hồ sơ tập. Chép thành episodes/<thể-loại>/<mã>-slug/tap.md khi mở tập mới.
     Ô trống = chưa quyết. Ghi "gợi ý: ..." khi đã đề xuất nhưng chưa chốt. -->

- **Truyện nguồn**: pa007, stories/pha-an/pa007-sai-mot-not.md
- **Bước hiện tại**: 4 (kịch bản viết xong, chưa duyệt)
- **Cập nhật**: 2026-12-21

## Quyết định

| Mục | Giá trị |
|---|---|
| Thể loại (`ld` / `hm` / `pa`) | `pa` |
| Series: tên, tập số (hoặc truyện lẻ) | Tiếng Gõ Nửa Đêm, tập 7/10 |
| Điểm: hook / twist / độ dài / dễ nghe / luật và không khí (≥ 15/25) | |
| Kênh khác đã kể (ngày dò, nơi dò, bản tìm được) | Tự sáng tác, chưa dò |
| Luật cấm hoặc nghi lễ trung tâm (một câu, nguyên văn) | "Nghe thì nghe, đừng mở cửa." (luật chung của series) |
| Văn án (câu chốt) | Không có văn án; mở thẳng bằng lá thư thứ nhất (chưa duyệt) |
| Tiêu đề YouTube (một câu) | gợi ý: `SAI MỘT NỐT: người đã khuất vẫn gửi thư về suốt 22 năm \| Tiếng Gõ Nửa Đêm 7 \| Truyện phá án tâm linh` (chưa duyệt) |
| Nhân vật: tên → cách gọi cố định | bà Nga, Trác Minh, ông Thạch (người viết thư), Yến, ông chủ xưởng gỗ; xem bảng tên ở `outline.md` (chưa duyệt) |
| Bối cảnh | Huyện Thạch Kiều, làng Tam Đê, thành phố Vân Châu (hư cấu), mùa xuân, tôi 28 tuổi |
| Độ dài: số chương, phút; cách đủ độ dài | 10 chương, khoảng 13.500 chữ, khoảng 50 phút |
| Chia phần TikTok | gợi ý: 4 phần (chương 1–3, 4–6, 7–8, 9–10), chưa duyệt |
| Giọng: dịch vụ, model, giọng, tốc độ (nguồn chính: `voice` trong `episode.json`) | |
| Bìa: khoảnh khắc vẽ (`thumbCode` trong `src/tap/bia-code.tsx`); chữ = tên truyện trong tiêu đề | gợi ý: bà Nga cầm lá thư trong bếp tối, vệt nắng hình con én dưới chân |
| Teaser TikTok 60–90 giây | |

## Tiến độ

- [ ] 1. Chọn truyện
- [ ] 2. Dàn ý (đã viết, chưa duyệt): `outline.md`, có mục "Khác biệt"
- [ ] 3. Viết chương (đã viết đủ 10 chương, chưa duyệt): `script/chNN.tts.txt`
- [ ] 4. Soát TTS: báo cáo `normalize-vi.mjs` sạch; đã đọc lướt bắt lỗi theo mục 4B (`san-xuat.md` 1), ghi nhật ký
- [ ] 5. Giọng: `audio/chNN.mp3`
- [ ] 6. Dựng, render: `src/tap/<mã>/`, `out/`

## Nhật ký

- 2026-12-21: mở tập.
- 2026-12-21: viết `outline.md` và đủ 10 chương trong một lượt (viết song song với các tập khác của series), chạy `normalize-vi` và `soat-doc`. Chưa duyệt. Chưa có `bang-canh.md`, chưa chọn giọng.
- 2026-12-21: sửa theo góp ý của bốn người đọc độc lập. Chương 5 gộp còn ba nơi; chương 3 bớt dày, thêm câu chú Hứa từng ngồi phòng hộ tịch; chương 10 sư phụ không đeo kính, phong bì trước có mấy tờ, lời báo cáo trùng tập 8; chương 9 khép chuyện vợ con Sầm Cửu; ông chủ xưởng gỗ đổi từ rót trà sang ồn ào, khui rượu cho khác kẻ xấu các tập khác. Vẫn chưa duyệt.
- 2026-12-21: hai vòng đọc độc lập (logic, liền mạch, độ cuốn), đã sửa theo góp ý. Chờ người dùng duyệt.
- 2026-12-21: người dùng duyệt chú Hứa là kẻ đứng sau cả series.
- 2026-12-22: sửa lỗi hợp lý theo `stories/pha-an/ra-soat-va-loi-dan.md` mục 2 (người dùng duyệt): ch01 chú Hứa hay viết biển, thiệp cưới giúp; ch04, ch05 nhắc chiều cao và bị đội trưởng Lôi bác; ch08 con én vào sổ tang vật, người nhà giữ tạm.
- 2026-12-22: người dùng duyệt lời dẫn đầu video, ghi ở `script/loi-dan.tts.txt` (chỉ bản YouTube, chưa gen giọng).

## Hiệu suất

Ghi sau 7 ngày đăng (số lấy từ YouTube Studio; dùng để chọn thể loại và sửa hook/bìa cho tập sau):

| Mốc | Lượt xem | CTR hiển thị | Giữ chân trung bình | Ghi chú |
|---|---|---|---|---|
| 7 ngày | | | | |
