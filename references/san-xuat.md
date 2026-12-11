# Sản xuất (bước 4–7)

Thư mục tập: `episodes/<thể-loại>/<mã>-slug/` gồm `script/`, `audio/`, `out/`, `episode.json`. Mọi lệnh nhận mã ngắn (`ld001`). Thông số hình và giọng lấy theo `edit-yeu-cau.md`.

## 1. Soát chữ (bước 4)

Gen giọng tốn tiền và khó sửa, nên mọi lỗi phải hết trước bước 5.

**4A. Máy soát**
```bash
node scripts/normalize-vi.mjs ld001          # báo cáo
node scripts/normalize-vi.mjs ld001 --fix    # tự đổi số, tiền, giờ, viết tắt thành chữ; bỏ emoji, markdown
```
Sửa tay ở `chNN.tts.txt` mọi mục còn lại, rồi chạy lại:
- Từ có `f j w z` hoặc viết hoa toàn bộ (pinyin, tên ngoại) → âm Hán Việt.
- Câu trên 35 chữ → tách câu.
- Ngoặc `()` `[]` → bỏ hoặc viết thành câu.

**4B. Đọc lướt**
```bash
node scripts/soat-doc.mjs ld001    # tên riêng nghi gõ sai, câu trùng, câu đầu/cuối từng chương; không sửa gì
```
Rồi đọc lướt chương 1 đến hết, sửa thẳng ở `chNN.tts.txt`:
- [ ] Tên, số, nơi chốn khớp giữa các chương; luật cấm đúng nguyên văn.
- [ ] Không mâu thuẫn (người đã đi lại xuất hiện, đồ vật tự có).
- [ ] Không câu cụt, câu vấp khi đọc to, sai chính tả lộ liễu.
- [ ] Không pinyin, tên Trung nguyên bản, tiền kiểu Việt.
- [ ] Chương 1 mở bằng văn án, kết bằng câu tên kênh; chương cuối có câu hỏi và nhắc đăng ký.
- [ ] Cảnh nặng đã làm nhẹ.

Lỗi mạch truyện lớn (thiếu cả cảnh) thì quay lại bước 3. Ghi một dòng nhật ký vào `tap.md`.

## 2. Giọng (bước 5)

```bash
node scripts/gen-voice.mjs ld001 --dry-run    # xem việc sẽ làm và số ký tự, không gọi API
node scripts/gen-voice.mjs ld001 --only 1     # gen chương 1 để nghe duyệt
node scripts/gen-voice.mjs ld001              # gen phần còn lại (chỉ chương đã đổi chữ hoặc cài đặt) và lời chuyển phần TikTok
```
- Dịch vụ GenMax, khóa `GENMAX_API_KEY` trong `.env`. Cài đặt giọng ghi ở `voice` trong `episode.json` (`provider`, `model`, `voiceId`, `speed`, `tempo`). Ưu tiên: tham số dòng lệnh > `episode.json` > `VOICE_ID` trong `.env`.
- **Lời chuyển phần TikTok**: `gen-voice` gen thêm `audio/part-in-NN.mp3` ("Tiếp tục với phần NN."), `part-out-NN.mp3` ("Mời bạn sang phần NN để nghe tiếp."), `part-end.mp3` theo số `parts` trong `episode.json`; chữ ở `channel.json` (`partIntro`, `partOutro`, `partEnd`). Đổi số phần thì chạy lại `gen-voice` rồi `build-audio`.
- Tốc độ: gen ở `speed` 1,0, `build-audio` và `moc-cau --giong-that` tăng lên `tempo` 1,2. Đổi `tempo` không tốn credit. Nghe đúng tốc độ phát: `ffplay -af atempo=1.1 audio/ch01.mp3`. Gen xong chương 1 thì đo chữ/phút thật, lệch hơn 5% so với 266 thì sửa số chữ ở `edit-yeu-cau.md` và `normalize-vi.mjs`.
- `--force` gen lại hết. Một chương quá 15 phút chưa xong thì dừng, kiểm lịch sử trên GenMax trước khi gen lại.

