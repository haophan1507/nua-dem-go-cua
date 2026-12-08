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
| Giọng | Gen ở `speed` 1,0, tăng `tempo` 1,1 lúc ghép (~266 chữ/phút, ước tính) | `episode.json` |
| Độ to | -14 LUFS, đỉnh -1,5 dBTP; `audio.mp3` 48 kHz mono 160 kbps | `scripts/build-audio.mjs` |
| Mã hóa YouTube | H.264 High 4.2, 8 Mbps, GOP 2 giây; AAC 192 kbps | `scripts/lib/ffmpeg-render.mjs` |
| Độ dài tập | Hơn 30 phút sau khi tăng tốc: nhắm ≥ 9.000 chữ (~34 phút); từ 8.500 chữ là đạt | `scripts/status.mjs` |
| Thứ tự render | YouTube trước, TikTok sau | |

## Đoạn mở

- Video vào thẳng footage từ khung đầu, **không chào ở giây 0**. Chỉ chèn `channel/intro.mp3` khi `episode.json` có `"intro": true`.
- Chương 1: (1) văn án 80–150 chữ, kết bằng câu chốt; (2) cảnh nguy giữa chừng có thoại; (3) mới lùi lại kể bối cảnh. Không đọc lý lịch nhân vật trong phút đầu.
- Đoạn cuối chương 1, sau câu treo: "Các bạn đang nghe truyện tại <Tên kênh>, đừng quên đăng ký kênh nha."
- TikTok vào thẳng truyện.

## TikTok: phạm vi và số phần

Chốt 2026-12-06: **đăng full truyện trên TikTok**, chia nhiều phần nối liền.

- Đăng 100% truyện. **Mỗi phần khoảng 15 phút** (11–17 phút, thường 3–4 chương liền nhau); tập 35–40 phút thường 3 phần (chốt 2026-12-06). Khai báo bằng `parts` trong `episode.json` (`[đầu, cuối]`).
- **Điểm cắt phần đặt ở câu treo cuối chương**; ưu tiên chia đều độ dài các phần, tránh phần cuối quá ngắn.
- **Lời chuyển phần bằng giọng đọc, render thêm, không viết vào `chNN.tts.txt`** (chương viết liền mạch như truyện dài, `van-phong.md` mục 4):
  - Cuối phần n (trừ phần cuối): "Mời bạn sang phần <n+1> để nghe tiếp."
  - Đầu phần n (từ phần 2): "Tiếp tục với phần <n>." rồi vào thẳng câu đầu chương.
  - Phần cuối kết bằng câu treo cuối truyện và lời mời theo dõi kênh.
  - Cùng giọng, cùng tốc độ, cùng độ to với tập; nghỉ 0,5 giây giữa lời chuyển và truyện; footage chạy liền qua lời chuyển. Chữ ở `channel.json` (`partIntro`, `partOutro`, `partEnd`); code: `gen-voice`, `build-audio`, `render-episode` (đường ffmpeg) và composition `Clip` (Studio, đường Remotion), cùng độ dài.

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

## Hoạt hình 2D (đang chuyển, chưa áp dụng)

Chốt 2026-12-06: **cả kênh chuyển từ footage sang hoạt hình 2D cắt ghép**. Các mục Footage, Khung YouTube ở trên vẫn áp dụng cho tới khi dựng xong tập thử.

- **Phong cách A (bán chibi)**: đầu khoảng một phần tư thân, mắt to có tròng, đổ bóng hai tông, viền nâu sẫm đều nét, vân giấy; tông đêm, một nguồn sáng ấm. Nhân vật diễn lại từng cảnh như kênh linh dị hoạt hình, độ chỉn chu như kênh motion graphics.
- **Ghép ba lớp**: nền AI (không người), nhân vật và đạo cụ AI trên nền xám rồi tách nền, hiệu ứng bằng code.
- **Prompt và bảng màu**: `art/mau-anh-ai.html`. Sổ vai và kho bối cảnh: `art/doan-dien-vien.md`. Tên file theo trang prompt.
- Chưa chốt: công cụ tạo ảnh, khung TikTok dọc, phụ đề trên hình.

