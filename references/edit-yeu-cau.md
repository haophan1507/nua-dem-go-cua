# Chuẩn hình, footage, giọng, bìa

Thiết lập đang áp dụng cho mọi tập, **thắng mọi file khác**. Đổi chuẩn: sửa mục tương ứng ở đây, thêm một dòng vào Nhật ký, rồi mới sửa code.

## Thiết lập

| Mục | Giá trị | Ở đâu |
|---|---|---|
| Khung YouTube | 1920×1080, 30 fps. Clip ngang trong ô 1600×900 chính giữa, bo góc 28 px, viền tối hai bên 160 px, trên dưới 90 px. Clip dọc, vuông: cao đủ 1080, nằm giữa | `src/footagePlan.ts` |
| Khung TikTok | 1080×1920, 30 fps, footage toàn khung | `src/Root.tsx` |
| Khớp footage | Phủ kín nếu phần bị cắt ≤ 20% diện tích; ngược lại hiện trọn trên nền tối | `src/footagePlan.ts` |
| Nền sau footage | Nền tối âm dương: gần đen, ánh đỏ góc dưới trái, ánh xanh góc trên phải, khói nhẹ, vòng bát quái mờ ở mép | `Backdrop` trong `src/Thumbnail.tsx` |
| Độ tối footage | `dim` 0,15; 0 cho footage vốn tối | `episode.json` |
| Đổi cảnh | Mỗi clip phát liền từ đầu đến hết, mờ chéo 1 giây sang clip sau; hết tag thì quay lại clip đầu | `src/footagePlan.ts` |
| Chữ trên hình | Không có, ngoài logo và nhãn "Phần n/N" ở TikTok | `src/ui.tsx` |
| Phụ đề | Tắt (`captionsSrc: ""`) | |
| Giọng | Gen ở `speed` 1,0, tăng `tempo` 1,2 lúc ghép (~290 chữ/phút) | `episode.json` |
| Độ to | -14 LUFS, đỉnh -1,5 dBTP; `audio.mp3` 48 kHz mono 160 kbps | `scripts/build-audio.mjs` |
| Mã hóa YouTube | H.264 High 4.2, 8 Mbps, GOP 2 giây; AAC 192 kbps | `scripts/lib/ffmpeg-render.mjs` |
| Độ dài tập | Nhắm ≥ 7.300 chữ (~25 phút); từ 6.900 chữ là đạt | `scripts/status.mjs` |
| Thứ tự render | YouTube trước, TikTok sau | |

## Đoạn mở

- Video vào thẳng footage từ khung đầu, **không chào ở giây 0**. Chỉ chèn `channel/intro.mp3` khi `episode.json` có `"intro": true`.
- Chương 1: (1) văn án 80–150 chữ, kết bằng câu chốt; (2) cảnh nguy giữa chừng có thoại; (3) mới lùi lại kể bối cảnh. Không đọc lý lịch nhân vật trong phút đầu.
- Đoạn cuối chương 1, sau câu treo: "Các bạn đang nghe truyện tại <Tên kênh>, đừng quên đăng ký kênh nha."
- TikTok vào thẳng truyện.

## TikTok: phạm vi và số phần

- Chỉ đăng 50–60% truyện tính theo chữ, từ đầu; phần còn lại chỉ có ở YouTube.
- **Mặc định 3 phần**, mỗi phần 1–2 chương, ~5–9 phút. Khai báo bằng `parts` trong `episode.json`.
- **Điểm dừng chọn theo độ tò mò**, không theo con số: dừng ở chỗ người nghe muốn biết ngay (luật sắp ứng nghiệm, con quỷ sắp lộ mặt, cánh cửa vừa mở). Lệch tới ~65% được để dừng đúng chỗ treo mạnh nhất.
- Cuối mỗi phần là một câu treo; phần 3 dẫn về YouTube.

## Footage

- **Kiểu hình**: cận cảnh tay làm việc, màu bão hòa, chuyển động rõ, thấy tiến triển: tô màu, vẽ, sticker, sổ tay, nấu ăn, pha đồ uống. Gần như không thấy mặt; lộ mặt thì là người châu Á.
- **Không dùng**: cảnh đời thường ít chuyển động (mưa trên kính, cà phê); ASMR sống nhờ âm thanh (slime, xà phòng, đất nặn).
- **Một tập một tag, một tag một loại hình.** Tag ghép được nhiều video cùng loại: cắt mỗi video thành đoạn ~10–15 phút, đánh số xen kẽ các nguồn.
- **Không trùng giữa các tập**: ưu tiên tag chưa tập nào dùng (`choices.json`). Buộc dùng lại thì tập sau bắt đầu ở clip khác (`footageOffset`) hoặc điểm vào cách ≥ 5 phút; ghi vào `tap.md`.
- **Độ dài**: tổng phút của tag chia `speed` ≥ độ dài tập. Mỗi video nguồn từ 5 phút, ưu tiên 30 phút trở lên.
- **Tốc độ và điểm bắt đầu** theo tag trong `public/footage/tags.json`: `speed` 1,25–1,5 khi thao tác chậm; `start` = giây bỏ ở đầu clip 01 để vào thẳng thao tác chính (bỏ đoạn bày đồ, chữ SUBSCRIBE của nguồn). Chốt bằng `footage-preview.mjs`.
- **Crop**: chỉ bắt buộc bỏ logo, watermark kênh nguồn; chữ hướng dẫn của nguồn giữ được. Sau crop giữ ≥ 60% diện tích, cạnh ngắn ≥ 576 px; không đạt thì bỏ nguồn. Bỏ intro, outro, thẻ logo toàn khung.
- **Độ sáng**: sau `dim` hình phải còn sáng, màu rõ; xem một khung mỗi lần render.
- **Nguồn tải mới**: chỉ Bilibili, video tự làm (自制), tải bằng `yt-dlp`, gửi danh sách duyệt trước khi tải.

## Logo và màu

- Màu ở `channel/channel.json`: `accent` đỏ `#D62839` (dương: chữ nhấn bìa, nhãn series, nhãn phần), `accent2` xanh `#2F7BFF` (âm: ánh nền, ô số tập). Vàng `#E9C46A` chỉ cho nét quẻ trên logo.
- Logo (`public/brand/watermark.png`): YouTube cao 104 px ở góc trái trên, nằm trên viền tối, không đè footage; TikTok cao 180 px, kèm nhãn "Phần n/N".
- **Logo hiện là bản tạm** vẽ bằng code (composition `Logo`, `Avatar`). Lệnh render lại ở `README.md`.

## Ảnh bìa

- `thumbText` = **tên truyện** in hoa, trùng phần tên ở đầu tiêu đề. Một bìa mỗi tập, không A/B test.
- Mẫu YouTube: nền tối âm dương; cột trái gồm nhãn thể loại, nhãn series đỏ + ô số xanh (nếu có), tên truyện Oswald đậm trắng rất to (cụm `*...*` đỏ có quầng), logo và tên kênh ở đáy; ảnh nhân vật tràn nửa phải, mờ dần sang trái.
- Mẫu TikTok: logo + tên kênh, nhãn "PHẦN n/N", nhãn series, hook phần ở nửa trên; ảnh tràn nửa dưới, mờ dần lên.
- Ảnh là nhân vật minh họa (người dùng tự tìm hoặc tạo); không dùng khung cắt từ footage. Tiêu chí ảnh: `dang-bai.md` mục 2.

## Nhật ký

- 2026-12-01: chốt tông âm dương đỏ xanh, mẫu bìa tối, logo tạm, thể loại `ld`/`hm`, hỗ trợ series, kho footage riêng.
