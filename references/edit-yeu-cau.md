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
| Giọng | Gen ở `speed` 1,0, tăng `tempo` 1,2 lúc ghép (268 chữ/phút, đo trên ld001) | `episode.json` |
| Độ to | -14 LUFS, đỉnh -1,5 dBTP; `audio.mp3` 48 kHz mono 160 kbps | `scripts/build-audio.mjs` |
| Hiệu ứng (tập hoạt hình) | **Chỉ dùng khi cần**: phát tiếng mà lời kể nói tới (tiếng ho, cửa đóng, điện thoại rung, ghế đổ) hoặc tiếng của sự kiện lớn (đám cháy, tiệc cưới). Không có nền không khí chạy dưới lời kể; phần lớn thời gian chỉ có giọng. Tiếng giật mình tối đa 2–3 lần cả tập. Nền của sự kiện (lửa, đám đông) thấp hơn giọng khoảng 14 dB, lọc dưới 150 Hz, tối đa 100 giây; tiếng nhấn thấp hơn giọng 2–4 dB. Tiếng động trong truyện là mốc `[tên giây]` trong kịch bản, không viết chữ tượng thanh cho giọng đọc. Bản trộn `tron.wav` -14 LUFS, đỉnh -1,5 dBTP | `scripts/tron-am.mjs`, `sfx-moc.json` của tập |
| Âm hiệu kênh | Ba tiếng gõ cửa chậm, có vang (`public/sfx/am-hieu/`, khoảng 2 giây): mốc `[am-hieu 2.4]` đứng đầu `ch01.tts.txt` (trước câu đầu tiên) và ngay trước câu mời đăng ký cuối tập. Không dùng ở chỗ khác | kịch bản, `tron-am` |
| Chuyển phần TikTok | Một tiếng gõ cửa (`public/sfx/go-cua-mot/`) ngay sau lời "Tiếp tục với phần n" và ngay trước lời "Mời bạn sang phần n+1" | `scripts/tiktok-hoat-hinh.mjs` |
| Mã hóa YouTube | H.264 High 4.2, 8 Mbps, GOP 2 giây; AAC 192 kbps | `scripts/lib/ffmpeg-render.mjs` |
| Độ dài tập | Hơn 30 phút sau khi tăng tốc: nhắm ≥ 9.100 chữ (~34 phút); từ 8.600 chữ là đạt (~32 phút); tối đa 16.000 chữ (60 phút) | `scripts/status.mjs` |
| Thứ tự render | YouTube trước, TikTok sau | |

## Đoạn mở

- **Intro miễn trừ** (chốt 2026-12-12, chỉ bản YouTube, 5 giây): (1) tên kênh phông Jura trên nền đen, các nét kéo dài vươn dần ra từ đoạn thẳng của chữ (thân, gạch ngang), dày bằng nét chữ, đầu mờ dần; vài nét nối sang chữ bên cạnh. Vị trí đo trên ảnh chữ thật, đổi chữ hay phông thì đo lại (ghi chú ở `NET` trong `src/MienTru.tsx`), ống kính đẩy chậm; hai tiếng gõ cửa (0,55 và 1,2 giây), chữ giật nhẹ theo; (2) tiếng cửa gỗ kẽo kẹt, khe sáng dọc mở từ giữa ra hết khung như cánh cửa hé; (3) trong vùng sáng mờ là bảng miễn trừ hai đoạn (kênh sáng tác; nhân vật, sự việc không có thật, địa danh và phong tục chỉ là phông nền), không cần đủ thời gian đọc hết; tắt về đen rồi vào truyện. Không giọng đọc. Chữ ở `channel.json` (`mienTru`); code: `src/MienTru.tsx` (mốc thời gian ở `MOC`), file cố định `public/brand/mien-tru.mp4` (`scripts/mien-tru.mjs`), `render-canh` tự chèn khi render cả tập (tắt bằng `"mienTru": false` trong `episode.json`). TikTok không có.
- Sau màn hình miễn trừ, video vào thẳng hình truyện, **không chào ở giây 0**. Chỉ chèn `channel/intro.mp3` khi `episode.json` có `"intro": true`.
- Chương 1: (1) văn án 80–150 chữ, kết bằng câu chốt; (2) cảnh nguy giữa chừng có thoại; (3) mới lùi lại kể bối cảnh. Không đọc lý lịch nhân vật trong phút đầu.
- Không chèn câu mời đăng ký giữa truyện (bỏ từ 2026-12-08, bản có hình: câu này ngắt mạch truyện). Lời mời chỉ ở cuối tập.
- TikTok vào thẳng truyện.

