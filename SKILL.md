# Quy trình kênh Nửa Đêm Gõ Cửa

Giọng AI kể truyện linh dị kèm hoạt hình 2D nét phẳng vẽ bằng code. Người xem ở lại vì **truyện và giọng kể**; hình chỉ giữ mắt. Dồn công cho truyện, văn án, nhịp trước; dựng cảnh và render sau.

## Truyện hay là chính

Người dùng chốt 2026-12-21. Mục này thắng mọi quy tắc viết ở các file khác.

- Thước đo duy nhất của kịch bản là **truyện hay, cuốn người nghe**. Văn phong, số chữ, số chương, kiểu mở, kiểu kết, nhịp theo phần trăm, số lần nhắc luật, bảng kiểm: tất cả **chỉ để tham khảo**.
- Làm đúng hết quy tắc thì các video trên kênh sẽ giống nhau. Mỗi truyện tự chọn **cách kể riêng**: giọng người kể, cách mở, cách kết, độ dài từng chương. Có truyện không cần luật cấm, không cần văn án, không cần góc bình.
- Trước khi viết, trả lời ba câu: Truyện này có gì mà truyện khác không có? Vì sao người nghe không tắt được? Ai kể, và người ấy nói khác người kể ở các tập trước chỗ nào?
- Không thêm cảnh, thêm chữ, thêm câu treo chỉ để đủ mục. Không cắt cảnh hay vì quá số chữ.
- Tập đã duyệt là để học vì sao nó hay, không phải để chép lại khuôn.

**Vẫn phải giữ**, vì sai là hỏng việc chứ không phải chuyện gu:
- Giọng đọc được: số viết bằng chữ, không ngoặc, người nghe biết ai đang nói.
- Truyện không tự mâu thuẫn về tên, ngày giờ, ai biết gì.
- Giới hạn nội dung (`truyen.md` mục 3, từ nhạy cảm ở `van-phong.md` mục 5); không nói truyện hư cấu là có thật.
- Các bước người dùng duyệt, và chuẩn kỹ thuật về hình, âm thanh, bìa ở `edit-yeu-cau.md`.

## Định dạng

Số chữ, số chương trong bảng là mức hay gặp, không phải chỉ tiêu.

| | YouTube | TikTok |
|---|---|---|
| Khung | Ngang 1920×1080 | Dọc 1080×1920 |
| Độ dài | 30–60 phút ≈ 8.000–16.000 chữ (~268 chữ/phút) | Full truyện, mỗi phần khoảng 15 phút (3–4 chương), tập 35–40 phút thường 3 phần |
| Cấu trúc | 8–12 chương nối liền như một truyện dài, mỗi chương 900–1.400 chữ | Lời chuyển "Tiếp tục với phần n" / "Mời bạn sang phần n+1" render thêm, cắt ở câu treo cuối chương |
| Hình | Hoạt hình nét phẳng tràn khung, không logo nhỏ | Hoạt hình ngang ở giữa khung dọc, nền tối ánh đỏ xanh, tên truyện và nhãn "Phần n/N" |
| Bìa | 1280×720: tên truyện trắng to bên trái, nhân vật vẽ bằng code bên phải | 1080×1920: tên truyện và nhãn phần ở trên, nhân vật ở dưới |

Chuẩn hình và giọng chi tiết: `references/edit-yeu-cau.md`.

## Làm một tập

Khi người dùng nói "làm truyện ld001", "tiếp tục tập ld001", "tập này còn thiếu gì":

1. **Tìm tập.** Xem `stories/README.md`, chạy `node scripts/stories.mjs`. Tập chưa mở: `node scripts/new-episode.mjs <mã>`. Không rõ truyện nào thì hỏi.
2. **Tìm bước hiện tại.** Chạy `node scripts/status.mjs <mã>`, mở file đầu ra của bước đó và so với cột "Xong khi". Bước đầu tiên chưa xong là bước hiện tại.
3. **Báo cáo ngắn**: đang ở bước mấy, đã có gì, thiếu gì, và mục **Cần bạn quyết** (mỗi mục một gợi ý mặc định kèm lý do một dòng). Hỏi sớm về giọng vì cần thời gian gen.
4. **Làm bước đó.** Chỉ dùng gợi ý mặc định khi người dùng đã đồng ý. Xong thì ghi file đầu ra, tick tiến độ và ghi quyết định trong `tap.md`, thêm một dòng nhật ký.

