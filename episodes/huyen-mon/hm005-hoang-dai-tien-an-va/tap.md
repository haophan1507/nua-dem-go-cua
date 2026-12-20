# hm005: Hoàng đại tiên ăn vạ nữ đạo sĩ

<!-- Mẫu hồ sơ tập. Chép thành episodes/<thể-loại>/<mã>-slug/tap.md khi mở tập mới.
     Ô trống = chưa quyết. Ghi "gợi ý: ..." khi đã đề xuất nhưng chưa chốt. -->

- **Truyện nguồn**: hm005, stories/huyen-mon/hm005-hoang-dai-tien-an-va.md
- **Bước hiện tại**: 2
- **Cập nhật**: 2026-12-13

## Quyết định

| Mục | Giá trị |
|---|---|
| Thể loại (`ld` / `hm` / `pa`) | `hm` (huyền môn hài) |
| Series: tên, tập số (hoặc truyện lẻ) | truyện lẻ, khép trọn bí ẩn món nợ của sư phụ (làm tiếp series được với bộ ba tôi, sư phụ, Thất gia nếu tập giữ người xem) |
| Điểm: hook / twist / độ dài / dễ nghe / luật và không khí (≥ 15/25) | 5 / 4 / 4 / 4 / 4 = 21/25 (bản gốc chấm 18; twist lên 4 nhờ lời giải món nợ nằm trong người kể, độ dài lên 4 nhờ tuyến kẻ ác Đổng và bốn cảnh mới, luật lên 4 nhờ luật giấy nợ có hạn giờ Tý đêm Đông chí) |
| Kênh khác đã kể (ngày dò, nơi dò, bản tìm được) | chưa thấy (dò 2026-12-13, YouTube bằng yt-dlp; chưa thấy bản kể trùng). **Còn bỏ ngỏ**: TikTok chưa dò. Lưu ý: trên YouTube Việt, truyện "livestream xem bói" đã thành một dòng đông (nhiều series 100–200 nghìn lượt); tập này không dùng mô-típ ấy. |
| Luật cấm hoặc nghi lễ trung tâm (một câu, nguyên văn) | gợi ý: "Vay tiên gia thứ gì thì tới hạn trả đúng thứ ấy; ai đang giữ nó thì người ấy là con nợ." (hạn: đúng nửa đêm, giữa giờ Tý đêm Đông chí; quá hạn thì tiên gia thu cả mạng con nợ) |
| Văn án (câu chốt) | gợi ý: "Thầy chạy thì trò trả. Ta không vội. Mỗi ngày một con gà quay, hai chai rượu trắng, ta nằm đây ăn vạ tới Đông chí." (văn án đủ ở `outline.md`) |
| Tiêu đề YouTube (một câu) | gợi ý: `HOÀNG ĐẠI TIÊN ĂN VẠ: sư phụ trốn nợ, chồn vàng chiếm bàn thờ đòi tôi trả \| Truyện huyền môn` |
| Nhân vật: tên → cách gọi cố định | gợi ý: Ôn Nhu → "tôi"; Cố Trường Canh → "sư phụ" (họ tên chỉ đọc một lần trên giấy nợ); Hoàng Thất gia (chồn vàng) → "Thất gia"; Đổng Hoài Thiện → "Đổng đại sư", từ chương 5 "lão Đổng"; Hồ Muội (cáo xám) → "Hồ Muội"; Bối Bối → "Bối Bối"; bà chủ tạp hóa, ông chủ quán mì gọi theo nghề. Bảng đủ và phân vai ở `outline.md` |
| Bối cảnh | gợi ý: Trung Quốc hiện đại, vùng Đông Bắc mùa tuyết: Lạc Tuyết quán trên núi Bạch Lộc; trấn Song Thụ (chợ, quán mì có giếng, tiệm tạp hóa); Kim Quang quán xây đè lên miếu Hồ tiên cũ; gian hầm treo thẻ khóa hồn |
| Độ dài: số chương, phút; cách đủ độ dài | gợi ý: 10 chương, khoảng 11.450 chữ, khoảng 43 phút; đủ độ dài bằng tuyến kẻ ác Đổng và bốn cảnh mới (ăn vạ giữa chợ, khai trương Kim Quang quán, sổ bán chu sa, mặc cả dưới hầm) |
| Chia phần TikTok | gợi ý: 3 phần (chương 1–3, 4–6, 7–10) |
| Giọng: dịch vụ, model, giọng, tốc độ (nguồn chính: `voice` trong `episode.json`) | |
| Bìa: khoảnh khắc vẽ (`thumbCode` trong `src/tap/bia-code.tsx`); chữ = tên truyện trong tiêu đề | |
| Teaser TikTok 60–90 giây | |

## Tiến độ

- [x] 1. Chọn truyện
- [ ] 2. Dàn ý: `outline.md`, có mục "Khác biệt" (đã có bản chi tiết, chưa duyệt)
- [ ] 3. Viết chương: `script/chNN.tts.txt`
- [ ] 4. Soát TTS: báo cáo `normalize-vi.mjs` sạch; đã đọc lướt bắt lỗi theo mục 4B (`san-xuat.md` 1), ghi nhật ký
- [ ] 5. Giọng: `audio/chNN.mp3`
- [ ] 6. Dựng, render: `src/tap/<mã>/`, `out/`

## Nhật ký

- 2026-12-13: mở tập.
- 2026-12-13: dàn ý chi tiết; 10 chương, ~11.450 chữ, ~43 phút; chưa duyệt.

## Hiệu suất

Ghi sau 7 ngày đăng (số lấy từ YouTube Studio; dùng để chọn thể loại và sửa hook/bìa cho tập sau):

| Mốc | Lượt xem | CTR hiển thị | Giữ chân trung bình | Ghi chú |
|---|---|---|---|---|
| 7 ngày | | | | |
