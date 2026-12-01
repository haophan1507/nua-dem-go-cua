# Phân tích 4 kênh audio linh dị (2026-12-01)

Nguồn số liệu cho `references/truyen.md`, `van-phong.md`, `dang-bai.md`. Dữ liệu thô (danh sách video, metadata, ảnh bìa, phụ đề tự động, khung hình) ở `research/data/` (ngoài git), script chuyển phụ đề ở `research/analysis-scripts/`.

**Cách lấy**: 60 video gần nhất mỗi kênh (tiêu đề, lượt xem, thời lượng) qua `yt-dlp --flat-playlist`; 3 video mỗi kênh (2 video nhiều lượt xem nhất và 1 video mới nhất) có thêm metadata, ảnh bìa, phụ đề tự động tiếng Việt, khung hình ở 0:03, 0:40, 5:00, 20:00. Phụ đề tự động có lỗi chính tả. Chưa lấy được số người đăng ký chính xác.

| Kênh | Link | Thể loại |
|---|---|---|
| Mê Truyện Linh Dị | youtube.com/channel/UCmgPKYQJqK_uWS2yCHi6yoA | Truyện ngắn linh dị lẻ |
| Miểu Miểu Linh Dị | youtube.com/channel/UCLIKrvhbLSEOxm-Xe-MuDKA | Linh dị, trinh thám theo series |
| Bibimbap Bắp | youtube.com/@BibimbapBắp | Kể lại phim kinh dị (người thật) |
| Tiểu Phúc Tinh | youtube.com/@tieuphuctinh9 | Huyền môn hài theo series |

## Tổng quan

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
