---
name: footage-intake
description: Nạp footage người dùng tự tải về máy này (thư mục Downloads hoặc thư mục khác): quét video mới, xem trước, phân loại theo chủ đề, crop bỏ logo/chữ, cắt thành clip tái sử dụng, ghi vào public/footage/<tag>/. Dùng khi người dùng nói "tôi vừa tải footage", "xử lý video trong Downloads", "thêm footage", hoặc khi bước 6 của một tập thiếu footage.
---

# Nạp footage

Kho `public/footage/` nằm ngoài git và khác nhau theo máy. Không giả định sẵn tag hay số clip nào: đọc từ kho của máy này (`node scripts/footage-pick.mjs`). Quy tắc chọn hình: `references/edit-yeu-cau.md` mục Footage.

## Nạp video mới

1. **Quét**: `node scripts/footage-scan.mjs [thư-mục]` (mặc định `~/Downloads`). Script in bảng video chưa nạp và tạo `.tmp/footage-scan/<n>-sheet.jpg` (lưới 20 khung), `<n>-pair.jpg` (2 khung nguyên cỡ). Đọc từng ảnh. Kiểm đĩa trống (`df -h .`) trước lô lớn.
2. **Phân loại**: mỗi video một tag. Hợp tag đã có thì dùng lại; chưa hợp thì đặt tag mới, một từ ngắn tả chủ đề (`mau`, `bep`, `drink`), ký tự `[a-z0-9-]`. Không trộn hai loại hình trong một tag.
3. **Loại** video nếu: logo nằm giữa khung suốt video, mặt người rõ không phải người châu Á, ít chuyển động, dưới 5 phút, hoặc trái chuẩn Footage. Nêu lý do; không xóa file của người dùng.
4. **Crop**: tìm logo, watermark trên `-pair.jpg`, chọn vùng sạch lớn nhất gần 16:9, ghi dạng `x:y:w:h` (tỉ lệ 0–1). Chữ hướng dẫn của nguồn giữ được. Vùng giữ ≥ 60% diện tích và cạnh ngắn ≥ 576 px; không đạt thì loại video. Nguồn sạch thì bỏ `--crop`.
5. **Xin duyệt một lần**: bảng gồm file, tag (dùng lại hay mới), crop, số clip dự kiến, dung lượng (~50 MB mỗi 15 phút ở 720p), video bị loại kèm lý do. Chờ xác nhận.
6. **Nạp**, mỗi video một lệnh (`--dry-run` trước nếu chưa chắc; lô dài thì chạy nền):
   ```bash
   node scripts/split-footage.mjs ~/Downloads/x.mp4 <tag> --start=5 --end=15 --crop=0:0:0.8:0.8 --desc="chủ đề, kiểu hình"
   ```
   `--desc` bắt buộc khi tạo tag mới. `--start`, `--end` bỏ intro, outro.
7. **Kiểm**: lấy một khung giữa mỗi clip (`ffmpeg -ss 300 -i clip -frames:v 1 ...`), xem hết logo, thấy trọn tay và vật chính. Chạy `node scripts/footage-preview.mjs <tag>`, chốt `speed` với người dùng, ghi `speed` và `start` vào `tags.json`. Sai thì xóa clip của lệnh đó và mục tương ứng trong `ingested.json`, chạy lại với crop khác.
8. **Ghi nguồn** vào `public/footage/<tag>/sources.txt` (file nguồn, nền tảng, ngày, crop), rồi chạy `node scripts/footage-manifest.mjs`. Nguồn từ `channel/nguon-footage.md` thì ghi `BV → tag` vào cột "Đã nạp".
9. **Gắn vào tập** nếu đang làm: `node scripts/footage-pick.mjs <mã> <tag>`.

## Chọn tag cho một tập

`node scripts/footage-pick.mjs <mã>`: chọn tag đủ dài (tổng phút chia `speed` ≥ độ dài tập) và ưu tiên tag chưa tập nào dùng (`choices.json`). Buộc dùng lại thì cho tập bắt đầu ở clip khác (`footageOffset` trong `episode.json`) và ghi vào `tap.md` mục Footage. Không tag nào hợp thì đề nghị nạp thêm, không dùng tag lệch tông.
