# Sản xuất (bước 4–6)

Thư mục tập: `episodes/<thể-loại>/<mã>-slug/` gồm `script/`, `audio/`, `out/`, `episode.json`; cảnh dựng ở `src/tap/<mã>/`. Mọi lệnh nhận mã ngắn (`ld001`). Thông số hình và giọng lấy theo `edit-yeu-cau.md`.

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

Sau đó soát trước giọng đọc. Làm đúng tám bước ở `soat-truoc-giong.md` mục "Lần soát đầu": chạy lớp máy bằng `--ghi`, giao trợ lý đọc, xử lý các phát hiện, rồi mới chốt vân tay bằng `--chot`. Không chốt trước khi trợ lý đọc xong. Chỉ sang bước 5 khi `soat.md` không còn mục Cao mở.
```bash
node scripts/soat-kich-ban.mjs ld001           # in bốn bảng: tên, con số, từ rủi ro, tiêu đề với chương 1 và 2
```

## 2. Giọng (bước 5)

`gen-voice` không chạy khi soát chưa sạch (thiếu `soat.md`, kịch bản đã đổi, lớp đọc chưa chạy, còn mục Cao mở). Với `--dry-run` lệnh chỉ cảnh báo rồi liệt kê tiếp.
- Bỏ qua một lần: thêm cờ `--bo-qua-soat`.
- Tập đã có giọng trước khi có bước soát: ghi `"soat": "mien"` trong `episode.json`. Tập chỉ được miễn khi chữ kịch bản không đổi. Lệnh không tự kiểm điều này: sửa chữ kịch bản thì tự bỏ khóa này và soát lại.

```bash
node scripts/gen-voice.mjs ld001 --dry-run    # xem việc sẽ làm và số ký tự, không gọi API
node scripts/gen-voice.mjs ld001 --only 1     # gen chương 1 để nghe duyệt
node scripts/gen-voice.mjs ld001              # gen phần còn lại (chỉ chương đã đổi chữ hoặc cài đặt) và lời chuyển phần TikTok
```
- Dịch vụ GenMax, khóa `GENMAX_API_KEY` trong `.env`. Cài đặt giọng ghi ở `voice` trong `episode.json` (`provider`, `model`, `voiceId`, `speed`, `tempo`). Ưu tiên: tham số dòng lệnh > `episode.json` > `VOICE_ID_NU` trong `.env`. `--voice nam` hoặc `--voice nu` lấy `VOICE_ID_NAM`, `VOICE_ID_NU`.
- **Lời chuyển phần TikTok**: `gen-voice` gen thêm `audio/part-in-NN.mp3` ("Tiếp tục với phần NN."), `part-out-NN.mp3` ("Mời bạn sang phần NN để nghe tiếp."), `part-end.mp3` theo số `parts` trong `episode.json`; chữ ở `channel.json` (`partIntro`, `partOutro`, `partEnd`). Đổi số phần thì chạy lại `gen-voice` rồi `build-audio`.
- Tốc độ: gen ở `speed` 1,0, `moc-cau --giong-that` (và `build-audio` cho lời chuyển phần) tăng lên `tempo` 1,2. Đổi `tempo` không tốn credit. Nghe đúng tốc độ phát: `ffplay -af atempo=1.1 audio/ch01.mp3`. Gen xong chương 1 thì đo chữ/phút thật, lệch hơn 5% so với 268 thì sửa số chữ ở `edit-yeu-cau.md` và `normalize-vi.mjs`.
- `--force` gen lại hết. Một chương quá 15 phút chưa xong thì dừng, kiểm lịch sử trên GenMax trước khi gen lại.

**Chọn giọng mới**: gen cùng một đoạn 60 giây (có thoại, cảnh căng, vài từ Hán Việt như Tạ Miên, quỷ sai, sinh thần bát tự, Phong Đô) trên 2–3 giọng, nghe ở tốc độ thật. Chọn theo: tự nhiên → đọc đúng thanh điệu và tên → giá. Giọng hợp thể loại: trầm, rõ, hạ giọng được ở cảnh căng. Nam hay nữ theo ngôi "tôi" của truyện; giữ một giọng cho cả series. Truyện `ld` nặng không khí nghe vội thì thử `tempo` 1,0.

