# Quy trình kênh Âm Dương Audio

Giọng AI kể truyện linh dị trên nền footage dễ xem. Người xem ở lại vì **truyện và giọng kể**; hình chỉ giữ mắt. Dồn công cho truyện, văn án, nhịp trước; hình và render sau.

## Định dạng

| | YouTube | TikTok |
|---|---|---|
| Khung | Ngang 1920×1080 | Dọc 1080×1920 |
| Độ dài | 25–60 phút ≈ 7.300–17.400 chữ (~290 chữ/phút) | 3 phần, mỗi phần 1–2 chương, 5–9 phút, tổng 50–60% truyện |
| Cấu trúc | 8–12 chương, mỗi chương 900–1.400 chữ | Mở bằng hook chương, kết ở câu treo, phần 3 dẫn về YouTube |
| Hình | Footage trong ô giữa, viền tối âm dương, logo góc trái trên | Footage toàn khung, logo + nhãn "Phần n/N" |
| Bìa | 1280×720: tên truyện trắng to bên trái, ảnh nhân vật bên phải | 1080×1920: hook phần ở trên, ảnh ở dưới |

Chuẩn hình và giọng chi tiết: `references/edit-yeu-cau.md`.

## Làm một tập

Khi người dùng nói "làm truyện ld001", "tiếp tục tập ld001", "tập này còn thiếu gì":

1. **Tìm tập.** Xem `stories/README.md`, chạy `node scripts/stories.mjs`. Tập chưa mở: `node scripts/new-episode.mjs <mã>`. Không rõ truyện nào thì hỏi.
2. **Tìm bước hiện tại.** Chạy `node scripts/status.mjs <mã>`, mở file đầu ra của bước đó và so với cột "Xong khi". Bước đầu tiên chưa xong là bước hiện tại.
3. **Báo cáo ngắn**: đang ở bước mấy, đã có gì, thiếu gì, và mục **Cần bạn quyết** (mỗi mục một gợi ý mặc định kèm lý do một dòng). Hỏi sớm về giọng và footage vì cần thời gian chuẩn bị.
4. **Làm bước đó.** Chỉ dùng gợi ý mặc định khi người dùng đã đồng ý. Xong thì ghi file đầu ra, tick tiến độ và ghi quyết định trong `tap.md`, thêm một dòng nhật ký.

## 7 bước

| # | Bước | Đầu ra | Xong khi | Hỏi người dùng | Đọc |
|---|---|---|---|---|---|
| 1 | Chọn truyện | Bảng Quyết định trong `tap.md` | Điểm ≥ 15/25, đã ghi thể loại, series | Truyện nào | `truyen.md` 1–2 |
| 2 | Dàn ý | `outline.md` | 8–12 chương có hook và câu treo; bảng tên; luật cấm; chia 3 phần TikTok; tiêu đề | Duyệt dàn ý, tên, tiêu đề | `truyen.md` 3–5, `dang-bai.md` 1 |
| 3 | Viết chương | `script/chNN.tts.txt` | Đủ chương, mỗi chương 900–1.400 chữ, qua bảng soát | Duyệt chương 1 trước khi viết tiếp | `van-phong.md` |
| 4 | Soát chữ | Báo cáo `normalize-vi` sạch, đã đọc lướt | Hết chữ số, ngoặc, câu dài; không lẫn tên, không mâu thuẫn | | `san-xuat.md` 1 |
| 5 | Giọng | `audio/chNN.mp3` | Mọi chương cùng giọng, cùng tốc độ; đã nghe chương 1 | Giọng, tốc độ | `san-xuat.md` 2 |
| 6 | Footage | `public/footage/<tag>/` | Tag đủ dài cho tập, đã chuẩn hóa | Duyệt danh sách clip trước khi tải | skill `footage-intake`, `san-xuat.md` 3 |
| 7 | Dựng, render | `out/` | `status` sạch; đã xem lướt đầu, cuối | Ảnh nhân vật cho bìa | `san-xuat.md` 4, `dang-bai.md` 2 |

