# hm001: Trừ tà bằng dùi cui điện

<!-- Mẫu hồ sơ tập. Chép thành episodes/<thể-loại>/<mã>-slug/tap.md khi mở tập mới.
     Ô trống = chưa quyết. Ghi "gợi ý: ..." khi đã đề xuất nhưng chưa chốt. -->

- **Truyện nguồn**: hm001, stories/huyen-mon/hm001-tru-ta-bang-dui-cui-dien.md
- **Bước hiện tại**: 2
- **Cập nhật**: 2026-12-19

## Quyết định

| Mục | Giá trị |
|---|---|
| Thể loại (`ld` / `hm` / `pa`) | `hm` (huyền môn hài) |
| Series: tên, tập số (hoặc truyện lẻ) | truyện lẻ (kết hé vụ sau "con ma điếc", mở series được nếu tập giữ người xem) |
| Điểm: hook / twist / độ dài / dễ nghe / luật và không khí (≥ 15/25) | 5 / 5 / 4 / 4 / 4 = 22/25 (bản gốc chấm 21; dễ nghe lên 4 vì gộp còn năm tên riêng) |
| Kênh khác đã kể (ngày dò, nơi dò, bản tìm được) | chưa thấy (dò 2026-12-13, YouTube bằng yt-dlp; từ khóa theo file truyện: "赛博驱魔师 大黑佛母 电棍 小智 知乎", "trừ ma dùi cui điện thiếu gia đại hắc phật mẫu", "trừ ma công nghệ", "thợ trừ ma dùi cui điện", "tà thần truy sát ba năm"; chưa thấy bản kể nào trùng). **Còn bỏ ngỏ**: TikTok chưa dò. |
| Luật cấm hoặc nghi lễ trung tâm (một câu, nguyên văn) | gợi ý: "Từ lúc tắt nắng tới lúc gà gáy, không được để quanh mình im lặng quá mười tiếng đếm." |
| Văn án (câu chốt) | gợi ý: "Vâng. Nghĩa là cậu ấy vừa sống thêm được mười một lần." (văn án đủ ở `outline.md`) |
| Tiêu đề YouTube (một câu) | gợi ý: `TRỪ TÀ BẰNG DÙI CUI ĐIỆN: cậu ấm im quá mười tiếng đếm là tôi chích điện \| Truyện huyền môn` |
| Nhân vật: tên → cách gọi cố định | gợi ý: Lâm Quý → "tôi"; Tiêu Chấn Nghiệp → "ông Tiêu"; Tiêu Gia Khang → "Khang"; Ninh Diệu → "Diệu"; đạo trưởng Trác → "đạo trưởng Trác"; vệ sĩ "Tủ Lạnh", "dì Loa" là biệt danh. Bảng đủ và phân vai ở `outline.md` |
| Bối cảnh | gợi ý: Trung Quốc hiện đại, thành phố Hoài Châu: hộp đêm Kim Đỉnh, biệt thự nhà Tiêu, quảng trường và phố đi bộ Thạch Kiều, Bích Vân quán, chợ đêm Đông Môn |
| Độ dài: số chương, phút; cách đủ độ dài | 10 chương, ước khoảng 10.700 chữ, khoảng 40 phút. Người dùng chốt 2026-12-19: 20–50 phút đều được, đúng nhịp, không cố kéo dài hay cắt ngắn |
| Chia phần TikTok | gợi ý: 3 phần (chương 1–3, 4–6, 7–10) |
| Giọng: dịch vụ, model, giọng, tốc độ (nguồn chính: `voice` trong `episode.json`) | |
| Bìa: khoảnh khắc vẽ (`thumbCode` trong `src/tap/bia-code.tsx`); chữ = tên truyện trong tiêu đề | |
| Teaser TikTok 60–90 giây | |

## Tiến độ

- [x] 1. Chọn truyện
- [ ] 2. Dàn ý: `outline.md`, có mục "Khác biệt" (bản 2 ngày 2026-12-19, chưa duyệt)
- [ ] 3. Viết chương: `script/chNN.tts.txt`
- [ ] 4. Soát TTS: báo cáo `normalize-vi.mjs` sạch; đã đọc lướt bắt lỗi theo mục 4B (`san-xuat.md` 1), ghi nhật ký
- [ ] 5. Giọng: `audio/chNN.mp3`
- [ ] 6. Dựng, render: `src/tap/<mã>/`, `out/`

## Nhật ký

- 2026-12-13: mở tập.
- 2026-12-13: dàn ý chi tiết; 10 chương, ~11.450 chữ, ~43 phút; chưa duyệt.
- 2026-12-19: người dùng chọn sửa bản đang có. Viết bản 2: vá động cơ ông Tiêu (cuộc thi tuyển là cái lưới tìm chữ ký), thêm bộ luật ngầm L1–L7, sửa lịch, bỏ lựu đạn choáng, đổi cảnh phá trận và kết. Bản cũ lưu ở `outline-nhap-1.md`. Chưa duyệt.
- 2026-12-19: viết thử chương 1, giọng hài độc thoại theo gợi ý của người dùng. Chờ duyệt văn phong trước khi viết chương 2.
- 2026-12-21: người dùng duyệt văn phong bản 2 (phóng đại, câu liền mạch) làm chương 1; thêm cảnh Khang choàng áo và hôn bình cứu hỏa. Bản 1 lưu ở `nhap/ch01-ban-1.tts.txt`. Chốt thêm cho chương 10: Khang mặc váy, tô son, quỳ xin lỗi cái bình.

## Hiệu suất

Ghi sau 7 ngày đăng (số lấy từ YouTube Studio; dùng để chọn thể loại và sửa hook/bìa cho tập sau):

| Mốc | Lượt xem | CTR hiển thị | Giữ chân trung bình | Ghi chú |
|---|---|---|---|---|
| 7 ngày | | | | |
