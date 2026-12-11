# Nửa Đêm Gõ Cửa

Kênh audio truyện **linh dị**, **huyền môn** và **phá án tâm linh**: giọng đọc AI kể truyện kèm hoạt hình 2D nét phẳng vẽ bằng code, dựng bằng [Remotion](https://www.remotion.dev).

Mỗi truyện ra:
- 1 video YouTube ngang 1920×1080, dài 30–60 phút.
- Các phần TikTok dọc 1080×1920, mỗi phần khoảng 15 phút.
- Ảnh bìa YouTube và bìa từng phần TikTok (vẽ bằng code).

Làm việc cùng Claude Code: bạn nói truyện nào, Claude đọc hướng dẫn trong repo và làm từng bước, chỉ hỏi bạn ở các điểm cần duyệt.

## Cài đặt

Cần: Node.js ≥ 22.18, ffmpeg (kèm ffprobe), Git, tài khoản [GenMax](https://genmax.io).

```bash
brew install node ffmpeg git                                      # Mac
winget install OpenJS.NodeJS Gyan.FFmpeg Git.Git                  # Windows: cài xong mở lại terminal
npm install
cp .env.example .env      # điền GENMAX_API_KEY và VOICE_ID
npm run typecheck         # không báo lỗi là ổn
```

## Làm video

Mở thư mục bằng Claude Code rồi nói:
- **"Làm truyện ld001"**: mở tập mới từ truyện trong kho.
- **"Tiếp tục tập ld001"**: làm tiếp tập đang dở.
- **"Tập này còn thiếu gì?"**: báo tiến độ.

| # | Bước | Bạn cần duyệt |
|---|---|---|
| 1 | Chọn truyện | Truyện nào |
| 2 | Dàn ý | Dàn ý, tên nhân vật, tiêu đề |
| 3 | Viết chương | Chương 1 |
| 4 | Soát chữ cho giọng đọc | |
| 5 | Gen giọng | Giọng, nghe thử chương 1 |
| 6 | Dựng, render | Xem chương 1 dựng xong trước khi dựng tiếp |

Chi tiết từng bước: [SKILL.md](SKILL.md).

## Thể loại

| Mã | Thể loại |
|---|---|
| `ld` | Linh dị: giọng nghiêm, rùng rợn |
| `hm` | Huyền môn hài: thiên sư, đạo sĩ, xem bói, có chất hài |
| `pa` | Phá án tâm linh: pháp y, hình sự, điều tra là trục chính |

Truyện có thể đứng lẻ hoặc thuộc một **series** (cùng nhân vật chính, đánh số tập). Quy ước mã và series: [stories/README.md](stories/README.md).

## Thương hiệu

Mọi chữ và màu cố định nằm ở `channel/channel.json`: tên kênh, câu chào, nhãn, màu đỏ `accent`, màu xanh `accent2`.

Tên kênh đã chốt là **Nửa Đêm Gõ Cửa** (2026-12-02). Logo chốt 2026-12-12 là avatar cô gái "Một mắt sau tóc":
- **Đổi tên kênh về sau:** sửa `name` trong `channel/channel.json`, rồi tìm và thay tên cũ trong `references/`, `README.md`, `SKILL.md`, `CLAUDE.md`.
- **Logo:** vẽ bằng code ở `src/AvatarKenh.tsx`, dùng chung cho ảnh đại diện, bìa YouTube, bìa và khung TikTok. Ảnh đại diện kênh render bằng `npx remotion still src/index.ts Avatar channel/brand/avatar.png`. Ảnh bìa kênh render bằng `npx remotion still src/index.ts BannerKenh channel/brand/banner.png`.

## Thư mục

```
SKILL.md, CLAUDE.md   quy trình cho Claude
references/           hướng dẫn chi tiết theo bước
stories/              kho truyện nguồn + danh mục, series, các tập
episodes/<thể-loại>/<mã>-slug/   mọi thứ của một tập
channel/              thương hiệu, logo
research/             phân tích kênh cùng thể loại
scripts/              script dùng chung
src/                  code Remotion: hoạt hình, kho hình vẽ bằng code, cảnh từng tập
art/                  sổ vai, hướng dẫn kho hình
```

**Không nằm trong git** (nặng hoặc dựng lại được): `node_modules/`, `.env`, `raw/`, `.tmp/`, `public/` (trừ `public/brand/`), `research/data/`, audio và video trong các tập. Máy mới cần gen lại giọng và render lại.

## Gặp lỗi

| Lỗi | Cách xử lý |
|---|---|
| `ffmpeg` không nhận | Cài lại, mở lại terminal |
| `Thiếu GENMAX_API_KEY` | Chưa tạo hoặc chưa điền `.env` |
| `Cần mã tập dạng ld001` | Truyền mã: 2 chữ thể loại + số |
| `loadEnvFile is not a function` | Node quá cũ, cài Node ≥ 22.18 |
| `episode.json chưa hợp lệ` | Làm theo từng dòng báo lỗi (thường là chưa chạy `build-audio` hoặc chưa có `thumbCode`) |
| Lỗi phiên bản `@remotion/*` | `npx remotion versions`, cài lại cùng phiên bản |
