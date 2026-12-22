# pa006: Đêm nay không ai gõ cửa

<!-- Mẫu hồ sơ tập. Chép thành episodes/<thể-loại>/<mã>-slug/tap.md khi mở tập mới.
     Ô trống = chưa quyết. Ghi "gợi ý: ..." khi đã đề xuất nhưng chưa chốt. -->

- **Truyện nguồn**: pa006, stories/pha-an/pa006-dem-nay-khong-ai-go-cua.md
- **Bước hiện tại**: 4 (chờ người dùng duyệt dàn ý và kịch bản)
- **Cập nhật**: 2026-12-21

## Quyết định

| Mục | Giá trị |
|---|---|
| Thể loại (`ld` / `hm` / `pa`) | `pa` |
| Series: tên, tập số (hoặc truyện lẻ) | Tiếng Gõ Nửa Đêm, tập 6/10 |
| Điểm: hook / twist / độ dài / dễ nghe / luật và không khí (≥ 15/25) | |
| Kênh khác đã kể (ngày dò, nơi dò, bản tìm được) | chưa dò |
| Luật cấm hoặc nghi lễ trung tâm (một câu, nguyên văn) | "Nghe thì nghe, đừng mở cửa." Tập này: im lặng nghĩa là còn sống |
| Văn án (câu chốt) | không dùng văn án, mở thẳng vào đêm chờ |
| Tiêu đề YouTube (một câu) | gợi ý, chưa duyệt: ĐÊM NAY KHÔNG AI GÕ CỬA: im lặng là còn sống |
| Nhân vật: tên → cách gọi cố định | chưa duyệt: Ninh Nhụy, bà Tạ, ông trưởng họ Chúc, A Lựu, Tào Quế Lan |
| Bối cảnh | Mùa đông, huyện Thạch Kiều, thị trấn Ngưu Bối, làng núi Chúc Gia (hư cấu) |
| Độ dài: số chương, phút; cách đủ độ dài | 10 chương, khoảng 14.500 chữ, khoảng 54 phút |
| Chia phần TikTok | gợi ý: chương 1–3 / 4–7 / 8–10 |
| Giọng: dịch vụ, model, giọng, tốc độ (nguồn chính: `voice` trong `episode.json`) | |
| Bìa: khoảnh khắc vẽ (`thumbCode` trong `src/tap/bia-code.tsx`); chữ = tên truyện trong tiêu đề | |
| Teaser TikTok 60–90 giây | |

## Tiến độ

- [x] 1. Chọn truyện
- [x] 2. Dàn ý: `outline.md`, có mục "Khác biệt"
- [x] 3. Viết chương: `script/chNN.tts.txt`
- [ ] 4. Soát TTS: báo cáo `normalize-vi.mjs` sạch; đã đọc lướt bắt lỗi theo mục 4B (`san-xuat.md` 1), ghi nhật ký
- [ ] 5. Giọng: `audio/chNN.mp3`
- [ ] 6. Dựng, render: `src/tap/<mã>/`, `out/`

## Nhật ký

- 2026-12-21: mở tập.
- 2026-12-21: viết dàn ý và trọn 10 chương, tự soát một lượt; `normalize-vi` và `soat-doc` không còn lỗi thật. Chưa duyệt.
- 2026-12-21: sửa theo bốn người đọc: bà Tạ sòng phẳng thay cho ngọt ngào; anh Phùng có gia đình; lý do tìm ra chòi gác rừng; gã sứt tai có chuyện riêng; chú Hứa ký thay lẫn vào việc khác; cắt đoạn nhắc chuyện cũ ở chương 10. Chưa duyệt.
- 2026-12-21: hai vòng đọc độc lập (logic, liền mạch, độ cuốn), đã sửa theo góp ý. Chờ người dùng duyệt.
- 2026-12-21: người dùng duyệt chú Hứa là kẻ đứng sau cả series.
- 2026-12-22: sửa lỗi hợp lý theo `stories/pha-an/ra-soat-va-loi-dan.md` mục 2 (người dùng duyệt): ch07 bà Tạ cũng ra sân lúc A Lựu lẻn vào.
- 2026-12-22: người dùng duyệt lời dẫn đầu video, ghi ở `script/loi-dan.tts.txt` (chỉ bản YouTube, chưa gen giọng).

## Hiệu suất

Ghi sau 7 ngày đăng (số lấy từ YouTube Studio; dùng để chọn thể loại và sửa hook/bìa cho tập sau):

| Mốc | Lượt xem | CTR hiển thị | Giữ chân trung bình | Ghi chú |
|---|---|---|---|---|
| 7 ngày | | | | |
