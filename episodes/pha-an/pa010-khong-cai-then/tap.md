# pa010: Không cài then

<!-- Mẫu hồ sơ tập. Chép thành episodes/<thể-loại>/<mã>-slug/tap.md khi mở tập mới.
     Ô trống = chưa quyết. Ghi "gợi ý: ..." khi đã đề xuất nhưng chưa chốt. -->

- **Truyện nguồn**: pa010, stories/pha-an/pa010-khong-cai-then.md
- **Bước hiện tại**: 4 (đủ 10 chương, chờ người dùng duyệt dàn ý và kịch bản)
- **Cập nhật**: 2026-12-21

## Quyết định

| Mục | Giá trị |
|---|---|
| Thể loại (`ld` / `hm` / `pa`) | `pa` |
| Series: tên, tập số (hoặc truyện lẻ) | Tiếng Gõ Nửa Đêm, tập 10/10 (tập cuối) |
| Điểm: hook / twist / độ dài / dễ nghe / luật và không khí (≥ 15/25) | 4 / 5 / 4 / 4 / 5 = 22/25 (ước lượng, chưa duyệt) |
| Kênh khác đã kể (ngày dò, nơi dò, bản tìm được) | tự sáng tác, chưa dò |
| Luật cấm hoặc nghi lễ trung tâm (một câu, nguyên văn) | "Nghe thì nghe, đừng mở cửa." |
| Văn án (câu chốt) | không dùng văn án; mở bằng "Dòng đầu tiên trên tờ phiếu trình báo người mất tích hỏi họ và tên. Tôi viết chữ Mẹ." |
| Tiêu đề YouTube (một câu) | chưa duyệt: KHÔNG CÀI THEN: hai tiếng gõ cửa năm tôi sáu tuổi |
| Nhân vật: tên → cách gọi cố định | Khương Dực (tôi, Tiểu Dực), Nghiêm Bách (sư phụ), Hứa Tri Lễ (chú Hứa, bà gọi thằng Lễ), Khương Tĩnh (mẹ), Lôi Chính (đội trưởng Lôi), bà ngoại, chị Ôn, anh Phùng. Không có nhân vật riêng mới |
| Bối cảnh | Huyện Thạch Kiều, Lâm Khê, làng Hạ Khê (hư cấu), Trung Quốc; cuối thu; dùng "cảnh sát" |
| Độ dài: số chương, phút; cách đủ độ dài | 10 chương, khoảng 16.100 chữ, khoảng 60 phút (chưa duyệt) |
| Chia phần TikTok | chưa duyệt: chương 1–3 / 4–6 / 7–8 / 9–10 |
| Giọng: dịch vụ, model, giọng, tốc độ (nguồn chính: `voice` trong `episode.json`) | |
| Bìa: khoảnh khắc vẽ (`thumbCode` trong `src/tap/bia-code.tsx`); chữ = tên truyện trong tiêu đề | gợi ý: then cửa gỗ có buộc nắp chai, dưới khe cửa vệt sáng bị hai bàn chân che |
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
- 2026-12-21: viết dàn ý và đủ 10 chương theo cốt truyện chung của series. Chưa duyệt. Đã chạy `normalize-vi` và `soat-doc`; còn vài câu dài là câu liệt kê, giữ lại. Cần đối chiếu với tập 1–9 khi các tập ấy xong (danh sách ở cuối `outline.md`).
- 2026-12-21: lượt sửa sau khi bốn người đọc góp ý. Tôi biết mà không chịu nhận (ch03–06); lời giải vì sao mẹ không gọi chỉ còn ở ch08; nối thứ tự đêm ấy; ch10 gộp nửa đầu, thêm khoảng lặng trước lời kết; bớt chữ gạch; khớp chi tiết với tập 1–9. Khoảng 16.100 chữ.
- 2026-12-21: hai vòng đọc độc lập (logic, liền mạch, độ cuốn), đã sửa theo góp ý. Chờ người dùng duyệt.
- 2026-12-21: người dùng duyệt chú Hứa là kẻ đứng sau cả series.
- 2026-12-22: sửa lỗi hợp lý theo `stories/pha-an/ra-soat-va-loi-dan.md` mục 2 (người dùng duyệt): ch06 bà giải thích vì sao nói với ông Nghiêm là mẹ chưa về.
- 2026-12-22: người dùng duyệt lời dẫn đầu video, ghi ở `script/loi-dan.tts.txt` (chỉ bản YouTube, chưa gen giọng).

## Hiệu suất

Ghi sau 7 ngày đăng (số lấy từ YouTube Studio; dùng để chọn thể loại và sửa hook/bìa cho tập sau):

| Mốc | Lượt xem | CTR hiển thị | Giữ chân trung bình | Ghi chú |
|---|---|---|---|---|
| 7 ngày | | | | |
