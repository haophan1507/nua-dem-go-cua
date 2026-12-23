# Phân tích kênh linh dị (2026-12-01, thêm kênh 2026-12-02)

Nguồn số liệu cho `references/truyen.md`, `van-phong.md`, `dang-bai.md`. Dữ liệu thô (danh sách video, metadata, ảnh bìa, phụ đề tự động, khung hình) ở `research/data/` (ngoài git), script chuyển phụ đề ở `research/analysis-scripts/`.

**Cách lấy**: 60 video gần nhất mỗi kênh (tiêu đề, lượt xem, thời lượng) qua `yt-dlp --flat-playlist`; 3 video mỗi kênh (2 video nhiều lượt xem nhất và 1 video mới nhất) có thêm metadata, ảnh bìa, phụ đề tự động tiếng Việt, khung hình ở 0:03, 0:40, 5:00, 20:00. Phụ đề tự động có lỗi chính tả. Lấy số liệu bằng `yt-dlp` **không** đặt `lang=vi` (đặt `lang=vi` thì lượt xem và số đăng ký bị đọc sai đơn vị).

## Danh sách kênh

| Kênh | Link | Đăng ký | Thể loại | Tham khảo gì |
|---|---|---|---|---|
| Mê Truyện Linh Dị | youtube.com/channel/UCmgPKYQJqK_uWS2yCHi6yoA | 8.060 | Truyện ngắn linh dị lẻ | Toàn bộ |
| Miểu Miểu Linh Dị | youtube.com/channel/UCLIKrvhbLSEOxm-Xe-MuDKA | 12.600 | Linh dị, trinh thám theo series | Toàn bộ |
| Tiểu Phúc Tinh | youtube.com/@tieuphuctinh9 | 53.200 | Huyền môn hài theo series | Toàn bộ |
| Hỷ Hỷ Linh Dị | youtube.com/channel/UCR7-iJD74gqoUylyC-MC3lQ | 33.400 | Pháp y, đạo sĩ, phá án (nhãn trinh thám và linh dị) | Toàn bộ |
| Tiểu Dương Audio | youtube.com/channel/UCLsZ7UVx7yFTVJynLWQIlAw | 11.800 | Trinh thám, kinh dị đời thường, truyện lẻ | Toàn bộ; không có huyền môn |
| Mây Mây Audio | youtube.com/channel/UCWsD5QrMYTazEZJlOO5HFxg | 14.600 | Kinh dị đời thường, tận thế, quy tắc, trinh thám | Toàn bộ; không có huyền môn |
| Bibimbap Bắp | youtube.com/@BibimbapBắp | 1.790.000 | Kể lại phim kinh dị (người thật) | **Chỉ câu chuyện**: ý tưởng, câu gây tò mò, chỗ cắt tập. Không theo định dạng hình, thời lượng, dẫn chuyện |

## Tổng quan (4 kênh đầu)

| | Mê Truyện | Miểu Miểu | Bibimbap Bắp | Tiểu Phúc Tinh |
|---|---|---|---|---|
| Hình | Nấu ăn, sticker, sóng âm, phụ đề | Pha đồ uống, thanh chữ đăng ký chạy dưới | Người kể trước mic, đèn vàng | Tô màu, phụ đề |
| Giọng | AI, 205–240 từ/phút | AI, 277–293 từ/phút | Người thật, 253–266 | AI, 264–280 |
| Thời lượng | 35–60 phút | 30–60 phút | 60–95 phút/tập, 2–3 tập/phim | 30–80 phút, tổng hợp 3–4 giờ |
| Lượt xem | 2k–73k, đang giảm | 2k–33k, đang giảm | 37k–210k | 6k–83k, giảm, series mới hồi lên 23k |

## Tiêu đề