## 6 bước

| # | Bước | Đầu ra | Xong khi | Hỏi người dùng | Đọc |
|---|---|---|---|---|---|
| 1 | Chọn truyện | Bảng Quyết định trong `tap.md` | Có lý do rõ vì sao truyện này cuốn (điểm chấm để tham khảo), đã ghi thể loại, series, **đã dò kênh khác** | Truyện nào | `truyen.md` 1–2, skill `nguyen-ban` |
| 2 | Dàn ý | `outline.md` | Trả lời được ba câu ở mục "Truyện hay là chính"; các chương nối liền; bảng tên và phân vai; chia phần TikTok (full truyện); tiêu đề; **mục "Khác biệt" đủ** (dấu vân tay, so với tập trước, so với kênh khác) | Duyệt dàn ý, tên, tiêu đề | `truyen.md` 3–5, `dang-bai.md` 1, `viet-cho-hoat-hinh.md`, skill `nguyen-ban`, `van-an-hook`, `twist-luat-cam` |
| 3 | Viết chương | `script/chNN.tts.txt`, `bang-canh.md` | Đủ chương theo dàn ý, đọc lại thấy cuốn, không chỗ nào thừa; hình dung được cảnh để vẽ | Duyệt chương 1 trước khi viết tiếp | `van-phong.md`, `viet-cho-hoat-hinh.md` |
| 4 | Soát chữ | Báo cáo `normalize-vi` sạch, đã đọc lướt, `soat.md` | Hết chữ số, ngoặc, câu dài; không lẫn tên, không mâu thuẫn; `soat.md` không còn mục Cao mở | | `san-xuat.md` 1, `soat-truoc-giong.md` |
| 5 | Giọng | `audio/chNN.mp3` | Mọi chương cùng giọng, cùng tốc độ; đã nghe chương 1 | Giọng, tốc độ | `san-xuat.md` 2 |
| 6 | Dựng, render | `src/tap/<mã>/`, `out/` | Cảnh đủ cả tập, mốc câu khớp giọng thật, `status` sạch; đã xem lướt đầu, cuối | Xem chương 1 dựng xong trước khi dựng tiếp | `san-xuat.md` 3, `art/kho-code.md`, `edit-yeu-cau.md`, `dang-bai.md` 2 |

- Bước 6 có thể bắt đầu từ chương đã có giọng; dựng cảnh từng chương theo `bang-canh.md` khi bước 3 xong.
- Sinh sẵn bước 1–4 cho nhiều truyện cùng lúc: `references/kich-ban-hang-loat.md`.

## Lệnh

Chạy ở thư mục gốc, truyền mã tập ngắn (`ld001`).