### Kho hình dùng chung (chốt 2026-12-06)

Không vẽ nhân vật riêng cho từng truyện. Mọi tập lấy hình từ một kho chung, mỗi tập chỉ thêm ít ảnh riêng.

| Loại | Quy tắc | Lưu ở |
|---|---|---|
| Đoàn diễn viên | Một nhóm vai cố định (mã `dv-*`), mỗi vai đóng nhiều truyện. Mỗi vai có bảng xoay, bảng biểu cảm, 8–10 tư thế (vai phụ 3–4). Tên nhân vật trong truyện chỉ là nhãn; hình lấy theo vai. Đăng ký vai và phân vai ở `art/doan-dien-vien.md`. | `public/kho/<mã-vai>/`, tham chiếu ở `public/kho/tham-chieu/` |
| Bối cảnh chung | Một kho nền không người (mã `nen-*`), dùng lại giữa các tập. Mỗi nền vẽ bản đêm trước. Một số nền có thêm bản ngày. | `public/kho/nen/` |
| Đạo cụ chung | Đồ vật hay gặp (đèn dầu, nhang, bùa, chuông, chỉ đỏ...), vẽ tách riêng để code điều khiển. | `public/kho/dc/` |
| Ảnh riêng của tập | Mỗi tập thêm **5–10 ảnh**: cận cảnh, đạo cụ đặc thù, ảnh bìa. Không thêm nhân vật hay nền mới vào phần này; cần vai hoặc nền mới thì đăng ký vào kho chung. | `public/<mã>/` |

Ảnh Gemini tải về vào `raw/art/...` (chỗ tạm), cắt bằng `cat-hang-loat.mjs` vào các thư mục trên, xem bằng mắt rồi xóa bản trong `raw/`.

- **Hồn ma làm bằng code**, không vẽ riêng: da xám xanh, mờ, chân tan thành tro, viền sáng lạnh. Dùng ảnh diễn viên đang đóng vai đó rồi thêm hiệu ứng. Ngoại lệ duy nhất: vai `dv-ma-nu-ao-do` có ảnh vẽ riêng.
- **Đêm và ngày do code chỉnh màu** từ cùng một ảnh nền. Chỉ vẽ thêm bản ngày cho nền ngoài trời cần ánh sáng khác hẳn.
- **Trang phục**: mỗi diễn viên về sau có 2–3 bộ (thường ngày, cưới, tang). Chưa làm; hiện chỉ có bộ thường ngày.
- **Tránh vai trái ngược liền nhau**: một diễn viên không đóng hai vai trái ngược (kẻ ác và nạn nhân) ở hai tập liền nhau. Khi phân vai cho tập mới, đối chiếu cột "Các tập đã dùng" ở sổ vai trước, ghi kết quả vào `outline.md`.
- **Đổi hình một vai** (khuôn mặt, tóc, trang phục): sửa sổ vai và ảnh gốc trước, rồi mới tạo lại tư thế.

### Chuyển động (chốt 2026-12-06)

Truyện kinh dị kể chậm 30–60 phút, nên chuyển động phải chậm và có chủ đích, không theo nhịp video quảng cáo ngắn.

