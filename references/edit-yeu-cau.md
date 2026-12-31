# Chuẩn hình, giọng, bìa

Thiết lập đang áp dụng cho mọi tập hoạt hình, **thắng mọi file khác**. Đổi chuẩn: sửa mục tương ứng ở đây, thêm một dòng vào Nhật ký, rồi mới sửa code. Kho hình và cách thêm: `art/kho-code.md`.

## Thiết lập

| Mục | Giá trị | Ở đâu |
|---|---|---|
| Khung YouTube | Ngang 1920×1080, 30 fps, hoạt hình tràn khung, không viền, không logo nhỏ | `src/Root.tsx` (`HoatHinh`) |
| Khung TikTok | Dọc 1080×1920, 30 fps. Ô hoạt hình ngang 1080×608 nằm giữa (y 656–1264), nền gần đen có ánh xanh, ánh đỏ (như ảnh bìa kênh), tối dần ở mép trên dưới, dải trên có logo avatar, tên kênh, tên truyện; dải dưới có nhãn đỏ "PHẦN n/N" | `TikTokKhung` trong `src/Thumbnail.tsx`, `scripts/tiktok-hoat-hinh.mjs` |
| Hình | Nhân vật, nền, đạo cụ, bìa đều vẽ bằng code; mục "Nét phẳng" bên dưới | `src/hoat-hinh/`, `art/kho-code.md` |
| Chữ trên hình | Chữ tiếng động, tờ giấy, thẻ ngày giờ vẽ bằng code trong cảnh. Không phụ đề | |
| Giọng | Gen ở `speed` 1,0, tăng `tempo` 1,2 lúc ghép (268 chữ/phút, đo trên ld001) | `episode.json` |
| Độ to | -14 LUFS, đỉnh -1,5 dBTP cho bản trộn `tron.wav` 48 kHz; lời chuyển phần TikTok nâng hạ cùng mức với giọng | `scripts/tron-am.mjs`, `scripts/build-audio.mjs` |
| Nhạc nền TikTok | Chỉ bản TikTok, tập nào khai `nhacTiktok` trong `episode.json` thì lót (ld002: drone tối, chốt 2026-12-25). Nhạc chạy suốt phần, kể cả lời chuyển; 12 giây đầu mỗi phần to hơn (+3 dB so với file gốc), hạ dần trong 6 giây xuống -1 dB (thấp hơn giọng khoảng 9 dB). Bản YouTube không lót | `scripts/tiktok-hoat-hinh.mjs` |
| Hiệu ứng âm thanh | **Chỉ dùng khi cần**: phát tiếng mà lời kể nói tới (tiếng ho, cửa đóng, điện thoại rung, ghế đổ) hoặc tiếng của sự kiện lớn (đám cháy, tiệc cưới). Không có nền không khí chạy dưới lời kể; phần lớn thời gian chỉ có giọng. Tiếng giật mình tối đa 2–3 lần cả tập. Nền của sự kiện (lửa, đám đông) thấp hơn giọng khoảng 14 dB, lọc dưới 150 Hz, tối đa 100 giây; tiếng nhấn thấp hơn giọng khoảng 8–10 dB (`nhanDb` mặc định -6), và tự nhỏ thêm khi chồng lên lời kể để không che chữ. Người dùng nghe ld001 ngày 2026-12-12: mức cũ 2–4 dB làm tiếng ho lấn câu kể. Tiếng động trong truyện là mốc `[tên giây]` trong kịch bản, không viết chữ tượng thanh cho giọng đọc | `scripts/tron-am.mjs`, `sfx-moc.json` của tập |
| Mã hóa | Mỗi cảnh H.264 crf 18, nối không mã hóa lại, ghép AAC 192 kbps | `scripts/render-canh.mjs` |
| Màn hình miễn trừ | Bản cả tập YouTube có màn hình 5 giây ở đầu (file cố định `public/brand/mien-tru.mp4`, chữ ở `channel.json` mục `mienTru`). Bản từng đoạn và TikTok không có | `scripts/mien-tru.mjs` |
| Độ dài tập | Hơn 30 phút sau khi tăng tốc: nhắm ≥ 9.100 chữ (~34 phút); từ 8.600 chữ là đạt (~32 phút); tối đa 16.000 chữ (60 phút) | `scripts/status.mjs` |
| Thứ tự render | YouTube trước, TikTok sau | |

## Đoạn mở

- **Series phá án `pa` (chốt 2026-12-22): có lời dẫn** ngay sau màn hình miễn trừ, rồi mới vào truyện. Viết ở file riêng `script/loi-dan.tts.txt`, không viết vào `ch01`:
  - Người dẫn kênh xưng "mình" (nếu cần xưng), gọi "các bạn", mở bằng "Chào các bạn"; tách hẳn giọng nhân vật "tôi". Khoảng 70–100 chữ, chừng 20 giây.
  - Tập 1 giới thiệu series và nhân vật chính. Tập sau nhắc dư âm vụ trước một câu rồi dẫn vào vụ mới; **không lộ tên hay nghề kẻ thủ ác**; mỗi tập nối một kiểu.
  - Hình: `public/<mã>/loi-dan.mp4` nếu có, không thì bìa YouTube phóng chậm. Mốc chương YouTube "Lời dẫn".