## Đoạn kết: góc bình

Chốt 2026-12-08 (bản có hình). Truyện kể xong thì có một đoạn **góc bình** ngắn rồi mới hết video.

- Dài 120–200 chữ (khoảng 30–50 giây). Viết ở cuối chương cuối, sau câu kết truyện, tách thành đoạn riêng.
- Câu đầu báo truyện đã hết và đổi vai: người dẫn kênh xưng "mình", gọi "các bạn". Không xưng "tôi" như nhân vật.
- Nói một ý đáng nghĩ (luật cấm, hình ảnh chính, lựa chọn của nhân vật), không kể tóm tắt cốt truyện. Kết bằng một câu hỏi cho người xem và một câu mời đăng ký.
- Hình: đổi sang khung riêng của góc bình, người xem nhận ra truyện đã hết. Mốc chương YouTube "Góc bình".
- TikTok: góc bình nằm cuối phần cuối.

## TikTok: phạm vi và số phần

Chốt 2026-12-06: **đăng full truyện trên TikTok**, chia nhiều phần nối liền.

- Đăng 100% truyện. **Mỗi phần khoảng 15 phút** (11–17 phút, thường 3–4 chương liền nhau); tập 35–40 phút thường 3 phần (chốt 2026-12-06). Khai báo bằng `parts` trong `episode.json` (`[đầu, cuối]`).
- **Điểm cắt phần đặt ở câu treo cuối chương**; ưu tiên chia đều độ dài các phần, tránh phần cuối quá ngắn.
- **Lời chuyển phần bằng giọng đọc, render thêm, không viết vào `chNN.tts.txt`** (chương viết liền mạch như truyện dài, `van-phong.md` mục 4):
  - Cuối phần n (trừ phần cuối): "Mời bạn sang phần <n+1> để nghe tiếp."
  - Đầu phần n (từ phần 2): "Tiếp tục với phần <n>." rồi vào thẳng câu đầu chương.
  - Phần cuối kết bằng câu treo cuối truyện và lời mời theo dõi kênh.
  - Cùng giọng, cùng tốc độ, cùng độ to với tập; nghỉ 0,5 giây giữa lời chuyển và truyện; footage chạy liền qua lời chuyển. Chữ ở `channel.json` (`partIntro`, `partOutro`, `partEnd`); code: `gen-voice`, `build-audio`, `render-episode` (đường ffmpeg) và composition `Clip` (Studio, đường Remotion), cùng độ dài.

### TikTok và footage của tập hoạt hình (chốt 2026-12-09)

- **Bỏ bước footage** với tập hoạt hình: đặt `"kieu": "hoat-hinh"` trong `episode.json`; `status.mjs` ghi bước 6 là bỏ qua.
- **TikTok giữ khung ngang** (người dùng duyệt bản tạm 2026-12-09): ô hoạt hình 1080×608 đặt giữa khung dọc 1080×1920 (y 656–1264). Viền trên dưới theo style kênh: nền cánh cửa (`brand.logo`, làm mờ và tối dần ở mép). Dải trên có icon cửa, tên kênh và tên truyện (`thumbText`) như bìa TikTok; dải dưới có nhãn đỏ "PHẦN n/N". Không cắt, không phóng to khung ngang. Khung vẽ bằng composition `TikTokKhung` (`src/Thumbnail.tsx`), `tiktok-hoat-hinh.mjs` đặt hoạt hình lên giữa.
- Ba phần ghép từ ba file `out/<mã>/hoat-hinh-*.mp4` cắt đúng ranh giới chương (1–3, 4–6, 7–9). Lời chuyển phần bằng giọng (`part-in-NN`, `part-out-NN`, `part-end`): hình đứng yên ở khung đầu hoặc cuối của phần trong lúc đọc, nghỉ 0,5 giây.
- Lệnh: `node scripts/tiktok-hoat-hinh.mjs ld001 [--parts=1,3] [--limit=giây]`, ra `episodes/.../out/tiktok-NN.mp4`. Bìa phần vẫn do `render-episode.mjs --only=cover`.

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
- **Video hoạt hình không có logo nhỏ** (chốt 2026-12-08). `watermark.png` chỉ còn dùng ở đường dựng footage cũ (`Story`, `Overlay`); logo kênh nằm trên ảnh bìa (`logo-cua.webp`).