| Mục | Quy tắc |
|---|---|
| Đường cong | Không dùng chuyển động tuyến tính. Mọi `interpolate()` có easing và `extrapolateLeft/Right: "clamp"`; nhân vật vào cảnh dùng `spring()` tắt dần, không nảy. |
| Máy quay | Mọi cảnh có máy quay trôi chậm (phóng 1,00 lên 1,06 kèm trượt nhẹ) suốt thời gian cảnh. Cảnh căng: đẩy vào nhanh hơn, tối đa 1,15. |
| Thị sai | Nền, nhân vật, hiệu ứng trước mặt trôi ở ba tốc độ khác nhau khi máy quay trượt. |
| Nhân vật cử động | Chuyển động chính nằm ở nhân vật, không ở máy quay. **Nhân vật là một hình liền khối của tư thế, không cắt rời tay chân** (bản cắt khớp bị chê thô, lộ khớp, chốt bỏ 2026-12-07). Chuyển động chỉ vừa đủ giữ mắt: thở (co giãn dọc khoảng 0,7%), người đung đưa dưới 0,5 độ, giật mình nhún nhẹ rồi tắt dần. Chớp mắt cách nhau 3–6 giây, mỗi lần 3–4 khung hình, bằng ảnh có sẵn mắt nhắm. Đổi biểu cảm: nhờ Gemini sửa ngay trên hình tư thế, giữ nguyên mọi thứ chỉ đổi mặt; căn ảnh sửa vào ảnh gốc (tìm tỉ lệ và dịch chỗ), chỉ lấy vùng da mặt và hòa mép mềm, để không nháy tóc và không có quầng ở viền. Đổi cảm xúc lớn ở nhịp truyện: ngả người nhẹ (khoảng 3 độ, lùi chừng 18 px) cùng lúc mặt hòa dần sang biểu cảm mới trong khoảng 12 khung hình; nhân vật luôn quay mặt về phía vật đang nói tới. Không hòa tan sang một tư thế khác ở giữa cảnh. Công cụ: `scripts/anh/cat-hang-loat.mjs` (cắt cả kho một lượt, bỏ sao Gemini, ghi WebP near-lossless 90 vào `public/kho/`), `scripts/anh/cat-nen.mjs` (tách nền, cắt hình) `scripts/anh/ghep-mat.mjs` (ghép biểu cảm, khớp theo nét viền) và `scripts/anh/ghep-mat-hang-loat.mjs` (ghép cả bảng); chỉ cần Node và gói `sharp`, chạy được trên macOS, Windows, Linux. Mẫu code: `src/ThuConRoi.tsx`. |
| Liền mạch | Cùng một địa điểm thì giữ một khung liền, không cắt sang khung khác chỉ để giới thiệu vật mới. Vật vốn có trong không gian (kiệu trong kho) có mặt từ đầu, chìm trong tối, rồi lộ ra bằng ánh sáng khi lời kể nhắc tới. Vật hoặc người mới tới thì đi vào khung hoặc hiện dần, không bật ra đột ngột. |
| Thở | Nhân vật đứng yên quá 2 giây thì thở: co giãn dọc khoảng 1% theo sóng sin, chu kỳ 3–4 giây; chớp mắt mỗi 3–6 giây bằng ảnh biểu cảm "nhắm mắt". |
| Vào, ra | Nhân vật vào cảnh gồm hai thuộc tính trở lên (mờ dần kèm trượt). Ra nhanh hơn vào. Nhiều vật cùng vào thì lệch nhau vài khung, không vào cùng lúc. |
| Lớp phủ | Thứ tự từ dưới lên: nền, nhân vật và đạo cụ, hiệu ứng (lửa, khói, mưa, tro), chỉnh màu, hạt nhiễu và góc tối. |
| Nghỉ | Giữ những khoảnh khắc đứng yên trước cú sợ; đứng yên rồi bật mạnh mới gây giật mình. |
| Nhịp đổi cảnh | Đổi cảnh theo câu kể, không theo số giây cố định. Không có tiếng vút, tiếng click ở mỗi lần đổi cảnh; chỉ dùng tiếng động nhấn cho cú sợ. |
| Kiểm tra | Sau mỗi lần dựng thử: xuất vài khung hình bằng `npx remotion still` hoặc ffmpeg, xem bằng mắt, sửa rồi dựng lại. Với tập dài, kiểm tra trên đoạn 30–60 giây trước khi render cả tập. |

### Dựng cảnh (chốt 2026-12-08, thử trên ld001)