- Các tập khác: sau màn hình miễn trừ, video vào thẳng cảnh đầu, **không chào ở giây 0**. Tập nào không có `loi-dan.tts.txt` thì không có lời dẫn.
- Cách mở truyện tùy từng tập (đổi 2026-12-21, `SKILL.md` mục "Truyện hay là chính"). Một cách hay dùng: văn án 80–150 chữ, cảnh nguy có thoại, rồi lùi lại kể bối cảnh. Đổi cách mở giữa các tập.
- Không chèn câu mời đăng ký giữa truyện (chốt 2026-12-08: câu này ngắt mạch truyện). Lời mời chỉ ở cuối tập.
- TikTok vào thẳng truyện, không có lời dẫn.

## Đoạn kết: góc bình

Chốt 2026-12-08, từ 2026-12-21 là tùy tập: truyện kể xong **có thể** có một đoạn góc bình ngắn. Truyện kết đã đủ mạnh thì để truyện tự kết. Khi có thì tham khảo:

- Dài 120–200 chữ (khoảng 30–50 giây). Viết ở cuối chương cuối, sau câu kết truyện, tách thành đoạn riêng.
- Câu đầu báo truyện đã hết và đổi vai: người dẫn kênh xưng "mình", gọi "các bạn". Không xưng "tôi" như nhân vật.
- Nói một ý đáng nghĩ (luật cấm, hình ảnh chính, lựa chọn của nhân vật), không kể tóm tắt cốt truyện. Kết bằng một câu hỏi cho người xem và một câu mời đăng ký.
- Hình: đổi sang khung riêng của góc bình, người xem nhận ra truyện đã hết. Mốc chương YouTube "Góc bình".
- TikTok: góc bình nằm cuối phần cuối.

## TikTok: phạm vi và số phần

Chốt 2026-12-06: **đăng full truyện trên TikTok**, chia nhiều phần nối liền.

- Đăng 100% truyện. **Mỗi phần khoảng 15 phút** (11–17 phút, thường 3–4 chương liền nhau); tập 35–40 phút thường 3 phần. Khai báo bằng `parts` trong `episode.json` (`[đầu, cuối]`).
- **Điểm cắt phần đặt ở câu treo cuối chương**; ưu tiên chia đều độ dài các phần, tránh phần cuối quá ngắn.
- Ba phần ghép từ các file `out/<mã>/hoat-hinh-*.mp4` cắt đúng ranh giới chương (ví dụ 1–3, 4–6, 7–9). Lệnh: `node scripts/tiktok-hoat-hinh.mjs <mã> [--parts=1,3] [--limit=giây]`, ra `out/tiktok-NN.mp4`. Bìa phần: `render-episode.mjs --only=cover`.
- **Lời chuyển phần bằng giọng đọc, render thêm, không viết vào `chNN.tts.txt`** (chương viết liền mạch như truyện dài, `van-phong.md` mục 4):
  - Cuối phần n (trừ phần cuối): "Mời bạn sang phần <n+1> để nghe tiếp."
  - Đầu phần n (từ phần 2): "Tiếp tục với phần <n>." rồi vào thẳng câu đầu chương.
  - Phần cuối kết bằng câu treo cuối truyện và lời mời theo dõi kênh.
  - Cùng giọng, cùng tốc độ, cùng độ to với tập; nghỉ 0,5 giây giữa lời chuyển và truyện; trong lúc đọc lời chuyển, hình đứng yên ở khung đầu hoặc cuối của phần. Chữ ở `channel.json` (`partIntro`, `partOutro`, `partEnd`); file giọng `part-in-NN`, `part-out-NN`, `part-end` do `gen-voice` tạo.

## Nét phẳng

Chốt 2026-12-08 (bản thử 1 phút ld001 được duyệt). Mẫu tham khảo: kênh tóm tắt truyện hoạt hình nét phẳng, khoảng 21 nghìn người đăng ký (tên ở `research/phan-tich-kenh.md`).