**Lời dẫn đầu video** (series `pa`, quy định ở `edit-yeu-cau.md` mục Đoạn mở): có `script/loi-dan.tts.txt` thì `gen-voice` gen luôn `audio/loi-dan.mp3` (kể cả khi dùng `--only`), `render-canh` cả tập chèn sau màn hình miễn trừ và cộng vào mốc chương. Cần render bìa (`--only=thumb`) trước, hoặc đặt hình riêng ở `public/<mã>/loi-dan.mp4`. Bỏ một lần: `--khong-loi-dan`.

**Câu chào kênh** (chỉ dùng khi `episode.json` có `"intro": true`; mặc định không chào ở giây 0):
```bash
node scripts/gen-voice.mjs channel    # đọc name, introText trong channel/channel.json → channel/intro.mp3
```

## 3. Dựng, render (bước 6)

Kho hình, khuôn nhịp và cách viết cảnh: `art/kho-code.md`. Chuẩn hình: `edit-yeu-cau.md`. Dựng theo `bang-canh.md` của tập (lập ở bước 3).

**Các trường của `episode.json`** (mẫu: `references/episode-mau.json`; sai trường thì Studio và render báo lỗi từng dòng):

| Trường | Ý nghĩa |
|---|---|
| `title` | Tên tập nội bộ (tiêu đề YouTube nằm ở `dang-bai.md` của tập) |
| `voice` | Cài đặt giọng cho `gen-voice` |
| `soat` | Bình thường không ghi: `gen-voice` không chạy khi soát chưa sạch (bỏ qua một lần bằng cờ `--bo-qua-soat`). `"mien"` miễn soát, chỉ dùng khi chữ kịch bản không đổi (lệnh không tự kiểm) |
| `chapters[].title` | Tên chương (thành mốc chương YouTube); `startSec` do `build-audio` điền |
| `parts[]` | Các phần TikTok phủ toàn bộ chương (đăng full): `{"chapters": [đầu, cuối], "hook": "..."}` |
| `series` | `null` hoặc `{"name": "Mệnh Thiên Sát", "no": 2}` (`new-episode` điền từ dòng `Series:` của truyện) |
| `thumbText` | Tên truyện in hoa, `*cụm*` tô đỏ, `\|` ngắt dòng khi cần |
| `thumbTag` | Bình thường không ghi: nhãn thể loại trên bìa lấy từ `stories/genres.json`. Chỉ ghi khi tập cần nhãn riêng |
| `thumbCode` | Khóa bìa vẽ bằng code trong `src/tap/bia-code.tsx` |
| `intro`, `introSec` | Câu chào kênh (mặc định không), độ dài câu chào (script điền) |

