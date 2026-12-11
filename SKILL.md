# Quy trình kênh Nửa Đêm Gõ Cửa

Giọng AI kể truyện linh dị trên nền footage dễ xem. Người xem ở lại vì **truyện và giọng kể**; hình chỉ giữ mắt. Dồn công cho truyện, văn án, nhịp trước; hình và render sau.

## Định dạng

| | YouTube | TikTok |
|---|---|---|
| Khung | Ngang 1920×1080 | Dọc 1080×1920 |
| Độ dài | 30–60 phút ≈ 8.000–16.000 chữ (~268 chữ/phút) | Full truyện, mỗi phần khoảng 15 phút (3–4 chương), tập 35–40 phút thường 3 phần |
| Cấu trúc | 8–12 chương nối liền như một truyện dài, mỗi chương 900–1.400 chữ | Lời chuyển "Tiếp tục với phần n" / "Mời bạn sang phần n+1" render thêm, cắt ở câu treo cuối chương |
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
| 1 | Chọn truyện | Bảng Quyết định trong `tap.md` | Điểm ≥ 15/25, đã ghi thể loại, series, **đã dò kênh khác** | Truyện nào | `truyen.md` 1–2, skill `nguyen-ban` |
| 2 | Dàn ý | `outline.md` | 8–12 chương nối liền, có câu treo; bảng tên; luật cấm; chia phần TikTok (full truyện); tiêu đề; **mục "Khác biệt" đủ** (dấu vân tay, so với tập trước, so với kênh khác) | Duyệt dàn ý, tên, tiêu đề | `truyen.md` 3–5, `dang-bai.md` 1, `viet-cho-hoat-hinh.md`, skill `nguyen-ban`, `van-an-hook`, `twist-luat-cam` |
| 3 | Viết chương | `script/chNN.tts.txt` | Đủ chương, mỗi chương 900–1.400 chữ, qua bảng soát | Duyệt chương 1 trước khi viết tiếp | `van-phong.md`, `viet-cho-hoat-hinh.md` |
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
node scripts/anh/cat-hang-loat.mjs [dc|nen|ld001] [--chay-thu] [--lai]   # hoạt hình: cắt, bỏ sao Gemini, nén WebP cả kho một lượt
node scripts/anh/cat-nen.mjs <bảng.png> <thư-mục-ra> <tiền-tố>   # hoạt hình: tách nền, cắt từng hình (WebP)
node scripts/anh/bo-sao.mjs <ảnh|thư-mục> <ra>   # hoạt hình: bỏ ngôi sao Gemini khỏi ảnh toàn khung
node scripts/build-audio.mjs ld001             # 7: ghép audio, ghi mốc chương
node scripts/tiktok-hoat-hinh.mjs ld001 [--parts=1,3]   # 7: TikTok bản hoạt hình, khung ngang giữa khung dọc
node scripts/prep-thumb.mjs ld001 raw/anh.jpg  # 7: ảnh nhân vật cho bìa
node scripts/render-episode.mjs ld001 [--only=youtube|tiktok|cover|thumb]   # 7: render (tập footage)
node scripts/moc-cau.mjs ld001 [--chuong=1-2] [--giong-tam|--giong-that]   # hoạt hình: mốc từng câu kể; --giong-that khớp giọng gen-voice, ghi giong.wav
node scripts/tron-am.mjs ld001 [--liet-ke] [--do]   # hoạt hình: trộn hiệu ứng (sfx-moc.json, mốc [tên] trong kịch bản) vào giọng, ghi tron.wav
node scripts/render-canh.mjs ld001 [--canh=1-7] [--lai]   # hoạt hình: render từng cảnh, nối, ghép audio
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
| `references/viet-cho-hoat-hinh.md` | Viết kịch bản cho bản hoạt hình: thứ tự làm, quy tắc từng chương, bảng kiểm. Đọc trước bước 2 và 3 |
| `references/san-xuat.md` | Lệnh và cách làm bước 4–7, lỗi hay gặp |
| `references/edit-yeu-cau.md` | Chuẩn hình, footage, giọng, bìa: **thắng mọi file khác** |
| `art/doan-dien-vien.md`, `art/mau-anh-ai.html` | Hoạt hình 2D: sổ vai, kho bối cảnh; prompt Gemini chỉ còn dùng cho nền và đạo cụ |
| `src/hoat-hinh/phang/vai.ts`, `art/ke-hoach-doan-phang.md` | Đoàn diễn viên nét phẳng vẽ bằng code (26 vai), cách thêm vai |
| `art/ban-giao-hoat-hinh.md`, `art/ke-hoach-render-ld001.md` | Đã làm, chưa làm của việc chuyển hoạt hình; 37 cảnh ld001 và gói render nhân vật |
| `art/ke-hoach-dung-phang-ld001.md` | Kế hoạch dựng lại ld001 nét phẳng: bộ khuôn nhịp, đạo cụ code, các gói Sonnet |
| `references/dang-bai.md` | Tiêu đề, ảnh bìa, mô tả, TikTok, đo và sửa |
| `references/kich-ban-hang-loat.md` | Brief cho agent sinh sẵn bước 1–4 |
| `references/tap-mau.md`, `episode-mau.json` | Mẫu hồ sơ tập |
| `research/phan-tich-kenh.md` | Số liệu kênh cùng thể loại |
| `.claude/skills/footage-intake/` | Nạp footage người dùng tự tải |
| `.claude/skills/nguyen-ban/` | Khác các tập trước và khác kênh khác: dò kênh khác, dấu vân tay, mục "Khác biệt" |
| `.claude/skills/van-an-hook/` | Viết văn án và hook |
| `.claude/skills/twist-luat-cam/` | Thiết kế luật cấm và twist |

## Quy tắc

- **Đổi chuẩn hình, giọng, footage**: sửa `edit-yeu-cau.md` trước, rồi mới sửa code.
- **Văn phong tài liệu**: quy tắc dạng mệnh lệnh ngắn; bảng, danh sách, lệnh dùng ngay. Lý do (nếu cần) ghi bằng số liệu kèm ngày quan sát. Tách **đã kiểm chứng** với **ước đoán**.
- **Không ghi tên kênh khác** trong hướng dẫn, chỉ mô tả đặc điểm ("kênh linh dị truyện lẻ, 73 nghìn lượt"). Tên kênh chỉ nằm ở `research/`.
- Không nhắc rủi ro bản quyền hay bị gỡ video.
- Remotion: theo tài liệu hiện tại (remotion.dev/docs). Trước khi sửa `src/` đọc `san-xuat.md` mục 5.