| Mục | Quy tắc |
|---|---|
| Nhân vật | Vẽ bằng code (SVG). Đầu tròn to, thân ngắn khoảng hai đầu, viền đậm đều, màu phẳng, mắt chấm. Bộ phận rời: mắt (con ngươi, lòng trắng khi sợ), lông mày, miệng, má, tóc, thân, hai tay, hai chân. Một khung người chung cho cả đoàn; mỗi vai chỉ là một bản mô tả. Code: `src/hoat-hinh/phang/NguoiPhang.tsx`, `vai.ts`. |
| Nền | Vẽ bằng code (chốt 2026-12-11): mỗi bối cảnh ghép từ khối dùng chung, chia lớp sau và lớp trước người. Ngày, chiều, đêm, mưa, sương chỉ đổi bảng màu. Nét viền mảnh hơn nhân vật (3 so với 5), màu nhạt và ít tương phản hơn để nhân vật nổi lên. |
| Đạo cụ cầm, mặc | Vật nhân vật cầm trên tay, đội, mặc hoặc đặt sát người (nón, giày, bùa, sổ, đèn, dao, chén, chỉ đỏ) vẽ bằng code đúng lối nhân vật: màu phẳng, viền đậm cùng màu viền nhân vật, không vân, không đổ bóng. Vẽ một lần, dùng lại mọi truyện. |
| Đạo cụ lớn | Vật đứng trong cảnh, không ai cầm (kiệu, quan tài, bàn thờ, giếng) vẽ bằng code, dùng nét và bảng màu của bối cảnh. |
| Nhịp | Cứ một đến hai câu kể, khoảng 3–6 giây, phải có một thay đổi: đổi góc máy, nhân vật làm động tác mới, đổi biểu cảm hoặc một chi tiết bật lên. |
| Cử động | Nhân vật là các bộ phận rời cử động bằng code. Mọi thay đổi trên người chuyển mềm trong khoảng 8 khung: biểu cảm, mắt liếc, tay giơ, mặt xoay. Miệng mấp máy khi nhân vật nói thành lời. Chớp mắt cách nhau 3–6 giây. Đứng yên quá 2 giây thì thở (co giãn dọc khoảng 1%, chu kỳ 3–4 giây). Bước chân tự chạy khi nhân vật di chuyển. Run, mồ hôi, giật mình dùng cho cú sợ. |
| Chi tiết bật lên | Chữ tiếng động (CẠCH, khụ, cộp), bong bóng hồi ức, vệt mùi, than âm ỉ. Giọng điệu rùng rợn, không dùng trò cười cường điệu của kênh mẫu. |
| Hướng nhìn | Nhân vật vẽ nhìn thẳng; `quay` từ -1 tới 1 dời mắt miệng sang hai bên, `lat` lật cả người. |
| Bàn tay | Bàn tay mọi nhân vật là **hình tròn**, kể cả cảnh cận (`TayTronCan`): đồ cầm nằm trong lòng tay tròn, không vẽ ngón. Chỉ vẽ ngón (`BanTayCan`, `HaiTayNam`) khi chính ngón tay là chi tiết truyện (ngón út cong của Đồng). Lý do (2026-12-08): cận tay có ngón cầm chuỗi hạt bị chê dị, lệch với tay tròn. |
| Cúi | Nhân vật nhìn thẳng nên cúi chào bằng cách hạ và co dọc thân trên, dời nét mặt xuống (`cui`); không xoay trong mặt phẳng ảnh, vì xoay trông như ngả ra sau (chê 2026-12-08). |
| Hồn ma | Hiệu ứng `ma` trên vai đang đóng: da xám xanh, mờ, chân tan thành tro, viền sáng lạnh. Không vẽ vai riêng cho ma (trừ `dv-ma-nu-ao-do`). |
| Ngày và đêm | Do bảng màu của bối cảnh, không vẽ lại cảnh. |
| Ánh sáng lên người | Cảnh đêm, cảnh tối, dưới nước hoặc có nguồn sáng rõ thì người phải ăn theo ánh sáng của cảnh, xem mục Ánh sáng. |

Điểm cần chú ý cho mọi tập (người dùng xem hết ld001, 2026-12-09):

- **Tay:** thỉnh thoảng lỗi (tay tròn lệch chỗ, tay không khớp đồ cầm). Mỗi cảnh có tay phải xem lại ở bảng `xem-nhip`, không chỉ xem lướt.
- **Nước mắt:** phải rơi ra từ hai mắt (mỗi mắt một dòng, đúng vị trí mắt theo hướng `quay`), không chảy từ giữa mặt hay một bên.
- **Biểu cảm:** không lạm dụng `so` (mắt to, há mồm). Chỉ dùng `so` cho cú giật mình thật, tối đa một lần trong một chương. Cảnh thường xen `thuong`, `lo`, `buon`, `ngui`, `dutKhoat`; thiếu biểu cảm thì thêm vào `BC` trong `bieu-cam.tsx` trước khi dựng.

## Ánh sáng

Người dùng duyệt 2026-12-21, sau khi so hai khung ld002 trước và sau. Áp dụng từ pa001; ld001–ld003 giữ nguyên.

| Mục | Quy tắc |
|---|---|
| Khai báo | Mỗi dàn cảnh khai nguồn sáng một lần (`anhSang` trong `DanCanh`), mọi người trong cảnh ăn theo. Ban ngày sáng đều thì không cần khai. |
| Khớp nền | Hướng sáng phải đúng chỗ nguồn sáng vẽ trên nền: khe cửa ở dưới thì sáng từ dưới, gương ở sau lưng thì chỉ mép đầu và vai bắt sáng. Màu lấy từ chính nguồn sáng ấy. |
| Ai nổi, ai chìm | Người cần nhìn sáng hơn, đám đông hoặc người nền sẫm hơn. Đặt `anhSang` riêng cho từng người khi cần. |
| Mặt | Luôn đọc được mắt và miệng. Bóng chuyển dần, không có mép cắt ngang mặt. Da người sống không ngả xám như xác. |
| Không mách trước | Ánh sáng không được để lộ ai là kẻ xấu. Người mà truyện còn giấu thì chiếu y như những người khác trong cảnh. |
| Đổi chỗ | Sang nền khác, giờ khác hoặc hồi ức thì ánh sáng của cảnh tự tắt; nhịp ấy cần ánh sáng riêng thì khai ở nhịp. |