## Ảnh bìa

- `thumbText` = **tên truyện** in hoa, trùng phần tên ở đầu tiêu đề. Một bìa mỗi tập, không A/B test.
- Font chữ bìa: **Freeman** (Google Fonts, không chân, khổ hẹp, nét đậm sẵn, đủ dấu tiếng Việt), một nét 400. Dùng cho cả YouTube và TikTok; chữ nút SUBSCRIBE dùng Oswald.
- Mẫu YouTube (chốt 2026-12-08): nền là **ảnh mẫu của kênh** `public/brand/bia-nen.webp` (tách từ bản người dùng vẽ, 1280×720): nửa trái cánh cửa tối, mép mực rách theo bản vẽ tay; **vùng ảnh nhân vật tô phông xanh lá** trong bản vẽ, code tách phông xanh thành trong suốt để lộ ảnh nhân vật (`thumbBg`) đặt phía dưới. Không dùng vân khói xám đè lên ảnh (trông lem). Nhân vật chính đặt giữa phần ảnh bên phải (`thumbFace`, `thumbZoom`). Logo và tên kênh in sẵn trong mẫu đã xóa; code vẽ lại ở góc trái trên: **logo rõ nét** (phóng vào cánh cửa, viền đỏ, quầng đỏ) và **tên kênh chữ trắng đậm có viền tối, quầng tối** để nổi bật. Tên truyện trắng to căn giữa cột trái, tối đa 2 dòng (ngắt bằng `|`), **tô đỏ cụm từ khóa** bằng `*...*` (ví dụ `Nửa chiếc | *kiệu hoa*`). Chữ phải sáng và nổi: tô chuyển màu từ trên xuống (trắng sang trắng xám, đỏ `#FF6B6B` sang `#E3242F`), viền đen, bóng đổ, vùng tối mềm rất nhẹ phía sau; nền dưới chữ không dìm quá tối (ảnh mẫu tăng sáng 1,4, cánh cửa TikTok độ hiện 0,5). Không dùng quầng đỏ quanh chữ (bị chói), không dùng đỏ thẫm (chữ chìm). **Nút "SUBSCRIBE" kiểu nút YouTube ở đáy cột trái** (khối đỏ bo góc, ô trắng có chuông đỏ rung, chữ Oswald trắng, bàn tay bấm ở góc phải dưới). Ba khối tên kênh, tên truyện, nút cách nhau rõ. Không có nhãn thể loại, nhãn series. Đổi mẫu: người dùng vẽ bản 1280×720 với vùng ảnh nhân vật tô xanh lá; tách phông xanh, xóa logo và tên kênh nếu có in sẵn, lưu thành `bia-nen.webp`.
- Mẫu TikTok: nền gần đen, nửa trên là ảnh cánh cửa (`logo-cua.webp`) làm tối, mờ dần xuống nối ảnh nhân vật; logo + tên kênh, **tên truyện to giống bìa YouTube** (`thumbText`), nhãn "PHẦN n/N", nhãn series, dồn trong dải y ~300–1.000; **không đặt câu móc phần trên bìa** (khung chọn bìa TikTok cắt nhiều, câu móc nằm ở caption); ảnh tràn nửa dưới, mờ dần lên. Tên truyện, câu móc đồng bộ với tiêu đề YouTube và caption TikTok (`dang-bai.md` mục 4).
- Ảnh nhân vật trên bìa **vẽ bằng code** (chốt 2026-12-12): khóa `thumbCode` trong `episode.json` trỏ tới một bìa trong `src/tap/bia-code.tsx`, dựng từ vai, bối cảnh, đạo cụ của kho. `thumbBg` (ảnh) chỉ còn cho tập footage cũ. Tiêu chí: `dang-bai.md` mục 2.

