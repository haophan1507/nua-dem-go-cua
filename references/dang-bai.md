# Tiêu đề, ảnh bìa, mô tả (tham khảo)

Người dùng tự tải file video lên; Claude cài đặt và lên lịch trong YouTube Studio khi được nhờ (mục 9). File giữ chuẩn tiêu đề và ảnh bìa dùng ở bước 2 và 7, cùng mô tả, caption, lịch để tham khảo khi đăng. Quan sát thể loại: `research/phan-tich-kenh.md` (2026-12-01); quy định YouTube đọc 2026-11-19, ghi rõ chỗ nào là ước đoán.

## 1. Tiêu đề YouTube

Khuôn (chốt 2026-12-23):
- Truyện lẻ: `[<nhãn>] <TÊN TRUYỆN>: <câu móc>`
- Series, từ tập 2: `[<nhãn>] <TÊN TRUYỆN>: <câu móc> | <Tên Series> <n>`

Ví dụ: `[Truyện linh dị] ĐỪNG MỞ CỬA BẰNG TAY TRÁI: mở tay trái là ra quán phở của người đã khuất` (89 ký tự).

- `<TÊN TRUYỆN>` in hoa, 2–6 từ, trùng chữ bìa. Ưu tiên **nghịch lý hoặc đảo vai**: `ĐẠO SĨ GIẢ, ĐẠI SƯ THẬT`, `QUỶ GIẢ DẠNG THẦN TÀI`, `MA CÓ BẰNG TIẾN SĨ`. Quan sát 2026-12-01 trên cùng một kênh: tên nghịch lý 63–73k lượt, tên danh từ trơn 2 chữ (`GHÉP XÁC`, `TRẠI QUỶ`) 2–5k.
- `<câu móc>` viết thường kiểu câu, ngôi "tôi", nêu luật cấm hoặc điềm lạ, không nêu kết: `hai vị thần tài cùng gõ cửa, ông nội dặn thế là mạng vong`.
- `<nhãn>` lấy từ `titleTag` trong `stories/genres.json`: `ld` "Truyện linh dị", `hm` "Truyện huyền môn", `pa` "Truyện phá án". Nhãn đứng đầu vì ở cột video đề xuất tiêu đề bị cắt sau khoảng 50 ký tự (ước đoán), đặt ở cuối thì người lướt không thấy. Sáu kênh cùng ngách đều đặt thể loại ở đầu, trong ngoặc vuông (quan sát 2026-12-23).
- **Không ghi tên kênh trong tiêu đề**: YouTube đã hiện tên kênh dưới mỗi video. Tên kênh có mặt qua hashtag `#nuademgocua` (mục 3).
- **Series**: tên series 2–4 chữ tiếng Việt dễ nhớ (series tên Hán Việt khó nhớ 25–39k lượt, quan sát 2026-12-01). Tập 1 không ghi series; từ tập 2 ghi `<Tên Series> <n>`. Mỗi tập vẫn có tên truyện riêng đứng đầu: tập series đánh số trung vị 29k, truyện lẻ 62k (cùng nguồn), nên mỗi tập phải tự đứng như một truyện lẻ.
- **Độ dài** (đếm theo NFC): câu móc tối đa 45 ký tự, đích cả tiêu đề 90 ký tự, giới hạn cứng 100. Xung đột nằm ngay trong tên truyện và đầu câu móc, vì điện thoại cắt tiêu đề.
- **Tập series vượt 100 ký tự** thì bỏ đuôi `| <Tên Series> <n>` khỏi tiêu đề; tên series và số tập đã có trên bìa và trong danh sách phát.
- **Tập phá án**: tên truyện hoặc câu móc phải nói ra nghề hay năng lực lạ của nhân vật (ví dụ Khương Dực nghe được âm thanh cuối cùng của người đã khuất).
- Từ khóa motif trong câu móc khi tự nhiên (âm hôn, quỷ, đạo sĩ, thiên sư, xem bói, bát tự).
- **Đúng với truyện**: chữ trong tiêu đề phải có thật ở chương 1–2.
- Không viết né từ khóa bằng dấu chấm (`Kinh D.ị`) trừ khi đăng bị hạn chế thật; chưa kiểm chứng tác dụng.