## Chuyển động

Truyện kinh dị kể chậm 30–60 phút, nên chuyển động phải chậm và có chủ đích, không theo nhịp video quảng cáo ngắn.

| Mục | Quy tắc |
|---|---|
| Đường cong | Không dùng chuyển động tuyến tính. Mọi `interpolate()` có easing và `extrapolateLeft/Right: "clamp"`; nhân vật vào cảnh dùng `spring()` tắt dần, không nảy. |
| Máy quay | **Mặc định đứng yên** (mọi tập mới, `mayTinh: true` ở dàn cảnh), chỉ nhân vật chuyển động. Muốn đổi cỡ hình thì **cắt cứng** giữa ba cỡ: toàn (1,0), trung (1,3 đến 1,5), cận (1,8 đến 2,2). Khung nhìn ngang tầm mắt, bố cục phẳng như phim hoạt hình truyền hình; người đi vào, đi ra, đi ngang khung, máy thường không bám theo. |
| Cú máy | Đa số nhịp đứng yên, nhưng **hành động mạnh và chỗ cần nhấn thì phải có máy động**: điện giật, va đập, rượt chạy, hộp đêm có nhạc, câu dọa. Số cú theo truyện: chương yên tĩnh 0 đến 4, chương nhiều hành động tới khoảng 1 trong 7 nhịp (hm001 chương 1: 19 trong 144). Hạn chế đặt ở hai nhịp liền nhau, trừ một pha hành động liền mạch, và tránh lặp một kiểu. Mỗi cú phải có lý do trong truyện (bảng "Các cú máy" bên dưới); không có lý do thì để tĩnh. Máy bắt đầu và dừng êm, dừng rồi giữ yên ít nhất nửa giây mới cắt; riêng phóng giật và quất ngang thì nhanh. |
| Khung đứng yên lâu | Nhịp từ 2,7 giây mà không ai đi lại thì máy tự phóng chậm, kéo lùi hoặc lướt nhẹ (`cuMayNhe` trong `nhip.tsx`, không tính vào số cú mạnh); người nói tự vung tay, người nghe tự gật (`dienNhe` trong `khuon.tsx`). Muốn đứng yên hẳn thì khai `cuMay: {}`. |
| Nối chương | Không để khoảng trống: chương sau vào sau 0,7 giây, bằng quãng nghỉ giữa hai đoạn (`NGHI` trong `moc-cau.mjs`). |
| Cỡ người | Trong cùng một chỗ, một người giữ nguyên cỡ; không thu nhỏ để nói bóng. |
| Cảnh đi bộ | Máy chỉ phóng (zoom) chậm, không rung, không lắc. Rung chỉ dành cho chạy, va đập, điện giật. |
| Mùi hương | Vẽ bằng dải khói mềm, rộng, mờ, lượn ngang qua mặt người ngửi; người ấy đưa tay lên mũi hoặc hít vào. Không vẽ bằng nét mảnh. Mẫu: hm001 cảnh 22; trong code là `loai: 'mui'` với `day` 40 đến 60, `mo` khoảng 0,3. |
| Hàng người | Nhìn chéo thì chỉ vẽ một hàng, không để đầu hàng sau ló ra. Lời kể nói hai hàng thì dùng góc nhìn thẳng. |
| Hiện nguyên hình | Để chậm cho rợn: giữ mặt hiền, mắt mở lần lượt từng con, rồi miệng mới từ từ rách ra trong khoảng một giây. |
| Miệng khi nói | Khớp tiếng: `khau-hinh.mjs` đọc chữ và giọng, `mieng-noi.tsx` vẽ. Bốn hình (há to, tròn, chúm, hé ngang), viền như nét mặt, trong đỏ sẫm, lưỡi hồng, **không răng, không môi trên hai múi**. Đổi thưa, khoảng 4 hình mỗi giây nói. Chỉ mở miệng trong khoảng `noi`; cụm dẫn lời ("tôi đáp") thì ngậm. |
| Khung tĩnh | Hình sống nhờ nhân vật: đi, vung tay, quay đầu, liếc, đổi nét mặt, đồ vật rơi, đèn tắt. Khung nào giữ quá 4 giây thì trong khung phải có một động tác. Góc máy dùng lại nhiều lần thì giữ đúng góc cũ để người xem nhận ra chỗ. |
| Thị sai | Chỉ dùng khi máy có chuyển động (tập cũ, nhịp `dayMay`). Máy tĩnh thì mọi lớp cùng tỉ lệ, chân người khớp với bậc thang và đồ vật trên nền. |
| Liền mạch | Cùng một địa điểm thì giữ một khung liền, không cắt sang khung khác chỉ để giới thiệu vật mới. Vật vốn có trong không gian (kiệu trong kho) có mặt từ đầu, chìm trong tối, rồi lộ ra bằng ánh sáng khi lời kể nhắc tới. Vật hoặc người mới tới thì đi vào khung hoặc hiện dần, không bật ra đột ngột. |
| Vào, ra | Nhân vật vào cảnh gồm hai thuộc tính trở lên (mờ dần kèm trượt). Ra nhanh hơn vào. Nhiều vật cùng vào thì lệch nhau vài khung, không vào cùng lúc. |
| Lớp phủ | Thứ tự từ dưới lên: nền, nhân vật và đạo cụ, hiệu ứng (lửa, khói, mưa, tro), chỉnh màu, hạt nhiễu và góc tối. |
| Nghỉ | Giữ những khoảnh khắc đứng yên trước cú sợ; đứng yên rồi bật mạnh mới gây giật mình. |
| Nhịp đổi cảnh | Đổi cảnh theo câu kể, không theo số giây cố định. Không có tiếng vút, tiếng click ở mỗi lần đổi cảnh; chỉ dùng tiếng động nhấn cho cú sợ. |
| Kiểm tra | Sau mỗi lần dựng thử: xuất vài khung hình bằng `npx remotion still` hoặc `xem-nhip.mjs`, xem bằng mắt, sửa rồi dựng lại. Với tập dài, kiểm tra trên đoạn 30–60 giây trước khi render cả tập. |