**Thứ tự làm**:
1. `node scripts/build-audio.mjs <mã>` điền `startSec` từng chương trong `episode.json` và làm lời chuyển phần TikTok vào `public/<mã>/bridge/` (cùng tempo, cùng độ to với giọng). Không còn ghép `audio.mp3`: tiếng của video lấy từ `tron.wav`.
2. Mốc câu: `node scripts/moc-cau.mjs <mã> [--giong-tam|--giong-that]` ghi `public/<mã>/cau.json`. Có `audio/chNN.mp3` thì dùng `--giong-that`: tăng tempo theo `episode.json`, dò khoảng lặng rồi khớp với ranh giới câu, chương chưa gen thì đọc giọng tạm; ghi `public/<mã>/giong.wav`. Dòng in ra báo số câu tốc độ bất thường; câu một hai chữ lệch là bình thường, nhiều câu dài lệch thì khớp sai.
3. Hiệu ứng: tiếng động trong truyện viết thành mốc `[tên giây]` đứng riêng như một câu trong `chNN.tts.txt` (ví dụ `[ho-khan 1.3]`, tên là thư mục trong `public/sfx/`): `gen-voice` không đọc mốc, `moc-cau` chèn chừng ấy giây im lặng và ghi câu `[tên]` vào `cau.json`, cảnh neo bằng `'[ho-khan]'`, `'[ho-khan]#2'`. Tiếng nền và tiếng nhấn khác khai trong `episodes/<…>/sfx-moc.json` (định dạng ở đầu `scripts/tron-am.mjs`). Trộn: `node scripts/tron-am.mjs <mã> [--liet-ke] [--do]` ghi `public/<mã>/tron.wav` (-14 LUFS). Chạy lại `tron-am` mỗi lần chạy lại `moc-cau` hoặc sửa `sfx-moc.json`.
4. Dựng cảnh ở `src/tap/<mã>/phang/` bằng khuôn nhịp (`art/kho-code.md` mục 5), nạp vào `src/tap/index.ts`. Soát từng cảnh: `node scripts/xem-nhip.mjs <mã> 1-4`. Gửi người dùng xem chương 1 dựng xong rồi mới dựng tiếp.
5. Render: `node scripts/render-canh.mjs <mã> [--canh=1-7]` render từng cảnh ra `out/<mã>/canh/`, ffmpeg nối và ghép audio (`tron.wav` trước `giong.wav` trước `giong-tam.wav`). Cảnh đã có clip thì bỏ qua, `--lai` render lại. Render cả tập (không `--canh`) thì tự chèn màn hình miễn trừ 5 giây ở đầu, lấy từ file cố định `public/brand/mien-tru.mp4` (xuất bằng `node scripts/mien-tru.mjs`, thiếu thì tự xuất; chữ ở `channel.json` mục `mienTru`; có thể thay bằng bản dựng tay 16:9 có tiếng) và ghi lại `out/chapters.txt` theo mốc câu cộng độ dài màn hình đó. Tắt: `"mienTru": false` trong `episode.json` hoặc `--khong-mien-tru`.
6. TikTok: `node scripts/tiktok-hoat-hinh.mjs <mã> [--parts=1,3]` ra `out/tiktok-NN.mp4` từ các đoạn cảnh theo ranh giới chương. Tập khác 3 phần: ghép từng đoạn bằng `render-canh.mjs <mã> --canh=<từ>-<đến> --chi-noi`, rồi thêm `--tong=4 --files=<4 file cách nhau bằng dấu phẩy>`. Chương cuối đã tự có lời kết và lời mời đăng ký thì thêm `--khong-loi-ket` để không đọc hai lời kết liền nhau (ld008, 2026-12-28). Script tự bỏ đoạn mờ đen ở hai đầu phần và giữ khung sáng trong lúc đọc lời chuyển. Đừng bắt đầu hai lệnh cùng lúc: ảnh khung vẽ khi máy đang nén nặng có thể lỗi "Target closed", chạy lại là được. Nhạc nền: `nhacTiktok` trong `episode.json`. Phần kết bằng đoạn tắt đèn hoặc mờ dài: `tiktokGiuKhung` (ví dụ `{"2": 4}`).
7. Bìa: tập mới vẽ bìa trong `src/tap/bia-code.tsx` (một component, khung 760×720 cho YouTube, 1080×960 cho TikTok), đăng ký vào `BIA_CODE` và đặt `thumbCode` trong `episode.json`; chưa có `thumbCode` thì chưa render được bìa. Render: `node scripts/render-episode.mjs <mã> --only=thumb` ra `out/thumb.png`; `--only=cover` ra `out/tiktok-NN-cover.png`. Xem trước: `npm run studio`.

Render lâu thì chạy nền. Cách vẽ (`--gl`) và số luồng (`--concurrency`) mặc định theo máy, khai ở `scripts/lib/may.mjs`:

| Máy | Mặc định | Tốc độ đo được |
|---|---|---|
| Mac | `--gl=angle`, số luồng bằng số nhân | trung bình 21 khung/giây với bản dựng hiện tại (người dùng đo, 2026-12-12) |
| Windows có card NVIDIA | `--gl=vulkan`, 6 luồng | 22 khung/giây khi render trọn cảnh 1 ld001 (2026-12-12, RTX A1000). `angle` trên Windows rơi vào card Intel, chỉ được 7–10 |

Đã kiểm chứng 2026-12-17 (ld003 cảnh 6, cận mặt phóng khoảng 1,9–2,1 lần): `vulkan` và `swangle` đôi khi vẽ lặp một mảnh nhân vật hoặc đồ vật sang chỗ khác; `angle` không bị. Render xong thì trích mỗi giây một khung để soi. Cảnh nào bị thì chạy `render-canh <mã> --canh=N --lai --gl=angle`, rồi nối lại bằng `--chi-noi`.

Soát ảnh tĩnh cũng vậy (kiểm 2026-12-18): `xem-nhip` chạy `vulkan` hay vỡ ô vuông và lặp bóng người dù bản vẽ không sai. Thêm `--gl=angle` trước khi kết luận là lỗi hình.