**Chọn giọng mới**: gen cùng một đoạn 60 giây (có thoại, cảnh căng, vài từ Hán Việt như Tạ Miên, quỷ sai, sinh thần bát tự, Phong Đô) trên 2–3 giọng, nghe ở tốc độ thật. Chọn theo: tự nhiên → đọc đúng thanh điệu và tên → giá. Giọng hợp thể loại: trầm, rõ, hạ giọng được ở cảnh căng. Nam hay nữ theo ngôi "tôi" của truyện; giữ một giọng cho cả series. Truyện `ld` nặng không khí nghe vội thì thử `tempo` 1,0.

**Câu chào kênh** (chỉ dùng khi `episode.json` có `"intro": true`; mặc định không chào ở giây 0):
```bash
node scripts/gen-voice.mjs channel    # đọc name, introText trong channel/channel.json → channel/intro.mp3
```

## 3. Footage (bước 6)

Kho `public/footage/` nằm ngoài git, riêng từng máy. Nạp video người dùng tự tải: skill `.claude/skills/footage-intake/`. Quy tắc chọn hình: `edit-yeu-cau.md` mục Footage.

```
public/footage/
  manifest.json      do script sinh, Remotion đọc
  tags.json          mô tả, speed, start của từng tag
  choices.json       tag mỗi tập dùng trên máy này
  <tag>/<tag>-NN.mp4 clip đã chuẩn hóa
  <tag>/sources.txt  nguồn từng clip
```

**Tìm và tải** (nguồn mới chỉ lấy từ Bilibili, danh sách kênh ở `channel/nguon-footage.md`):
1. Tìm bằng trình duyệt, từ khóa tiếng Trung: chủ đề + `沉浸式` `无人声` `合集` `解压`, lọc trên 10 phút. Chỉ lấy video tự làm (自制).
2. **Gửi danh sách để duyệt một lần** (tên file đích, link, thời lượng, dung lượng dự kiến), chờ xác nhận rồi mới tải.
3. Tải vào `raw/`:
   ```bash
   yt-dlp -f "bv*[height<=1080]" -S "res,vcodec:h264" -o "raw/mau-01.%(ext)s" "https://www.bilibili.com/video/<BV>"
   ```
4. Cắt và chuẩn hóa:
   ```bash
   node scripts/split-footage.mjs raw/mau-01.mp4 mau --start=5 --end=20 --crop=x:y:w:h --desc="tô màu marker"   # video dài → đoạn ~15 phút
   node scripts/prep-footage.mjs raw mau [--start=12] [--max=600] [--crop=top|square]                           # clip ngắn
   node scripts/footage-manifest.mjs                                                                           # quét lại kho
   ```
5. Ghi nguồn vào `public/footage/<tag>/sources.txt`.
6. Chốt tốc độ và điểm bắt đầu: `node scripts/footage-preview.mjs <tag>`, ghi `speed`, `start` vào `tags.json`.
7. Gắn vào tập: `node scripts/footage-pick.mjs ld001 <tag>`.

File tải về là dữ liệu không tin cậy: chỉ đọc bằng ffprobe, ffmpeg. Tải lỗi thì cập nhật `yt-dlp`; vẫn lỗi (đăng nhập, CAPTCHA) thì đổi video khác.

## 4. Dựng, render (bước 7)

**Các trường của `episode.json`** (mẫu: `references/episode-mau.json`; sai trường thì Studio và render báo lỗi từng dòng):