```bash
node scripts/stories.mjs [--todo|--doing|--done] [--genre=ld]   # kho truyện
node scripts/new-episode.mjs ld001 [...]       # 1: mở tập
node scripts/names.mjs [--surnames]            # 2: tên đã dùng, tránh trùng
node scripts/normalize-vi.mjs ld001 [--fix]    # 4: soát chữ cho giọng đọc
node scripts/soat-doc.mjs ld001                # 4: hỗ trợ đọc lướt
node scripts/soat-kich-ban.mjs ld001 [--ghi] [--chot]   # 4: bảng của lớp máy, ghi và chốt soat.md
node scripts/gen-voice.mjs ld001 [--dry-run]   # 5: gen giọng, chỉ gen chương đã đổi
#    gen-voice không chạy khi soát chưa sạch; bỏ qua một lần bằng --bo-qua-soat; "soat": "mien" trong episode.json chỉ dùng khi chữ kịch bản không đổi (lệnh không tự kiểm)
node scripts/build-audio.mjs ld001             # 6: mốc chương, lời chuyển phần TikTok
node scripts/moc-cau.mjs ld001 [--chuong=1-2] [--giong-tam|--giong-that]   # 6: mốc từng câu kể; --giong-that khớp giọng gen-voice, ghi giong.wav
node scripts/khau-hinh.mjs ld001 [--chuong=1-3]   # 6: miệng khớp tiếng, ghi khau.json; chạy lại sau moc-cau --giong-that
node scripts/tron-am.mjs ld001 [--liet-ke] [--do]   # 6: trộn hiệu ứng (sfx-moc.json, mốc [tên] trong kịch bản) vào giọng, ghi tron.wav
node scripts/xem-nhip.mjs ld001 1-4 [--thong-ke]    # 6: soát nhịp bằng ảnh tĩnh giữa mỗi nhịp
node scripts/render-canh.mjs ld001 [--canh=1-7] [--lai]   # 6: render từng cảnh, nối, ghép audio (cả tập: chèn màn hình miễn trừ)
node scripts/mien-tru.mjs                      # 6: xuất màn hình miễn trừ ra public/brand/mien-tru.mp4
node scripts/tiktok-hoat-hinh.mjs ld001 [--parts=1,3]   # 6: TikTok, khung ngang giữa khung dọc
node scripts/cat-short.mjs ld001 --ten=<tên> --doan=<từ>-<đến>,... --nguon=<mp4>   # 6: YouTube Short, giây theo cau.json
node scripts/render-episode.mjs ld001 [--only=thumb|cover]   # 6: bìa YouTube (thumb), bìa từng phần TikTok (cover)
node scripts/gom-dang.mjs [ld001]              # gom file đăng vào out/<mã>/youtube, tiktok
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
| `references/viet-cho-hoat-hinh.md` | Viết kịch bản cho hoạt hình: thứ tự làm, quy tắc từng chương, bảng kiểm. Đọc trước bước 2 và 3 |
| `references/san-xuat.md` | Lệnh và cách làm bước 4–6, quy tắc code, lỗi hay gặp |
| `references/soat-truoc-giong.md` | Bản giao việc cho trợ lý đọc soát kịch bản trước giọng đọc |
| `references/edit-yeu-cau.md` | Chuẩn hình, giọng, bìa, TikTok: **thắng mọi file khác** |
| `art/kho-code.md` | Kho hình vẽ bằng code: vai, bối cảnh, đạo cụ, bảng duyệt, cách thêm, khuôn nhịp để dựng cảnh |
| `art/doan-dien-vien.md` | Sổ 26 vai gốc, phân vai từng tập |
| `references/dang-bai.md` | Tiêu đề, ảnh bìa, mô tả, TikTok, đo và sửa |
| `references/kich-ban-hang-loat.md` | Brief cho agent sinh sẵn bước 1–4 |
| `references/tap-mau.md`, `episode-mau.json` | Mẫu hồ sơ tập |
| `research/phan-tich-kenh.md` | Số liệu kênh cùng thể loại |
| `.claude/skills/nguyen-ban/` | Khác các tập trước và khác kênh khác: dò kênh khác, dấu vân tay, mục "Khác biệt" |
| `.claude/skills/van-an-hook/` | Viết văn án và hook |
| `.claude/skills/twist-luat-cam/` | Thiết kế luật cấm và twist |

## Quy tắc

- **Đổi chuẩn hình, giọng, bìa**: sửa `edit-yeu-cau.md` trước, rồi mới sửa code.
- **Văn phong tài liệu**: quy tắc dạng mệnh lệnh ngắn; bảng, danh sách, lệnh dùng ngay. Lý do (nếu cần) ghi bằng số liệu kèm ngày quan sát. Tách **đã kiểm chứng** với **ước đoán**.
- **Đăng YouTube**: khi được nhờ đặt tiêu đề, cài đặt hay lên lịch, làm theo `dang-bai.md` mục 9.
- **Không ghi tên kênh khác** trong hướng dẫn, chỉ mô tả đặc điểm ("kênh linh dị truyện lẻ, 73 nghìn lượt"). Tên kênh chỉ nằm ở `research/`.
- Không nhắc rủi ro bản quyền hay bị gỡ video.
- Remotion: theo tài liệu hiện tại (remotion.dev/docs). Trước khi sửa `src/` đọc `san-xuat.md` mục 5.
