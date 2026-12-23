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
| Tiêu đề YouTube (một câu) | NỬA CHIẾC KIỆU HOA: đơn đặt cô dâu giấy ghi đúng ngón út cong của tôi | Truyện linh dị |
| Nhân vật: tên → cách gọi cố định | Mạc Đồng (tôi), ông Mạc (cha), cô Hà, bác Lương, ông Tần (Tần Trọng Sơn), thầy Thạch |
| Bối cảnh | Trấn Lạc Hà, miền quê Việt Nam hiện đại |
| Độ dài: số chương, phút; cách đủ độ dài | 9 chương. ~10.826 chữ. ~45.3 phút (chỉnh nhịp 2026-12-09) |
| Chia phần TikTok | P1 chương 1–3 / P2 chương 4–6 / P3 chương 7–9 (2026-12-09) |
| Giọng: dịch vụ, model, giọng, tốc độ (nguồn chính: `voice` trong `episode.json`) | GenMax MiniMax speech-2.8-hd, giọng Cộng đồng Huyền Anh (22c9410f-1a4d-4530-9611-d9d427a8f0c7), gen tốc độ 1.0, tăng tempo 1.2 bằng ffmpeg khi dựng (đổi từ 1.1 ngày 2026-12-12) |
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
- 2026-12-23: xuất lại `out/thumb.png` theo mẫu bìa B (thêm thẻ nhãn thể loại, bỏ nút SUBSCRIBE). Tranh bìa còn theo lối cũ (nhân vật còn má hồng), chưa vẽ lại.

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
- 2026-12-08: làm bìa theo mẫu mới (font Noto Serif Display hẹp, logo cánh cửa, khói mực, nút đăng ký): `thumbText` "Nửa chiếc | *kiệu hoa*" (tô đỏ từ khóa), nút SUBSCRIBE, ảnh `ld001/bia-ld001.webp`, render ra `out/thumb.png`.
- 2026-12-08: ảnh bìa vẽ lại bằng Gemini (tài khoản /u/1) cho người cha hiện đủ người, thay `public/ld001/bia-ld001.webp`; bản gốc tải về ở `raw/art/bia/`. Vị trí: `thumbFace` 69% 41.7% (cô gái giữa) zoom 1.684, `coverFace` 53% 45.8% zoom 1.58.
- 2026-12-08: thay ảnh bìa bản 3 (người dùng gửi, người cha đứng sau cô gái), bản gốc ở `raw/art/bia/bia-ld001-v3.webp`; mẫu nền phông xanh mới. Vị trí: `thumbFace` 65% 41.7%, `coverFace` 64% 45.8%.
- 2026-12-08: đồng bộ tên truyện và câu móc: câu móc phần 1 đổi thành "Đơn đặt cô dâu giấy ghi đúng ngón út cong của tôi" (trùng tiêu đề YouTube, có ở chương 2); bìa TikTok thêm tên truyện to; tạo `dang-bai.md` của tập với tiêu đề YouTube và caption 3 phần TikTok.
- 2026-12-08: bìa TikTok bỏ câu móc phần, chỉ còn tên truyện và nhãn phần.
- 2026-12-09: dựng nét phẳng cảnh 5–10 (chương 2–3). opencode dựng bản đầu, Claude soát và tự sửa (mạng opencode lỗi): người chồng nhau, giày giấy nhỏ lại, bác Lương đi dép lưng còng, ghế đẩu, bàn đứng sau, xen hồi ức cậu cả và kiệu, bóng người lạ qua khe cửa kho, sửa VetMui lượn vuông góc. Render phần 1 `out/ld001/hoat-hinh-1-10.mp4` (12,9 phút, giọng thật).
- 2026-12-09: đổi khuôn tiêu đề theo chuẩn mới (`dang-bai.md` mục 1): đuôi "| Nửa Đêm Gõ Cửa XXXX" thay bằng "| Truyện linh dị" (86 ký tự); caption TikTok 3 phần đổi đuôi theo. Áp luôn cho tiêu đề ld002.
- 2026-12-09: dựng nét phẳng cảnh 11–21 (chương 4–6). opencode (kimi-k3.1-pro) viết đủ code ba chương rồi hết hạn mức tuần; Claude soát và tự sửa: thêm vai cô Hà già (tóc bạc, má hóp) dùng chung các cảnh hiện tại, sửa tư thế ngồi trên bậc, bát thuốc đặt trên bàn, tay đặt lên vai, kiệu trong hồi ức hạ đúng mặt đất, giấy biên lai và canh thiếp vừa khung, Đồng nấp sau gốc cây, ẩn bác Lương ở cảnh 13, chữ tro giữa khung không bị máy quay phóng theo. 235 nhịp, trung bình 3,3 giây.
- 2026-12-09: mở phần 3 nét phẳng (cảnh 22–37, chương 7–9): khai neo cảnh trong `index.ts`, vai dùng chung trong `src/tap/ld001/phang/vai-ld001.ts`. Giao agy (Antigravity, Gemini 4 Hydrogen) ba lượt song song; agy hết hạn mức tuần sau khoảng 6 phút. Chương 7 và 9 đã có code, Claude soát và sửa (neo sai, chỉ đỏ quấn sai chỗ, người hầu ngồi ghế, lò đốt lọt sang hành lang, chữ Hạnh trên đế giày, cận mặt cô Hà trên gối, băng tay ông Tần, chỗ ngồi trên bậc, vệt sáng cửa hé). Chương 8 (cảnh 27–31) chưa dựng.
- 2026-12-09: dựng nốt chương 8 (cảnh 27–31) bằng Claude vì agy hết hạn mức; 117 nhịp, qua `xem-nhip` không lỗi. Render phần 3 `out/ld001/hoat-hinh-22-37.mp4` (15,7 phút, cảnh 31 chậm nhất 10,8 khung/giây). Còn để nguyên: lửa trắng che mờ người đứng trước kiệu, tay hai người ở cảnh 29 vẽ bằng hai vòng tròn, cảnh 37 nhịp kết dài 28 giây.
- 2026-12-09: bỏ thủ pháp mở bằng cảnh kho rồi lùi ba ngày (vì bản có hình, không còn là audio). Chương 1 mở bằng lời chào, tự giới thiệu con gái nhà hàng mã bốn đời và luật nhà nghề (bỏ đoạn văn án kể trước cảnh kho), rồi đi theo thời gian: thành phố, cô Hà gọi, xe đón, giày giấy. Cảnh trong kho chuyển nguyên vào chương 3 và kể đúng thứ tự. Chương 1 còn 719 chữ, chương 3 tăng lên 1.242 chữ; giọng chương 1 và 3 cần gen lại, mốc câu (`cau.json`) và cảnh `chuong-1.tsx`, `chuong-3.tsx` cần dựng lại.
- 2026-12-09: người dùng chỉ ra lỗ hổng cốt truyện (ngón út cong vô dụng, nhốt trong kho không lý do, Hạnh chết không rõ, ngày sinh của cô Hà đi trước việc lễ hỏng, cha biết và đi tìm họ khó hiểu, cha tự thiêu quá dễ, quyền lực nhà Tần và mục đích lễ chưa rõ, cú đảo cuối chưa rõ). Duyệt sườn nền truyện mới; viết lại `outline.md` thành 10 chương: lễ xung hỷ thật, Hạnh tự trầm 24 tháng 9, thầy Thạch lục sổ hộ tịch tìm ra Đồng sau khi lễ hỏng, cô Hà bị ép bằng nợ ngày 28 tháng 9, cha bị chặn ở bến đò rồi đổi mạng, nửa kiệu là kiệu của lễ Hạnh, cú đảo cuối là Hạnh đón cậu cả đi theo hôn ước cũ. Kịch bản chương 4 đến 9 cũ chưa sửa (bản cũ ở thư mục tạm, xem git). Hai ghi chú trong script (ch05 chỗ ở của Đồng, ch07 tiếng chân trần) đã được xử lý trong dàn ý, chưa viết vào chương.
- 2026-12-09: chốt dàn ý 10 chương: chia TikTok 4 + 3 + 3 chương; bỏ ngón út cong của Hạnh; làm rõ chữ ký cô Hà chỉ cung cấp dữ kiện và trói cô bằng nợ, không ràng buộc hôn ước. Chương 1: chờ người dùng duyệt cảnh thêm.
- 2026-12-09: người dùng duyệt dàn ý 10 chương và cho viết thêm chương 1. Đã viết lại `script/ch01–ch10`: ch01 thêm cảnh đời ở thành phố (904 chữ); ch02, ch03 sửa nhẹ (quyền lực nhà Tần, đêm nhận mặt, kiệu giữ cô tỉnh); ch04 đổi biên lai sang ngày hai mươi tám tháng chín; ch05 làm rõ chữ ký cô Hà, chỗ ở của Đồng, luật người giấy; ch06 mới (cha nói bằng giấy: Hạnh tự trầm, ông Tần tìm đến, bến đò); ch07 mới (đêm hàn y, cha đổi mạng và tự thiêu); ch08–ch10 là ch07–ch09 cũ đã sửa (dấu chân ướt, đòi lại hôn ước, Hạnh đón cậu cả). Tổng khoảng 11.640 chữ, ~48,7 phút. Bản cũ ở thư mục tạm của phiên làm việc. Việc còn lại: người dùng đọc duyệt, rồi `episode.json`, gen lại giọng cả 10 chương, `cau.json`, các cảnh `chuong-*.tsx`.
- 2026-12-09: người dùng góp ý sáu điểm: lý do bác Lương đặt giày ở tiệm cũ (phủ có người canh, tiệm ông Mạc nhà Tần kiêng, lửa của cha còn); bỏ câu lặp ở ch04; thầy Thạch hỏi dấu riêng trên người chứ không biết sẵn ngón út; viết rõ dòng cha giải thích chữ chừa lại cho cha ở ch06; bác Lương giữ cuộn chỉ vì là chỉ của Hạnh; chốt nghĩa luật (đốt hết là thanh thản, chừa lại thì vương vấn). Đã sửa ch01, 04, 05, 06, 07, 08, 10 và `outline.md`.
- 2026-12-09: đổi kết: Đồng đốt hết, kể cả mảnh giấy cuối, để cha thanh thản; mỗi hàn y vẫn đốt giấy cho cha. Thêm giải thích vì sao hồn cha còn: hơi tay thợ trong nửa kiệu (ch03, ch07). Việc kéo theo: tiêu đề chương 10 trong `episode.json`, cảnh 37 `chuong-9.tsx` (bỏ cảnh bỏ mảnh giấy vào túi, bỏ cửa tiệm hé), `art/ke-hoach-render-ld001.md` dòng 36.
- 2026-12-09: duyệt logic 10 chương, vá 7 lỗ hổng: tên Hạnh đã điểm lên kiệu nên hôn ước còn mở (ch06); Đồng nhớ cha đứng ở cửa không chạy (ch04, ch07); đêm nhận hơi được giải thích (ch07); người giấy cố ý duỗi thẳng ngón út, canh thiếp thật đã rút ra (ch09); cô Hà là sợi dây giữ Đồng, vì sao phải đợi hạ nguyên, vì sao Hạnh đón cậu cả (ch08, ch09); quản gia nộp sổ lên công an huyện (ch10); cha cảnh báo "họ sẽ ép con tự tay ký" (ch07). Thêm: nắm tóc Thạch là tóc Hạnh, ông Tần nhìn con ra đi, bản biên lai còn bị giữ. Tổng 12.179 chữ ≈ 51 phút; ch08 1.436, ch09 1.470, ch10 1.415 còn vượt 1.400. Việc còn: gen lại giọng, `cau.json`, các cảnh `chuong-*.tsx`; chưa xử lý trộn "mình/tôi" ở ch01, giải thích luật lặp năm lần, tên Hà và Hạnh gần âm.
- 2026-12-09: sửa văn phong: ch01 xưng "tôi" suốt chương, bỏ đoạn giải thích nghĩa luật (nghĩa chỉ nói ở ch03, ch07, ch10); tách 12 câu trên 35 chữ; bớt lặp ("Tôi hiểu", "rất lâu", "trắng như sáp", "Dân làm hàng mã đều biết"); góc bình bỏ câu nhắc lại nghĩa luật. `van-phong.md` thêm mục "Lời chào chương 1". Chưa đổi tên Hà/Hạnh (gần âm). Tổng ~50,6 phút; cần gen lại giọng.
- 2026-12-09: chỉnh nhịp theo góp ý "dài dòng, thiếu cao trào": gộp ch04+ch05 (cô Hà thú một lần), ch05 thêm thầy Thạch suýt bắt gặp trong kho, ch07 bỏ đoạn lộ kế hoạch, ch08 thêm nghi ngờ của thầy Thạch, ch09 rút còn một nửa phần hậu quả, ch01 thêm câu móc đầu truyện, đếm ngược ở ch03, ch04, ch07, ch08. Còn **9 chương, 10.548 chữ, ~44 phút**; TikTok 1–3 / 4–6 / 7–9. `episode.json` đã đổi tên chương (`startSec` cũ, build-audio sẽ ghi lại). Cần: gen lại giọng 9 chương, `cau.json`, các cảnh `chuong-*.tsx` (nội dung ch04–ch09 đã đổi nhiều, ch10 cũ không còn), soát `dang-bai.md`.
- 2026-12-09: ba subagent soát (logic, văn phong, dòng thời gian), Claude kiểm lại từng phát hiện rồi sửa. Đã sửa: đếm ngược lệch một ngày (nay mười hai / mười một / chín / chín ngày đã hết, hạ nguyên là ngày 14 kể từ hàn y); thầy Thạch đòi "giao kiệu" thay vì "đốt kiệu"; cô Hà lên thành phố nhìn từ xa để báo chiều cao; thầy Thạch tin kiệu đã quen hơi Đồng; tráo giấy trắng vào bụng người giấy; nhà Tần cho Hà giữ bản sao biên lai; bát nước đen gieo ở ch07; tên ghi bằng chỉ của chính người ấy không ai gỡ (ch07); quản gia có lý do khai; hồ/ao thống nhất; Đồng xưng "con" với bác Lương; nhiều chỗ nhãn người nói, văn dịch, lặp từ. Không nhận: đổi tiền sang tệ và công an sang cảnh sát (bối cảnh Việt Nam đã chốt). Còn bỏ ngỏ: Hạnh mang họ mẹ chỉ nói nửa câu ở ch09; hai ngày đầu Đồng chưa tìm cô Hà chưa có lý do rõ.
- 2026-12-09: soát 9 chương cho bản có hình, lập bang-canh.md (48 cảnh, quy tắc chung, đồ cần làm mới, đề xuất sửa chữ chưa làm).
- 2026-12-09: áp sáu đề xuất sửa chữ từ bang-canh.md (rút định nghĩa hàng mã ch1; dời định nghĩa hàn y lên đầu ch4; thêm hai câu hỏi xen lời thú của cô Hà; câu nối trước trang tro thứ hai ch6; câu nối bên lò ch7; gom kết cục thầy Thạch ch9). Số dòng trong bang-canh.md lệch nhẹ ở ch4, ch6, ch7, ch9.
- 2026-12-09: soát lần cuối cùng agy (nhận kịch bản dán trực tiếp vì agy chạy không đọc được file). Đã sửa: giờ Tý ở ch8, giải thích ngón út duỗi thẳng, chi tiết cô Hà chép canh thiếp, giấy đỏ để trống, hàn y giải thích ở lần đầu (ch3), ch7 mở đầu có đoạn Đồng rời kho, tên khâu bằng chỉ của Hạnh chỉ bác Lương giữ, nguồn lụa tráo, cậu cả, vài câu văn. Không nhận: chuẩn hóa viết hoa sau dấu hai chấm (chữ chỉ đọc thành tiếng), rút chữ viết trên tro, tách xung hỷ và cưới âm. Nền ch1 cảnh 1.4 sửa thành tiệm hàng mã.
- 2026-12-09: vòng soát hai cùng agy (agy chạy với toàn quyền theo lời người dùng, không file nào bị đổi). Sửa: quản gia gõ cửa khách phòng (ch3), biên lai gốc (ch4), dãy hàng nước sát tiệm (ch1), vài lặp từ, siết, hốc hác; bang-canh.md thêm mục bổ sung; tap.md và outline.md đồng bộ bản 9 chương. Không nhận: đổi lời giải thích chữ cha viết cho thầy Thạch (ch6), bỏ câu ngón út duỗi thẳng (ch8), đổi Hạnh thành con nuôi (ch9), gộp câu ngắn.
- 2026-12-09: viết lại mục Các chương và Chia phần TikTok trong outline.md theo bản 9 chương; status.mjs nay đọc 9 chương.
- 2026-12-11: thêm bước trộn hiệu ứng. Kịch bản bỏ chữ "Khụ", "Cạch", "Cộc" (ch03, ch05), thay bằng mốc `[ho-khan 1.3]`, `[cach-go 0.8]`, `[chia-khoa-xoay 1.8]`, `[go-cua-ba-tieng 1.5]`; giọng không đọc mốc, `moc-cau` chèn khoảng lặng. `sfx-moc.json`: 58 hiệu ứng (36 nhấn, 22 nền) cho 9 chương. `tron-am` ghi `public/ld001/tron.wav` -14 LUFS, `render-canh` dùng file này trước `giong.wav`. Thử trên giọng tạm kịch bản mới: chạy được, hiệu ứng đúng mốc. Chưa nghe bằng tai. Khi dựng lại cảnh theo kịch bản mới, neo `'Khụ'`, `'Khụ#2'`, `'Cạch'` trong `chuong-1.tsx` đổi thành `'[ho-khan]'`, `'[ho-khan]#2'`, `'[cach-go]'`. Thứ tự còn lại: gen lại giọng 9 chương, `moc-cau --giong-that`, dựng lại cảnh, `tron-am`, render.
- 2026-12-12: gen lại giọng 9 chương theo kịch bản mới (Huyền Anh, 47.988 credit), `moc-cau --giong-that`: 881 câu, 44,0 phút, không câu nào lệch tốc độ, năm mốc hiệu ứng im lặng đúng chỗ (sửa lỗi dời mốc trong `moc-cau`). Bỏ drone dưới lời kể, nền là không khí thật (nhận xét của người dùng khi nghe demo). `tron-am`: 61 hiệu ứng, -14 LUFS, đỉnh thật -2,2 dBTP; bản nghe ở `out/ld001/tron-ca-tap.mp3` và `out/ld001/nghe-*.mp3`. `cau.json` nay theo giọng mới nên các cảnh dựng theo kịch bản cũ mất neo, phải dựng lại trước khi render.
- 2026-12-12: đổi tempo 1,1 sang 1,2 theo yêu cầu người dùng (không gen lại). Khớp lại mốc câu: 40,4 phút, 268 chữ/phút, không câu nào lệch; trộn lại `tron.wav` -14 LUFS, đỉnh thật -2,2 dBTP. TikTok 3 phần mỗi phần khoảng 13 phút.
- 2026-12-12: theo người dùng, chỉ dùng âm thanh khi cần: bỏ nền không khí (gió, phòng kín, đêm làng), tiếng chó, khóc, gà gáy, đèn pin, chuyển hồi ức, năm tiếng giật mình; giấy cháy và nước hồ thành tiếng ngắn. Còn 38 hiệu ứng (35 nhấn, 3 nền: đám cháy, tiệc cưới, đốt kiệu), -14 LUFS.
- 2026-12-12: render bản YouTube cả tập trên máy Windows (vulkan, 6 luồng): `out/ld001/hoat-hinh.mp4` 40,5 phút, có màn hình miễn trừ 5 giây ở đầu; mốc chương ghi ở `out/chapters.txt`. Cảnh 16 lỗi lúc render vì nhịp tim (`Mach`) gặp nhịp 16 khung, đã sửa `Mach` và `VetMui` cho nhịp ngắn. Nối sẵn ba đoạn nguồn TikTok (`hoat-hinh-1-10`, `11-21`, `22-37`). TikTok chưa render theo người dùng; NVENC cần driver NVIDIA ≥ 610 (máy đang 596.71), tạm dùng `--encoder=sw`.
- 2026-12-12: theo người dùng (tiếng ho lấn câu "Ông đã đi mười năm", chữ bật tách dấu): chuẩn tiếng nhấn đổi từ thấp hơn giọng 2–4 dB sang 8–10 dB (`edit-yeu-cau.md`); `tron-am` thêm `nhanDb` (mặc định -6) và cho tiếng nhấn nhường lời kể (nén theo giọng). Người dùng nghe bản so sánh và duyệt. Chữ bật đổi sang Noto Serif. Render lại cả tập: `out/ld001/hoat-hinh.mp4` 40,5 phút; nối lại ba đoạn nguồn TikTok. TikTok chưa render.
- 2026-12-12: người dùng duyệt khung thử TikTok; render 3 phần TikTok bằng x264 (`--encoder=sw`, 12 phút): `out/tiktok-01.mp4` 12,8 phút, `tiktok-02` 12,7 phút, `tiktok-03` 15,1 phút, 1080×1920. Đã xem khung đầu, cuối từng phần. `status` báo bước 6 xong.
- 2026-12-21: xuất lại bìa YouTube và ba bìa TikTok theo chuẩn mới (logo avatar, bỏ ảnh cánh cửa); bìa cũ cất ở `.tmp/ld001-bia-cu/`. Cắt ba Short xem thử ở `out/short/`: cô dâu giấy (45,5 giây), tiếng ho trong kiệu (54,8 giây), bụng người giấy (49,6 giây). Chờ người dùng duyệt bìa và chọn Short.
- 2026-12-21: người dùng duyệt Short 2 (tiếng ho trong kiệu). Thêm mô tả YouTube và chữ của Short vào `dang-bai.md`, chờ duyệt. Chưa tải lên YouTube.
- 2026-12-21: người dùng duyệt tiêu đề, mô tả YouTube và chữ của Short trong `dang-bai.md`. Chờ người dùng tải bản đầy đủ lên YouTube và chọn ngày đăng.
