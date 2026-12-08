# ld001: Nửa chiếc kiệu hoa

<!-- Mẫu hồ sơ tập. Chép thành episodes/<thể-loại>/<mã>-slug/tap.md khi mở tập mới.
     Ô trống = chưa quyết. Ghi "gợi ý: ..." khi đã đề xuất nhưng chưa chốt. -->

- **Truyện nguồn**: ld001, stories/linh-di/ld001-nua-chiec-kieu-hoa.md
- **Bước hiện tại**: 5 (giọng đọc)
- **Cập nhật**: 2026-12-02

## Quyết định

| Mục | Giá trị |
|---|---|
| Thể loại (`ld` / `hm` / `pa`) | `ld` |
| Series: tên, tập số (hoặc truyện lẻ) | Truyện lẻ |
| Điểm: hook / twist / độ dài / dễ nghe / luật và không khí (≥ 15/25) | 5 / 4 / 4 / 4 / 5 = 22/25 (chấm trên bản gốc; bản của kênh đã thêm phần ma thật) |
| Kênh khác đã kể (ngày dò, nơi dò, bản tìm được) | Chưa thấy bản cùng truyện (dò 2026-12-02, web và YouTube). Mô-típ kiệu hoa, minh hôn, tiệm hàng mã rất đông; chi tiết ở `outline.md` mục Khác biệt |
| Luật cấm hoặc nghi lễ trung tâm (một câu, nguyên văn) | "Đốt hàng mã phải đốt cho hết. Chừa lại một mảnh là chừa lại một đường về." |
| Văn án (câu chốt) | "Cha, con về rồi. Lần này, con sẽ đốt cho hết." |
| Tiêu đề YouTube (một câu) | NỬA CHIẾC KIỆU HOA: đơn đặt cô dâu giấy ghi đúng ngón út cong của tôi | Nửa Đêm Gõ Cửa XXXX |
| Nhân vật: tên → cách gọi cố định | Mạc Đồng (tôi), ông Mạc (cha), cô Hà, bác Lương, ông Tần (Tần Trọng Sơn), thầy Thạch |
| Bối cảnh | Trấn Lạc Hà, miền quê Việt Nam hiện đại |
| Độ dài: số chương, phút; cách đủ độ dài | 9 chương, ~9.300 chữ, ~35 phút; thêm cảnh điều tra, cảnh cha hiện hình, lễ hạ nguyên dài |
| Chia phần TikTok | P1 chương 1–2 / P2 chương 5–6 / P3 chương 8 |
| Giọng: dịch vụ, model, giọng, tốc độ (nguồn chính: `voice` trong `episode.json`) | GenMax MiniMax speech-2.8-hd, giọng Cộng đồng Huyền Anh (22c9410f-1a4d-4530-9611-d9d427a8f0c7), gen tốc độ 1.0, tăng tempo 1.1 bằng ffmpeg khi dựng |
| Footage: chủ đề, nguồn, tag | |
| Ảnh bìa: ảnh nhân vật (nguồn); chữ = tên truyện trong tiêu đề | |
| Teaser TikTok 60–90 giây | |

## Tiến độ

- [x] 1. Chọn truyện
- [x] 2. Dàn ý: `outline.md`, có mục "Khác biệt"
- [x] 3. Viết chương: `script/chNN.tts.txt`
- [x] 4. Soát TTS (script sạch; chưa đọc lướt bắt lỗi): báo cáo `normalize-vi.mjs` sạch; đã đọc lướt bắt lỗi theo mục 4B (`san-xuat.md` 1), ghi nhật ký
- [ ] 5. Giọng: `audio/chNN.mp3`
- [ ] 6. Footage: `public/footage/<tag>/`
- [ ] 7. Render: `out/`

## Nhật ký

- 2026-12-02: mở tập.
- 2026-12-02: chọn truyện (điểm gốc ghi dưới), lên dàn ý và bảng Khác bản gốc; người dùng đã duyệt dàn ý, tên, tiêu đề (2026-12-02).
- 2026-12-06: người dùng tự sửa văn phong chương 2–9 (quy tắc rút ra ghi ở `van-phong.md` mục 5); sửa lỗi gõ; bỏ câu móc đầu chương 3, 4, 9 cho mạch liền; thay chết, giết, tự tử bằng lối nói tránh. Giữ tên "Nửa chiếc kiệu hoa", đổi câu móc tiêu đề (bỏ chữ "chết cháy"). Phần TikTok cần chia lại theo chuẩn đăng full.
- 2026-12-08: thử giọng (CapCut 7102…, Cộng đồng 65df0a3c Tú Anh, 50d17796, 19725c22 Ngọc Huyền, 22c9410f Huyền Anh, giọng trong .env 65e6cc52; tempo 1.1 và 1.2 bằng ffmpeg); người dùng chốt Huyền Anh, gen 1.0, tempo 1.1. Bản thử ở `raw/thu-giong-*.mp3`.

## Hiệu suất

Ghi sau 7 ngày đăng (số lấy từ YouTube Studio; dùng để chọn thể loại và sửa hook/bìa cho tập sau):

| Mốc | Lượt xem | CTR hiển thị | Giữ chân trung bình | Ghi chú |
|---|---|---|---|---|
| 7 ngày | | | | |
- 2026-12-02: viết xong 9 chương (9.473 chữ); người dùng duyệt chương 1; chưa đọc lướt toàn truyện để bắt lỗi nhân vật, mâu thuẫn.
- 2026-12-02: đổi bảng "Khác bản gốc" thành mục "Khác biệt" (dấu vân tay, so với tập trước, so với kênh khác); dò kênh khác, ghi ở ô Kênh khác đã kể.
- 2026-12-08: gen giọng 9 chương bằng giọng Huyền Anh (22c9410f…, speed 1,0, tempo 1,1), tổng 39:52, 9.516 chữ, đo được 239 chữ/phút (ước tính cũ 266). Khớp mốc câu bằng `moc-cau --giong-that`: 856 câu, không câu nào lệch tốc độ.
- 2026-12-08: soát kịch bản cho bản có hình (`soat-kich-ban-hinh.md`): sửa 30 chỗ ở 9 chương (thoại trống không, mâu thuẫn ngày, khung tre, lửa trắng…), bỏ câu mời đăng ký cuối chương 1. Giọng 9 chương đã gen trước đó nay lệch chữ, cần gen lại.
- 2026-12-08: thêm góc nhìn của người kể (câu giải thích minh hôn, hàn y, canh thiếp, xung hỷ; hai câu nhìn lại ở chương 3, 6) và góc bình 144 chữ cuối chương 9 thay câu kêu gọi cũ. Chuẩn ghi ở `van-phong.md` mục 4, `edit-yeu-cau.md` mục Đoạn kết.
