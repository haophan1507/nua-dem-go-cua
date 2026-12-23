---
name: nguyen-ban
description: Giữ cho mỗi truyện khác các tập trước của kênh và khác bản các kênh truyện audio khác đã kể; điền mục "Khác biệt" (dấu vân tay, so với kênh khác) trong outline.md. Dùng ở bước 1 (dò kênh khác), bước 2 (dàn ý), bước 3 (viết chương), khi người dùng nói "truyện này có đủ khác chưa", "có giống tập trước không", "kênh khác kể chưa", "soát nguyên bản", hoặc trước khi duyệt dàn ý.
---

# Khác biệt: trong kênh và so với kênh khác

Nền tảng xét kiếm tiền theo chính sách "nội dung thiếu chân thực" (tên mới từ 2025-07-15 của mục "nội dung lặp lại"; đọc lại ngày 2026-12-04). Giọng AI, hình AI vẫn được. Thứ bị coi là thiếu chân thực: **nhiều video cùng một khuôn**, hoặc **đọc lại nội dung người khác viết** (kể cả bài nước ngoài dịch sang), chỉ đổi tên, hình, bối cảnh hoặc giọng đọc. Truyện của kênh lấy từ bài đăng của tác giả khác (Zhihu...), nên chỗ thứ hai là rủi ro chính.

Vì vậy đo khác biệt ở ba chỗ:
1. **Trong kênh**: tập mới không na ná các tập trước (cùng kiểu mở, cùng kiểu twist, cùng kiểu luật, cùng kiểu kết).
2. **So với bản gốc**: người đã đọc bài gốc, nghe bản của kênh vẫn thấy đó là **một truyện khác**, không phải bản dịch kể lại. Bắt buộc với mọi truyện có nguồn, kể cả khi chưa kênh nào kể.
3. **So với kênh khác**: người đã nghe truyện này ở kênh khác, sang kênh mình phải thấy một bản khác.

## Bước 1: dò kênh khác

Làm trước khi chấm điểm xong, ghi vào ô "Kênh khác đã kể" trong `tap.md`.

1. Tìm **trực tiếp trên YouTube và TikTok** (web search gần như không quét được YouTube, quan sát 2026-12-02): tên truyện tiếng Việt nếu đã có bản dịch, tên gốc tiếng Trung, và 2–3 cụm cốt truyện ("thợ hàng mã kiệu hoa âm hôn", "chị cả giả ngốc mẹ trọng nam").
2. Từ khóa có chữ nặng (đốt, giết, xác) hay bị YouTube chặn vì cần xác nhận tuổi; khi đó đổi từ khóa nhẹ hơn hoặc nhờ người dùng dò khi đã đăng nhập, và ghi lại là còn bỏ ngỏ.
3. Mở các kênh truyện audio cùng thể loại trong `research/phan-tich-kenh.md`, tìm theo cùng từ khóa.
4. Đếm luôn **độ đông của mô-típ và chữ trong tên**: trong 15 kết quả đầu, bao nhiêu video có cùng mô-típ hoặc cùng chữ chính trong tên (ví dụ ngày 2026-12-02, từ khóa kiệu hoa âm hôn ra ít nhất 5 video tên có "kiệu hoa" hoặc "minh hôn"). Mô-típ đông thì tên truyện và văn án phải tránh chữ đó làm chữ chính.
5. Ghi vào `tap.md`: ngày dò, từ khóa, số bản tìm được. Có bản nào thì ghi kênh, lượt xem, và họ kể sát gốc hay đã đổi (nghe lướt văn án và đoạn kết).

Ô ghi `chưa dò` nghĩa là chưa làm; `chưa thấy (dò <ngày>, <nơi>)` nghĩa là đã dò, không có bản nào.

## Bước 2: dấu vân tay và so sánh

### Dấu vân tay

Mỗi tập ghi 9 mục, mỗi mục **một nhãn ngắn**. Dùng nhãn có sẵn dưới đây khi hợp; nhãn mới thì thêm vào bảng này để các tập sau so được.

| Mục | Nhãn có sẵn |
|---|---|
| Kiểu mở | `4 nhịp`, `luật cấm`, `cảnh lạ trong nhà`, `cảnh nguy ngoài đường`, `lời trăng trối`, `câu hỏi người nghe`, `người đến nhờ`, `câu đố đếm` |
| Vai người kể | `người trong nhà`, `thầy pháp`, `người làm nghề âm`, `người điều tra`, `người ngoài bị kéo vào` |
| Bối cảnh | `làng`, `trấn`, `thành phố`, `trường học`, `bệnh viện`, `công trường`, `trên đường` |
| Loại luật | `kiêng kỵ`, `nghi lễ`, `giao kèo`, `điềm báo`, `luật nhà nghề` |
| Thứ đáng sợ nhất | `ma`, `người`, `cả hai` |
| Kiểu twist | `người thân là kẻ ác`, `người thân tự hy sinh`, `nạn nhân là thủ phạm`, `ma không phải ma`, `người không phải người`, `người kể giấu sự thật`, `kẻ giúp là kẻ hại`, `người thân đã chết`, `người biết mà im lặng` |
| Cách phá | `luật nhà nghề`, `trả lại thứ đã lấy`, `đối đầu trực diện`, `vạch trần trước đám đông`, `người chết tự đòi`, `chịu cái giá`, `thế mạng`, `đám đông phá trận`, `chứng cứ lật lời khai`, `gọi đúng tên` |
| Kiểu kết | `trọn vẹn`, `cay đắng`, `treo rợn`, `mở` |
| Cảm xúc chủ đạo | `sợ`, `thương`, `giận`, `cười` |

