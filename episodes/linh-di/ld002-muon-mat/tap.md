# ld002: Mượn mặt

<!-- Mẫu hồ sơ tập. Chép thành episodes/<thể-loại>/<mã>-slug/tap.md khi mở tập mới.
     Ô trống = chưa quyết. Ghi "gợi ý: ..." khi đã đề xuất nhưng chưa chốt. -->

- **Truyện nguồn**: ld002, stories/linh-di/ld002-muon-mat.md
- **Bước hiện tại**: 6 (đã dựng đủ 10 chương, render cả tập; chờ người dùng xem)
- **Cập nhật**: 2026-12-19

## Quyết định

| Mục | Giá trị |
|---|---|
| Thể loại (`ld` / `hm` / `pa`) | `ld` |
| Series: tên, tập số (hoặc truyện lẻ) | Truyện lẻ |
| Điểm: hook / twist / độ dài / dễ nghe / luật và không khí (≥ 15/25) | 5 / 4 / 4 / 4 / 4 = 21/25 (chấm trên bản gốc; bản của kênh bỏ cảnh trẻ em bị hại) |
| Kênh khác đã kể (ngày dò, nơi dò, bản tìm được) | Chưa thấy (dò 2026-12-02, web và YouTube; còn bỏ ngỏ: TikTok, tên tiếng Trung, từ khóa bị chặn xác nhận tuổi) |
| Luật cấm hoặc nghi lễ trung tâm (một câu, nguyên văn) | "Mặt mượn của ai, phải trả cho người ấy trước khi đứa trẻ biết gọi mẹ." |
| Văn án (câu chốt) | "Nha, tối nay đến lượt em Tư. Con giữ gương cho mẹ." |
| Tiêu đề YouTube (một câu) | [Truyện linh dị] MƯỢN MẶT: em tôi không còn mặt, mẹ vẫn bình thản ăn cơm |
| Nhân vật: tên → cách gọi cố định | Lâm Nha (tôi, 17 tuổi), bà Trương (mẹ), bà dì Lục, bà Bạch, Lâm Bảo; các em gọi em Hai, Ba, Tư, Út |
| Bối cảnh | Làng Thủy Khê bên hồ sen, miền quê Việt Nam |
| Độ dài: số chương, phút; cách đủ độ dài | 10 chương, 12.247 chữ, ~46 phút ở 268 chữ/phút (đếm lại 2026-12-12) |
| Chia phần TikTok | P1 chương 1–3 / P2 chương 4–7 / P3 chương 8–10 (khoảng 14, 17, 15 phút) |
| Giọng: dịch vụ, model, giọng, tốc độ (nguồn chính: `voice` trong `episode.json`) | GenMax MiniMax speech-2.8-hd, giọng Cộng đồng Huyền Anh (22c9410f-1a4d-4530-9611-d9d427a8f0c7, cùng ld001, giọng nữ hợp người kể Nha), gen tốc độ 1.0, tempo 1.2 khi dựng |
| Footage: chủ đề, nguồn, tag | Bỏ: tập hoạt hình nét phẳng (`kieu: hoat-hinh`), danh sách cảnh ở `bang-canh.md` |
| Ảnh bìa: ảnh nhân vật (nguồn); chữ = tên truyện trong tiêu đề | |
| Teaser TikTok 60–90 giây | |

## Tiến độ

- [x] 1. Chọn truyện
- [x] 2. Dàn ý: `outline.md`, có mục "Khác biệt"
- [x] 3. Viết chương: `script/chNN.tts.txt`
- [x] 4. Soát TTS (script sạch; chưa đọc lướt bắt lỗi): báo cáo `normalize-vi.mjs` sạch; đã đọc lướt bắt lỗi theo mục 4B (`san-xuat.md` 1), ghi nhật ký
- [x] 5. Giọng: `audio/chNN.mp3` (người dùng nghe chương 1, duyệt 2026-12-12)
- [x] 6. Footage: hoạt hình code, `src/tap/ld002/phang/` (49 cảnh, 503 nhịp)
- [ ] 7. Render: `out/`

## Nhật ký