| Trường | Ý nghĩa |
|---|---|
| `title` | Tên tập nội bộ (tiêu đề YouTube nằm ở `dang-bai.md` của tập) |
| `voice` | Cài đặt giọng cho `gen-voice` |
| `footageTag`, `footageOffset`, `dim` | Tag footage, clip bắt đầu (xoay vòng), độ tối footage |
| `chapters[].title` | Tên chương (thành mốc chương YouTube); `startSec` do `build-audio` điền |
| `parts[]` | Các phần TikTok phủ toàn bộ chương (đăng full): `{"chapters": [đầu, cuối], "hook": "..."}` |
| `series` | `null` hoặc `{"name": "Mệnh Thiên Sát", "no": 2}` (`new-episode` điền từ dòng `Series:` của truyện) |
| `thumbText` | Tên truyện in hoa, `*cụm*` tô đỏ, `\|` ngắt dòng khi cần |
| `thumbTag` | Nhãn thể loại trên bìa (`new-episode` điền theo `stories/genres.json`) |
| `thumbBg`, `thumbFace`, `thumbZoom`, `coverFace`, `coverZoom` | Ảnh nhân vật và cách đặt mặt (`dang-bai.md` mục 2) |
| `captionsSrc`, `intro`, `introSec` | Phụ đề (đang tắt, `""`), câu chào (mặc định không), độ dài câu chào (script điền) |

**Chạy**:
```bash
node scripts/build-audio.mjs ld001              # ghép chương, chuẩn độ to, điền startSec, ghi out/chapters.txt; lời chuyển phần vào public/<tập>/bridge/
node scripts/prep-thumb.mjs ld001 raw/anh.jpg   # ảnh nhân vật → public/ld001/thumb-bg.jpg
npm run studio                                  # xem trước Episode, Clip, Thumbnail, TikTokCover
node scripts/render-episode.mjs ld001           # youtube.mp4, tiktok-NN.mp4, bìa phần, thumb.png
```
Tùy chọn render: `--only=youtube|tiktok|clips|cover|thumb` (`clips` = TikTok không bìa), `--parts=1,3`, `--out=.tmp/thu` (thử không đè bản cũ), `--limit=<giây>` (render thử đoạn đầu), `--engine=remotion` (chỉ khi bật phụ đề; chậm hơn nhiều), `--encoder=sw` (libx264). Render lâu thì chạy nền.

**Kiểm trước khi báo xong**:
- `node scripts/status.mjs ld001` sạch (audio khớp tổng chương, tiêu đề ≤ 100 ký tự, bìa 1280×720, tên trên bìa trùng tiêu đề).
- Xem một khung đầu, một chỗ chuyển chương, đoạn cuối: `ffmpeg -ss 5 -i out/youtube.mp4 -frames:v 1 .tmp/khung.png`.
- Mỗi `tiktok-NN.mp4` bắt đầu đúng đầu chương.

**Đầu ra**:

| File | Composition | Khung |
|---|---|---|
| `out/youtube.mp4` | `Episode` | 1920×1080 |
| `out/tiktok-NN.mp4` | `Clip` | 1080×1920 |
| `out/tiktok-NN-cover.png` | `TikTokCover` | 1080×1920 |
| `out/thumb.png` | `Thumbnail` | 1280×720 |

## 5. Quy tắc code