### Các cú máy

Bảng này là **gợi ý, không phải danh sách đóng**: người dựng được thêm, đổi, bỏ cú máy cho hợp cảnh. Thứ phải giữ là khung tĩnh làm chính và mỗi cú có lý do trong truyện. Thời lượng là ước đoán, chỉnh theo câu kể.

| Cú | Dùng khi | Thời lượng |
|---|---|---|
| Lướt ngang, lướt dọc | Lộ dần căn phòng, một dãy người, thứ đứng cuối phòng; cầu thang, tòa nhà, nhìn từ chân lên mặt | 1,5 đến 4 giây |
| Bám theo người | Chạy trốn, đuổi bắt, bước đi mà không biết có thứ theo sau | theo đoạn đi |
| Phóng chậm | Nỗi sợ hoặc bí mật lộ dần | 2 đến 5 giây |
| Kéo lùi | Từ cận lùi ra để lộ thứ đứng cạnh nhân vật, hoặc cho thấy người ấy chỉ có một mình | 2 đến 4 giây |
| Phóng giật | Cú sợ, câu chốt hài | khoảng 0,2 giây |
| Quất ngang | Chuyển nhanh sang người hoặc chỗ khác trong cùng khung, hợp truyện hài | khoảng 0,3 giây |
| Rung khung | Cửa sập, va đập, sấm; không tính vào số cú của chương | khoảng 0,2 giây |
| Nghiêng khung | Có gì đó sai, bị nhập, mất kiểm soát; 4 đến 8 độ | 1 đến 3 giây |
| Lật úp khung | Xoay úp ngược khung hình khi thế giới đảo lộn; để dành cho khoảnh khắc lớn, thường không quá một lần mỗi tập | khoảng 1 giây |

Nền chỉ rộng bằng khung hình nên lướt và quất cần phóng từ 1,35 trở lên mới có chỗ đi. Muốn lướt dài hơn thì vẽ nền rộng riêng, chỉ làm khi cảnh đáng công.

Code hiện có: `dayMay: true` ở nhịp cho máy chạy, kèm `phong` (độ phóng đầu, cuối) để phóng hoặc kéo lùi, `tam` và `tam1` (tâm đầu, tâm cuối) để lướt, `theo` để bám người. Từ hm001 dùng `cuMay` ở nhịp (`src/hoat-hinh/cu-may.tsx`), không cần `dayMay`: `di` là các mốc [lúc, độ phóng, tâm x, tâm y] trên khung đang thấy (phóng, kéo lùi, lướt, bám; hai mốc cách 0,15 giây là phóng giật hoặc quất), `lac` là rung [từ, đến, biên px, đều?] (va đập 16 đến 24 tắt dần, điện giật 16 đến 18 đều, chạy 4), `nhac` là nhún theo phách nhạc (0,012 đến 0,02). Chữ phủ đứng yên khi máy chạy, nên kiểm tra chữ không đè biển hiệu. Nghiêng, lật **(cần mới)**: viết khi có cảnh đầu tiên dùng tới.

## Dựng cảnh

