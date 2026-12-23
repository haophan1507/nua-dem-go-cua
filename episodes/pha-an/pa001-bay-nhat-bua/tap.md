# pa001: Bảy nhát búa

<!-- Mẫu hồ sơ tập. Chép thành episodes/<thể-loại>/<mã>-slug/tap.md khi mở tập mới.
     Ô trống = chưa quyết. Ghi "gợi ý: ..." khi đã đề xuất nhưng chưa chốt. -->

- **Truyện nguồn**: pa001, stories/pha-an/pa001-bay-nhat-bua.md
- **Bước hiện tại**: 4 (đã viết đủ 10 chương, chưa duyệt)
- **Cập nhật**: 2026-12-21

## Quyết định

| Mục | Giá trị |
|---|---|
| Thể loại (`ld` / `hm` / `pa`) | `pa` |
| Series: tên, tập số (hoặc truyện lẻ) | Tiếng Gõ Nửa Đêm, tập 1/10 (chốt 2026-12-20) |
| Điểm: hook / twist / độ dài / dễ nghe / luật và không khí (≥ 15/25) | 5 / 5 / 4 / 4 / 5 = 23/25 (ước lượng) |
| Kênh khác đã kể (ngày dò, nơi dò, bản tìm được) | Chưa thấy (dò 2026-12-20, YouTube; còn bỏ ngỏ TikTok vì bắt đăng nhập) |
| Luật cấm hoặc nghi lễ trung tâm (một câu, nguyên văn) | "Nghe thì nghe, đừng mở cửa." |
| Văn án (câu chốt) | không dùng văn án, kể theo thứ tự thời gian, xem `outline.md` |
| Tiêu đề YouTube (một câu) | chưa duyệt (đề xuất 2026-12-23 theo khuôn mới): [Truyện phá án] BẢY NHÁT BÚA: cảnh sát nghe được tiếng cuối của người chết. Bản cũ: BẢY NHÁT BÚA: sáu nhát chắc, một nhát run |
| Nhân vật: tên → cách gọi cố định | chưa duyệt: Khương Dực (tôi), Nghiêm Bách (sư phụ), chú Hứa, Đậu Bình An, Tôn Gia Vinh, Quách Hưng |
| Bối cảnh | Huyện Thạch Kiều (hư cấu), Trung Quốc; dùng "cảnh sát" |
| Độ dài: số chương, phút; cách đủ độ dài | 10 chương, khoảng 13.700 chữ, khoảng 51 phút (đã viết, chưa duyệt) |
| Chia phần TikTok | chưa duyệt: chương 1–3 / 4–7 / 8–10 |
| Giọng: dịch vụ, model, giọng, tốc độ (nguồn chính: `voice` trong `episode.json`) | |
| Bìa: khoảnh khắc vẽ (`thumbCode` trong `src/tap/bia-code.tsx`); chữ = tên truyện trong tiêu đề | |
| Teaser TikTok 60–90 giây | |

## Tiến độ

- [x] 1. Chọn truyện
- [x] 2. Dàn ý: `outline.md`, có mục "Khác biệt"
- [x] 3. Viết chương: `script/chNN.tts.txt` (đủ 10 chương, chưa duyệt; chưa lập `bang-canh.md`)
- [ ] 4. Soát TTS: báo cáo `normalize-vi.mjs` sạch; đã đọc lướt bắt lỗi theo mục 4B (`san-xuat.md` 1), ghi nhật ký
- [ ] 5. Giọng: `audio/chNN.mp3`
- [ ] 6. Dựng, render: `src/tap/<mã>/`, `out/`

## Nhật ký

