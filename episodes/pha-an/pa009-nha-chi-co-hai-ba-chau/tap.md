# pa009: Nhà chỉ có hai bà cháu

<!-- Mẫu hồ sơ tập. Chép thành episodes/<thể-loại>/<mã>-slug/tap.md khi mở tập mới.
     Ô trống = chưa quyết. Ghi "gợi ý: ..." khi đã đề xuất nhưng chưa chốt. -->

- **Truyện nguồn**: pa009, stories/pha-an/pa009-nha-chi-co-hai-ba-chau.md
- **Bước hiện tại**: 4 (kịch bản chưa duyệt)
- **Cập nhật**: 2026-12-21

## Quyết định

| Mục | Giá trị |
|---|---|
| Thể loại (`ld` / `hm` / `pa`) | pa |
| Series: tên, tập số (hoặc truyện lẻ) | Tiếng Gõ Nửa Đêm, tập 9/10 |
| Điểm: hook / twist / độ dài / dễ nghe / luật và không khí (≥ 15/25) | |
| Kênh khác đã kể (ngày dò, nơi dò, bản tìm được) | Tự sáng tác, chưa dò |
| Luật cấm hoặc nghi lễ trung tâm (một câu, nguyên văn) | "Nghe thì nghe, đừng mở cửa." |
| Văn án (câu chốt) | Không dùng văn án; mở bằng tật nấu mặn và nghễnh ngãng của bà. Chưa duyệt |
| Tiêu đề YouTube (một câu) | NHÀ CHỈ CÓ HAI BÀ CHÁU: Bộ xương sau bếp (chưa duyệt) |
| Nhân vật: tên → cách gọi cố định | Xem bảng tên ở `outline.md`. Bà ngoại tên thật Bành Thục Nữ (chưa duyệt) |
| Bối cảnh | Làng bà ngoại, huyện Lâm Khê, mùa lũ cuối thu, bốn ngày |
| Độ dài: số chương, phút; cách đủ độ dài | 10 chương, khoảng 12.600 chữ, khoảng 47 phút |
| Chia phần TikTok | 1–3, 4–7, 8–10 (chưa duyệt) |
| Giọng: dịch vụ, model, giọng, tốc độ (nguồn chính: `voice` trong `episode.json`) | |
| Bìa: khoảnh khắc vẽ (`thumbCode` trong `src/tap/bia-code.tsx`); chữ = tên truyện trong tiêu đề | |
| Teaser TikTok 60–90 giây | |

## Tiến độ

- [x] 1. Chọn truyện
- [x] 2. Dàn ý: `outline.md`, có mục "Khác biệt" (chưa duyệt)
- [x] 3. Viết chương: `script/chNN.tts.txt` (chưa duyệt)
- [ ] 4. Soát TTS: báo cáo `normalize-vi.mjs` sạch; đã đọc lướt bắt lỗi theo mục 4B (`san-xuat.md` 1), ghi nhật ký
- [ ] 5. Giọng: `audio/chNN.mp3`
- [ ] 6. Dựng, render: `src/tap/<mã>/`, `out/`

## Nhật ký

- 2026-12-21: mở tập.
- 2026-12-21: viết xong dàn ý và 10 chương, chạy `normalize-vi`, `soat-doc`. Chưa duyệt, chờ soát chéo với các tập khác.
- 2026-12-21: sửa sau góp ý của bốn người đọc: rút đoạn nhắc chuyện cũ ở ch06, khớp ngày và ổ khóa với pa010, câu lỡ lời của bà ở ch09, bớt các câu "nghĩ sai". Chưa duyệt.
- 2026-12-21: hai vòng đọc độc lập (logic, liền mạch, độ cuốn), đã sửa theo góp ý. Chờ người dùng duyệt.
- 2026-12-21: người dùng duyệt chú Hứa là kẻ đứng sau cả series.
- 2026-12-22: sửa lỗi hợp lý theo `stories/pha-an/ra-soat-va-loi-dan.md` mục 2 (người dùng duyệt): ch09 bà khai ngày mười chín tháng Chín; ch10 ông Nghiêm bảo bà vào nhà, bỏ chi tiết dỗ cháu cho khớp tập 10.
- 2026-12-22: người dùng duyệt lời dẫn đầu video, ghi ở `script/loi-dan.tts.txt` (chỉ bản YouTube, chưa gen giọng).

## Hiệu suất

Ghi sau 7 ngày đăng (số lấy từ YouTube Studio; dùng để chọn thể loại và sửa hook/bìa cho tập sau):

| Mốc | Lượt xem | CTR hiển thị | Giữ chân trung bình | Ghi chú |
|---|---|---|---|---|
| 7 ngày | | | | |