| Mục | Quy tắc |
|---|---|
| Cảnh | Một cảnh là một địa điểm liền khung (bảng cảnh của tập, ví dụ `bang-canh.md`). Trong cảnh chia **nhịp**, mỗi nhịp bắt đầu ở một câu kể. |
| Neo câu | Cảnh và nhịp neo vào câu kể bằng mấy chữ đầu câu, không ghi số giây. Đổi lời kể hay đổi giọng thì mốc tự đi theo sau khi chạy lại `moc-cau`. |
| Mốc câu | `public/<mã>/cau.json`: mỗi câu có chương, thứ tự, chữ, giây bắt đầu, giây kết thúc. Chưa có giọng thật thì dùng giọng tạm (macOS `say -v Linh`) hoặc ước theo 268 chữ/phút. |
| Đổi tư thế giữa cảnh | Cắt thẳng ở đầu câu kể có hành động mới (đứng lên, ngồi xuống), không hòa tan. Có thể kèm đổi cỡ hình bằng cắt cứng. |
| Hướng nhìn | Hai người nói chuyện thì mặt quay vào nhau; người đi thì mặt nhìn theo hướng đi; khuôn tự đổi sang nhìn người kia khi có hai người. Soát từng nhịp ở bảng `xem-nhip` (bác Lương quay lưng với Đồng là lỗi từng gặp ở ld001). |
| Đồ trên tay | Đạo cụ cầm đi qua khe `cam` của bàn tay, không đặt tay vào tọa độ. Chụp khung phóng to để kiểm tra đồ nằm trong lòng tay. |
| Thiếu đồ | Dùng đồ gần nhất trong kho, ghi **(cần mới)** vào bảng cảnh. Không dừng dựng chỉ vì thiếu một đạo cụ. |
| Chữ trên hình | Chữ trong đạo cụ (đơn hàng, biên lai) vẽ bằng code đè lên đạo cụ. Phụ đề không làm. |
| Render | Remotion render từng cảnh thành clip, ffmpeg nối clip và ghép audio. Không render cả tập trong một lần chạy. |

Cách viết code Remotion: dùng skill `remotion-best-practices`. Cập nhật bằng `npx remotion skills add` hoặc skill `remotion-upgrade`.

## Logo và màu

- Màu ở `channel/channel.json`: `accent` đỏ `#D62839` (dương: chữ nhấn bìa, nhãn phần), `accent2` xanh `#2F7BFF` (âm: ánh nền).
- **Logo là avatar cô gái "Một mắt sau tóc"** (chốt 2026-12-12): nền vàng `#f7c531`, áo dài xanh ngọc `#1fb3a3`, da tái, tóc đen trùm nửa trái mặt, một mắt trắng tròng đỏ phát sáng, không có miệng. Nét phẳng, viền đậm như nhân vật. Code: `src/AvatarKenh.tsx`.
- Logo xuất hiện ở: ảnh đại diện kênh (composition `Avatar`, vuông 800×800, YouTube tự cắt tròn), ô tròn viền đỏ cạnh tên kênh trên bìa YouTube, bìa phần TikTok và khung TikTok (`Brand` trong `src/Thumbnail.tsx`). Composition `Logo` là bản cắt tròn nền trong.
- **Không dùng ảnh cánh cửa `logo-cua.webp` ở bất kỳ đâu** (chốt 2026-12-12): ảnh bìa kênh, bìa YouTube từng tập, bìa phần TikTok, khung TikTok đều dùng nền gần đen có ánh xanh, ánh đỏ.
- **Ảnh bìa kênh (banner)** (chốt 2026-12-12): composition `BannerKenh` 2048×1152 (`src/BannerKenh.tsx`), xuất ra `channel/brand/banner.png`. Nền gần đen, ánh xanh trái, ánh đỏ phải, **không dùng ảnh cánh cửa**. Avatar tròn viền đỏ, tên kênh (chữ "GÕ CỬA" đỏ), dòng thể loại, một dòng phụ; tất cả nằm trong vùng an toàn 1235×338 ở giữa (xem bằng prop `khungAnToan`).
- **Video hoạt hình không có logo nhỏ** (chốt 2026-12-08).

## Ảnh bìa

- `thumbText` = **tên truyện** in hoa, trùng phần tên đứng ngay sau nhãn trong ngoặc vuông của tiêu đề. Mỗi tập một bìa khi đăng; được thử bìa và tiêu đề khác trên video đã đăng theo `dang-bai.md` mục 8.
- **Màu bìa theo hai lớp** (chốt 2026-12-12, duyệt trên ld001, ld002; vật trung tâm giữ dạng bóng tối, không vẽ màu): khung cố định cho mọi tập (bố cục, font, avatar, mép mực, kiểu thẻ nhãn thể loại); phần thay đổi là nền và vật.
  - **Thể loại chọn hai ánh nền** (`bia` trong `stories/genres.json`): `ld` xanh lạnh và đỏ máu; `hm` tím đạo quán và vàng giấy bùa; `pa` xanh đèn hiện trường và hổ phách.
  - **Truyện chọn màu nhấn và vật trung tâm** (`episode.json`): `thumbMau` (một mã màu, lấy từ vật hoặc cảnh chính của truyện) tô cụm `*nhấn*` của tên truyện và quầng sau vật; `thumbVat` (tên đồ trong kho code: đồ lớn hoặc đạo cụ) vẽ thành bóng tối lớn, viền sáng màu nhấn, nằm sau tên truyện. Bỏ trống thì dùng màu nhấn của thể loại và không có vật.
  - Màu nhấn phải đọc rõ trên nền tối; không rõ thì quay về đỏ của thể loại.
  - Cả tập dùng chung: bìa YouTube, bìa phần TikTok, khung TikTok. Ảnh bìa kênh giữ đỏ xanh.
  - `thumbDuoi` (một mã màu, không bắt buộc): thay ánh nền dưới của thể loại cho riêng một truyện. hm001 dùng xanh dương thay vàng (người dùng chọn 2026-12-30).
  - Chọn `thumbMau`, `thumbVat` ở bước 2 cùng lúc với tiêu đề.