**Mỗi tập một tiêu đề khi đăng**; được thử tiêu đề và bìa khác trên video đã đăng theo mục 8. Ghi vào `dang-bai.md` của tập, mục "Tiêu đề YouTube" (đầu file, trong khối ```).

Khuôn tên truyện:
- `<Vai giả>, <vai thật>`: Đạo sĩ giả, đại sư thật.
- `<Quỷ/ma> <hành động của người>`: Quỷ giả dạng thần tài, Ma nữ phá án, Mạnh Bà ham ăn.
- `<Nghề> + <cõi âm>`: Thương nhân cõi âm, Tiệm ảnh âm dương, Phú bà âm phủ.
- `<Tình huống đời thường> + <tâm linh>`: Sau khi chết, tôi theo crush phá án; Âm sai bắt nhầm tôi xuống âm phủ.

## 2. Ảnh bìa (1280×720)

Composition `Thumbnail` (`src/Thumbnail.tsx`), mẫu tối âm dương cố định cho mọi tập:

| Vùng | Nội dung |
|---|---|
| Nền | Gần đen `#07070B`, hai ánh nền theo thể loại, vật trung tâm của truyện (`thumbVat`) thành bóng tối viền sáng màu nhấn sau cột chữ (`edit-yeu-cau.md` mục Ảnh bìa) |
| Phải ~60% | Ảnh nhân vật (vẽ bằng code qua `thumbCode`) tràn mép phải, trên, dưới, nằm quanh (1.000, 300) |
| Trái: nhãn | Thẻ nền màu đặc ngay trên tên truyện, chữ lấy từ `thumbTag`: "TRUYỆN AUDIO LINH DỊ" cho `ld`, "TRUYỆN AUDIO HUYỀN MÔN" cho `hm`, "TRUYỆN AUDIO PHÁ ÁN" cho `pa`. Tập series có thêm một hàng tên series và số tập nằm ngay trên nhãn |
| Trái: tên truyện | `thumbText`: in hoa, Freeman, trắng, bóng đen; `*cụm*` tô màu nhấn của truyện (`thumbMau`, mặc định theo thể loại) (0–1 cụm); tự ngắt dòng cho chữ to nhất. Quy tắc khi viết: tối đa 2 dòng, giữ bằng cách tự ngắt với `\|` vì mã không chặn số dòng |
| Góc trái trên | Logo + tên kênh, cỡ nhỏ |
| Góc dưới phải | Thuộc ảnh; YouTube đặt nhãn thời lượng ở đây, không đặt chi tiết quan trọng |

### Ảnh nhân vật (vẽ bằng code)

Ảnh nhân vật trên bìa vẽ bằng code: `"thumbCode": "<mã>"` trong `episode.json`, bìa là một component trong `src/tap/bia-code.tsx` (nhận `doc` để vẽ bản dọc TikTok; khung 760×720 cho YouTube, 1080×960 cho TikTok). Mẫu: bìa ld003. Tập mới vẽ thêm một component và đặt `thumbCode` (chưa đặt thì chưa render được bìa). Tiêu chí:
1. **Một khoảnh khắc chính của truyện, ban đêm**: nhân vật chính lo sợ, thứ ma quái phía sau (hồn ma xanh lạnh, vật trung tâm như kiệu hoa), có điểm đỏ hoặc lửa hợp tông kênh.
2. **Đúng truyện**: vai, trang phục, đồ vật đúng như trong các cảnh.
3. **Rõ ở cỡ nhỏ**: mặt nhân vật chính to, nằm quanh giữa phần ảnh; vật trung tâm thấy được trọn hình dạng.
4. Bản YouTube chỉ thấy khoảng 560 px bên phải của khung (phần trái mờ dần dưới mép mực); đừng đặt thứ quan trọng sát mép trái.
5. Không chữ trên ảnh.
6. **Đáng sợ hơn dễ thương**: thứ ma quái hoặc vật trung tâm chiếm diện tích ít nhất bằng nhân vật chính (ước đoán, chưa có số).
7. Không dùng má hồng, giọt mồ hôi, miệng gợn sóng cho nhân vật trên bìa; nỗi sợ thể hiện bằng mắt, bóng đổ và ánh sáng.


### Kiểm tra trước khi tải lên

- [ ] Thu nhỏ còn ~160 px ngang vẫn đọc được tên truyện và nhận ra mặt nhân vật.
- [ ] Tên truyện trùng phần tên đứng ngay sau nhãn trong ngoặc vuông của tiêu đề; ảnh có trong truyện.
- [ ] Mặt không bị cắt, không bị chữ đè; góc dưới phải không che mặt.
- [ ] Đặt cạnh bìa các tập trước vẫn cùng một mẫu.

```bash
node scripts/render-episode.mjs ld001 --only=thumb    # out/thumb.png
```

## 3. Mô tả YouTube

Ghi vào `dang-bai.md` trong thư mục tập, hai mục "Mô tả YouTube" và "Câu hỏi ghim bình luận".

```
🎧 Truyện audio linh dị: <văn án rút gọn 1–2 câu, ~130–165 ký tự, có từ khóa chính, không nêu kết>

<Tóm tắt 3–5 câu, ~250–350 ký tự: tôi là ai, vụ gì, luật cấm hoặc điềm lạ, 1–2 nút thắt; dừng trước cao trào>

🔔 Đăng ký Nửa Đêm Gõ Cửa và bật chuông để nghe truyện linh dị mới mỗi ngày.

⚠️ Nội dung hư cấu, mang tính giải trí.

☯️ #truyenaudio #truyenlinhdi #nuademgocua #<thể loại hoặc motif>
```

- Mô tả riêng cho từng video. 150 ký tự đầu phải tự đứng một mình.
- Hashtag: 3 bắt buộc `#truyenaudio #truyenlinhdi #nuademgocua` (3 hashtag đầu hiện trên tiêu đề), thêm 1 theo thể loại (`#truyenhuyenmon`, `#truyenkinhdi`) hoặc motif (`#amhon`, `#thiensu`). Đổi tên kênh thì đổi hashtag kênh.
- Câu hỏi ghim: bám đúng lựa chọn trong truyện ("Nếu là bạn, bạn có mở cửa cho vị thần tài thứ hai không?"); không lộ kết.

## 4. TikTok

**Đồng bộ tên truyện và câu móc (chốt 2026-12-08)**: tên truyện giống hệt nhau ở tiêu đề YouTube, bìa YouTube (`thumbText`), bìa TikTok và caption TikTok; câu móc phần 1 trùng câu móc tiêu đề YouTube (viết hoa chữ đầu); câu móc mỗi phần trùng `parts[].hook`. `node scripts/status.mjs <mã>` báo chỗ lệch.

**Bìa từng phần** (`tiktok-NN-cover.png`, 1080×1920, composition `TikTokCover`): nền tối có ánh xanh, ánh đỏ; từ trên xuống: logo + tên kênh, **tên truyện to như bìa YouTube** (`thumbText`, cùng chỗ ngắt `|` và cụm tô đỏ), nhãn đỏ "PHẦN n/N", nhãn series (nếu có), cả khối trong dải y ~300–1.000. **Không đặt câu móc phần trên bìa** (khung chọn bìa cắt nhiều); câu móc (`parts[].hook`) chỉ nằm ở caption; ảnh nhân vật tràn nửa dưới, mờ dần lên trên. Chữ nằm trong dải y ~240–1.680 (lưới hồ sơ cắt còn 3:4, ước đoán).

Caption ghi vào `dang-bai.md` của tập, mục "Caption TikTok", mỗi phần một khối ```:

```
[<nhãn>] <TÊN TRUYỆN> (Phần n/N): <câu móc phần>[ | <Tên Series> <n>]
#truyenaudio #truyenlinhdi #nuademgocua #<motif>
```

- Câu đầu caption theo khuôn tiêu đề ở mục 1: nhãn trong ngoặc vuông, tên truyện, số phần, câu móc phần; series từ tập 2 thêm ` | <Tên Series> <n>` ở cuối; không ghi tên kênh vì tài khoản đã hiện. 3–5 hashtag cụ thể, có `#nuademgocua`. Một lời kêu gọi mỗi phần; link YouTube ở bio.
- Đăng full truyện, nhiều phần nối liền (`edit-yeu-cau.md` mục TikTok). Gom các phần một truyện vào một danh sách phát TikTok; caption phần n ghi rõ "(Phần n/N)".

## 5. Lịch

**Short (chốt 2026-12-21)**: mỗi video đăng tối đa 2 Short, đăng sau khi bản đầy đủ đã công khai.

**YouTube (chốt 2026-12-23)**: hai tập mỗi tuần, đăng thứ Tư và thứ Bảy, 19:00 giờ Việt Nam.

**TikTok**: chặng này không đăng TikTok. Khi đăng lại, gợi ý ban đầu là mỗi ngày một phần.

## 6. Khai báo AI và nội dung hàng loạt (YouTube)

- **Phải khai báo** ("AI use" trong Studio) khi cảnh trông thật mà chưa từng xảy ra, làm người thật nói hoặc làm điều họ không làm. **Không cần** khi dùng AI viết kịch bản, tiêu đề, bìa minh họa, hoặc giọng đọc tổng hợp kể truyện hư cấu. Kiểm tra lại trước khi đăng tập đầu (support.google.com/youtube/answer/14328491).
- Quy tắc kiếm tiền yêu cầu nội dung không hàng loạt, giống nhau: mô tả riêng mỗi video, đổi cảnh dựng và cách mở giữa các tập, kịch bản viết lại bằng lời kể riêng (`van-phong.md`) (support.google.com/youtube/answer/1311392).

## 7. Trước khi bấm đăng

- [ ] Tiêu đề dạng `[<nhãn>] <TÊN TRUYỆN>: <câu móc>`, series từ tập 2 thêm ` | <Tên Series> <n>`; câu móc tối đa 45 ký tự, cả tiêu đề tối đa 100 ký tự; khớp chương 1–2.
- [ ] Bìa qua checklist mục 2, tên truyện trùng tiêu đề.
- [ ] `status.mjs` không báo lệch tên truyện, câu móc giữa YouTube, bìa và TikTok.
- [ ] Mô tả riêng cho tập, hashtag cuối.
- [ ] Mục "AI use" trong Studio đúng với nội dung.
- [ ] Lịch đăng TikTok các phần và ghim bình luận dẫn về YouTube (chặng này không đăng TikTok).

## 8. Đo và sửa

- **CTR hiển thị**: phần lớn kênh nằm trong 2–10%.
- **Thử bìa, tiêu đề trên video đã đăng**: hỏi người dùng trước, từng video. Trước khi đổi, ghi vào `tap.md` lượt hiển thị và tỉ lệ nhấp theo ngày, tách theo nguồn.
- **Mốc đọc**: 7 ngày sau khi đổi, và video đã có ít nhất 3.000 lượt hiển thị kể từ lúc đổi; chưa đủ thì chờ, tối đa 14 ngày. Hết 14 ngày vẫn chưa đủ thì ghi "không đủ số để kết luận" và giữ chuẩn mới.
- **So trong cùng một nguồn lưu lượng** (video đề xuất với video đề xuất), vì tỉ lệ các nguồn thay đổi theo thời gian.
- Nếu dùng nút "Thử nghiệm và so sánh" của Studio thì ghi nguyên kết luận của YouTube vào `tap.md`; bảng ngưỡng dưới đây không dùng cho phép thử đó.

Ngưỡng để tham khảo, không phải luật:

| Tỉ lệ nhấp sau khi đổi | Việc làm |
|---|---|
| Từ 2,5% trở lên | Giữ. Chuẩn mới áp dụng cho mọi tập |
| Từ 1,3% đến dưới 2,5% | Chưa rõ. Vẫn dùng chuẩn mới cho tập sau, và thử mẫu bìa còn lại |
| Dưới 1,3% | Xem lại giả thuyết. Hỏi người dùng có đổi lại bìa cũ không |

- **Chẩn đoán**: hiển thị nhiều mà CTR thấp → sửa bìa và tên truyện; CTR cao mà giữ chân thấp → tiêu đề hứa quá lời hoặc văn án yếu; giữ chân tụt mạnh trong 30 giây đầu → văn án hỏng; lõm ở giữa → thiếu điểm ngoặt hoặc trả câu móc quá muộn (đích là phút 4–6).
- Series: so lượt xem 7 ngày mỗi tập với tập 1 (`truyen.md` mục 6).
- Mỗi tập ghi vào `tap.md`: lượt xem sau 7 ngày, CTR, giữ chân. Sau 10 tập, so `ld`, `hm`, `pa` để chọn hướng.

## 9. Cài đặt và lên lịch trong YouTube Studio

Chuẩn lấy từ ld003, áp dụng cho ld002 ngày 2026-12-22. Làm trên Studio bằng Claude in Chrome, ở bản nháp người dùng đã tải lên. Người dùng cho ngày giờ; chưa cho thì hỏi. Kiểm đúng tập bằng độ dài video (các tập đều tên file `hoat-hinh.mp4`).

| Ô | Giá trị |
|---|---|
| Tiêu đề, mô tả | Chép nguyên từ `dang-bai.md` của tập (thay cả mô tả mặc định của kênh) |
| Hình thu nhỏ | `out/thumb.png` của tập |
| Danh sách phát | Theo thể loại: `ld` "Truyện linh dị", `hm` "Truyện huyền môn", `pa` "Truyện phá án tâm linh" |
| Đối tượng | Không dành cho trẻ em; không giới hạn độ tuổi |
| Nội dung được trả tiền để quảng cáo | Không |
| Sử dụng AI | Có |
| Thẻ từ khóa | truyện audio, truyện ma, truyện kinh dị, nghe truyện đêm khuya, nửa đêm gõ cửa (mặc định của kênh) |
| Ngôn ngữ video, tiêu đề và mô tả | Tiếng Việt |
| Danh mục | Phim và hoạt hình |
| Bình luận | Bật, kiểm duyệt cơ bản, ai cũng bình luận được |
| Phối lại | Cho phép video và âm thanh |
| Màn hình kết thúc | Mẫu lấy của video gần nhất: nút đăng ký, video phù hợp nhất với người xem, danh sách phát của thể loại (20 giây cuối) |
| Thẻ (card), phụ đề | Không thêm |
| Hiển thị | Lên lịch công khai, giờ Việt Nam; không đặt công chiếu |

Short: không dành cho trẻ em, không quảng cáo trả tiền, có dùng AI (mục 5).

Sau khi lên lịch: mở lại trang chi tiết của video để kiểm các ô, rồi ghi ngày giờ và địa chỉ video vào nhật ký `tap.md`.

File để đăng: chạy `node scripts/gom-dang.mjs`, lấy trong `out/<mã>/youtube/` và `out/<mã>/tiktok/`. Render lại tập hay sửa `dang-bai.md` thì chạy lại.