## Hoạt hình 2D (đang chuyển, chưa áp dụng)

Chốt 2026-12-06: **cả kênh chuyển từ footage sang hoạt hình 2D cắt ghép**. Các mục Footage, Khung YouTube ở trên vẫn áp dụng cho tới khi dựng xong tập thử.

- **Phong cách A (bán chibi)**: đầu khoảng một phần tư thân, mắt to có tròng, đổ bóng hai tông, viền nâu sẫm đều nét, vân giấy; tông đêm, một nguồn sáng ấm. Nhân vật diễn lại từng cảnh như kênh linh dị hoạt hình, độ chỉn chu như kênh motion graphics.
- **Ghép ba lớp**: nền AI (không người), đạo cụ AI trên nền xám rồi tách nền; nhân vật và hiệu ứng bằng code (xem mục Nét phẳng).
- **Prompt và bảng màu**: `art/mau-anh-ai.html`. Sổ vai và kho bối cảnh: `art/doan-dien-vien.md`. Tên file theo trang prompt.
- Chưa chốt: công cụ tạo ảnh, khung TikTok dọc, phụ đề trên hình.

### Nét phẳng (chốt 2026-12-08, thắng các mục Phong cách A và Chuyển động khi trái nhau)

Bản thử 1 phút đầu ld001 (`ThuPhang`, đã xóa 2026-12-12, nhịp của nó nằm trong cảnh 1 của `src/tap/ld001/phang/`) được duyệt 2026-12-08. Mẫu tham khảo: kênh tóm tắt truyện hoạt hình nét phẳng, khoảng 21 nghìn người đăng ký (tên ở `research/phan-tich-kenh.md`). Lý do đổi: bản bán chibi dùng ảnh liền khối đứng yên gần một phút mỗi cảnh, người dùng thấy không mượt, xem lâu sẽ chán.