- **Mê Truyện** `[ Truyện Linh Dị ] | TÊN IN HOA | Audio Nấu Ăn`: video thắng đều nghịch lý hoặc đảo vai: *Đạo sĩ giả, đại sư thật* 73k, *Quỷ giả dạng thần tài* 63k, *Quỷ dẫn hồn* 44k, *Pháp sư phá án* 39k. Gần đây đổi sang danh từ 2 chữ (*Ghép xác*, *Trại quỷ*, *Họa cốt*): 2–5k.
- **Miểu Miểu** `[ Truyện Linh Dị ] TÊN | Series #n`: tên tập 2 chữ Hán Việt lặp nhiều (Đoạt mệnh 3 lần, Tráo mệnh 2 lần). Tập #1 cao nhất (*Mỡ người* 33k, các tập sau ~10k). Chuyển sang trinh thám: 2–4k.
- **Bibimbap** `Tên Việt hóa Tập 1/2 II câu tò mò II Phim Ma Bắp Kể`: phần gây tò mò ở câu phụ (*Lớp học 18, vắng 17*; *3 lần thức giấc lúc giữa đêm*). Tập 1 khoảng gấp đôi tập 2.
- **Tiểu Phúc Tinh** `[ Truyện Linh Dị ] TÊN | SERIES N | kênh | Tô Màu`: tên theo nghề, dịch vụ tâm linh (*Xem tướng hồn*, *Bắt quỷ làm giàu*). *Mệnh Thiên Sát 2* 83k, tập 25 còn 11k.

## Ảnh bìa

