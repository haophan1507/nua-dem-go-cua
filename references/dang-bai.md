# Tiêu đề, ảnh bìa, mô tả (tham khảo)

Việc đăng do người làm tay. File giữ chuẩn tiêu đề và ảnh bìa dùng ở bước 2 và 7, cùng mô tả, caption, lịch để tham khảo khi đăng. Quan sát thể loại: `research/phan-tich-kenh.md` (2026-12-01); quy định YouTube đọc 2026-11-19, ghi rõ chỗ nào là ước đoán.

## 1. Tiêu đề YouTube

Công thức (chốt 2026-12-09):
- Truyện lẻ: `<TÊN TRUYỆN>: <câu móc> | <từ khóa thể loại>`
- Series: `<TÊN TRUYỆN>: <câu móc> | <Tên Series> <n> | <từ khóa thể loại>`

Ví dụ: `NỬA CHIẾC KIỆU HOA: đơn đặt cô dâu giấy ghi đúng ngón út cong của tôi | Truyện linh dị` (86 ký tự).

- `<TÊN TRUYỆN>` in hoa, 2–6 từ, trùng chữ bìa. Ưu tiên **nghịch lý hoặc đảo vai**: `ĐẠO SĨ GIẢ, ĐẠI SƯ THẬT`, `QUỶ GIẢ DẠNG THẦN TÀI`, `MA CÓ BẰNG TIẾN SĨ`. Quan sát 2026-12-01 trên cùng một kênh: tên nghịch lý 63–73k lượt, tên danh từ trơn 2 chữ (`GHÉP XÁC`, `TRẠI QUỶ`) 2–5k.
- `<câu móc>` viết thường kiểu câu, ngôi "tôi", nêu luật cấm hoặc điềm lạ, không nêu kết: `hai vị thần tài cùng gõ cửa, ông nội dặn thế là mạng vong`.
- `<từ khóa thể loại>` lấy từ `titleTag` trong `stories/genres.json`: `ld` "Truyện linh dị", `hm` "Truyện huyền môn", `pa` "Truyện phá án tâm linh". Đây là cụm người xem gõ khi tìm; các kênh cùng thể loại đều đặt cụm thể loại trong tiêu đề (`research/phan-tich-kenh.md`). Lượng tìm kiếm thật chưa đo (ước đoán).
- **Không ghi tên kênh và số tập trong tiêu đề**: YouTube đã hiện tên kênh dưới mỗi video, thứ tự tập nằm ở danh sách phát. Tên kênh có mặt qua hashtag `#nuademgocua` (mục 3).
- **Series**: tên series 2–4 chữ tiếng Việt dễ nhớ (series tên Hán Việt khó nhớ 25–39k lượt, quan sát 2026-12-01). Tập 1 không ghi series; từ tập 2 ghi `<Tên Series> <n>`. Mỗi tập vẫn có tên truyện riêng đứng đầu: tập series đánh số trung vị 29k, truyện lẻ 62k (cùng nguồn), nên mỗi tập phải tự đứng như một truyện lẻ.
- Cả tiêu đề ≤ 100 ký tự (NFC). Phần trước `|` đầu tiên (tên + câu móc) ≤ 78 ký tự. Xung đột nằm trong ~45 ký tự đầu (điện thoại cắt tiêu đề).
- Từ khóa motif trong câu móc khi tự nhiên (âm hôn, quỷ, đạo sĩ, thiên sư, xem bói, bát tự).
- **Đúng với truyện**: chữ trong tiêu đề phải có thật ở chương 1–2.
- Không viết né từ khóa bằng dấu chấm (`Kinh D.ị`) trừ khi đăng bị hạn chế thật; chưa kiểm chứng tác dụng.