| Mục | Quy tắc |
|---|---|
| Nhân vật | Vẽ bằng code (SVG), không tạo ảnh Gemini. Đầu tròn to, thân ngắn khoảng hai đầu, viền đậm đều, màu phẳng, mắt chấm. Bộ phận rời: mắt (con ngươi, lòng trắng khi sợ), lông mày, miệng, má, tóc, thân, hai tay, hai chân. Code: `src/hoat-hinh/phang/NguoiPhang.tsx`. |
| Nền | **Vẽ bằng code** (chốt 2026-12-11): mỗi bối cảnh ghép từ khối dùng chung (`src/hoat-hinh/phang/canh/`), chia lớp sau và lớp trước người. Ngày, chiều, đêm, mưa, sương chỉ đổi bảng màu. Nét viền mảnh hơn nhân vật (3 so với 5), màu nhạt và ít tương phản hơn để nhân vật nổi lên. Kho ảnh `public/kho/nen/` chỉ còn dùng tới khi ld001 chuyển xong, rồi xóa. |
| Đạo cụ cầm, mặc | Vật nhân vật cầm trên tay, đội, mặc hoặc đặt sát người (nón, giày, bùa, sổ, đèn, dao, chén, chỉ đỏ) **vẽ bằng code** theo đúng lối nhân vật: màu phẳng, viền đậm cùng màu viền nhân vật, không vân, không đổ bóng. Lý do (2026-12-08): ảnh Gemini có vân và nét mảnh, đặt cạnh nhân vật nét phẳng nhìn lệch rõ. Vẽ một lần, dùng lại mọi truyện. |
| Đạo cụ lớn | Vật đứng trong cảnh, không ai cầm (kiệu, quan tài, bàn thờ, giếng) cũng **vẽ bằng code** (chốt 2026-12-11), dùng nét và bảng màu của bối cảnh. Không còn ảnh Gemini cho nhân vật, nền hay đạo cụ; kế hoạch chuyển ở `art/ke-hoach-kho-code.md`. |
| Nhịp | Cứ một đến hai câu kể, khoảng 3–6 giây, phải có một thay đổi: đổi góc máy, nhân vật làm động tác mới, đổi biểu cảm hoặc một chi tiết bật lên. Thay quy tắc "giữ một khung liền" ở mục Chuyển động. |
| Cử động | Mọi thay đổi trên người chuyển mềm trong khoảng 8 khung: biểu cảm, mắt liếc, tay giơ, mặt xoay. Miệng mấp máy khi nhân vật nói thành lời. Bước chân tự chạy khi nhân vật di chuyển. Run, mồ hôi, giật mình dùng cho cú sợ. |
| Chi tiết bật lên | Chữ tiếng động (CẠCH, khụ, cộp), bong bóng hồi ức, vệt mùi, than âm ỉ. Giọng điệu rùng rợn, không dùng trò cười cường điệu của kênh mẫu. |
| Hướng nhìn | Nhân vật vẽ nhìn thẳng; `quay` từ -1 tới 1 dời mắt miệng sang hai bên, `lat` lật cả người. Quy tắc hướng nhìn ở mục Dựng cảnh vẫn áp dụng. |
| Bàn tay | Bàn tay mọi nhân vật là **hình tròn**, kể cả cảnh cận (`TayTronCan`): đồ cầm nằm trong lòng tay tròn, không vẽ ngón. Chỉ vẽ ngón (`BanTayCan`, `HaiTayNam`) khi chính ngón tay là chi tiết truyện (ngón út cong của Đồng). Lý do (2026-12-08): cận tay có ngón cầm chuỗi hạt bị chê dị, lệch với tay tròn của nhân vật. |
| Cúi | Nhân vật nhìn thẳng nên cúi chào bằng cách hạ và co dọc thân trên, dời nét mặt xuống (`cui`); không xoay trong mặt phẳng ảnh, vì xoay trông như ngả ra sau (chê 2026-12-08). |

Điểm cần sửa cho các tập sau (người dùng xem hết ld001, 2026-12-09):

- **Tay:** thỉnh thoảng lỗi (tay tròn lệch chỗ, tay không khớp đồ cầm). Mỗi cảnh có tay phải xem lại ở bảng `xem-nhip`, không chỉ xem lướt.
- **Nước mắt:** phải rơi ra từ hai mắt (mỗi mắt một dòng, đúng vị trí mắt theo hướng `quay`), không chảy từ giữa mặt hay một bên.
- **Biểu cảm:** đang lạm dụng `so` (mắt to, há mồm). Chỉ dùng `so` cho cú giật mình thật, tối đa một lần trong một chương. Cảnh thường xen `thuong`, `lo`, `buon`, `ngui`, `dutKhoat`; nên thêm biểu cảm mới (nghi ngờ, nhẹ nhõm, giận, cố nén, cười gượng, mệt) vào `BieuCam` trước khi dựng tập mới.

Còn bỏ ngỏ: nhân vật nét phẳng chưa hòa hẳn với nền vẽ kỹ; vai khác ngoài Đồng chưa vẽ; ma, trang phục cưới chưa làm.

### Kho hình dùng chung (chốt 2026-12-06)

Không vẽ nhân vật riêng cho từng truyện. Mọi tập lấy hình từ một kho chung, mỗi tập chỉ thêm ít ảnh riêng.

