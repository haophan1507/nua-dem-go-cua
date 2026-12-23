# ld003: Đừng mở cửa bằng tay trái

<!-- Mẫu hồ sơ tập. Chép thành episodes/<thể-loại>/<mã>-slug/tap.md khi mở tập mới.
     Ô trống = chưa quyết. Ghi "gợi ý: ..." khi đã đề xuất nhưng chưa chốt. -->

- **Truyện nguồn**: ld003, stories/linh-di/ld003-dung-mo-cua-bang-tay-trai.md
- **Bước hiện tại**: 6 (dựng, render)
- **Cập nhật**: 2026-12-17

## Quyết định

| Mục | Giá trị |
|---|---|
| Thể loại (`ld` / `hm` / `pa`) | `ld` (người dùng chốt 2026-12-12: bản linh dị thuần, không có lớp bệnh tâm lý) |
| Series: tên, tập số (hoặc truyện lẻ) | truyện lẻ |
| Điểm: hook / twist / độ dài / dễ nghe / luật và không khí (≥ 15/25) | 5 / 4 / 4 / 4 / 5 = 22/25 |
| Kênh khác đã kể (ngày dò, nơi dò, bản tìm được) | Tự sáng tác. Dò 2026-12-12 trên YouTube (chưa đăng nhập). Từ khóa "truyện ma quán phở cánh cửa": 12/15 kết quả đầu có "quán phở" trong tên, phần lớn là motif "quán phở thịt người" (cao nhất 2,4 triệu lượt), một bản "quán phở ma" 362 nghìn lượt. Từ khóa "cánh cửa mở bằng tay trái mô hình": không có bản nào trùng ý. Kết luận: motif quán phở rất đông, nên tên truyện không lấy "quán phở" làm chữ chính và twist tuyệt đối không phải "nấu bằng thịt người". **Còn bỏ ngỏ**: chưa dò TikTok. |
| Luật cấm hoặc nghi lễ trung tâm (một câu, nguyên văn) | gợi ý: "Ăn ở quán ấy, phải chừa lại một miếng cuối trong bát." Luật của quán (lộ sau cái chết thứ tư): "Quán ăn đủ năm mạng thì quán đi." |
| Văn án (câu chốt) | gợi ý: "Và người duy nhất biết quán ấy nằm ở đâu, là tôi." |
| Tiêu đề YouTube (một câu) | chốt 2026-12-17: `ĐỪNG MỞ CỬA BẰNG TAY TRÁI: cửa kho nhà tôi mở tay trái thì ra quán phở năm ghế \| Truyện linh dị` |
| Nhân vật: tên → cách gọi cố định | gợi ý: xem bảng tên trong `outline.md` |
| Bối cảnh | gợi ý: Việt Nam, thị xã Sơn Bình (tên đặt), khoảng năm 2006, kể lại sau hai mươi năm. Ngoại lệ bối cảnh Việt như ld001, vì phở và "bố làm trong Nam" là chất Việt. |
| Độ dài: số chương, phút; cách đủ độ dài | gợi ý: 10 chương, khoảng 11.500 chữ, khoảng 43 phút; có cảnh hành động chương 8 |
| Chia phần TikTok | 4 phần (chương 1–3, 4–5, 6–7, 8–10), xem `outline.md` |
| Giọng: dịch vụ, model, giọng, tốc độ (nguồn chính: `voice` trong `episode.json`) | GenMax MiniMax speech-2.8-hd, giọng Huyền Anh (22c9410f-1a4d-4530-9611-d9d427a8f0c7), gen tốc độ 1,0, tempo 1,2. **Chương 1, 2, 3, 4, 5, 6, 7, 8, 9, 10 đã duyệt (1, 2, 4, 6, 7, 8 có chỗ ghép, cắt tay): không gen lại, không chạy `--force` cho các chương này.** Bản cất riêng: `audio/da-duyet/` |
| Bìa: khoảnh khắc vẽ (`thumbCode` trong `src/tap/bia-code.tsx`); chữ = tên truyện trong tiêu đề | Thư sợ, tay trái trên nắm cửa hé ánh vàng, bên trong là bóng người đứng bếp không rõ mặt; `thumbMau` #F2B84B; `thumbVat` cánh cửa xanh rêu (cần vẽ) |
| Teaser TikTok 60–90 giây | |