**Mỗi tập một tiêu đề**, không A/B test. Ghi vào `dang-bai.md` của tập, mục "Tiêu đề YouTube" (đầu file, trong khối ```).

Khuôn tên truyện:
- `<Vai giả>, <vai thật>`: Đạo sĩ giả, đại sư thật.
- `<Quỷ/ma> <hành động của người>`: Quỷ giả dạng thần tài, Ma nữ phá án, Mạnh Bà ham ăn.
- `<Nghề> + <cõi âm>`: Thương nhân cõi âm, Tiệm ảnh âm dương, Phú bà âm phủ.
- `<Tình huống đời thường> + <tâm linh>`: Sau khi chết, tôi theo crush phá án; Âm sai bắt nhầm tôi xuống âm phủ.

## 2. Ảnh bìa (1280×720)

Composition `Thumbnail` (`src/Thumbnail.tsx`), mẫu tối âm dương cố định cho mọi tập:

| Vùng | Nội dung |
|---|---|
| Nền | Gần đen `#07070B`, ánh đỏ góc dưới trái, ánh xanh góc trên phải, khói mờ, vòng bát quái rất mờ sau cột chữ |
| Phải ~60% | Ảnh nhân vật (`thumbBg`) tràn mép phải, trên, dưới, mờ dần sang trái; mặt đặt bằng `thumbFace` (mục Neo mặt), nằm quanh (1.000, 300) |
| Trái: nhãn | `thumbTag` (mặc định "Truyện linh dị" cho `ld`, "Huyền môn" cho `hm`, "Phá án" cho `pa`), chữ nhỏ giãn, chấm đỏ và xanh hai bên |
| Trái: tên truyện | `thumbText`: in hoa, Oswald đậm, trắng, bóng đen; `*cụm*` đỏ có quầng sáng (0–1 cụm); tự ngắt dòng cho chữ to nhất, `\|` để ngắt tay (tối đa 4 dòng) |
| Trái: đáy | Logo + tên kênh |
| Góc dưới phải | Thuộc ảnh; YouTube đặt nhãn thời lượng ở đây, không đặt chi tiết quan trọng |

### Neo mặt

`"thumbFace": "x% y%"` = tâm mặt đo trên ảnh gốc; bìa đặt điểm đó vào (1.000, 300) trên bìa YouTube và (540, 1.400) trên bìa TikTok. `thumbZoom` (mặc định 1) = bề rộng ảnh / bề rộng ô ảnh 760 px; `coverZoom` (mặc định 1,1) cho bìa TikTok (ô ảnh 1.080 px); `coverFace` để khác vị trí ở bìa TikTok. Zoom nhỏ nhất mà ảnh vẫn phủ kín ô, xem trước: `npx remotion still src/index.ts Thumbnail out.png --props=<episode.json>`.

### Ảnh nhân vật

Người dùng tự tìm hoặc tự tạo ảnh. Tiêu chí:
1. **Minh họa kiểu anime hoặc bán thực, tông tối**, một nhân vật chính diện: mỹ nữ ma mắt đỏ, thiên sư áo đen cầm bùa, đạo sĩ đội nón, cô dâu áo đỏ. Kiểu ảnh này phủ cả bốn kênh trong mẫu ở bìa; khung cắt từ footage không dùng.
2. **Đúng truyện**: vật hoặc trang phục trên ảnh có trong truyện (bùa, chuông, hỉ phục, đèn lồng).
3. **Rõ ở cỡ nhỏ**: mặt chiếm ≥ 1/3 chiều cao ảnh, mắt có thần; có điểm đỏ hoặc xanh hợp tông kênh.
4. **Đặt được vào nửa phải**: ảnh dọc hoặc vuông từ 1.000 px, mặt ở nửa trên, không bị cắt; bìa TikTok chỉ thấy phần giữa và dưới của ảnh trong ô dưới.
5. Không chữ, không logo lớn trên ảnh.

Chuẩn hóa ảnh đã chọn: `node scripts/prep-thumb.mjs <mã> raw/anh.jpg` → `public/<mã>/thumb-bg.jpg`. Ghi nguồn ảnh vào `tap.md`.

Prompt mẫu khi tự tạo ảnh AI (thay phần trong ngoặc):
```
Dark Chinese supernatural illustration, semi-realistic anime style, [a beautiful female ghost in a red wedding dress / a young Taoist exorcist in black robes holding a yellow talisman],
[bối cảnh: red paper lanterns at night, misty temple, old graveyard], cinematic rim light in crimson red and cold blue, glowing eyes, smoke,
face clearly visible, subject on the right half, upper body, no text, no watermark, 3:4 vertical
```

### Kiểm tra trước khi tải lên

- [ ] Thu nhỏ còn ~160 px ngang vẫn đọc được tên truyện và nhận ra mặt nhân vật.
- [ ] Tên truyện trùng phần đầu tiêu đề; ảnh có trong truyện.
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

**Bìa từng phần** (`tiktok-NN-cover.png`, 1080×1920, composition `TikTokCover`): nền tối, nửa trên là cánh cửa làm tối; từ trên xuống: logo + tên kênh, **tên truyện to như bìa YouTube** (`thumbText`, cùng chỗ ngắt `|` và cụm tô đỏ), nhãn đỏ "PHẦN n/N", nhãn series (nếu có), cả khối trong dải y ~300–1.000. **Không đặt câu móc phần trên bìa** (khung chọn bìa cắt nhiều); câu móc (`parts[].hook`) chỉ nằm ở caption; ảnh nhân vật tràn nửa dưới, mờ dần lên trên. Chữ nằm trong dải y ~240–1.680 (lưới hồ sơ cắt còn 3:4, ước đoán).

Caption ghi vào `dang-bai.md` của tập, mục "Caption TikTok", mỗi phần một khối ```:

```
<TÊN TRUYỆN> (Phần n/N): <câu móc phần> | [<Tên Series> <n> | ]<từ khóa thể loại>
#truyenaudio #truyenlinhdi #nuademgocua #<motif>
```

- Câu đầu caption là tên truyện + câu móc phần, đuôi giống tiêu đề YouTube (series nếu có, rồi từ khóa thể loại); không ghi tên kênh vì tài khoản đã hiện. 3–5 hashtag cụ thể, có `#nuademgocua`. Một lời kêu gọi mỗi phần; link YouTube ở bio.
- Đăng full truyện, nhiều phần nối liền (`edit-yeu-cau.md` mục TikTok). Gom các phần một truyện vào một danh sách phát TikTok; caption phần n ghi rõ "(Phần n/N)".

## 5. Lịch

Chưa chốt. Gợi ý ban đầu: mỗi ngày 1 tập YouTube cùng giờ (kênh trong mẫu đăng 1 tập/ngày), TikTok mỗi ngày một phần. Chọn nhịp giữ được ≥ 12 tuần; chỉnh giờ theo analytics. Truyện linh dị được nghe nhiều buổi tối (ước đoán): thử khung 19:00–22:00.

## 6. Khai báo AI và nội dung hàng loạt (YouTube)

- **Phải khai báo** ("AI use" trong Studio) khi cảnh trông thật mà chưa từng xảy ra, làm người thật nói hoặc làm điều họ không làm. **Không cần** khi dùng AI viết kịch bản, tiêu đề, bìa minh họa, hoặc giọng đọc tổng hợp kể truyện hư cấu. Kiểm tra lại trước khi đăng tập đầu (support.google.com/youtube/answer/14328491).
- Quy tắc kiếm tiền yêu cầu nội dung không hàng loạt, giống nhau: mô tả riêng mỗi video, đổi footage và cách mở giữa các tập, kịch bản viết lại bằng lời kể riêng (`van-phong.md`) (support.google.com/youtube/answer/1311392).

## 7. Trước khi bấm đăng

- [ ] Tiêu đề dạng `<TÊN TRUYỆN>: <câu móc> | [<Tên Series> <n> | ]<từ khóa thể loại>`, ≤ 100 ký tự, khớp chương 1–2.
- [ ] Bìa qua checklist mục 2, tên truyện trùng tiêu đề.
- [ ] `status.mjs` không báo lệch tên truyện, câu móc giữa YouTube, bìa và TikTok.
- [ ] Mô tả riêng cho tập, hashtag cuối.
- [ ] Mục "AI use" trong Studio đúng với nội dung.
- [ ] Lịch đăng TikTok các phần và ghim bình luận dẫn về YouTube.

## 8. Đo và sửa

- **CTR hiển thị**: phần lớn kênh nằm trong 2–10%; chỉ sửa tiêu đề hoặc bìa khi CTR dưới ~2% kéo dài.
- **Chẩn đoán**: hiển thị nhiều mà CTR thấp → sửa bìa và tên truyện; CTR cao mà giữ chân thấp → tiêu đề hứa quá lời hoặc văn án yếu; giữ chân tụt mạnh trong 30 giây đầu → văn án hỏng; lõm ở giữa → thiếu điểm ngoặt hoặc trả câu móc quá muộn (đích là phút 4–6).
- Series: so lượt xem 7 ngày mỗi tập với tập 1 (`truyen.md` mục 6).
- Mỗi tập ghi vào `tap.md`: lượt xem sau 7 ngày, CTR, giữ chân. Sau 10 tập, so `ld`, `hm`, `pa` để chọn hướng.