- 2026-12-20: mở tập.
- 2026-12-20: người dùng duyệt series thử 3 tập, vụ tráo xác làm tập 1, và hướng sư phụ (cảnh sát già từng mở cửa một lần nên khép án sai; hết tập 3 thì ra nhận tội và rời ngành). Viết dàn ý, chờ duyệt dàn ý, tên, tiêu đề.
- 2026-12-20: người dùng nói dàn ý tạm được, chốt series 10 tập và cái kết về tiếng gõ năm sáu tuổi. Ghi khung series, chỉnh chương 1 và chương 10 trong dàn ý cho khớp. Viết chương 1, chờ duyệt. Tên nhân vật và tiêu đề chưa được xác nhận riêng.
- 2026-12-21: pull 7 commit, so lại với 13 tập trong kho. Người dùng duyệt sửa cả bốn chỗ trùng: tiêu đề bỏ "đừng mở cửa"; ba tiếng gõ đổi thành xâu nắp chai (thành vật chứng: ba mươi tư nắp); người gõ cửa năm sáu tuổi đổi từ cha sang mẹ; chương 1 kể theo thứ tự thời gian, luật lộ dần. Học giọng từ ld001–ld003, ghi ở `van-phong.md` mục 5. Viết lại chương 1, chờ duyệt.
- 2026-12-21: người dùng chốt: mọi quy tắc văn phong, số chữ chỉ để tham khảo, cốt ở truyện hay; làm đúng luật sẽ khiến các video giống nhau. Đề xuất giọng riêng cho tập này (người viết hồ sơ), chờ duyệt rồi viết lại chương 1.
- 2026-12-21: người dùng đồng ý giọng người viết hồ sơ. Viết lại chương 1, một subagent đọc độc lập rồi sửa theo góp ý (lỗ hổng về mười chín ngày, số nhát búa, bốn ngày trình báo, khe cửa, vài câu giảng thừa). Chờ người dùng duyệt chương 1.
- 2026-12-21: viết chương 2–10 theo cốt truyện chung của series, giữ nguyên chương 1; sửa `outline.md` cho khớp bản viết. Chạy `normalize-vi`, `soat-doc`. Chưa duyệt, chờ subagent soát độc lập.
- 2026-12-21: bốn người đọc độc lập góp ý, sửa ch02–ch10: gỡ chỗ lộ chú Hứa ở ch10 (dời con dấu, tủ gửi đồ lên ch8, bỏ câu xin chép lại trang đầu); viết lại nửa sau ch8, Tôn Gia Vinh khai với mộ cha; sửa câu cài then ở ch02; bớt câu báo trước và cử chỉ lặp. Chương 1 không đụng.
- 2026-12-21: hai vòng đọc độc lập (logic, liền mạch, độ cuốn), đã sửa theo góp ý. Chờ người dùng duyệt.
- 2026-12-21: người dùng duyệt chú Hứa là kẻ đứng sau cả series.
- 2026-12-21: làm đợt 1 âm thanh và hình: tải 14 file, cắt 13 tiếng (hai bản A và B, `sfx-giay-phep.md`), vẽ chín vai chung, cảnh `phong-tap-the` và `kho-luu-tru`. Chờ người dùng nghe chọn và duyệt hình.
- 2026-12-21: người dùng nghe thử, chọn bản A cho cả 13 tiếng. Hình (chín vai, hai cảnh) còn chờ duyệt.
- 2026-12-21: người dùng duyệt chín vai chung, cảnh `phong-tap-the` và `kho-luu-tru`.
- 2026-12-21: đợt 2 phần hình: vẽ sáu cảnh, 14 đạo cụ, bốn đồ lớn, tám vai riêng của tập 1. Người dùng duyệt cùng ngày.
- 2026-12-21: thêm cảnh `quan-mi` và `phong-tap-the-chua-nap` (nắp chai chỉ treo từ cảnh 10.10). Lập `bang-canh.md`, 80 cảnh, khoảng 51 phút. 
- 2026-12-21: vẽ đủ đồ nhỏ theo bảng cảnh (22 đồ cầm tay, sáu đồ lớn, khung ti vi `KhungTiVi`), người dùng duyệt cùng ngày.
- 2026-12-21: rà soát rồi bổ sung chín cảnh, bảy món, tiếng gõ bàn, `sfx-moc.json`; thêm hai mốc `go-ban-qua-may` (chương 1), `go-ban-bay-nhat` (chương 4). Đã tải và cắt thêm `quet-diem`, `kim-cay-dinh`, `dong-ho-tich-tac`. Tiếng đồng hồ dùng file CC BY 4.0, **khi viết mô tả video phải chép dòng ghi công ở cuối `sfx-giay-phep.md`**. Người dùng duyệt hết hình và tiếng bổ sung cùng ngày. Dựng cảnh chờ giọng đọc.
- 2026-12-21: người dùng duyệt nhân vật ăn theo ánh sáng của cảnh, áp dụng từ tập này. Ghi nguồn sáng từng nền đêm vào `bang-canh.md` (quy tắc 5).
- 2026-12-22: người dùng duyệt lời dẫn đầu video, ghi ở `script/loi-dan.tts.txt` (chỉ bản YouTube, chưa gen giọng).

## Hiệu suất

Ghi sau 7 ngày đăng (số lấy từ YouTube Studio; dùng để chọn thể loại và sửa hook/bìa cho tập sau):

| Mốc | Lượt xem | CTR hiển thị | Giữ chân trung bình | Ghi chú |
|---|---|---|---|---|
| 7 ngày | | | | |
- 2026-12-23: chạy bước soát trước giọng (lớp máy và trợ lý đọc cả tập): 0 mục Cao, 3 mục Vừa, chi tiết ở `soat.md`; chưa sửa câu nào trong kịch bản, chờ người dùng chọn. Đề xuất lại tiêu đề theo khuôn mới, chưa duyệt.