| Loại | Quy tắc | Lưu ở |
|---|---|---|
| Đoàn diễn viên | Một nhóm vai cố định (mã `dv-*`), mỗi vai đóng nhiều truyện. **Vẽ bằng code** (từ 2026-12-08): mỗi vai là một khai báo trong `vai.ts` trên khung người chung `NguoiPhang.tsx`; không còn ảnh tư thế, bảng xoay, bảng biểu cảm. Tên nhân vật trong truyện chỉ là nhãn; hình lấy theo vai. Phân vai ở `art/doan-dien-vien.md`. | `src/hoat-hinh/phang/vai.ts` |
| Bối cảnh chung | Kho bối cảnh vẽ bằng code, mã theo nơi (`kho`, `san-dinh`, `pho-tran`...), ghép từ khối chung; mỗi bối cảnh chạy được ngày, chiều, đêm, mưa, sương. Xem bằng composition `BangCanh`. | `src/hoat-hinh/phang/canh/ds-canh.tsx` |
| Đạo cụ cầm tay | Vật nhân vật cầm, đội, mặc (đèn dầu, nhang, bùa, chén, chỉ đỏ...). Xem bằng `BangDaoCu`. | `src/hoat-hinh/phang/kho-do/` |
| Đạo cụ lớn | Vật đứng trong cảnh (kiệu, quan tài, ô tô, lò hóa vàng...). Xem bằng `BangDoLon`. | `src/hoat-hinh/phang/canh/khoi/do-lon*.tsx` |
| Đồ riêng của tập | Cận cảnh đặc thù (giấy, thư, sổ) cũng vẽ bằng code trong thư mục tập. Đồ có thể dùng lại thì đưa vào kho chung. | `src/tap/<mã>/` |

**Không dùng ảnh** (chốt 2026-12-12): nhân vật, bối cảnh, đạo cụ và ảnh nhân vật trên bìa đều vẽ bằng code. Thiếu thứ gì thì vẽ thêm vào kho chung. Ảnh chỉ còn ở mẫu bìa của kênh (`public/brand/`).

- **Hồn ma làm bằng code**, không vẽ riêng: da xám xanh, mờ, chân tan thành tro, viền sáng lạnh. Dùng ảnh diễn viên đang đóng vai đó rồi thêm hiệu ứng. Ngoại lệ duy nhất: vai `dv-ma-nu-ao-do` có ảnh vẽ riêng.
- **Đêm và ngày do code chỉnh màu**: khối chỉ khai báo màu ban ngày, bảng màu (`canh/mau.tsx`) đổi theo giờ và thời tiết. Nguồn sáng dùng màu gốc (`m.sang`). Vật chính của truyện cần giữ màu ban đêm (kiệu hoa ld001) thì tự lấy bảng màu nhẹ hơn.
- **Trang phục**: mỗi diễn viên về sau có 2–3 bộ (thường ngày, cưới, tang). Chưa làm; hiện chỉ có bộ thường ngày.
- **Tránh vai trái ngược liền nhau**: một diễn viên không đóng hai vai trái ngược (kẻ ác và nạn nhân) ở hai tập liền nhau. Khi phân vai cho tập mới, đối chiếu cột "Các tập đã dùng" ở sổ vai trước, ghi kết quả vào `outline.md`.
- **Đổi hình một vai** (khuôn mặt, tóc, trang phục): sửa khai báo vai trong `vai.ts` (hoặc `vai-them/`), xem lại bảng `BangDoanPhang`.

### Chuyển động (chốt 2026-12-06)

Truyện kinh dị kể chậm 30–60 phút, nên chuyển động phải chậm và có chủ đích, không theo nhịp video quảng cáo ngắn.