- Bước 6 làm song song với bước 3–5 được.
- Sinh sẵn bước 1–4 cho nhiều truyện cùng lúc: `references/kich-ban-hang-loat.md`.

## Lệnh

Chạy ở thư mục gốc, truyền mã tập ngắn (`ld001`).

```bash
node scripts/stories.mjs [--todo|--doing|--done] [--genre=ld]   # kho truyện
node scripts/new-episode.mjs ld001 [...]       # 1: mở tập
node scripts/names.mjs [--surnames]            # 2: tên đã dùng, tránh trùng
node scripts/normalize-vi.mjs ld001 [--fix]    # 4: soát chữ cho giọng đọc
node scripts/soat-doc.mjs ld001                # 4: hỗ trợ đọc lướt
node scripts/gen-voice.mjs ld001 [--dry-run]   # 5: gen giọng, chỉ gen chương đã đổi
node scripts/footage-scan.mjs [thư-mục]        # 6: quét video mới tải về
node scripts/split-footage.mjs <file> <tag>    # 6: cắt video dài thành clip
node scripts/footage-pick.mjs [ld001 [tag]]    # 6: chọn tag cho tập
node scripts/footage-preview.mjs <tag>         # 6: chốt tốc độ footage
node scripts/build-audio.mjs ld001             # 7: ghép audio, ghi mốc chương
node scripts/prep-thumb.mjs ld001 raw/anh.jpg  # 7: ảnh nhân vật cho bìa
node scripts/render-episode.mjs ld001 [--only=youtube|tiktok|cover|thumb]   # 7: render
node scripts/status.mjs [ld001]                # bước hiện tại, kiểm tra audio, tiêu đề, bìa
npm run studio                                 # xem trước
```

## File hướng dẫn

Mỗi chủ đề chỉ ghi ở một nơi. Chỉ đọc khi tới bước cần.

| File | Nội dung |
|---|---|
| `stories/README.md` | Quy ước mã, thể loại, series, kho truyện, các tập |
| `references/truyen.md` | Chọn truyện, chấm điểm, văn án, nhịp, dàn ý, series |
| `references/van-phong.md` | Tên, xưng hô, từ huyền môn, giọng kể, prompt viết chương |
| `references/san-xuat.md` | Lệnh và cách làm bước 4–7, lỗi hay gặp |
| `references/edit-yeu-cau.md` | Chuẩn hình, footage, giọng, bìa: **thắng mọi file khác** |
| `references/dang-bai.md` | Tiêu đề, ảnh bìa, mô tả, TikTok, đo và sửa |
| `references/kich-ban-hang-loat.md` | Brief cho agent sinh sẵn bước 1–4 |
| `references/tap-mau.md`, `episode-mau.json` | Mẫu hồ sơ tập |
| `research/phan-tich-4-kenh.md` | Số liệu kênh cùng thể loại |
| `.claude/skills/footage-intake/` | Nạp footage người dùng tự tải |

## Quy tắc

- **Đổi chuẩn hình, giọng, footage**: sửa `edit-yeu-cau.md` trước, rồi mới sửa code.
- **Văn phong tài liệu**: quy tắc dạng mệnh lệnh ngắn; bảng, danh sách, lệnh dùng ngay. Lý do (nếu cần) ghi bằng số liệu kèm ngày quan sát. Tách **đã kiểm chứng** với **ước đoán**.
- **Không ghi tên kênh khác** trong hướng dẫn, chỉ mô tả đặc điểm ("kênh linh dị truyện lẻ, 73 nghìn lượt"). Tên kênh chỉ nằm ở `research/`.
- Không nhắc rủi ro bản quyền hay bị gỡ video.
- Remotion: theo tài liệu hiện tại (remotion.dev/docs). Trước khi sửa `src/` đọc `san-xuat.md` mục 5.
