# Soát kịch bản trước giọng đọc

Bản giao việc cho trợ lý đọc soát. Phiên điều phối giao nguyên file này kèm mã tập. Lớp máy là lệnh `node scripts/soat-kich-ban.mjs <mã>`, lớp đọc là trợ lý đọc.

## Phần chung: việc của người đọc soát

- Tìm chỗ sai. Không chấm hay dở và không đề nghị đổi cách kể.
- Đầu vào nằm trong thư mục tập `episodes/<thể-loại>/<mã>-*/`: các file kịch bản trong `script/`, dàn ý `outline.md` và file `soat.md`.
- Đọc trọn mọi chương trong `script/`, đọc `outline.md` và phần "Bảng của lớp máy" trong `soat.md`.
- Coi bảng của lớp máy là chỗ để dò, không phải kết luận: một dòng trong bảng chưa chắc là lỗi.
- Trước khi ghi một mục Cao, tự tìm xem kịch bản có giải thích ở chương khác không.
- Không sửa file nào.

### Sáu loại lỗi

1. Mâu thuẫn tình tiết.
2. Tên, con số, ngày giờ lệch.
3. Ai biết gì lúc nào.
4. Motif rủi ro (chi tiết dễ làm video bị hạn chế phân phối).
5. Văn án với tiêu đề. Lấy tiêu đề ở bảng tiêu đề của lớp máy trong `soat.md` (dòng "Tiêu đề (lấy từ …)" ghi rõ nguồn), viết ra từng điều tiêu đề hứa, rồi tìm điều đó trong lời dẫn, chương 1 và chương 2. Điều nào tới chương 3 trở đi mới có, hoặc không có trong truyện, thì ghi một mục.
6. Khác.

### Hai mức

- **Cao**: người nghe sẽ thấy sai, hoặc dễ bị hạn chế phân phối, hoặc tiêu đề hứa điều truyện không có.
- **Vừa**: nên sửa, không sửa vẫn đăng được.

### Kết quả trả về

Trả về một bảng đúng tám cột dưới đây, mỗi mục một dòng. Không tìm thấy gì thì nói rõ là không có mục nào.

```markdown
| Mã | Mức | Loại | Chỗ | Câu gốc | Vấn đề | Cách sửa | Trạng thái |
|---|---|---|---|---|---|---|---|
| S1 | Cao | Tên, con số, ngày giờ lệch | ch08:47 | "Bốn chỗ còn trống." | Chương 6 đã biết tên người thứ tư, nên chỉ còn ba chỗ. | Đổi thành "Ba chỗ còn trống." | mở |
```

- **Mã**: S1, S2, S3 theo thứ tự, không dùng lại mã đã có trong bảng.
- **Mức**: chỉ ghi `Cao` hoặc `Vừa`.
- **Chỗ**: dạng `chNN:dòng`.
- **Câu gốc**: chép nguyên văn từ kịch bản.
- **Vấn đề**: một đến hai câu.
- **Cách sửa**: cụ thể tới câu chữ khi được.
- **Trạng thái**: ghi `mở`.
- Gặp dấu gạch đứng trong một ô thì viết `\|`. Không xuống dòng trong ô.

## Phần của kênh

### Ngưỡng motif rủi ro

Truyện có án mạng, có người khuất không phải là lỗi; truyện phá án vốn xoay quanh điều đó.

- **Mức Cao**: tả chi tiết quá một, hai câu về máu me, tra tấn, trẻ nhỏ bị hại, tự hại; chỉ cách làm một nghi lễ hay một cách ra tay mà người nghe làm theo được; nói truyện hư cấu là có thật; từ nhạy cảm nằm ngay trong tiêu đề, chữ bìa hoặc 150 chữ mở đầu.
- **Mức Vừa**: từ trong bảng nói tránh của `references/van-phong.md` xuất hiện ở thân truyện mà chưa nói tránh.

### Phạm vi đọc thêm

- Tập series `pa`: đọc thêm `stories/pha-an/series-tieng-go-nua-dem.md` và soát cả sự khớp với các tập trước.
- Lời dẫn `script/loi-dan.tts.txt` (nếu có) cũng thuộc phạm vi đọc. Lỗi ở lời dẫn ghi ở cột Chỗ dạng `loi-dan:dòng`.

## Dành cho phiên điều phối

### Lần soát đầu

1. Chạy `node scripts/soat-kich-ban.mjs <mã> --ghi` để tạo `soat.md` có bảng của lớp máy. Dòng `- Lớp đọc:` lúc này là `chưa chạy`.
2. Giao trợ lý đọc file này và mã tập.
3. Chép các dòng trợ lý trả về vào mục "Phát hiện" của `soat.md`.
4. Sửa dòng `- Lớp đọc:` thành phạm vi đã đọc, ví dụ `cả tập`. Lệnh không tự sửa dòng này.
5. Đọc lại đoạn gốc của mọi mục Cao và bỏ báo động giả.
6. Lỗi sửa bằng tối đa một câu và không đổi việc ai làm gì thì sửa thẳng vào kịch bản, ghi câu trước và câu sau vào cột Cách sửa, đổi trạng thái thành `đã sửa`. Chỉ sửa đúng câu được nêu, không viết lại đoạn.
7. Lỗi phải thêm, bỏ cảnh hoặc đổi tình tiết thì để `mở` và nêu hai cách sửa cho người dùng chọn. Mục người dùng quyết định giữ nguyên thì ghi ở cột Trạng thái đúng dạng `bỏ qua: <lý do>`.
8. Chạy `--ghi` rồi `--chot` để bảng của lớp máy và vân tay khớp với kịch bản đã sửa.

### Khi kịch bản đổi về sau

1. Chạy lại lớp máy cho cả tập bằng `--ghi`.
2. Giao trợ lý đọc riêng những chương có thay đổi, kèm phần chữ đã đổi (`git diff`).
3. Ghi nối kết quả vào bảng "Phát hiện".
4. Xử lý các mục mới như lần soát đầu, rồi chạy `--chot`. Chỉ sửa đúng câu được nêu, không viết lại đoạn.

Vân tay và các bảng tên, con số, từ rủi ro của lớp máy tính cả lời dẫn `script/loi-dan.tts.txt`, nên đổi lời dẫn cũng là kịch bản đã đổi. Khi có lời dẫn, "150 chữ mở đầu" ở bảng từ rủi ro là của lời dẫn, vì người nghe nghe nó đầu tiên. Bảng tiêu đề chỉ xét chương 1 và 2.

## Đã kiểm

- **2026-12-23, một bản chép ld002 cài sẵn năm lỗi, trợ lý đọc không được báo trước.** Bắt được bốn trên năm: tên nhân vật bị đổi ở chương 8, nhân vật biết sớm một điều tới chương 7 mới lộ, đoạn ba câu tả vết thương, và con số lệch giữa chương 5 và chương 6 (xếp mức Vừa). Sót một: tiêu đề hứa một việc tới chương 6 mới xảy ra. Không có mục Cao nào là báo động giả. Bảng của lớp máy tự nó chỉ làm lộ lỗi con số. Sau lần kiểm này, loại lỗi 5 ở trên được viết rõ thành từng bước; chưa kiểm lại sau khi sửa.