- Font chữ bìa: **Freeman** (không chân, khổ hẹp, nét đậm sẵn, đủ dấu tiếng Việt), một nét 400. Dùng cho cả YouTube và TikTok.
- **Ảnh nhân vật trên bìa vẽ bằng code**: `"thumbCode": "<mã>"` trong `episode.json`, một component trong `src/tap/bia-code.tsx`. Tiêu chí: `dang-bai.md` mục 2.
- **Nhãn thể loại** (chốt 2026-12-23): một thẻ nền màu đặc đặt ngay trên tên truyện. `ld` "TRUYỆN AUDIO LINH DỊ", `hm` "TRUYỆN AUDIO HUYỀN MÔN", `pa` "TRUYỆN AUDIO PHÁ ÁN". Chữ lấy từ `thumbTag` trong `stories/genres.json`, tập nào cần thì ghi đè trong `episode.json`. Tập thuộc series có thêm một hàng nhỏ hơn gồm tên series và số tập, nằm ngay trên nhãn. Vị trí cố định ngay trên tên truyện. Cỡ và màu giữ cho mọi tập theo mẫu đã chọn ở dòng dưới; nhãn phải đọc được khi bìa thu còn 160 px ngang.
- **Bố cục bìa YouTube: mẫu B** (người dùng chọn ngày 2026-12-23 trong ba mẫu A, B, C). Giữ cho mọi tập, số đo tính trên khung 1280×720:
  - Cột chữ rộng 620 px, tâm ở x 330. Logo và tên kênh cao 68 px, mép trên ở y 40.
  - Thẻ nhãn thể loại và tên truyện là một khối, canh giữa theo chiều dọc trong khoảng y 130–684.
  - Thẻ nhãn cao 70 px, rộng tối đa 610 px, nền màu nhấn của thể loại, cách tên truyện 28 px. Hàng series cao 43 px, cách thẻ nhãn 8 px.
  - Tên truyện cỡ chữ tối đa 170 px, viết hai dòng (ngắt bằng `|` trong `thumbText`).
- **Tranh nghiêng về thứ đáng sợ** (chốt 2026-12-23): thứ ma quái hoặc vật trung tâm chiếm diện tích ít nhất bằng nhân vật chính. Nhân vật trên bìa không dùng má hồng, giọt mồ hôi, miệng gợn sóng; nỗi sợ thể hiện bằng mắt, bóng đổ và ánh sáng. **Ước đoán, chưa có số**: người lướt có thể không bấm vì bìa trông như phim thiếu nhi (ld003 có tỉ lệ nhấp 1,3%, quan sát 2026-12-21, nhưng chưa tách được nguyên nhân).
- Mẫu YouTube (chốt 2026-12-08): ảnh mẫu của kênh `public/brand/bia-nen.webp` (1280×720, do người dùng vẽ) chỉ dùng làm **khuôn mép mực rách** (lấy độ trong suốt của ảnh): nửa trái tô nền gần đen có ánh xanh, ánh đỏ, **không hiện ảnh cánh cửa**; vùng bên phải trong suốt để lộ nhân vật. Logo và tên kênh in sẵn trong mẫu đã xóa; code vẽ lại ở góc trái trên: **logo rõ nét** (phóng vào cánh cửa, viền đỏ, quầng đỏ) và **tên kênh chữ trắng đậm có viền tối, quầng tối**. Tên truyện trắng to căn giữa cột trái, tối đa 2 dòng (ngắt bằng `|`), **tô đỏ cụm từ khóa** bằng `*...*` (ví dụ `Nửa chiếc | *kiệu hoa*`). Chữ phải sáng và nổi: tô chuyển màu từ trên xuống (trắng sang trắng xám, đỏ `#FF6B6B` sang `#E3242F`), viền đen, bóng đổ, vùng tối mềm rất nhẹ phía sau. Không dùng quầng đỏ quanh chữ (bị chói), không dùng đỏ thẫm (chữ chìm), không dùng vân khói xám đè lên nhân vật (trông lem). Thẻ nhãn thể loại nằm ngay trên tên truyện. Khối tên kênh và khối nhãn cùng tên truyện cách nhau rõ. Đổi mẫu: người dùng vẽ bản 1280×720 chừa trống vùng nhân vật, lưu thành `bia-nen.webp`.
- Mẫu TikTok: nền gần đen, nửa trên có ánh xanh, ánh đỏ, tối dần xuống nối nhân vật; logo + tên kênh, **tên truyện to giống bìa YouTube** (`thumbText`), nhãn "PHẦN n/N", nhãn series, dồn trong dải y ~300–1.000; **không đặt câu móc phần trên bìa** (khung chọn bìa TikTok cắt nhiều, câu móc nằm ở caption); nhân vật tràn nửa dưới, mờ dần lên. Tên truyện, câu móc đồng bộ với tiêu đề YouTube và caption TikTok (`dang-bai.md` mục 4).

## Nhật ký

Mỗi dòng một quyết định đang áp dụng.

