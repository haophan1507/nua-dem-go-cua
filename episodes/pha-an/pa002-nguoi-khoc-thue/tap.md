# pa002: Người khóc thuê

<!-- Mẫu hồ sơ tập. Chép thành episodes/<thể-loại>/<mã>-slug/tap.md khi mở tập mới.
     Ô trống = chưa quyết. Ghi "gợi ý: ..." khi đã đề xuất nhưng chưa chốt. -->

- **Truyện nguồn**: pa002, stories/pha-an/pa002-nguoi-khoc-thue.md
- **Bước hiện tại**: 4 (chưa duyệt dàn ý, tên, tiêu đề, kịch bản)
- **Cập nhật**: 2026-12-21

## Quyết định

| Mục | Giá trị |
|---|---|
| Thể loại (`ld` / `hm` / `pa`) | `pa` |
| Series: tên, tập số (hoặc truyện lẻ) | Tiếng Gõ Nửa Đêm, tập 2/10 |
| Điểm: hook / twist / độ dài / dễ nghe / luật và không khí (≥ 15/25) | |
| Kênh khác đã kể (ngày dò, nơi dò, bản tìm được) | chưa dò (tự sáng tác) |
| Luật cấm hoặc nghi lễ trung tâm (một câu, nguyên văn) | "Nghe thì nghe, đừng mở cửa." (luật chung của series) |
| Văn án (câu chốt) | chưa duyệt: không dùng văn án, mở bằng mười hai quả trứng luộc của sư phụ |
| Tiêu đề YouTube (một câu) | chưa duyệt (đề xuất 2026-12-23 theo khuôn mới): [Truyện phá án] NGƯỜI KHÓC THUÊ: nửa đêm, anh nghe tiếng gõ dưới hầm lò \| Tiếng Gõ Nửa Đêm 2. Bản cũ: NGƯỜI KHÓC THUÊ: khóc một đứa con, gọi bảy cái tên |
| Nhân vật: tên → cách gọi cố định | chưa duyệt: Khương Dực (tôi), Nghiêm Bách (sư phụ), bà Tiết, Viên Hữu, Ngụy Ba, Thang Thủy Sinh, Kha Tiểu Mạch |
| Bối cảnh | Mỏ Ô Lĩnh, thôn Hòe Hạ, bến Long Khẩu, mỏ Thanh Nham, mỏ Bạch Nhai (hư cấu), Trung Quốc; giữa đông |
| Độ dài: số chương, phút; cách đủ độ dài | chưa duyệt: 11 chương, khoảng 15.000 chữ, khoảng 57 phút |
| Chia phần TikTok | chưa duyệt: chương 1–3 / 4–6 / 7–9 / 10–11 |
| Giọng: dịch vụ, model, giọng, tốc độ (nguồn chính: `voice` trong `episode.json`) | |
| Bìa: khoảnh khắc vẽ (`thumbCode` trong `src/tap/bia-code.tsx`); chữ = tên truyện trong tiêu đề | |
| Teaser TikTok 60–90 giây | |

## Tiến độ

- [x] 1. Chọn truyện
- [x] 2. Dàn ý: `outline.md`, có mục "Khác biệt"
- [x] 3. Viết chương: `script/chNN.tts.txt`
- [x] 4. Soát TTS: báo cáo `normalize-vi.mjs` sạch; đã đọc lướt bắt lỗi theo mục 4B (`san-xuat.md` 1), ghi nhật ký
- [ ] 5. Giọng: `audio/chNN.mp3`
- [ ] 6. Dựng, render: `src/tap/<mã>/`, `out/`

## Nhật ký

- 2026-12-21: mở tập.
- 2026-12-21: viết dàn ý và đủ 11 chương theo khung series, tự đọc lại một lượt, chạy `normalize-vi` và `soat-doc`. Chờ review độc lập và người dùng duyệt.
- 2026-12-21: sửa theo góp ý của bốn người đọc: giấu giọng Viên Hữu tới chương 5, giãn chứng cứ chương 4, bớt việc chương 6, bỏ manh mối thừa về chú Hứa, chương 11 gọn lại và kể tiếng thưa qua bữa cháo sáng.
- 2026-12-21: hai vòng đọc độc lập (logic, liền mạch, độ cuốn), đã sửa theo góp ý. Chờ người dùng duyệt.
- 2026-12-21: người dùng duyệt chú Hứa là kẻ đứng sau cả series.
- 2026-12-22: sửa lỗi hợp lý theo `stories/pha-an/ra-soat-va-loi-dan.md` mục 2 (người dùng duyệt): ch01 thêm chú Hứa chữ đẹp nhất huyện; ch08 sửa chỗ gọi điện (Ô Lĩnh), tôi nói tên Sinh cho bà Tiết, còn ba chỗ trống; ch09 đường dây sang Bạch Nhai đứt vì tuyết.
- 2026-12-22: người dùng duyệt lời dẫn đầu video, ghi ở `script/loi-dan.tts.txt` (chỉ bản YouTube, chưa gen giọng).
- 2026-12-23: chạy bước soát trước giọng (lớp máy và trợ lý đọc cả tập): 1 mục Cao còn mở (S1), 5 mục Vừa, chi tiết ở `soat.md`; chưa sửa câu nào trong kịch bản, chờ người dùng chọn. Đề xuất lại tiêu đề theo khuôn mới, chưa duyệt.

## Hiệu suất

Ghi sau 7 ngày đăng (số lấy từ YouTube Studio; dùng để chọn thể loại và sửa hook/bìa cho tập sau):

| Mốc | Lượt xem | CTR hiển thị | Giữ chân trung bình | Ghi chú |
|---|---|---|---|---|
| 7 ngày | | | | |