## Tiến độ

- [x] 1. Chọn truyện
- [x] 2. Dàn ý: `outline.md`, có mục "Khác biệt"
- [x] 3. Viết chương: `script/chNN.tts.txt`
- [x] 4. Soát TTS: báo cáo `normalize-vi.mjs` sạch; đã đọc lướt bắt lỗi theo mục 4B (`san-xuat.md` 1), ghi nhật ký
- [x] 5. Giọng: `audio/chNN.mp3`
- [ ] 6. Dựng, render: `src/tap/<mã>/`, `out/`

## Nhật ký

- 2026-12-12: mở tập từ ý tưởng "Cánh cửa" của người dùng. Người dùng chốt: bản linh dị thuần; người giúp là thầy tâm linh; quán phở hiện ra với mọi người vì những người chết đã phạm luật. Dò YouTube, chấm 22/25, viết dàn ý nháp chờ duyệt.
- 2026-12-13: người dùng sửa: mô hình là bộ Lego bình thường trên nóc tủ, một ngày biến mất; "tôi" là con gái (Thư); tên truyện "Đừng mở cửa bằng tay trái"; quán ăn đủ năm mạng thì biến mất, luật lộ ra sau cái chết thứ tư; người thứ năm là người quan trọng (chọn: mẹ), công an, tôi và thầy hợp sức, hình nhân thế mạng; bố không biết mình đã chết, chỉ muốn về nhà, lạc vào bộ Lego, thấy khách vào thì chết trân. Đổi slug thành `ld003-dung-mo-cua-bang-tay-trai`, viết lại dàn ý lần 2, chờ duyệt.
- 2026-12-13: người dùng sửa tiếp: anh Vũ tò mò múc một bát nhỏ nước dùng nếm cạn, không ngờ vẫn tính; từ lúc cạn bát tới lúc chết là một ngày một đêm; mẹ đã ăn cạn bát thứ năm, nửa sau truyện chạy đua với giờ. Sửa luật và chương 4–9 trong `outline.md`.
- 2026-12-14: người dùng góp ý: không chào đầu chương 1; từ chương 2 kể theo dòng thời gian; luật chỉ lộ khi tôi tự ngộ hoặc ông Nhẫn quan sát rồi phán; manh mối nói thoáng qua, tách xa nhau; tiếng ngân nga đổi thành cái đài; không ai nhớ nổi mặt người đứng bếp; chương 5 mở bằng tay phải vẫn ra quán, mắt người nhìn bình thường; thêm lý do hai anh em không biết bố mất; ông Nhẫn làm phép hình nhân, chích tay tôi; cao trào chương 9 có miệng răng nanh mọc từ chấm đỏ, hình nhân phình nước rồi nổ. Viết dàn ý lần 3 (có bảng dòng thời gian), viết nháp chương 1 (1.339 chữ, normalize-vi sạch), chờ duyệt chương 1.
- 2026-12-15: người dùng chốt: chương 1 kể thẳng vào chuyện, bỏ văn án tóm tắt và cảnh nhảy tới trước vì làm mất bí ẩn. Viết lại chương 1 mở bằng bưu kiện của bố; cảnh chú Hiển mở cửa bằng tay phải dời hẳn về chương 5. Kiểu mở trong dấu vân tay đổi thành `cảnh lạ trong nhà`.
- 2026-12-15: người dùng tự sửa vài câu chương 1 và chốt: đoạn mẹ vào Nam hồi tháng Ba lộ quá, bỏ khỏi chương 1, để dành cho chương 6 (ghi nguyên văn trong `outline.md`). Thay bằng đoạn bố hứa hè về, tôi gạch lịch bằng bút đỏ (gieo cho ngày khoanh đỏ ở chương 3). Đổi chữ số trong câu người dùng thêm sang chữ.
- 2026-12-15: người dùng duyệt chương 1. Viết nháp chương 2 (1.187 chữ, normalize-vi sạch): quán to bằng thật, không nhớ nổi mặt người đứng bếp, chị Loan ăn rồi quên, tôi thử tay trái tay phải bảy lần, ba tiếng gõ muôi quen đến lạ. Chờ duyệt.
- 2026-12-15: người dùng tự sửa chương 2 (chị Loan ăn nhanh dần, tôi thèm; thêm đoạn bữa cơm tối không ai ngửi thấy mùi). Soát lại: sửa câu quán to ra, tách câu bát phở, bỏ chữ "chết đói", nối lại câu mở bằng tay phải bị mất, viết gọn đoạn bữa cơm (mẹ lắc đầu, mắt không nhìn lên). Chương 2 còn 1.256 chữ, normalize-vi sạch. Dàn ý chương 3 đổi theo: mẹ nói không ngửi thấy gì thay cho "nhà bên nấu".
- 2026-12-15: người dùng duyệt chương 2, chốt: kho rất bé, quán phở sau cửa dài gấp đôi (ghi vào bối cảnh `outline.md`, sửa câu trong chương 2). Viết nháp chương 3 (khoảng 1.100 chữ): khách có việc mới tới nhà, đếm gạch người lạc vào, miếng cuối bị nhấc đi, mảng da sáng màu trên mu bàn tay, bố "gọi về" qua mẹ, áo sơ mi kẻ ô xanh, mẹ đứng trước cửa kho, vòng tròn đỏ ngày hai mươi tháng Sáu. Chờ duyệt.
- 2026-12-15: người dùng duyệt chương 3. Viết nháp chương 4 (khoảng 1.200 chữ): mẹ đi từ sớm với túi vải, quầy không có người đứng bếp, ba người ăn cạn bát lúc mười hai giờ trưa, hôm sau cùng giờ thì không qua khỏi. Chờ duyệt.
- 2026-12-15: người dùng góp ý chương 4: nước nhỏ từ mặt mấy cái bóng (chọn: từ miệng); hai người gục xuống bồn cầu; bố mất ba tháng mà giấu là vô lý; từ chương 4 viết theo mạch, không gò số chữ. Sửa: bố mất mùng ba tháng Năm do bị nước cuốn, hai mươi tháng Sáu là lễ bốn mươi chín ngày (thay trăm ngày); tro cốt gửi chùa vì kiêng đưa người mất ngoài đường vào nhà khi chưa cúng đủ ngày; vẫn giấu để anh Khải thi. Viết lại chương 4, sửa hai câu chương 3, sửa dàn ý. Chờ duyệt.
- 2026-12-15: người dùng chốt: ông Nhẫn là người nói câu về tục kiêng đưa người mất ngoài đường về nhà (chương 6). Đã ghi vào dàn ý.
- 2026-12-15: người dùng tự sửa rồi duyệt chương 4 (Thư bỏ chạy sớm hơn, hình ảnh mấy cái bóng kể lại khi đã trốn trong chăn); sửa lỗi gõ và nối ba câu. Viết nháp chương 5. Chờ duyệt.
- 2026-12-15: người dùng tự sửa chương 5; viết lại đoạn cuối chương cho gọn. Theo yêu cầu, viết nháp liền chương 6 đến chương 10, không gò số chữ. Chốt câu của bố ở chương 9. Đổi chia phần TikTok từ 3 sang 4 phần vì chương 1–4 nay dài khoảng 19 phút. Chờ duyệt cả tập.
- 2026-12-16: người dùng tự sửa chương 6, 7, 9. Soát lại, giữ bản của họ, chỉ chữa năm câu ở chương 6 và 7 (ngắt câu, đảo chữ, từ hơi cứng).
- 2026-12-16: người dùng chốt kịch bản 10 chương. Lập `bang-canh.md`: 84 cảnh, khoảng 49 phút, kèm phân vai gợi ý, đồ cần làm mới, âm thanh cần tìm. Sửa một câu chương 10 (cháu bé chạy từ trên gác xuống, vì buồng có tủ ở trên gác). Chờ quyết: phân vai, giọng.
- 2026-12-16: người dùng chốt thay chữ tượng thanh bằng tiếng thật. Đổi 11 chỗ ở chương 2, 4, 5, 6, 8, 9, 10 thành mốc hiệu ứng; tải 6 file CC0 từ Freesound (người dùng đồng ý), cắt thành 6 tiếng trong `public/sfx/`, ghi `sfx-giay-phep.md`. Người dùng duyệt cả sáu, tiếng vòi nước làm lại cho êm (chọn bản B).
- 2026-12-16: gen thử giọng chương 1 (Huyền Anh, speech-2.8-hd, tốc độ 1,0; 4.571 credit). Thô 4 phút 24 giây, sau tempo 1,2 còn 3 phút 40 giây, khoảng 284 chữ/phút (mới đo một chương). Ghi `voiceId` vào `episode.json`. Chờ người dùng nghe duyệt rồi mới gen tiếp.
- 2026-12-16: chương 1, chữ "bài" trong "Anh Khải vừa làm bài" bị rè từ file gốc. Gen lại riêng câu ấy ba bản (267 credit), ghép bản 2 vào `audio/ch01.mp3`. Chạy `gen-voice --force` chương 1 sẽ mất bản ghép. Chờ người dùng nghe lại.
- 2026-12-16: gen giọng chương 2 (5.635 credit), sau tempo 1,2 dài 4 phút 33 giây, khoảng 279 chữ/phút. Dò chỗ giọng mất đều: không có chữ nào rè như chữ "bài" ở chương 1. Chờ người dùng nghe.
- 2026-12-16: người dùng bỏ câu "Đó là món quà của bố." ở chương 2. Cắt thẳng trong `audio/ch02.mp3` và kịch bản, sửa hash trong `voice-meta.json` nên không phải gen lại.
- 2026-12-16: người dùng duyệt giọng chương 1 (bản ghép câu "Anh Khải vừa làm bài") và chương 2 (bản đã bỏ câu "Đó là món quà của bố."). Cất giọng và kịch bản hai chương vào `audio/da-duyet/`; `audio/ch01.mp3`, `audio/ch02.mp3` phải trùng với bản này. Gen các chương sau bằng `--only`.
- 2026-12-16: gen giọng chương 3 (4.846 credit), sau tempo 1,2 dài 3 phút 54 giây, khoảng 285 chữ/phút. Dò không thấy chữ nào rè. Chờ người dùng nghe.
- 2026-12-16: người dùng duyệt giọng chương 3, cất vào `audio/da-duyet/`.
- 2026-12-16: gen giọng chương 4 (7.163 credit), sau tempo 1,2 dài 5 phút 51 giây, khoảng 279 chữ/phút. Dò không thấy chữ nào rè. Chờ người dùng nghe.
- 2026-12-16: chương 4, người dùng chê chữ "quá" ("Tôi tự nhủ chắc trời nóng quá.") và "nhà vệ sinh" ("Người ta nói bà bán rau vào nhà vệ sinh…"). Gen lại hai câu, mỗi câu ba bản (399 credit), ghép bản 1 và bản 2 vào `audio/ch04.mp3`. Chờ người dùng nghe lại.
- 2026-12-16: người dùng chốt chương 4: chữ "quá" giữ bản đọc đầu, câu "Người ta nói bà bán rau vào nhà vệ sinh…" dùng bản gen lại số 2. Cất vào `audio/da-duyet/`.
- 2026-12-16: gen giọng chương 5 (6.680 credit), sau tempo 1,2 dài 5 phút 25 giây, khoảng 279 chữ/phút. Dò không thấy chữ nào rè. Chờ người dùng nghe.
- 2026-12-16: người dùng duyệt giọng chương 5, cất vào `audio/da-duyet/`.
- 2026-12-16: gen giọng chương 6 (8.338 credit), sau tempo 1,2 dài 6 phút 54 giây, khoảng 274 chữ/phút. Dò không thấy chữ nào rè. Chờ người dùng nghe.
- 2026-12-16: người dùng duyệt giọng chương 6, cất vào `audio/da-duyet/`.
- 2026-12-16: gen giọng chương 7 (5.927 credit), sau tempo 1,2 dài 4 phút 55 giây, khoảng 276 chữ/phút. Dò không thấy chữ nào rè. Chờ người dùng nghe.
- 2026-12-16: người dùng nghe lại chương 6, muốn sửa chữ "bình thản" ("Thư à, mẹ nói, bình thản như gọi tôi vào ăn cơm."). Gen lại câu ba bản (144 credit), ghép tạm bản 2 vào `audio/ch06.mp3`, chờ chọn. Trong lúc chờ, `audio/da-duyet/ch06.mp3` vẫn là bản trước khi sửa.
- 2026-12-17: người dùng chọn bản 2 cho câu "bình thản". Chương 6 chốt bản ghép này, đã cất đè vào `audio/da-duyet/ch06.mp3`. Chương 7 còn chờ duyệt.
- 2026-12-17: chương 7 sửa hai chỗ theo góp ý: câu "Anh Khải ơi" gen lại cho giống hét, âm cuối cao hơn (432 credit, tăng `pitch`); thêm nửa giây lặng trước "Thế còn bọn con?" (chèn 0,6 giây vào file gốc, vì khi dựng còn tăng tốc 1,2 lần). Ghép tạm bản 2 vào `audio/ch07.mp3`, chờ người dùng chọn bản, chưa cất vào `da-duyet`.
- 2026-12-17: người dùng chọn giữ bản cũ cho câu "Anh Khải ơi". Chương 7 chốt: bản đọc đầu, chỉ thêm nửa giây lặng trước "Thế còn bọn con?"; đã cất vào `audio/da-duyet/`.
- 2026-12-17: gen giọng chương 8 (4.540 credit), dài 3 phút 49 giây ở tempo 1,2. Chờ người dùng nghe, chưa cất vào `da-duyet`.
- 2026-12-17: chương 8 có tiếng khựng ở 0:51 (mẩu tiếng lẻ ngay trước "Vậy mà vòi nước"); đã tắt tiếng đoạn 61,25 đến 61,50 giây của file gốc, độ dài không đổi. Chương 8 từ đây là bản sửa tay, không gen lại. Chờ người dùng duyệt.
- 2026-12-17: người dùng duyệt chương 8, đã cất vào `audio/da-duyet/`. Gen chương 9 (6.289 credit), dài 5 phút 22 giây ở tempo 1,2, chờ người dùng nghe.
- 2026-12-17: người dùng duyệt chương 9 (không sửa tay), đã cất vào `audio/da-duyet/`. Gen chương 10 (3.724 credit), dài 3 phút 7 giây ở tempo 1,2, chờ người dùng nghe. Đủ giọng 10 chương, tổng khoảng 47 phút rưỡi.
- 2026-12-17: người dùng duyệt chương 10, đã cất vào `audio/da-duyet/`. Giọng cả tập xong, sang bước 6.
- 2026-12-17: khai vai nháp ở `src/tap/ld003/phang/vai-ld003.ts`, vẽ bảng nhân vật (`.tmp/ld003-nhan-vat.png`). Chờ người dùng chốt: phân vai, tên chương, câu móc 4 phần TikTok, tiêu đề, bìa.
- 2026-12-17: người dùng chốt phân vai, tên 10 chương, 4 phần TikTok và câu móc (ghi trong `episode.json`), tiêu đề YouTube, bìa (Thư đặt tay trái lên nắm cửa hé ánh vàng, trong có bóng người đứng bếp không rõ mặt; màu nhấn vàng nghệ #F2B84B; vật sau chữ là cánh cửa xanh rêu, phải vẽ mới). Bắt đầu dựng chương 1.
- 2026-12-17: dựng xong chương 1 (cảnh 1–7, 73 nhịp, 3 phút 40 giây), soát ảnh từng nhịp, render bản xem thử. Chờ người dùng duyệt rồi mới dựng chương 2.
- 2026-12-17: người dùng góp ý chương 1: hồi ức về bố hiện rõ mặt (áp dụng cho mọi hồi ức từ đây); khoảng sạch trên nóc tủ liền vân với mặt tủ, bỏ viền; anh Khải và mẹ ngồi trên ghế thật. Đã sửa, render lại, chờ duyệt.
- 2026-12-17: người dùng bảo dựng tiếp chương 2, 3, 4 (coi như duyệt chương 1). Dựng cảnh 8–30, soát ảnh từng nhịp, render bản xem thử (cảnh 24–27 dùng `--gl=angle` vì `vulkan` vẽ lặp hình ở vài cận cảnh). Chờ người dùng xem.
- 2026-12-17: người dùng góp ý chương 2. Đã sửa: nền cận bát phở là quán thật; mảng tường tróc trong kho thành màu xi măng; người đứng bếp che mắt bằng mũ và tóc mái, bỏ nhòe mặt; tay cầm đũa vẽ lại; thêm biểu cảm `hoangSo`, `kinhHai`. Áp dụng luôn cho chương 3, 4. Cảnh 8–30 render bằng `--gl=angle`.
- 2026-12-17: người dùng góp ý chương 3, 4 lượt hai. Đã sửa: lịch đứng yên trên tường ở mọi nhịp (trừ cận lịch); cảnh 25 đủ ba người ở mọi nhịp có ba bát; bà bán rau vã nước, lau mặt bằng tay gập khuỷu; mọi cảnh ăn ở chương 2, 3, 4 bỏ tay gốc khi có tay cầm đũa hoặc bưng bát. Render lại cảnh 8–30, chờ người dùng xem. Lịch ở chương 1 (đã duyệt) chưa đổi.
- 2026-12-18: nhịp "ba cái bát được đặt xuống quầy" căn theo tiếng `ba-bat-dat-quay`, cả ba bát đứng yên khoảng một giây trước khi cắt. Thêm `sfx-moc.json` cho chương 1–4 (31 tiếng nhấn, không có tiếng nền), cân mức từng tiếng bằng cách đo riêng phần hiệu ứng: tiếng trùng lời kể nhỏ hơn giọng khoảng 15 dB, tiếng rơi vào khoảng lặng nhỏ hơn khoảng 10 dB. Tiếng ghế kéo (16:34–16:41) tạm dùng `kieu-cot-ket`. Còn thiếu: máy khâu, cửa đóng sầm, chân ghế kéo trên gạch, điện thoại rơi vỡ, nồi sôi sùng sục.
- 2026-12-18: tải năm tiếng còn thiếu (máy khâu, cửa đóng sầm, ghế kéo, điện thoại rơi vỡ, nồi sôi), thay tiếng gỗ kẽo kẹt dùng tạm. Ghép chương 1–4 thành một phim: `out/ld003/hoat-hinh-1-30.mp4`. Chờ người dùng nghe.
- 2026-12-19: dựng xong chương 5–10 (cảnh 31–84), thêm 28 tiếng nhấn (sáu tiếng mới tải, nguồn ở `sfx-giay-phep.md`), bản trộn -14 LUFS. Người dùng báo tóc ướt anh Vũ lệch đầu: chuyển thành bộ phận `maiUot` vẽ liền trong đầu, người đội mũ chỉ có giọt nước. Render bằng `--gl=angle`, ghép cả tập 1–84 kèm màn hình miễn trừ: `out/ld003/hoat-hinh.mp4` (48 phút 13 giây). Chờ người dùng xem. Chưa làm: bìa, TikTok.
- 2026-12-19: người dùng góp ý bản cả tập. Đã sửa: ông Nhẫn có một con mắt đục đúng kịch bản (`matDuc` trong vai); tiếng gõ muôi thành "keng" (`go-muoi-keng`, `go-muoi-mot`, kể cả chữ trên hình); mẹ ở 47:16 rưng rưng bất ngờ (biểu cảm mới `rungRung`) thay vì hoảng sợ. Render lại 22 cảnh.
- 2026-12-19: người dùng duyệt bản phim cả tập. Vẽ bìa (`thumbCode` ld003, `thumbVat` cuaXanhReu) và xuất `out/thumb.png`, `out/tiktok-01..04-cover.png`. Chờ duyệt bìa. Chưa làm: bốn phần TikTok, `dang-bai.md`.
- 2026-12-19: người dùng duyệt bìa và mô tả (`dang-bai.md`). Lên lịch YouTube công khai 19:30 ngày 19/12/2026 (GMT+7), video đầu tiên của kênh: https://youtu.be/adX4BdpSSPk. Khai báo: không có quảng cáo trả tiền, có dùng AI (người dùng chọn). Chưa làm: bốn phần TikTok, caption TikTok, câu hỏi ghim.
- 2026-12-19: người dùng duyệt bìa. Xuất bốn phần TikTok `out/tiktok-01..04.mp4` (12:16, 11:27, 11:59, 12:42), thêm caption vào `dang-bai.md`. Script TikTok bỏ đoạn mờ đen ở hai đầu phần. Chờ người dùng xem.
- 2026-12-20: cắt năm đoạn Short xem thử ở `out/short/`, người dùng duyệt đoạn 2 (ba cái bóng) và 5 (hình nhân ăn thay). Tiêu đề, mô tả ở `dang-bai.md`.
- 2026-12-20: lên lịch hai Short lúc 19:30 (GMT+7): Short 2 ngày 20/12/2026 (https://youtube.com/shorts/OxWUWUwp8Gc), Short 5 ngày 21/12/2026 (https://youtube.com/shorts/EUvOcSo7gjs). Khai báo: không dành cho trẻ em, không có quảng cáo trả tiền, có dùng AI. Chưa gắn được "Video có liên quan" vì YouTube đòi chủ kênh xác minh một lần. Mô tả bản đầy đủ trên YouTube đang là bản mặc định của kênh, không phải bản trong `dang-bai.md`; chờ người dùng quyết có thay lại không.
- 2026-12-21: đổi lịch Short 5 sang 06:00 ngày 22/12/2026 (GMT+7) để thử giờ sáng. Short 2 đăng 19:30 ngày 20/12, tới 10:17 hôm sau được 689 lượt xem; ước lượng từ biểu đồ: khoảng 460 lượt tới 23:00, thêm khoảng 100 lượt từ 5:20 đến 7:20 sáng. So hai Short sau cùng số giờ đăng rồi mới chọn giờ.
- 2026-12-23: người dùng chọn mẫu bìa B (tranh vẽ lại: bóng người sau cửa to hơn, bé Thư bỏ má hồng và giọt mồ hôi; nhãn thể loại thay nút SUBSCRIBE). Đã xuất lại `out/thumb.png`. Bìa và tiêu đề trên YouTube chưa đổi.
- 2026-12-23 17:02: đổi trên YouTube (người dùng đồng ý, làm bằng Claude in Chrome): bìa mới (mẫu B) và tiêu đề mới "[Truyện linh dị] ĐỪNG MỞ CỬA BẰNG TAY TRÁI: mở cửa kho tay trái thì ra quán phở năm ghế". Mô tả chưa đổi (trên YouTube vẫn là mô tả ngắn, khác `dang-bai.md`). Số nền ngay trước khi đổi, tính từ khi xuất bản tới 17:00 ngày 23/12: 36.100 lượt hiển thị, tỉ lệ nhấp 1,3%, 949 lượt xem, 546 người xem riêng biệt, thời lượng xem trung bình 12:39, 70,1% lượt xem từ video đề xuất, 23,5% từ tính năng duyệt xem. Tính năng "Thử nghiệm" bìa có trong menu nhưng đòi xác minh tài khoản một lần, nên chưa dùng. Ngày đọc kết quả: 2026-12-30, khi đã có thêm ít nhất 3.000 lượt hiển thị; chờ tối đa tới 2027-01-06.
- 2026-12-23 17:04: thay mô tả trên YouTube bằng bản đầy đủ trong `dang-bai.md` (tóm tắt truyện, mười mốc chương), người dùng đồng ý. Khi đọc kết quả ngày 30/12, nhớ rằng mô tả đổi cùng ngày với bìa và tiêu đề; mốc chương có thể làm thời lượng xem trung bình xê dịch.

## Hiệu suất

Ghi sau 7 ngày đăng (số lấy từ YouTube Studio; dùng để chọn thể loại và sửa hook/bìa cho tập sau):

| Mốc | Lượt xem | CTR hiển thị | Giữ chân trung bình | Ghi chú |
|---|---|---|---|---|
| 7 ngày | | | | |