- 2026-12-01: tông âm dương đỏ xanh; thể loại `ld`, `hm`, `pa` (nhãn bìa "Phá án"); hỗ trợ series.
- 2026-12-06: cả kênh chuyển sang hoạt hình 2D; kho hình dùng chung (đoàn vai cố định, bối cảnh và đạo cụ chung); đăng full truyện trên TikTok, chia phần khoảng 15 phút.
- 2026-12-06: quy tắc chuyển động chậm (máy trôi, thị sai, không tuyến tính); cài bộ skill Remotion chính thức.
- 2026-12-08: chuyển sang nét phẳng, nhân vật vẽ bằng code; bàn tay tròn; dựng cảnh neo vào câu kể, Remotion render từng cảnh, ffmpeg nối; đổi tư thế giữa cảnh bằng cắt thẳng.
- 2026-12-08: bìa dùng font Freeman và ảnh mẫu của kênh `bia-nen.webp`; video hoạt hình không đặt logo nhỏ; tên truyện đồng bộ giữa tiêu đề, hai bìa và caption TikTok; bìa TikTok không đặt câu móc phần.
- 2026-12-08: bỏ câu mời đăng ký giữa truyện (lời mời chỉ ở cuối tập); thêm góc nhìn của người kể (`van-phong.md` mục 4) và góc bình cuối tập. Chưa có số liệu giữ chân, đo sau vài tập.
- 2026-12-09: TikTok giữ khung ngang giữa khung dọc; ghi ba điểm sửa sau khi xem ld001 (tay, nước mắt, biểu cảm).
- 2026-12-11: nền, đạo cụ lớn và ảnh bìa cũng vẽ bằng code; mở rộng kho (116 vai, 82 bối cảnh, 289 đạo cụ).
- 2026-12-12: kênh chuyển hẳn sang hoạt hình, bỏ đường dựng footage và mọi ảnh (kể cả Gemini); không còn bước Footage.
- 2026-12-12: `tempo` 1,1 sang 1,2 (gen vẫn 1,0); đo ld001 kịch bản mới: 10.822 chữ đọc 40,4 phút, 268 chữ/phút; ngưỡng độ dài tính lại.
- 2026-12-12: chỉ dùng âm thanh khi cần, bỏ nền không khí chạy dưới lời kể.
- 2026-12-21: cách mở và góc bình tùy từng tập, không còn là khuôn chung.
- 2026-12-22: series phá án có lời dẫn đầu video YouTube (mục Đoạn mở); TikTok không có.
- 2026-12-21: nhân vật ăn theo ánh sáng của cảnh, áp dụng từ pa001 (mục Ánh sáng).
- 2026-12-12: bỏ ảnh cánh cửa khỏi bìa YouTube (`bia-nen.webp` chỉ còn là khuôn mép mực), bìa phần và khung TikTok, thay bằng nền ánh xanh, ánh đỏ; thêm ảnh bìa kênh `BannerKenh`.
- 2026-12-23: người dùng chọn mẫu bìa B (tranh ld003 vẽ lại nghiêng về thứ đáng sợ, tên truyện hai dòng, cột chữ bên trái). Bỏ tranh ld003 cũ và bố cục tên truyện ba dòng của mẫu C (mục Ảnh bìa).
- 2026-12-23: bỏ nút SUBSCRIBE trên bìa; thêm thẻ nhãn thể loại ngay trên tên truyện; tiêu đề theo khuôn mới, đưa thể loại lên đầu (`dang-bai.md` mục 1). Số nền trước khi đổi: ld003 có tỉ lệ nhấp 1,3% trên 35.900 lượt hiển thị, quan sát 2026-12-21.
- 2026-12-29: máy quay đứng yên, đổi cỡ hình bằng cắt cứng, chỉ nhân vật chuyển động (mục Chuyển động); trong code là `mayTinh: true` ở dàn cảnh. Áp dụng từ hm001, các tập đã đăng giữ nguyên.
- 2026-12-29 (cùng ngày, chốt lại): khung tĩnh vẫn là mặc định, thêm các cú máy có chủ đích ở cảnh phù hợp (mục Các cú máy, bảng gợi ý mở), thay cho giới hạn đẩy máy một lần. Áp dụng cho mọi tập dựng từ nay; các tập đã đăng giữ nguyên.
- 2026-12-29 (sau khi xem hm001 cả tập): vẫn bị chê nhiều khung tĩnh; thêm cú máy nhẹ và cử động nhẹ tự động, bỏ khoảng trống giữa chương, giữ nguyên cỡ người.
- 2026-12-29 (sau khi xem hm001 chương 1): chương 1 bản toàn tĩnh bị chê tĩnh quá; cảnh hành động mạnh, cần nhấn và hộp đêm phải có cú máy, đa số nhịp vẫn đứng yên. Miệng nói khớp tiếng, nét kênh, không răng.
- 2026-12-29 (xem hm001 chương 1 đến 3 bản mới): cảnh đi bộ chỉ zoom, không rung; mùi hương vẽ bằng dải khói mềm; hàng người nhìn chéo chỉ một hàng; quái vật hiện hình chậm lại.
