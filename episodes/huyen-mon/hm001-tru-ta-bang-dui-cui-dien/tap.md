# hm001: Trừ tà bằng dùi cui điện

<!-- Mẫu hồ sơ tập. Chép thành episodes/<thể-loại>/<mã>-slug/tap.md khi mở tập mới.
     Ô trống = chưa quyết. Ghi "gợi ý: ..." khi đã đề xuất nhưng chưa chốt. -->

- **Truyện nguồn**: hm001, stories/huyen-mon/hm001-tru-ta-bang-dui-cui-dien.md
- **Bước hiện tại**: 5 (kịch bản đã duyệt 2026-12-24, chờ chọn giọng)
- **Cập nhật**: 2026-12-24

## Quyết định

| Mục | Giá trị |
|---|---|
| Thể loại (`ld` / `hm` / `pa`) | `hm` (huyền môn hài) |
| Series: tên, tập số (hoặc truyện lẻ) | truyện lẻ (kết hé vụ sau "con ma điếc", mở series được nếu tập giữ người xem) |
| Điểm: hook / twist / độ dài / dễ nghe / luật và không khí (≥ 15/25) | 5 / 5 / 4 / 4 / 4 = 22/25 (bản gốc chấm 21; dễ nghe lên 4 vì gộp còn năm tên riêng) |
| Kênh khác đã kể (ngày dò, nơi dò, bản tìm được) | chưa thấy (dò 2026-12-13, YouTube bằng yt-dlp; từ khóa theo file truyện: "赛博驱魔师 大黑佛母 电棍 小智 知乎", "trừ ma dùi cui điện thiếu gia đại hắc phật mẫu", "trừ ma công nghệ", "thợ trừ ma dùi cui điện", "tà thần truy sát ba năm"; chưa thấy bản kể nào trùng). **Còn bỏ ngỏ**: TikTok chưa dò. |
| Luật cấm hoặc nghi lễ trung tâm (một câu, nguyên văn) | gợi ý: "Từ lúc tắt nắng tới lúc gà gáy, không được để quanh mình im lặng quá mười tiếng đếm." |
| Văn án (câu chốt) | gợi ý: "Vâng. Nghĩa là cậu ấy vừa sống thêm được mười một lần." (văn án đủ ở `outline.md`) |
| Tiêu đề YouTube (một câu) | `[Truyện huyền môn] TRỪ TÀ BẰNG DÙI CUI ĐIỆN: cậu ấm cứ đờ ra là tôi chích điện` (người dùng duyệt 2026-12-24) |
| Nhân vật: tên → cách gọi cố định | gợi ý: Lâm Quý → "tôi"; Tiêu Chấn Nghiệp → "ông Tiêu"; Tiêu Gia Khang → "Khang"; Ninh Diệu → "Diệu"; đạo trưởng Trác → "đạo trưởng Trác"; vệ sĩ "Tủ Lạnh", "dì Loa" là biệt danh. Bảng đủ và phân vai ở `outline.md` |
| Bối cảnh | gợi ý: Trung Quốc hiện đại, thành phố Hoài Châu: hộp đêm Kim Đỉnh, biệt thự nhà Tiêu, quảng trường và phố đi bộ Thạch Kiều, Bích Vân quán, chợ đêm Đông Môn |
| Độ dài: số chương, phút; cách đủ độ dài | 10 chương, ước khoảng 10.700 chữ, khoảng 40 phút. Người dùng chốt 2026-12-19: 20–50 phút đều được, đúng nhịp, không cố kéo dài hay cắt ngắn |
| Chia phần TikTok | gợi ý: 3 phần (chương 1–3, 4–6, 7–10) |
| Giọng: dịch vụ, model, giọng, tốc độ (nguồn chính: `voice` trong `episode.json`) | |
| Bìa: khoảnh khắc vẽ (`thumbCode` trong `src/tap/bia-code.tsx`); chữ = tên truyện trong tiêu đề | |
| Teaser TikTok 60–90 giây | |

## Tiến độ

- [x] 1. Chọn truyện
- [x] 2. Dàn ý: `outline.md`, có mục "Khác biệt" (bản 2 ngày 2026-12-19)
- [x] 3. Viết chương: `script/chNN.tts.txt`, `bang-canh.md` (kịch bản người dùng duyệt 2026-12-24)
- [x] 4. Soát TTS: báo cáo `normalize-vi.mjs` sạch; đã đọc lướt bắt lỗi theo mục 4B (`san-xuat.md` 1), ghi nhật ký
- [x] 5. Giọng: `audio/chNN.mp3`
- [ ] 6. Dựng, render: `src/tap/<mã>/`, `out/`