- Thêm luồng không nhanh hơn khi card đồ họa đã chạy hết sức. Trên Windows, chạy 4–10 luồng cho tốc độ như nhau, 20 luồng còn chậm đi một nửa.
- Cảnh có `anhSang` render chậm hơn: cảnh mười người trong khung mất gấp khoảng 1,6 lần (đo 2026-12-21, ld002 cảnh 31, Mac, 90 khung từ 4,4 lên 7,1 giây). Cảnh ít người chưa đo.
- Nén hình mặc định là x264 crf 18. `--encoder=hw` dùng bộ nén của card (NVENC hoặc VideoToolbox), chỉ nhanh hơn khoảng 8% nhưng file nặng gấp đôi ở `--bitrate=10M`.
- TikTok (`tiktok-hoat-hinh.mjs`) nén bằng phần cứng: VideoToolbox trên Mac, NVENC trên Windows. `--encoder=sw` dùng x264, cả 3 phần ld001 mất khoảng 15 phút.
- NVENC của ffmpeg 9.1 (bản winget) cần driver NVIDIA từ 610 trở lên. Driver cũ hơn thì báo "Driver does not support the required nvenc API version", khi đó dùng `--encoder=sw`. ffmpeg kèm Remotion vẫn chạy NVENC với driver cũ, nhưng thiếu bộ lọc `overlay`, `tpad` nên không dùng cho TikTok được (kiểm 2026-12-12, driver 596.71).

**Kiểm trước khi báo xong**:
- `node scripts/status.mjs <mã>` sạch (audio khớp tổng chương, tiêu đề ≤ 100 ký tự, bìa 1280×720, tên trên bìa trùng tiêu đề).
- Xem một khung đầu, một chỗ chuyển chương, đoạn cuối: `ffmpeg -ss 5 -i out/<mã>/hoat-hinh.mp4 -frames:v 1 .tmp/khung.png`.
- Mỗi `tiktok-NN.mp4` bắt đầu đúng đầu chương.

**Đầu ra**:

| File | Nguồn | Khung |
|---|---|---|
| `out/<mã>/hoat-hinh.mp4` | `render-canh.mjs` (composition `HoatHinh`) | 1920×1080 |
| `out/tiktok-NN.mp4` | `tiktok-hoat-hinh.mjs` (composition `TikTokKhung`) | 1080×1920 |
| `out/tiktok-NN-cover.png` | `TikTokCover` | 1080×1920 |
| `out/thumb.png` | `Thumbnail` | 1280×720 |

## 4. Quy tắc code

- Dữ liệu cảnh ở `src/tap/<mã>/`, khung dùng chung ở `src/hoat-hinh/` (`Canh`, hiệu ứng) và `src/hoat-hinh/phang/` (người, bối cảnh, đạo cụ, khuôn nhịp).
- Mọi thứ là hàm của `frame`. Không CSS transition, CSS animation, `Math.random()`, `Date`; cần ngẫu nhiên thì `random(seed)`.
- Media dùng `@remotion/media`; font dùng `loadFont` của `@remotion/google-fonts` với subset `vietnamese`.
- Chữ vào ease-out, ra ease-in, ra nhanh bằng ~nửa lúc vào. Không di chuyển chữ khi người xem đang đọc.
- Chỉnh màu, góc tối, hạt nhiễu nằm trong `Canh`, render từng cảnh; không render cả tập bằng một lần chạy Remotion.
- Chép thành phần mới vào bảng duyệt tương ứng (`art/kho-code.md` mục 1) và soát bằng ảnh trước khi dùng trong cảnh.

## 5. Lỗi hay gặp

| Lỗi | Cách xử lý |
|---|---|
| Phần TikTok lệch chương | Chạy lại `build-audio.mjs` |
| "Thiếu lời chuyển part-…" khi render | Chạy `gen-voice` rồi `build-audio` (file ở `public/<tập>/bridge/`) |
| "Không tìm thấy câu bắt đầu bằng …" | Neo trong `src/tap/` không còn khớp lời kể; sửa neo hoặc chạy lại `moc-cau.mjs` |
| Mất dấu tiếng Việt | Font thiếu subset `vietnamese` |
| Tràn RAM | Giảm `--concurrency` |
| Đầy ổ đĩa sau render lỗi | Lần chạy sau tự dọn bundle cũ; thư mục tạm `remotion-*` xóa tay khi không có render nào chạy |
| `channel.json thiếu hoặc sai kiểu` | Điền đủ `name`, `introText`, `partLabel`, `chapterLabel`, `accent` |

**Chi phí mỗi tập**: giá TTS theo ký tự (45 phút ≈ 70.000–80.000 ký tự) và thời gian render cảnh (cả tập khoảng một giờ trên GPU).