- 2026-12-02: mở tập.
- 2026-12-02: chọn truyện (điểm gốc ghi dưới), lên dàn ý và bảng Khác bản gốc; người dùng đã duyệt dàn ý, tên, tiêu đề (2026-12-02).
- 2026-12-06: bỏ câu móc đầu chương 2–8 cho mạch liền (sửa câu nối ở chương 2, 3, 5, 6); thay chết, giết, máu bằng lối nói tránh. Phần TikTok cần chia lại theo chuẩn đăng full.
- 2026-12-23: xuất lại `out/thumb.png` theo mẫu bìa B (thêm thẻ nhãn thể loại, bỏ nút SUBSCRIBE). Tranh bìa còn theo lối cũ (Nha còn má hồng), chưa vẽ lại.
- 2026-12-23 17:02: đổi trên YouTube trước giờ công khai 19:00 (người dùng đồng ý, làm bằng Claude in Chrome): bìa có nhãn thể loại, bỏ nút SUBSCRIBE (tranh còn theo lối cũ) và tiêu đề mới "[Truyện linh dị] MƯỢN MẶT: em tôi không còn mặt, mẹ vẫn bình thản ăn cơm". Video chưa công khai nên không có số nền trước khi đổi. Ngày đọc số lần đầu: 2026-12-30.

## Hiệu suất

Ghi sau 7 ngày đăng (số lấy từ YouTube Studio; dùng để chọn thể loại và sửa hook/bìa cho tập sau):