## Nhật ký

- 2026-12-13: mở tập.
- 2026-12-13: dàn ý chi tiết; 10 chương, ~11.450 chữ, ~43 phút; chưa duyệt.
- 2026-12-19: người dùng chọn sửa bản đang có. Viết bản 2: vá động cơ ông Tiêu (cuộc thi tuyển là cái lưới tìm chữ ký), thêm bộ luật ngầm L1–L7, sửa lịch, bỏ lựu đạn choáng, đổi cảnh phá trận và kết. Bản cũ lưu ở `outline-nhap-1.md`. Chưa duyệt.
- 2026-12-19: viết thử chương 1, giọng hài độc thoại theo gợi ý của người dùng. Chờ duyệt văn phong trước khi viết chương 2.
- 2026-12-21: người dùng duyệt văn phong bản 2 (phóng đại, câu liền mạch) làm chương 1; thêm cảnh Khang choàng áo và hôn bình cứu hỏa. Bản 1 lưu ở `nhap/ch01-ban-1.tts.txt`. Chốt thêm cho chương 10: Khang mặc váy, tô son, quỳ xin lỗi cái bình.
- 2026-12-22: viết thử bản 3 của chương 1 (kể xuôi từ buổi thi tuyển, nhiều đối thoại, không văn án), lưu ở `nhap/ch01-ban-3.tts.txt`. Chương chính thức vẫn là bản 2, chờ người dùng chọn.
- 2026-12-23: người dùng chốt hướng văn phong: giữ cách kể tự truyện của bản 2, có chất hoạt hình, bớt câu tự đùa và so sánh; chỉ lấy chi tiết của bản 3 khi bất ngờ hơn và không dài dòng. Viết bản 4 theo hướng này, lưu ở `nhap/ch01-ban-4.tts.txt`, chờ duyệt. Người dùng nhắc đây là huyền môn hài, nên thêm lại chín câu đùa ở các đoạn thư giãn; cảnh sân thượng và cái bóng giữ nghiêm.
- 2026-12-23: người dùng duyệt bản 4 làm chương 1 chính thức (`script/ch01.tts.txt`). Bản đang dùng trước đó lưu ở `nhap/ch01-ban-2-them-hon.tts.txt`. Viết chương 2 theo giọng này.
- 2026-12-23: người dùng bảo viết luôn các chương còn lại. Viết xong chương 2–10, cả truyện khoảng 12.600 chữ, 47 phút; `normalize-vi` sạch, đã rà manh mối M1–M12. So với dàn ý: Khang đếm sót số bảy nên vào trễ, nhờ vậy Hắc Mẫu kịp hiện hết nguyên hình; tôi đưa dùi cui cho Khang ở xe trước khi vào điện. Chưa duyệt chương 2–10, chưa lập `bang-canh.md`.
- 2026-12-24: sửa theo góp ý của người dùng ở chương 1, 2, 3, 6 (giải thích áo che quần, Khang ngại hai cô tiếp viên, hai cô quen Lâm tổng, câu đùa phú ông âm phủ, cửa thoát hiểm bị che mắt). Thêm mạch tình cảm Khang và Quý: "Mai anh có tới nữa không?" (2, trả ở 7), tôi đếm hộ số bảy (3, trả ở 9), bánh bao (5). Cả truyện khoảng 49 phút.
- 2026-12-24: người dùng duyệt cả truyện (chương 1–10). Sau đó mới tới soát trước giọng và bảng cảnh.
- 2026-12-24: soát trước giọng xong, trợ lý đọc tìm 20 mục, đã sửa 19 (ba mục Cao), còn S13 chờ người dùng quyết tiêu đề; chi tiết ở `soat.md`. Lập `bang-canh.md`: 87 cảnh, khoảng 49 phút.
- 2026-12-24: người dùng duyệt tiêu đề mới theo khuôn 2026-12-23. Đổi ở `dang-bai.md`, `outline.md`, câu móc phần 1 TikTok trong `episode.json`; đóng mục soát S13.
- 2026-12-27: người dùng chọn giọng Thanh Bình v2 (`45dfd4a0…`). Gen đủ 10 chương và lời chuyển, 59.671 credit. File để nghe duyệt ở `audio/nghe-duyet/` (tempo 1,2, cắt trầm dưới 90 Hz cho khỏi rung loa, -14 LUFS). Hiệu ứng: đã tải ứng viên CC0, chờ người dùng nghe chọn ở `chon-hieu-ung.html` rồi mới ghép; lúc trộn nhớ cắt trầm 90 Hz như bản nghe.
- 2026-12-27: người dùng chọn hiệu ứng trên trang nghe chọn: dùi cui B, bình lăn B, nhạc hộp đêm A, bóng đèn nổ A, cầu dao A, còi báo cháy B, đám đông B, tượng đá A, tiền xu B, gõ kính A, chuông điện thoại B, tiếng ngáy A, và cửa sập, cửa xe, ổ khóa, gà gáy, chuông đồng hồ, điện thoại rung, nhịp tim trong kho; bỏ nhạc quảng trường và tiếng cổ ma nơ canh.
- 2026-12-27: đã ghép 41 lượt hiệu ứng theo `sfx-moc.json`, mười file ở `audio/co-hieu-ung/`, chờ người dùng nghe. Chương 9: tắt lời đọc "Cộc cộc cộc", thay bằng tiếng gõ kính thật (muốn giữ lời thì xóa `tatGiong`). Chương 10: thêm mốc `[ngay-to 2.2]`. `tron-am.mjs` có thêm hai khóa `giongTram`, `tatGiong`.
- 2026-12-27: người dùng duyệt tiếng dùi cui điện (`public/sfx/dien-giat/`, bản B cắt còn 0,5 giây, phát ngay sau chữ "Rẹt"). Các hiệu ứng khác chờ chọn.
- 2026-12-24: vẽ kho hình riêng cho tập ở `src/tap/hm001/phang/` (13 nền, biến thể vai, ma nơ canh, Hắc Mẫu, đạo cụ), bảng duyệt ở `out/hm001/duyet/`, **chờ người dùng duyệt hình**. Chưa dựng cảnh, chưa render video; giọng người dùng gửi sau. Nền trong nhà (hộp đêm, điện chính) nên dùng giờ `ngay` hoặc `chieu`, giờ `dem` bị tối quá.
- 2026-12-28: sửa hình theo góp ý của người dùng và bảy chỗ soát trước đó (áo VIP, dáng Khang, ma nơ canh mới da trắng, tem dùi cui, bàn tay tròn, căn cước xanh bạc hà, thùng Phi Tốc, áo trên bình, dòng son, tranh Hắc Mẫu, cửa đen, lối trần, Tủ Lạnh, Hắc Mẫu, phông chữ). Vẽ ba phương án cho Quý ở `out/hm001/duyet/Hm001Quy.png`, **chờ người dùng chọn**. Chưa dựng cảnh.
- 2026-12-29: sửa âm thanh theo góp ý người dùng. Chương 1: bỏ câu "Đây là Nửa Đêm Gõ Cửa", nghỉ dài hơn trước "Ba năm trước", liền hơn sau câu đó. Chương 2: thêm nghỉ trước "Đừng hỏi". Chương 10: "Hồi em còn sống, không có ai bảo em cả" (gen riêng một câu, 111 credit, ghép tay). Chương 3: bỏ tiếng gà gáy. Chương 6 (4:40): đổi sang tiền xu bản A. Hiệu ứng nâng lên ngang giọng, giữ nguyên nhạc, chuông đồng hồ, chuông điện thoại. **Chương 1, 2, 10 có chỗ sửa tay (`suaTay` trong `voice-meta.json`): không gen lại**; bản trước khi sửa ở `audio/truoc-sua-1229/`. Đã xuất lại mười file ở `audio/co-hieu-ung/`, chờ người dùng nghe.
- 2026-12-29: người dùng duyệt âm thanh cả mười chương, chọn tóc kiểu 5 cho Quý (tỉa tầng, đuôi vểnh) và yêu cầu máy quay đứng yên, chỉ nhân vật chuyển động. Đã dựng hình chương 1 (cảnh 1–12, `src/tap/hm001/phang/chuong-1.tsx`): máy tĩnh ở mọi nhịp, đổi cỡ hình bằng cắt cứng; thêm nền cầu thang, chiếu nghỉ, tường bóng, sân thượng (`nen-ch01.tsx`) và vai bảo vệ siêu thị, cương thi, linh mục, pháp sư. **Chờ người dùng xem chương 1 rồi mới dựng chương 2.** Khung dùng lại sau này: bữa trưa (chương 4), chiếc dép và cái bóng (chương 10), chữ ký (6.4), phong bì (7.2).

## Hiệu suất

Ghi sau 7 ngày đăng (số lấy từ YouTube Studio; dùng để chọn thể loại và sửa hook/bìa cho tập sau):

| Mốc | Lượt xem | CTR hiển thị | Giữ chân trung bình | Ghi chú |
|---|---|---|---|---|
| 7 ngày | | | | |