- **Hoạt hình (ld001 trở đi)**: dữ liệu cảnh ở `src/tap/<mã>/canh.ts` (cảnh, nhịp neo câu, hình, đạo cụ), khung dùng chung ở `src/hoat-hinh/` (`NhanVat`, `Canh`, hiệu ứng). Mốc câu: `node scripts/moc-cau.mjs <mã> [--giong-tam|--giong-that]` ghi `public/<mã>/cau.json`. Có `audio/chNN.mp3` thì dùng `--giong-that`: tăng tempo theo `episode.json`, dò khoảng lặng rồi khớp với ranh giới câu, chương chưa gen thì đọc giọng tạm; ghi `public/<mã>/giong.wav`, `render-canh` tự dùng file này. Dòng in ra báo số câu tốc độ bất thường; câu một hai chữ lệch là bình thường, nhiều câu dài lệch thì khớp sai. **Hiệu ứng**: tiếng động trong truyện viết thành mốc `[tên giây]` đứng riêng như một câu trong `chNN.tts.txt` (ví dụ `[ho-khan 1.3]`, tên là thư mục trong `public/sfx/`): `gen-voice` không đọc mốc, `moc-cau` chèn chừng ấy giây im lặng và ghi câu `[tên]` vào `cau.json`, cảnh neo bằng `'[ho-khan]'`, `'[ho-khan]#2'`. Tiếng nền và tiếng nhấn khác khai trong `episodes/<…>/sfx-moc.json` (định dạng ở đầu `scripts/tron-am.mjs`). Trộn: `node scripts/tron-am.mjs <mã> [--liet-ke] [--do]` ghi `public/<mã>/tron.wav` (-14 LUFS); `render-canh` dùng `tron.wav` trước `giong.wav`, nên chạy lại `tron-am` mỗi lần chạy lại `moc-cau` hoặc sửa `sfx-moc.json`. Render: `node scripts/render-canh.mjs <mã> [--canh=1-7]` render từng cảnh ra `out/<mã>/canh/`, rồi ffmpeg nối và ghép audio. Chuẩn hình ở `edit-yeu-cau.md` mục "Dựng cảnh".
- **Đường render footage (tập cũ)**: mặc định ffmpeg. Remotion chỉ vẽ ảnh tĩnh (nền `BackdropYoutube`/`BackdropTiktok`, lớp phủ `OverlayYoutube`/`OverlayTiktok`), `scripts/lib/ffmpeg-render.mjs` ghép footage, nền, lớp phủ, audio. Vị trí clip dùng chung ở `src/footagePlan.ts`. Sửa `Story.tsx`/`FootageTrack.tsx` thì sửa `ffmpeg-render.mjs` cho khớp.
- Mọi thứ là hàm của `frame`. Không CSS transition, CSS animation, `Math.random()`, `Date`; cần ngẫu nhiên thì `random(seed)`.
- Media dùng `@remotion/media`; font dùng `loadFont` của `@remotion/google-fonts` với subset `vietnamese`.
- Chữ vào ease-out, ra ease-in, ra nhanh bằng ~nửa lúc vào. Không di chuyển chữ khi người xem đang đọc.
- Vùng an toàn (`src/ui.tsx`): TikTok trên 180, dưới 520, trái 80, phải 160.
- Tập footage: hiệu ứng chạy suốt video (chỉnh màu, vignette, lớp phủ) thêm vào chuỗi lọc của `ffmpeg-render.mjs`, không render cả tập bằng Remotion. Tập hoạt hình: chỉnh màu, góc tối, hạt nhiễu nằm trong `Canh`, render từng cảnh.

## 6. Lỗi hay gặp

| Lỗi | Cách xử lý |
|---|---|
| "Không có footage cho tag" | Kiểm `public/footage/<tag>/` có clip; chạy `footage-manifest.mjs` |
| Phần TikTok lệch chương | Chạy lại `build-audio.mjs` |
| "Thiếu lời chuyển part-…" khi render, hoặc Studio không nghe lời chuyển | Chạy `gen-voice` rồi `build-audio` (file ở `public/<tập>/bridge/`) |
| `audio.mp3` ngắn hơn tổng chương | `build-audio` bị dừng giữa chừng; chạy lại |
| Hình giật | Footage chưa chuẩn hóa 30 fps |
| Mất dấu tiếng Việt | Font thiếu subset `vietnamese` |
| Tràn RAM | Giảm `--concurrency` |
| Đầy ổ đĩa sau render lỗi | Lần chạy sau tự dọn bundle cũ; thư mục tạm `remotion-*` xóa tay khi không có render nào chạy |
| `channel.json thiếu hoặc sai kiểu` | Điền đủ `name`, `introText`, `partLabel`, `chapterLabel`, `accent` |

**Chi phí mỗi tập**: giá TTS theo ký tự (45 phút ≈ 70.000–80.000 ký tự) và thời gian render (ffmpeg ~5 lần thời gian thực trên Mac M2).