| Mục | Quy tắc |
|---|---|
| Đường cong | Không dùng chuyển động tuyến tính. Mọi `interpolate()` có easing và `extrapolateLeft/Right: "clamp"`; nhân vật vào cảnh dùng `spring()` tắt dần, không nảy. |
| Máy quay | Mọi cảnh có máy quay trôi chậm (phóng 1,00 lên 1,06 kèm trượt nhẹ) suốt thời gian cảnh. Cảnh căng: đẩy vào nhanh hơn, tối đa 1,15. |
| Thị sai | Nền, nhân vật, hiệu ứng trước mặt trôi ở ba tốc độ khác nhau khi máy quay trượt. |
| Nhân vật cử động | Chuyển động chính nằm ở nhân vật, không ở máy quay. **Nhân vật là một hình liền khối của tư thế, không cắt rời tay chân** (bản cắt khớp bị chê thô, lộ khớp, chốt bỏ 2026-12-07). Chuyển động chỉ vừa đủ giữ mắt: thở (co giãn dọc khoảng 0,7%), người đung đưa dưới 0,5 độ, giật mình nhún nhẹ rồi tắt dần. Chớp mắt cách nhau 3–6 giây, mỗi lần 3–4 khung hình, bằng ảnh có sẵn mắt nhắm. Đổi biểu cảm: nhờ Gemini sửa ngay trên hình tư thế, giữ nguyên mọi thứ chỉ đổi mặt; căn ảnh sửa vào ảnh gốc (tìm tỉ lệ và dịch chỗ), chỉ lấy vùng da mặt và hòa mép mềm, để không nháy tóc và không có quầng ở viền. Đổi cảm xúc lớn ở nhịp truyện: ngả người nhẹ (khoảng 3 độ, lùi chừng 18 px) cùng lúc mặt hòa dần sang biểu cảm mới trong khoảng 12 khung hình; nhân vật luôn quay mặt về phía vật đang nói tới. Không hòa tan sang một tư thế khác ở giữa cảnh. (Quy tắc thời ảnh liền khối; nét phẳng làm theo mục Nét phẳng.) |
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
| Hướng nhìn | Trước khi đặt một tư thế, mở ảnh gốc xem nhân vật nhìn sang trái hay phải, không đoán theo tư thế khác của cùng vai. Hai người nói chuyện thì mặt quay vào nhau; người đi thì mặt nhìn theo hướng đi. Ảnh nhìn ngược thì lật (`lat`). Đã soát 2026-12-08: nhìn phải là `dv-ong-cu` mọi tư thế trừ `4-4`; `dv-co-gai-tre` `1-3`, `3-1`, `5-1`, `5-2`, `5-3`, `6-3`, và `2-3` (lùi sang trái, mắt liếc phải); `dv-dai-gia 2-2`; `dv-dan-ong-gay 3-1`, `3-2`. Nhìn trái là `dv-co-gai-tre` `1-2`, `6-4`; `dv-thay-cung 1-2`; `dv-ong-cu 4-4`. Các tư thế còn lại nhìn gần thẳng. |
| Đồ trên tay | Đạo cụ nhân vật cầm phải đặt đúng chỗ bàn tay đo trên ảnh gốc (tỉ lệ theo bề ngang và chiều cao ảnh), rồi chụp khung phóng to để kiểm tra. Tư thế đã vẽ sẵn đồ trên tay thì đặt đạo cụ đè đúng lên món đó. |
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
- 2026-12-08: bản thử chương 7 bị chê bác Lương quay lưng với Đồng và đôi giày nằm ở khuỷu tay. Thêm quy tắc hướng nhìn và đồ trên tay; sửa hướng bác Lương ở cảnh 5, 12, 13, 17, 18, 19, 22, 25, 26; soát mọi vai, sửa thêm Đồng ở cảnh 10, 17, 19, 21, 26 và bóng cha ở cảnh 21.
- 2026-12-08: người dùng chê bản bán chibi không mượt, đưa kênh mẫu nét phẳng; bản thử 1 phút nhân vật vẽ bằng code được duyệt. Chốt chuyển sang nét phẳng (mục Nét phẳng).
- 2026-12-08: duyệt đoàn diễn viên nét phẳng 26 vai. Xóa ảnh nhân vật Gemini (`public/kho/dv-*`, `public/kho/tham-chieu/`) và công cụ sửa mặt; cảnh ld001 cũ giữ code để tham khảo tới khi dựng lại, nhưng không còn render được.
- 2026-12-08: đo trên giọng thật ld001 (Huyền Anh, speed 1,0, tempo 1,1): 9.516 chữ đọc 39,8 phút, 239 chữ/phút, chậm hơn ước tính 266 khoảng 10%. Đổi chuẩn sang 239: đạt từ 7.700 chữ, nhắm ≥ 8.100, tối đa 14.300.
- 2026-12-12: người dùng đổi `tempo` 1,1 sang 1,2 (gen vẫn 1,0, không gen lại). Đo trên ld001 kịch bản mới: 10.822 chữ đọc 40,4 phút, 268 chữ/phút (cùng kịch bản ở tempo 1,1 là 44,0 phút, 246 chữ/phút). Ngưỡng độ dài tính lại theo 268.
- 2026-12-12: người dùng chốt không cần luôn có tiếng nền, chỉ dùng âm thanh khi cần. Bỏ nền không khí (gió, phòng kín, đêm làng, nước); ld001 còn hiệu ứng ở chỗ lời kể nói tới tiếng động.
- 2026-12-12: người dùng duyệt âm hiệu kênh: ba tiếng gõ cửa ở đầu và cuối tập, một tiếng gõ ở chỗ chuyển phần TikTok.
- 2026-12-08: bỏ câu mời đăng ký cuối chương 1 (bản có hình, ngắt mạch truyện); lời mời chỉ ở cuối tập.
- 2026-12-08: thêm góc nhìn của người kể trong truyện (`van-phong.md` mục 4) và góc bình ngắn cuối tập (mục Đoạn kết). Chưa có số liệu giữ chân; đo sau vài tập.
- 2026-12-08: đổi mẫu bìa theo bản người dùng gửi: font Noto Serif Display hẹp đậm thay Oswald, logo cánh cửa đỏ, ảnh nền tối bên trái, vệt khói mực nối ảnh nhân vật, nút đăng ký ở đáy; bỏ nhãn thể loại và series trên bìa YouTube. Video hoạt hình không đặt logo nhỏ.
- 2026-12-08: đổi font bìa sang Freeman; bìa YouTube dùng thẳng ảnh mẫu người dùng vẽ (`bia-nen.webp`) làm nền thay cho nền, khói mực, logo vẽ bằng code.
- 2026-12-08: bỏ vân khói xám ở mép mẫu bìa YouTube, mép mực mờ dần; bìa TikTok thay nền bát quái bằng cánh cửa làm tối. Ảnh cánh cửa là logo 627 px phóng to, chưa nét bằng bản vẽ tay.
- 2026-12-08: mẫu bìa YouTube bản 3 dùng phông xanh lá cho vùng ảnh nhân vật; ảnh bìa ld001 bản 3 có người cha đứng sau lưng cô gái, khung YouTube hiện đủ cả hai.
- 2026-12-08: đồng bộ tên truyện giữa tiêu đề YouTube, hai bìa và caption TikTok; bìa TikTok thêm tên truyện to; `status.mjs` kiểm tra chỗ lệch.
- 2026-12-08: bỏ câu móc phần khỏi bìa TikTok vì khung chọn bìa cắt nhiều; bìa chỉ còn logo, tên truyện, nhãn phần.
- 2026-12-09: ld001 xem xong; ghi ba điểm sửa cho tập sau (tay lỗi, nước mắt chưa ra từ hai mắt, lạm dụng biểu cảm ngạc nhiên) ở mục Nét phẳng.
- 2026-12-11: chuyển cả nền, đạo cụ lớn và ảnh bìa sang vẽ bằng code, mở rộng kho (đích 110 vai, 80 bối cảnh, 300 đạo cụ); kế hoạch ở `art/ke-hoach-kho-code.md`.
- 2026-12-09: tập hoạt hình bỏ bước footage; TikTok hoạt hình giữ khung ngang giữa khung dọc, viền nền cánh cửa trên dưới (`tiktok-hoat-hinh.mjs`, đã duyệt bản tạm, chưa render đủ).
- 2026-12-12: chốt không dùng ảnh. Kho code lên 116 vai, 82 bối cảnh, 221 đạo cụ cầm tay, 68 đạo cụ lớn. ld001 chuyển hết nền, đồ, kiệu hoa sang code; bìa vẽ bằng code (`thumbCode`). Xóa kho ảnh `public/kho` và ảnh riêng ld001 sau khi người dùng đồng ý.