| Mốc | Lượt xem | CTR hiển thị | Giữ chân trung bình | Ghi chú |
|---|---|---|---|---|
| 7 ngày | | | | |
- 2026-12-02: sửa theo ý người dùng: Nha 17 tuổi, giả ngốc nhưng có kế hoạch từng chương, thương người mất mặt; cảnh rợn viết rõ; viết lại chương 1 (1.399 chữ), sửa dàn ý chương 2–9.
- 2026-12-02: viết xong 9 chương (10.544 chữ); người dùng duyệt chương 1; chưa đọc lướt toàn truyện để bắt lỗi nhân vật, mâu thuẫn.
- 2026-12-02: đổi bảng "Khác bản gốc" thành mục "Khác biệt" (dấu vân tay, so với tập trước, so với kênh khác); dò kênh khác, ghi ở ô Kênh khác đã kể.
- 2026-12-12: chuyển ld002 sang bản hoạt hình theo chuẩn ld001 (`viet-cho-hoat-hinh.md`). Chương 1 mở bằng câu móc và lời chào, bỏ văn án đọc đầu và câu mời đăng ký; chương 9 viết lại thành góc bình 176 chữ; "Cạch. Cạch." đổi thành mốc `[muong-go-bat 1.0]` (tiếng chưa có trong kho); lời gián tiếp thành trực tiếp, thêm nhãn người nói, 1–2 câu góc nhìn người kể mỗi chương. Ba subagent soát (logic, văn phong, dòng thời gian), Claude kiểm từng phát hiện rồi sửa: mẹ nói "tối nay" để bốn lễ liền bốn đêm; Bảo đầy tháng (không phải ba tháng) ở ch4; mặt thật nằm trên kệ, Bảo mặc bóng; mẹ mang mặt tạm; em Hai dặn cách trả mặt (ch6); bà Lục giao gương vì đứa mặt nguyên phải cầm; bà Lục thuê đò bà Bạch; hồn các em về nhà; giấu em Hai trong chum gạo; mẹ xưng "cháu" với dì; luật gọi tên trong gương; nhiều câu dài, lặp từ. Không nhận: luật "tiếng gọi đầu tiên thuộc về ai" (Bảo đã gọi chị ở ch7, nhận thì cao trào ch8 mất căng). Lập `bang-canh.md` (49 cảnh, lịch truyện, cơ chế mặt, đồ cần mới). `episode.json` thêm `kieu: hoat-hinh` và tên 9 chương. Chờ: người dùng duyệt kịch bản; chọn giọng.
- 2026-12-12: nhận góp ý người dùng (file "muon mat 1.txt"): nhập các chỗ sửa câu chữ; viết lại câu "rất lạnh, rất rõ: không" (ch1) và "Chị còn sống" (ch3); thêm cảm giác rợn khi Nha thấy mặt em Ba trong mảnh gương (ch2). Phần xuống hồ viết lại thành cao trào và tách đôi: ch6 "Xuống hồ" (luật hồ cho mượn hơi, nén nhang, hốc trống mang chữ Nha), ch7 "Nén nhang" (Nha ở quá giờ để nghe hết, suýt mất mặt, bà Bạch kéo lên, vết trắng ở thái dương). Chương 7–9 cũ đổi thành 8–10; nối vết trắng vào ch8, ch9, ch10. Cả tập 10 chương, 12.333 chữ. Chờ người dùng duyệt ch6, ch7.
- 2026-12-12: duyệt lại cả 10 chương theo yêu cầu người dùng (Claude tự đọc, không dùng subagent). Dòng thời gian, luật, xưng hô khớp. Sửa: tiếng giày thành tiếng guốc (ch2); hứa với em Hai "đêm tới" thay "đêm nay" vì lúc ấy đã quá nửa đêm (ch3); mẹ là đứa "của đợt trước", bỏ "năm ấy mẹ con tên Quế" vì mẹ vẫn tên Quế (ch5); lỗi "mẹ gọi là tôi dạ" thành "mẹ gọi thì tôi dạ" (ch7); rút ch9 từ 1.495 xuống 1.399 chữ, bỏ chỗ lặp "Bảo nhìn mẹ, môi chụm lại", tách câu dài; bà dì Lục "chẳng ai rõ từ đâu đến" mâu thuẫn với người họ Trương, đổi thành sáng nay không ai thấy, cũng không ai đi tìm (ch10). Dựng lại `kich-ban-duyet.txt` từ các chương. Ghi voiceId vào `episode.json`, chạy gen-voice cả tập và 5 lời chuyển phần TikTok.
- 2026-12-12: gen-voice xong 15 file, 53.935 credit. Giọng thô dài 55 phút 27 giây (tốc độ 1,0), sau tempo 1,2 còn khoảng 46 phút 13 giây; đo được 265 chữ/phút, lệch 1% so với 268 nên giữ nguyên số chữ chuẩn.
- 2026-12-12: người dùng duyệt giọng. Chạy build-audio, moc-cau --giong-that (1.129 câu, không câu nào lệch tốc độ), tron-am (-14 LUFS). Tiếng `muong-go-bat` chưa có trong kho nên ghép hai tiếng `cach-go` cách nhau 0,38 giây (`public/sfx/muong-go-bat/`). Dựng chương 1 (4 cảnh, 93 nhịp) ở `src/tap/ld002/`; xem-nhip sạch. Thêm vào kho dùng chung: thuộc tính `tron` cho NguoiPhang (mặt nhẵn, mặc định 0 nên vai cũ không đổi), truyền qua `nhip.tsx` và `khuon.tsx`; chữ bật `ChuBat` đổi font Georgia sang Noto Serif vì Georgia tách lệch dấu chữ hoa (NGỐ, RỒI). Kho chưa có bếp nên bữa sáng dùng nền nhà quê kèm bàn dài; em bé, chậu nước, gương đồng, bọc vải vẽ riêng ở `do-ld002.tsx`. Phân vai ghi ở `art/doan-dien-vien.md`. Chờ: người dùng xem chương 1.
- 2026-12-14: dựng chương 2–10 theo `bang-canh.md` (cảnh 5–49, tổng 503 nhịp, trung bình 5,5 giây một nhịp), mỗi chương một file `chuong-N.tsx`; xem-nhip từng chương sạch, đã xem ảnh soát các cảnh chính và sửa: mặt nhìn qua lỗ khóa thấp, gương nổi trên lòng bàn tay, mặt trong gương quá to, đạo cụ kim hiện thành kìm (bỏ), bàn ăn còn hiện ở cảnh hồ, các em cười toe (đổi nét cười hiền). Đồ vẽ riêng mới ở `do-ld002-b.tsx` (lỗ khóa, mảnh gương trong tay, nhà gương đáy hồ, kệ mặt, dây đỏ cổ chân, mặt Bảo cận, sóng tròn, Bảo tan, cụm sen, chia đôi khung) và hằng dùng chung ở `chung.tsx`. Thêm vào kho dùng chung: thuộc tính `vet` cho NguoiPhang (vệt trắng thái dương 0..1, mặc định 0 nên vai cũ không đổi), truyền qua `nhip.tsx` và `khuon.tsx`; Nha mang vệt từ cảnh 31 tới hết. Góc bình (cảnh 49) dùng khung riêng: nền tối, chữ "Góc bình", một bông sen. Không thêm hiệu ứng âm thanh mới. Điểm còn bỏ ngỏ: gương của bà Bạch dùng tạm `guongDong`; tư thế `ngoi` không có ghế nên trông như đứng thấp; bốn bóng quay lưng ở cảnh 28 vẽ mặt trơn quay ra trước (kho chưa có dáng quay lưng). Render cả tập `render-canh.mjs ld002`.
- 2026-12-15: render cả tập xong, `out/ld002/hoat-hinh.mp4` dài 46 phút 38 giây (có 5 giây màn hình miễn trừ), hình và tiếng khớp độ dài; mốc chương ở `out/chapters.txt`. Đã xem lướt khung đầu (miễn trừ, bữa sáng) và cuối (góc bình). Còn thiếu cho bước 6: mốc chương "Góc bình" trong `chapters.txt` (script chưa sinh), TikTok 3 phần, bìa YouTube, bìa TikTok, tiêu đề trong `dang-bai.md`.
- 2026-12-19: sửa theo góp ý người dùng sau khi xem bản cả tập. Vẽ lại điệu cười lộ răng (`cuoiTuoi` cho Nha, `cuoiToe` cho bà Bạch, `cuoiGan` cho mẹ và bà dì Lục ở cảnh rợn). Cảnh 26: đổi tay để Nha và cô gái chạm tay nhau. Tiếng `thi-tham-ma` cắt sau 13,5 giây (tắt ở 26:54). Cảnh 42: bà dì Lục tan thành bùn đen, cảnh 43 không còn bà. Cảnh 43: thêm em Út trong tay em Hai, các em mờ dần, chữ bật đổi thành "em muốn ăn kẹo" cho khớp giọng. Trộn lại âm thanh theo mức tiếng nhấn mới trong `edit-yeu-cau.md`. Render lại cảnh 3, 4, 5, 22, 24, 26, 33, 35, 42, 43 và ghép lại cả tập (46 phút 38 giây); đã soát mỗi 2 giây một khung của 10 cảnh này. Bản cũ cất ở `.tmp/ld002-cu/`.
- 2026-12-21: xuất bìa YouTube và ba bìa TikTok từ hình đã vẽ trong `bia-code.tsx`. Cắt ba Short xem thử ở `out/short/`: bữa sáng không mặt (43,5 giây), mảnh gương (46,2 giây), đứa bé đổi mặt (54,7 giây). Chờ người dùng duyệt bìa và chọn Short. Còn thiếu: TikTok ba phần, `dang-bai.md`.
- 2026-12-21: người dùng duyệt cả ba Short, riêng Short 1 cần thay hình nền, và giao chọn tối đa hai. Chọn Short 2 (mảnh gương) và 3 (đứa bé đổi mặt); Short 1 để lại, chưa sửa nền. Viết `dang-bai.md`, chờ duyệt. Chưa tải lên YouTube.
- 2026-12-21: đổi câu móc phần 1 trong `episode.json` cho trùng câu móc tiêu đề YouTube đã duyệt.
- 2026-12-21: người dùng duyệt tiêu đề, mô tả YouTube và chữ của Short trong `dang-bai.md`. Chờ người dùng tải bản đầy đủ lên YouTube và chọn ngày đăng.
- 2026-12-22: cài đặt và lên lịch YouTube công khai 19:00 ngày 23/12/2026 (GMT+7): https://youtu.be/hfdHymYD5u8. Tiêu đề, mô tả theo `dang-bai.md`, bìa `out/thumb.png`, danh sách phát Truyện linh dị, màn hình kết thúc như ld003; các ô khác theo `references/dang-bai.md` mục 9. Chưa làm: hai Short, TikTok, câu hỏi ghim.
- 2026-12-23: điền tiêu đề, mô tả (kèm địa chỉ bản đầy đủ), khai báo và lên lịch hai Short, giờ Việt Nam, làm bằng Claude in Chrome: mảnh gương 07:30 ngày 24/12/2026 (https://youtube.com/shorts/ScB-wQ2wWBU), đứa bé đổi mặt 07:30 ngày 25/12/2026 (https://youtube.com/shorts/pIvye82xTrM). Đã mở lại Studio kiểm ngày giờ. Ô "Video có liên quan" để trống vì YouTube đòi chủ kênh xác minh.
- 2026-12-25: render TikTok ba phần (cảnh 1–13, 14–32, 33–49; 13 phút 54, 17 phút 50, 15 phút 02), lót nhạc drone tối (người dùng nghe thử, chọn mức nhỏ và đầu phần rõ hơn một chút). Phần 2 và 3 giữ khung sáng trong lúc đọc lời kết (`tiktokGiuKhung`). Chờ người dùng nghe và đăng.
- 2026-12-25: TikTok: phần 1 đã đăng 19:30 (đổi bìa sang bìa phần sau khi đăng); lên lịch phần 2 19:30 ngày 26/12, phần 3 19:30 ngày 27/12, caption theo `dang-bai.md`, bìa `out/ld002/tiktok/ld002-phan-N-bia.png`. Kiểm tra nội dung của TikTok cho phần 3 báo lỗi hai lần, vẫn lên lịch (kiểm tra bản quyền nhạc đạt).
