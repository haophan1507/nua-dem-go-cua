# Sinh sẵn kịch bản hàng loạt (bước 1–4)

> **Chỉ để tham khảo.** Truyện hay là thước đo; lệch khỏi file này mà truyện hấp dẫn hơn thì cứ lệch. Xem "Truyện hay là chính" ở `SKILL.md`.

Làm hàng loạt dễ ra truyện giống nhau nhất: mỗi agent phải ghi cách kể riêng của truyện mình ở đầu `outline.md`, phiên chính đọc cạnh nhau rồi mới cho viết.

Làm trước bước 1–4 cho nhiều truyện, mỗi truyện một agent riêng. Agent không dừng chờ duyệt dàn ý và chương 1: tự soát theo bảng soát, ghi "chưa duyệt" vào `tap.md`; người dùng duyệt khi tới lượt làm video. Agent dừng ở bước 4, ngay trước bước soát trước giọng: agent không tạo và không sửa `soat.md`, phiên điều phối chạy bước soát theo `soat-truoc-giong.md`.

## Điều phối (phiên chính)

1. Mở tập: `node scripts/new-episode.mjs <mã> [...]`.
2. Mỗi đợt 4–5 agent song song, mỗi agent một mã. Phát trước họ riêng cho từng agent (các agent không thấy nhau nên dễ đặt trùng tên), lấy họ chưa có trong `node scripts/names.mjs --surnames`. Prompt: "Làm theo `references/kich-ban-hang-loat.md` mục Brief cho tập `<mã>`. Họ dành cho tập này: nhân vật "tôi" `<họ>`, kẻ ác `<họ>`." Tập thuộc series thì giữ tên nhân vật chính của series, chỉ phát họ cho nhân vật mới.
3. Hết đợt: `node scripts/status.mjs` (mỗi tập dừng ở "bước 4, soát: chưa có soat.md"), soát từng tập theo `soat-truoc-giong.md`, `node scripts/names.mjs` (không trùng tên giữa các tập), đọc lướt văn án và chương 1 của vài tập, commit.

## Brief cho agent (một tập)

Chỉ ghi trong thư mục tập `episodes/<thể-loại>/<mã>-*/`. Không commit, không sửa file ngoài thư mục tập.

**Đọc trước**: `SKILL.md`; `references/truyen.md` mục 2–6; `references/van-phong.md`; `references/dang-bai.md` mục 1; file truyện nguồn ghi ở `tap.md`, đọc toàn văn.

**Bước 1. Chấm điểm** theo `truyen.md` mục 2. Dưới 15/25 thì ghi lý do vào `tap.md`, dừng, báo lại.

**Bước 2. Dàn ý** `outline.md` theo `truyen.md` mục 5:
- Tổng chương, chữ, phút; cách đủ độ dài; văn án.
- Bảng tên Hán Việt mới (dùng đúng họ được giao; không trùng họ trong `names.mjs --surnames`, không trùng bảng ví dụ trong `van-phong.md`).
- Luật cấm hoặc nghi lễ trung tâm nếu truyện cần, một câu nguyên văn.
- Mỗi chương: `### Chương N. Tiêu đề (số chữ)`, hook mở, nội dung, câu treo.
- `## Chia phần TikTok`: đăng full truyện, mỗi phần khoảng 15 phút (3–4 chương), dừng ở câu treo cuối chương; mỗi phần một hook cho caption và bìa.
- `## Tiêu đề YouTube`: một câu theo `dang-bai.md` mục 1.
- `## Khác biệt`: theo skill `nguyen-ban` (dấu vân tay 9 mục, so với tập trước, so với kênh khác). Làm hàng loạt thì so cả với các truyện khác trong cùng lô: hai truyện trong lô không trùng kiểu mở hoặc kiểu twist, không trùng từ 4 mục trở lên.
- Số chữ, số chương tùy truyện (hay gặp: khoảng 9.000 chữ trở lên, 8–12 chương). Không thêm cảnh cho đủ chữ.

**Bước 3. Viết chương** `script/chNN.tts.txt` lần lượt theo prompt `van-phong.md` mục 6:
- Mở đúng hook, kết đúng câu treo của chương.
- Chương 1 theo `edit-yeu-cau.md` mục Đoạn mở; không chèn câu mời đăng ký giữa truyện, lời mời chỉ ở cuối chương cuối.
- Chương cuối kết bằng câu treo cuối, câu hỏi cho người nghe, nhắc đăng ký.
- Chỉ văn bản thuần: không tiêu đề, markdown, ngoặc. Viết từ khung, không dịch câu bản gốc.
- Sau mỗi chương soát theo `van-phong.md` mục 7.

**Bước 4. Soát**: `node scripts/normalize-vi.mjs <mã> --fix`, chạy lại không `--fix`, xử lý tay cảnh báo còn lại. `node scripts/status.mjs <mã>` phải dừng ở "bước 4, soát: chưa có soat.md". Không tạo, không sửa `soat.md`: phiên điều phối chạy bước soát theo `references/soat-truoc-giong.md`.

**Ghi kết quả**:
- `episode.json`: `title`, `chapters[].title`, `parts[]` (khớp bảng TikTok), `thumbText` (tên truyện in hoa, thêm `*cụm*`), `series` nếu có. Giữ nguyên các khóa khác.
- `dang-bai.md`: mục "Tiêu đề YouTube" gồm một dòng trong khối ```, theo khuôn ở `dang-bai.md` mục 1.
- `tap.md`: điền bảng Quyết định (trừ giọng, bìa); tick bước 1–3; bước hiện tại 4 (chờ soát); nhật ký: "<ngày>: sinh sẵn đến trước lớp soát của bước 4; N chương, ~X chữ, ~Y phút; chưa duyệt."

**Báo lại** (dưới 150 chữ): điểm, số chương, tổng chữ và phút, văn án, chỗ lệch khỏi khung hoặc còn băn khoăn.