| Mục | Quy tắc |
|---|---|
| Cảnh | Một cảnh là một địa điểm liền khung (bảng cảnh của tập, ví dụ `art/ke-hoach-render-ld001.md` mục 2). Trong cảnh chia **nhịp**, mỗi nhịp bắt đầu ở một câu kể. |
| Neo câu | Cảnh và nhịp neo vào câu kể bằng mấy chữ đầu câu, không ghi số giây. Đổi lời kể hay đổi giọng thì mốc tự đi theo. |
| Mốc câu | `public/<mã>/cau.json`: mỗi câu có chương, thứ tự, chữ, giây bắt đầu, giây kết thúc. Chưa có giọng thật thì dùng giọng tạm (macOS `say -v Linh`) hoặc ước theo 266 chữ/phút. |
| Đổi tư thế giữa cảnh | Cắt thẳng ở đầu câu kể có hành động mới (đứng lên, ngồi xuống), không hòa tan. Có thể kèm máy quay đổi cỡ nhẹ. **Ước đoán**, chờ người dùng xem bản thử. |
| Thiếu ảnh | Dùng ảnh gần nhất trong kho, ghi vào mục "Tạm dùng" của bảng cảnh. Không dừng dựng chỉ vì thiếu một đạo cụ. |
| Chữ trên hình | Chữ trong đạo cụ (đơn hàng, biên lai) vẽ bằng code đè lên ảnh. Phụ đề chưa làm. |
| Render | Remotion render từng cảnh thành clip, ffmpeg nối clip và ghép audio. Không render cả tập trong một lần chạy. |

Cách viết code Remotion: dùng skill `remotion-best-practices` (cài 2026-12-06 bằng `npx remotion skills add`, nằm ở `.agents/skills/`, liên kết vào `.claude/skills/`). Cập nhật bằng `npx remotion skills add` hoặc skill `remotion-upgrade`.

## Nhật ký

- 2026-12-01: chốt tông âm dương đỏ xanh, mẫu bìa tối, logo tạm, thể loại `ld`/`hm`, hỗ trợ series, kho footage riêng.
- 2026-12-01: thêm thể loại `pa` (phá án tâm linh), nhãn bìa "Phá án".
- 2026-12-01: `tempo` 1,1 (gen vẫn 1,0); độ dài tập hơn 30 phút. Số chữ/phút quy đổi từ 290 ở tốc độ 1,2, chưa đo trên giọng thật.
- 2026-12-06: chốt chuyển cả kênh sang hoạt hình 2D cắt ghép, phong cách A (bán chibi); prompt ở `art/mau-anh-ai.html`. Chưa sửa code.
- 2026-12-06: chốt kho hình dùng chung cho hoạt hình 2D: đoàn diễn viên cố định, bối cảnh và đạo cụ chung, hồn ma và đêm/ngày làm bằng code, mỗi tập thêm 5–10 ảnh riêng; sổ vai ở `art/doan-dien-vien.md`. Chưa sửa code.
- 2026-12-06: thêm quy tắc chuyển động cho hoạt hình 2D; cài bộ skill Remotion chính thức (bỏ maps, saas, license).
- 2026-12-06: thử bản 2 ld001 (cắt khung 1,5–3 giây, cận mặt đổi biểu cảm, máy quay lia, vòng đỏ): người dùng chê thiếu tự nhiên, zoom cố tình, đổi mặt không mục đích. Bỏ các quy tắc đó; hướng tiếp theo là cho nhân vật tự cử động.
- 2026-12-06: thử con rối bộ phận rời cho Mạc Đồng (máy quay đứng yên, đầu và tay hai đoạn cử động): người dùng duyệt đúng hướng. Chớp mắt đúng nhịp 3–6 giây, bản thử chớp dày bị chê.
- 2026-12-07: bỏ con rối cắt khớp (bản 8 bị chê khớp thô); thử hình liền khối, bản 9 hòa tan sang tư thế co rúm bị chê đột ngột và quay sai hướng; bản 10 ngả người và đổi mặt sợ trên cùng một hình được duyệt, chốt làm chuẩn.
- 2026-12-08: chốt cách dựng cảnh hoạt hình: neo cảnh vào câu kể, Remotion render từng cảnh, ffmpeg nối; đổi tư thế giữa cảnh bằng cắt thẳng (chờ duyệt bản thử).