**So trong kênh**: `node scripts/status.mjs <mã>` tự so dấu vân tay với 5 tập gần nhất cùng thể loại.
- Trùng từ **4 mục trở lên** với một tập: đổi ít nhất 2 mục trước khi duyệt dàn ý.
- **Kiểu mở hoặc kiểu twist** đã có ở 2 trong 5 tập gần nhất: tập này dùng kiểu khác.
- Ngoài 9 mục, soát bằng mắt **chi tiết lặp**: câu mở cùng dáng, cùng tiếng động mở cảnh, cùng câu chốt kiểu "Lần này, con sẽ...", cùng tên một nghề.

- **So cách kể**, thứ các nhãn trên không đo được: đặt chương 1 của tập này cạnh chương 1 của ba tập gần nhất. Cùng giọng, cùng nhịp câu, cùng kiểu dừng chương thì đổi, kể cả khi nhãn không trùng.
- So với cả các thể loại khác: `status.mjs` chỉ so trong cùng thể loại.
- Các con số ở trên là mức báo động để xem lại, không phải điểm đỗ.

### So với kênh khác

- **Chưa kênh nào kể**: ghi một dòng `Chưa kênh nào kể (dò <ngày>)`. Vẫn phải qua phần "So với bản gốc" bên dưới.
- **Đã có kênh kể**: bản của mình phải khác bản họ ở **ít nhất 3 trong 5 chỗ**: cốt truyện một câu, twist chính, kết, luật cấm, cách phá. Đổi bằng năm đòn bẩy:
  - Đổi **nguyên nhân** (vì sao chuyện xảy ra) và **người gây ra**.
  - Đổi **cách phát hiện** (ai thấy, thấy bằng cách nào, lúc nào).
  - Đổi **cách giải quyết** (phá trận bằng gì, ai trả giá).
  - Đổi **luật cấm hoặc nghi lễ** (skill `twist-luat-cam`).
  - Đổi **quan hệ nhân vật** (người thân thành người dưng, đồng minh thành kẻ ác).
- Nếu bản kênh khác kể sát gốc thì bảng "So với bản gốc" đã đủ thay cho bảng so với họ.

### So với bản gốc

Bắt buộc với mọi truyện có nguồn. Đạt khi đủ cả ba:
- Khác gốc ở **ít nhất 3 trong 5 chỗ**: cốt truyện một câu, twist chính, kết, luật cấm, cách phá (dùng năm đòn bẩy ở trên).
- Có **ít nhất 2 cảnh mới** mà gốc không có.
- **Câu kiểm tra**: "Người đã đọc bài gốc nghe bản này có thấy là truyện khác không?" Trả lời `có` kèm một câu lý do, ghi dưới bảng. Nếu chỉ khác ở tên, bối cảnh, câu chữ thì là `không`, phải đổi tiếp.

### Mẫu mục trong `outline.md`

```
## Khác biệt

### Dấu vân tay

| Mục | Nhãn | Ghi chú |
|---|---|---|
| Kiểu mở | cảnh lạ trong nhà | em gái ngồi ăn cháo không còn mặt |
| Vai người kể | người trong nhà | chị cả giả ngốc |
| Bối cảnh | làng | |
| Loại luật | giao kèo | |
| Thứ đáng sợ nhất | cả hai | |
| Kiểu twist | người không phải người | |
| Cách phá | trả lại thứ đã lấy | |
| Kiểu kết | treo rợn | |
| Cảm xúc chủ đạo | thương | |

### So với tập trước

Trùng với ld001: vai người kể, thứ đáng sợ, cảm xúc. Đã đổi: ...

### So với kênh khác

Chưa kênh nào kể (dò 2026-12-02, YouTube, TikTok).

<!-- hoặc, khi đã có bản khác: -->
| Chỗ | Bản kênh khác (tên kênh, link) | Bản của mình | Khác? |
|---|---|---|---|
| Cốt truyện một câu | ... | ... | có |
| Twist chính | ... | ... | có |
| Kết | ... | ... | không |
| Luật cấm | ... | ... | có |
| Cách phá | ... | ... | có |

### So với bản gốc

| Thành phần | Bản gốc | Bản của kênh | Khác? |
|---|---|---|---|
| Cốt truyện (một câu) | ... | ... | có |
| Twist chính | ... | ... | có |
| Kết | ... | ... | có |
| Luật cấm | ... | ... | luật mới |
| Cách phá | ... | ... | có |
| Cảnh thêm mới 1 | không có | ... | mới |
| Cảnh thêm mới 2 | không có | ... | mới |
| Giữ nguyên | ... | ... | giữ |

Người đọc gốc thấy là truyện khác: có, vì ...
```

Truyện kênh tự nghĩ: vẫn ghi dấu vân tay; mục "So với kênh khác" ghi `Tự sáng tác`, bỏ mục "So với bản gốc".

## Khi viết chương (bước 3)

- Đưa cho AI **khung và bảng tên**, không đưa văn bản gốc. Không dịch câu.
- Đưa kèm **dấu vân tay và câu mở của 2 tập gần nhất**, dặn không lặp dáng câu mở, tiếng động mở cảnh, câu chốt.
- Soát cuối mỗi chương theo `van-phong.md` mục 7.

## Soát cả kênh (mỗi 5 tập)

Chạy `node scripts/status.mjs` cho 5 tập gần nhất, đọc liền văn án và câu treo cuối của cả 5. Có từ 3 tập dùng cùng một khuôn (kiểu mở, kiểu twist, kiểu câu treo, độ dài chương) thì ghi vào `tap.md` của tập kế tiếp là phải đổi.

## Lưu hồ sơ sáng tạo

Giữ trong thư mục tập (đã có git): `tap.md` (kèm kết quả dò kênh khác), `outline.md` (kèm mục Khác biệt), các bản nháp chương. Đó là bằng chứng quy trình làm nội dung khi cần giải trình.