- Mê Truyện: nền đen khói, chữ in hoa trắng rất to 55–60% bên trái, nhân vật AI anime mắt đỏ bên phải, nhãn nhỏ trên, tên kênh dưới. Tối giản, đồng bộ.
- Miểu Miểu: cùng bố cục, nhiều lớp chữ (ô vàng tên kênh dọc, nhãn thể loại vàng, series + #n đỏ, tên tập trắng, hoa sen).
- Bibimbap: mặt người kể bên trái, số tập "1" đỏ rất to, hình đặc trưng của phim, font bút lông.
- Tiểu Phúc Tinh: gần Mê Truyện, nền xám khói, tên series trong ô đỏ, ảnh AI vàng kim hoặc đỏ đen, hoa sen trắng.

## Mở đầu

| Kênh | Thứ tự | Tới câu móc |
|---|---|---|
| Mê Truyện | Chào + miễn trừ (8 giây) → đọc văn án (~25 giây) → cảnh căng | 8 giây |
| Miểu Miểu | Câu móc ở giây 0 (~20 giây) → chào + kêu gọi đăng ký → truyện | 0 giây |
| Tiểu Phúc Tinh | Nhạc hiệu 5 giây → câu móc hài → chào → "Chuyện này phải kể từ…" | 5 giây |
| Bibimbap | Chào → thể loại, tên phim → hứa cảm xúc → miễn trừ → ~2 phút mới vào truyện | không móc |

Văn án 4 nhịp: thân phận → sự cố → đẩy cao → câu chốt đảo ngược ("Bởi vì tôi cũng là hàng thật."). Câu móc mạnh nhất kết bằng câu thoại gây sốc ("Anh, bây giờ em có thể giết người được chưa?").

## Chỗ gây tò mò và thời điểm trả

- Luật cấm, điềm báo: "một vị thần tài vào nhà thì đại cát, hai vị vào nhà thì mạng vong".
- Nhục trước, trả sau: bạn cùng phòng chê "đồ nhà quê", về sau quỳ xin vẽ bùa cứu mạng.
- Nghịch lý hài: ma có "hai bằng tiến sĩ, một bằng anh hùng".
- Nhận vật ám ảnh: xác cô dâu là bạn gái mất tích 3 năm.

Trả câu móc: *Quỷ giả dạng thần tài* 5:51 (nhắc lại luật 8:19); *ma có bằng tiến sĩ* 4:03; *Ghép xác* 3:12 nhắc tên, 12:41 trả; *Mỡ người* 17:24 cảnh quỳ đầu, 38:38 cao trào.

## Cấu trúc và nhịp

- Ba kênh audio: ngôi "tôi", câu ngắn, nhiều thoại. Câu móc → thả vào cảnh nguy → phút 2–3 lùi kể bối cảnh → phút 4–6 trả một phần → điều tra, bóc lớp → cao trào, trả đũa → câu treo cuối → kêu gọi.
- Từ chuyển cảnh dày (bỗng, lúc này, đột nhiên, rốt cuộc, hóa ra): 2–4 lần mỗi 10 phút.
- Bibimbap: bình luận cá nhân xen kể, "các bạn" ~1 lần/phút; cắt tập ở chỗ lộ bí mật lớn.
- Hình ba kênh audio: một video nền dễ xem chạy suốt, không minh họa theo truyện; nhịp do kịch bản quyết định.

## Hỷ Hỷ Linh Dị (thêm 2026-12-01)

Mẫu: 60 video gần nhất; 4 video đọc phụ đề, ảnh bìa (3 video nhiều lượt xem nhất và 1 video mới nhất).

**Số liệu**
- Trung vị 55k/video, cao nhất 357k (gấp ~10 lần số đăng ký). Nửa cũ trung vị 60k, nửa mới 49,5k (video mới chưa đủ thời gian tích lượt xem).
- Truyện lẻ (45 video): trung vị 62k. Tập series đánh số (15): 29k.
- Tên có đạo sĩ, huyền môn, pháp y (15): trung vị 67k.
- Thời lượng trung vị ~68 phút, dài nhất ~3,7 giờ.
- Nhãn "Truyện Trinh Thám" (44 video) trung vị 60k, nhãn "Linh Dị" (16) 41,5k.

**Tiêu đề**: `[Truyện ...] TÊN IN HOA | SERIES n | Audio Vẽ Tranh`. Tên thắng ghép hai thế giới: *Khi đạo sĩ trở thành pháp y* 357k, *Huyền môn phá án* 316k, *Pháp y phá án* 308k, *Kẻ sát nhân thiên tài* 288k. Series nối bằng chữ Hán Việt khó nhớ (*Ngô Tứ*, *Roi đánh linh hồn*): 25–39k.

**Ảnh bìa**: nền khói, tên truyện trắng in hoa bên trái, nhân vật AI nữ bên phải; ô vàng dọc ghi tên kênh kèm tem "Độc quyền" hoặc "New"; nhãn đỏ "Full series".

**Mở đầu**: văn án vào ngay giây 0, ~20–50 giây, kết bằng câu chốt, rồi mới chào kênh. Giọng AI 271–289 từ/phút. Nền vẽ tranh, tô màu.

**Câu chuyện** (mẫu văn án)
- Đạo sĩ nhận lại gia đình toàn bác sĩ: nói "con biết nói chuyện với người chết", cả nhà tưởng là pháp y. Hiểu lầm hài làm động cơ cả truyện.
- Thuê lại nhà hát ma: bảy người chết đều câm và mất một mảnh xương trong cổ. Chi tiết lạ, cụ thể, lặp ở mọi nạn nhân.
- Tiệm sửa đồ cho người chết: sửa xong thấy ba giây ký ức. Năng lực có giới hạn rõ, mỗi món đồ một vụ; cuối văn án là vết sẹo của người cha đã mất 12 năm.
- Pháp y: điện thoại của xác chết đuối vừa gửi tin nhắn lúc 2 giờ sáng.

**Cuối truyện**: câu đúc kết ("con người đôi khi còn khó siêu độ hơn người chết") hoặc tin nhắn đặt vụ mới kèm thù lao.

## Tiểu Dương Audio và Mây Mây Audio (thêm 2026-12-02)

Mẫu: 60 video gần nhất mỗi kênh; 2 video nhiều lượt xem nhất mỗi kênh đọc phụ đề và xem ảnh bìa. Cả hai kể truyện hiện đại, bối cảnh Trung Quốc, ngôi "tôi", giọng AI: gần với `pa` và kinh dị đời thường hơn là huyền môn. Tiêu đề trả về tiếng Anh nếu lấy số liệu mặc định; tiêu đề thật là tiếng Việt (lấy bằng `lang=vi`, chỉ dùng cho chữ, không dùng cho số).

**Số liệu**

| | Tiểu Dương | Mây Mây |
|---|---|---|
| Trung vị / cao nhất | 36,5k / 363k | 26k / 235k |
| Thấp nhất | 7,2k | 3,6k |
| Thời lượng trung vị | 39 phút (30–143) | 47 phút (37–106) |
| Giọng (đếm từ phụ đề) | 260–273 từ/phút | 263–264 từ/phút |

- **Tiểu Dương**: tên có án, tội, hoàn hảo, giết (11 video) trung vị 46k; có ma, hồn, oán, quỷ (5) 41k; ba tên "hoàn hảo" (*Vụ án hoàn hảo* 136k, *Màn kịch hoàn hảo*, *Tai nạn hoàn hảo*) đều trên 70k. Video mới tụt (7–47k).
- **Mây Mây**: tận thế, mạt thế (16 video) trung vị 43,5k; kinh dị, ma (12) 24k nhưng chứa hai video cao nhất; trinh thám, án (8) 35,5k; xuyên sách (5) 12k. Một nửa video mới nhất 5–14k.
- Hai video cao nhất của Mây Mây là kinh dị đời thường có luật cấm trong tên: *Trường mẫu giáo kinh hoàng* 235k, *Nửa đêm xin đừng mở cửa* 209k.

**Tiêu đề**: Tiểu Dương `[TRUYỆN] TÊN IN HOA`, tên 2–5 chữ, thường cụm danh từ có vế đối lập (*Vụ án hoàn hảo*, *Đừng ăn nấm*, *Đưa mẹ về nhà*). Mây Mây `[Truyện Audio] TÊN | MÂY MÂY AUDIO`, tên dài hơn, có luật hoặc tình huống (*Nửa đêm xin đừng mở cửa*, *Quy tắc dành cho nhân viên giao hàng ở chung cư An Dương*).

**Ảnh bìa**: cả hai cực đơn giản, không có khói hay bát quái. Tiểu Dương: nhãn giấy xé trắng bên trái chứa tên truyện chữ đen, ảnh nhân vật AI bên phải. Mây Mây: nền ô vuông trắng, tên truyện chữ to xám đậm chiếm hai phần ba trái, ảnh minh họa AI chiếm một phần ba phải (phòng bỏ hoang, cô gái váy trắng trong hành lang tối). Chưa biết bìa sáng hay tối ảnh hưởng gì đến lượt xem; mẫu bìa của kênh mình vẫn tối.

**Mở đầu** (văn án, vào truyện ngay giây 0)
- *Bảy đại tội* (363k): hiện trường và lời đe dọa: gã 200 cân bị ép nuốt 50 cân đồ ăn ngoài đến chết; cảnh sát nghi mục tiêu kế tiếp là "tôi".
- *Vụ án hoàn hảo* (136k): lời hứa với người nghe: "ngay từ câu đầu tiên tôi đã nói cho bạn đáp án; đọc xong bạn sẽ quay lại đọc lại đoạn này". Kể rõ ngày, nơi, một vụ chết đuối nhìn như tin xã hội thường.
- *Trường mẫu giáo kinh hoàng* (235k): người mẹ nghe lỏm trẻ con kể bạn bị nhốt phòng tối đánh chết, nhắn hỏi thì mẹ đứa bé bảo nó ăn uống rất tốt: có mâu thuẫn ngay trong năm câu.
- *Nửa đêm xin đừng mở cửa* (209k): tin nhắn lúc nửa đêm "trời lạnh rồi, đắp chăn nhé" kèm ảnh chính mình đang ngủ, trong nhà chỉ có mình. Câu chào kênh chen vào **sau khoảng 40 giây**, giữa cảnh nguy, rồi truyện chạy tiếp.
- Kết: cảm ơn, nhắc like, share, đăng ký, hẹn tập sau. Tiểu Dương dừng ở một câu hỏi bỏ ngỏ ("rốt cuộc là cái gì đây?").

**Dùng cho kênh mình**
- Câu tên kênh đặt sau cảnh nguy (khớp luật hiện có ở `truyen.md` mục 4).
- Tốc độ đọc 260–273 từ/phút cho giọng AI ở các kênh này, sát mức 266 chữ/phút đang dùng; vẫn phải đo lại trên giọng của mình.
- Thể loại `pa` có thêm hai kênh trinh thám nhỏ (11,8k và 14,6k đăng ký) đạt trung vị 26–36k: số liệu cho `pa` vẫn là mẫu nhỏ.

## Anh Chàng IT: mẫu hình nét phẳng (thêm 2026-12-08)

Kênh @anhchangit, 21,4 nghìn người đăng ký, 56 video (xem 2026-12-08). Tóm tắt truyện văn học, kiếm hiệp, dân gian, video 15–70 phút. Người dùng chọn làm mẫu hình cho kênh. Video xem mẫu: `https://www.youtube.com/watch?v=_5_rdRhJT6E`.

- Nhân vật nét phẳng rất đơn giản: đầu tròn, mắt chấm, thân ngắn, viền đậm. Nền vẽ kỹ hơn nhiều (phố cổ đêm trăng, vườn có hòn non bộ).
- Cứ vài giây có một thay đổi: nhân vật ló ra sau tảng đá, bóng lén đi ngang, số "10" bật lên, mắt hóa đồng xu, cổ dài ra.
- Phụ đề cứng ở dưới. Giọng kể vui, cà khịa.

## Dạ Hành Dị Tạp: dân gian Việt Nam, hình nét phẳng (thêm 2026-12-22)

Kênh @DạHànhDịTạp, 12,5 nghìn đăng ký, 32 video dài từ 2026-11-03 đến 2026-12-18. Mẫu: số liệu cả 32 video; phụ đề 6 video (đọc trọn một, còn lại đọc đoạn mở hoặc kết); bìa cả 32; khung hình 75 giây đầu của 3 video.

**Số liệu**
- Tổng 4,83 triệu lượt; riêng *Thần Trùng - Chiếc Khăn Tang Thứ Ba Mươi Hai* 2,97 triệu (62%). Trung vị cả kênh 35 nghìn.
- Trung vị theo ngày đăng: 10–26/11 (13 video ngay sau video lớn) 88 nghìn; 28/11–10/12 (10 video) 32 nghìn; từ 11/12 (4 video, còn mới) 14,5 nghìn.
- Tên gắn với tín ngưỡng quen thuộc có video cao: *Bùa Lỗ Ban* 234 nghìn, *Thiên Linh Cái* 233 nghìn, *Heo Năm Móng* 166 nghìn; nhưng *Duyên Âm* chỉ 17 nghìn. Năm video tên không gắn với tín ngưỡng quen thuộc: 11–19 nghìn.
- Truyện nối tập tụt: *Ma Giấu Tây Bắc* 22, 11, 9 nghìn.
- Khoảng 155 chữ/phút, 4.600–5.100 chữ mỗi video hơn 30 phút.
- Theo bình luận của chính kênh (khoảng tháng 11/2026): chưa bật được kiếm tiền; video đầu có mã QR xin ủng hộ.

**Cách kể của video 2,97 triệu lượt**
- Câu đố đếm được: phát 31 khăn, đếm ra 32 đầu. Luật gọn: có khăn, có mặt, có tên là thành người ấy; mỗi lần mất một thứ là một nấc sợ.
- Đoạn xem lại nhiều nhất ở 12:53, khi người bố lỡ gọi tên con (phạm luật vì hoàn cảnh ép).
- Cú đảo ở khoảng 25 phút làm đổi nghĩa mọi cảnh trước: người kể là con trùng. Câu cuối kéo nỗi sợ ra màn hình điện thoại của người nghe.

**Hình, bìa**: nhân vật nét phẳng, nền tối, phụ đề cứng. Bìa 2–4 chữ to trắng đỏ, một hình lạ.

**Ước đoán**: đề tài đám tang quen thuộc và câu đố đếm được là lý do chính; chưa có tỷ lệ bấm và giữ chân để kiểm.
