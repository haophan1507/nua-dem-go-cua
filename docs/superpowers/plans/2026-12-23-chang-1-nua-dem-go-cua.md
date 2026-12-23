# Chặng 1 kênh Nửa Đêm Gõ Cửa: plan thi công

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Mục tiêu:** Nâng tỉ lệ nhấp của kênh bằng chuẩn bìa và tiêu đề mới đã thử trên video thật, thêm bước soát kịch bản trước giọng đọc, và đưa kênh vào nhịp hai tập mỗi tuần.

**Cách làm:** Ba phần làm lần lượt. Phần A sửa quy định rồi sửa mã vẽ bìa và luật kiểm tiêu đề, vẽ ba mẫu bìa cho người dùng chọn, đổi trên ld003 và ld002 rồi đọc số. Phần B thêm một thư viện soát thuần (không đụng file), một lệnh, một bản giao việc cho trợ lý đọc, và chốt chặn ở lệnh gen giọng. Phần C là các việc vận hành lặp lại theo từng tập và từng tuần.

**Công nghệ:** Node 24 (file `.mjs`, test bằng `node --test` có sẵn, không thêm thư viện), Remotion 4 và React cho bìa, `sharp` (đã có) để ghép ảnh xem thử.

**Bản thiết kế:** `docs/superpowers/specs/2026-12-23-chang-1-nua-dem-go-cua-design.md`. Người thi công đọc cả hai.

## Ràng buộc chung

- Mọi việc tác động ra ngoài (đăng, đổi tiêu đề, bìa, mô tả, lên lịch trên YouTube) hỏi người dùng trước, từng lần. Việc đọc YouTube Studio cần người dùng đã đăng nhập trong trình duyệt và cho phép, mỗi phiên xin một lần.
- Sửa chuẩn bìa: sửa `references/edit-yeu-cau.md` trước, rồi `references/dang-bai.md`, rồi mới sửa mã.
- Chặng này chỉ làm YouTube. Không render, không đăng, không đo TikTok; không xóa mã hay quy định về TikTok.
- Ngày đăng: thứ Tư và thứ Bảy, 19:00 giờ Việt Nam.
- Không viết thêm kịch bản khi hàng "đã soát, chờ duyệt" còn từ 3 kịch bản trở lên. Không gen giọng cho kịch bản chưa soát. Không dựng cảnh pa004 trở đi trước khi đọc số ba tập đầu của series.
- Nhãn bìa: `ld` "TRUYỆN AUDIO LINH DỊ", `hm` "TRUYỆN AUDIO HUYỀN MÔN", `pa` "TRUYỆN AUDIO PHÁ ÁN". Nhãn tiêu đề: `ld` "Truyện linh dị", `hm` "Truyện huyền môn", `pa` "Truyện phá án".
- Tiêu đề: `[<nhãn>] <TÊN TRUYỆN>: <câu móc>`, series từ tập 2 thêm ` | <Tên Series> <n>`. Câu móc tối đa 45 ký tự, đích cả tiêu đề 90 ký tự, giới hạn cứng 100.
- Mốc đọc số: 7 ngày sau khi đổi và ít nhất 3.000 lượt hiển thị kể từ lúc đổi, chờ tối đa 14 ngày. Ngưỡng tham khảo: từ 2,5% trở lên thì giữ; 1,3% đến dưới 2,5% thì chưa rõ; dưới 1,3% thì xem lại.
- Không ghi tên kênh khác trong `references/`. Văn phong tài liệu theo `CLAUDE.md`: câu đủ ý, không dùng mũi tên hay chữ viết tắt thay lời giải thích.
- Đo số công khai bằng `yt-dlp --ignore-config`, không truyền `lang=vi`.
- Commit theo từng việc, thông điệp tiếng Việt, kết thúc bằng dòng `Co-Authored-By: Claude Fable 5.2 <noreply@anthropic.com>`. Không đẩy lên remote khi chưa được bảo.

## Điểm cần soi khi review

Năm tình huống bản thiết kế không nói tới nhưng người dùng sẽ gặp. Mỗi dòng có test ở việc ghi trong ngoặc.

1. `soat.md` bị sửa tay sai khuôn (thiếu dòng vân tay, bảng lệch cột): lệnh gen giọng phải từ chối kèm lý do đọc được, không văng lỗi khó hiểu và không coi như đã soát (Việc 7).
2. Chữ "ba", "năm", "tư" vừa là số vừa là từ thường ("ba tôi", "năm ấy"): bảng con số chỉ nhận số đi liền với đơn vị, không báo "ba tôi" (Việc 7).
3. Kịch bản chỉ đổi khoảng trắng cuối dòng hoặc kiểu xuống dòng: vân tay không đổi, không bắt soát lại (Việc 7).
4. Tiêu đề không có câu móc (không có dấu hai chấm) hoặc tập series vượt 100 ký tự: luật kiểm báo đúng lỗi, không văng lỗi (Việc 4).
5. Tập chưa có bảng tên trong `outline.md`, hoặc chưa có chương nào: lệnh soát báo "chưa có" rõ ràng rồi thoát với mã lỗi, không in bảng rỗng như thể đã soát (Việc 8).

## Sơ đồ file

| File | Việc | Trách nhiệm |
|---|---|---|
| `references/edit-yeu-cau.md`, `references/dang-bai.md` | 2, 5 | Chuẩn bìa, tiêu đề, cách thử, lịch đăng |
| `stories/genres.json` | 3 | Nhãn bìa `thumbTag`, nhãn tiêu đề `titleTag` |
| `src/Thumbnail.tsx`, `src/tap/bia-code.tsx`, `src/types.ts` | 3, 5 | Vẽ nhãn thể loại, bỏ nút SUBSCRIBE, tranh bìa ld003 mới |
| `scripts/lib/tieu-de.mjs` (mới), `scripts/test/tieu-de.test.mjs` (mới) | 4 | Luật kiểm tiêu đề, thuần |
| `scripts/status.mjs` | 4, 9 | Gọi luật kiểm tiêu đề; bỏ kiểm TikTok khi kênh tắt; hiện tình trạng soát |
| `channel/channel.json` | 4 | Cờ `"tiktok": false` |
| `scripts/lib/soat.mjs` (mới), `scripts/test/soat.test.mjs` (mới) | 7 | Lõi bước soát, thuần, không nhắc tên kênh |
| `channel/soat.json` (mới) | 8 | Từ rủi ro, đơn vị đếm của kênh |
| `scripts/soat-kich-ban.mjs` (mới) | 8 | Lệnh lớp máy, ghi và chốt `soat.md` |
| `references/soat-truoc-giong.md` (mới) | 8 | Bản giao việc cho trợ lý đọc |
| `scripts/gen-voice.mjs` | 9 | Chốt chặn |
| `references/san-xuat.md`, `SKILL.md`, `package.json` | 8, 9 | Hướng dẫn bước 4, bảng lệnh, `npm test` |
| `episodes/*/*/soat.md`, `tap.md`, `dang-bai.md` | 6, 10 đến 15 | Hồ sơ từng tập |

---

## Phần A. Tiêu đề và bìa

### Việc 1: Đọc số nền và ba điểm bỏ ngỏ

**File:** sửa `episodes/linh-di/ld003-dung-mo-cua-bang-tay-trai/tap.md`, `episodes/linh-di/ld002-muon-mat/tap.md`, mục 11 của bản thiết kế.

- [ ] **Bước 1.** Xin người dùng cho phép đọc YouTube Studio của kênh trong trình duyệt (chỉ đọc, không đổi cài đặt nào).
- [ ] **Bước 2.** Với ld003 (`https://youtu.be/adX4BdpSSPk`), ghi vào bảng Hiệu suất và nhật ký của `tap.md`: lượt hiển thị và tỉ lệ nhấp theo ngày của 7 ngày gần nhất; lượt hiển thị và tỉ lệ nhấp tách theo nguồn (video đề xuất, trang chủ, tìm kiếm); mười video đứng đầu ở mục nguồn "Video đề xuất" kèm loại nội dung của chúng (truyện audio, hoạt hình thiếu nhi, khác); phần trăm người còn nghe ở giây 30, phút 2, phút 5.
- [ ] **Bước 3.** Với ld002 (`https://youtu.be/hfdHymYD5u8`), ghi lượt hiển thị và tỉ lệ nhấp tính tới lúc đọc.
- [ ] **Bước 4.** Mở trang chi tiết của ld003 trong Studio, xem ô hình thu nhỏ có mục "Thử nghiệm và so sánh" không. Ghi kết quả.
- [ ] **Bước 5.** Kiểm ld001: chạy `node scripts/status.mjs ld001` và `node scripts/gen-voice.mjs ld001 --dry-run`. Ghi rõ hai chương nào thiếu giọng mới nhất, chữ của chúng có đổi sau lần gen không, và có file video cả tập ở `out/ld001/` hay không.
- [ ] **Bước 6.** Cập nhật mục 11 của bản thiết kế: gạch ba điểm 1, 2, 3 kèm câu trả lời. Nếu phần lớn video đề xuất ld003 là nội dung thiếu nhi, **dừng lại báo người dùng** trước khi làm Việc 5, vì khi đó phải xem lại cả cài đặt đối tượng, danh mục và thẻ của video.
- [ ] **Bước 7.** Commit ba file.

**Xong khi:** `tap.md` của ld003 có số theo ngày và theo nguồn; ba điểm bỏ ngỏ có câu trả lời ghi trong bản thiết kế.

### Việc 2: Sửa hai file quy định cho khớp nhau

**File:** sửa `references/edit-yeu-cau.md` (mục Ảnh bìa, Nhật ký), `references/dang-bai.md` (mục 1, 2, 5, 7, 8).

- [ ] **Bước 1.** `edit-yeu-cau.md`, mục Ảnh bìa: bỏ mọi chỗ nói về nút SUBSCRIBE và câu "Không có nhãn thể loại, nhãn series". Thêm: nhãn thể loại là thẻ nền màu đặc ngay trên tên truyện, ba giá trị ở Ràng buộc chung, tập series có tên series và số tập cạnh nhãn; phần tranh nghiêng về thứ đáng sợ (mục 5.2 điểm 3 của bản thiết kế, ghi là ước đoán chưa có số). Thay câu "Một bìa mỗi tập, không A/B test" bằng: mỗi tập một bìa khi đăng; được thử bìa và tiêu đề khác trên video đã đăng theo `dang-bai.md` mục 8.
- [ ] **Bước 2.** `edit-yeu-cau.md`, Nhật ký: thêm dòng ngày thi công, nêu ba thay đổi (bỏ nút, thêm nhãn, khuôn tiêu đề mới) và số nền 1,3% trên 35.900 lượt hiển thị quan sát ngày 2026-12-21.
- [ ] **Bước 3.** `dang-bai.md` mục 1: thay công thức bằng khuôn ở Ràng buộc chung, đổi ví dụ, đổi giới hạn (câu móc 45, đích 90, cứng 100), thêm quy tắc tập phá án phải nói ra nghề hoặc năng lực lạ, và quy tắc bỏ đuôi series khi vượt 100 ký tự. Sửa câu "Mỗi tập một tiêu đề, không A/B test" như ở bước 1.
- [ ] **Bước 4.** `dang-bai.md` mục 2: bảng vùng bìa bỏ dòng nút, sửa dòng nhãn theo giá trị mới; thêm tiêu chí tranh "không dùng má hồng, giọt mồ hôi, miệng gợn sóng cho nhân vật trên bìa".
- [ ] **Bước 5.** `dang-bai.md` mục 5: lịch là thứ Tư và thứ Bảy 19:00 (chốt 2026-12-23), chặng này không đăng TikTok. Mục 7: sửa dòng kiểm tiêu đề theo khuôn mới. Mục 8: thêm mốc đọc và bảng ngưỡng ở Ràng buộc chung, thêm quy tắc so trong cùng một nguồn lưu lượng.
- [ ] **Bước 6.** `references/kich-ban-hang-loat.md` và `.claude/skills/van-an-hook/`: chỗ nào nhắc khuôn tiêu đề cũ thì trỏ về `dang-bai.md` mục 1 thay vì chép lại khuôn.
- [ ] **Bước 7.** Kiểm: `grep -n "SUBSCRIBE\|A/B\|không có nhãn" references/*.md` chỉ còn các dòng trong Nhật ký kể lại lịch sử. Commit.

### Việc 3: Vẽ nhãn thể loại, bỏ nút, xuất ba mẫu bìa ld003

**File:** sửa `stories/genres.json`, `src/types.ts`, `src/Thumbnail.tsx`, `src/tap/bia-code.tsx`. Ảnh xem thử ghi vào `.tmp/bia-mau/` (thư mục đã bị git bỏ qua).

**Giao diện:**
- Tạo ra: thành phần `NhanTheLoai({text, cx, top, h, mau, series?})` trong `src/Thumbnail.tsx`; trường tạm `biaMau?: 'A' | 'B' | 'C'` trong `EpisodeProps`; thành phần tranh `BiaLd003B` trong `bia-code.tsx`, khai dưới khóa `ld003b` của `BIA_CODE`.

- [ ] **Bước 1.** `genres.json`: đổi `thumbTag` thành ba giá trị nhãn bìa, `titleTag` của `pa` thành "Truyện phá án".
- [ ] **Bước 2.** `Thumbnail.tsx`: viết `NhanTheLoai`, thẻ bo góc nền màu nhấn của thể loại, chữ Oswald đậm in hoa màu tối hoặc trắng tùy độ sáng của nền; có `series` thì thêm tên series và ô số. Trong `Thumbnail`, đặt nhãn ngay trên khối tên truyện và bỏ `<Subscribe />`. Dời khối tên truyện xuống lấp chỗ nút cũ. Nhãn lấy `p.thumbTag`, thiếu thì lấy từ `genres.json`.
- [ ] **Bước 3.** Mẫu A dùng tranh cũ (`ld003`). Mẫu B dùng `ld003b`: vẽ lại cùng khoảnh khắc (Thư đặt tay trái lên nắm cửa) với bóng người đầu bếp sau cửa to ít nhất bằng Thư, ánh sáng hắt từ khe cửa, Thư không má hồng, không giọt mồ hôi, không miệng gợn sóng, nỗi sợ ở mắt và bóng đổ. Mẫu C như B, khung tên truyện rộng thêm và `maxFont` lớn hơn, tên kênh thu còn khoảng hai phần ba.
- [ ] **Bước 4.** Xuất ba ảnh 1280×720 bằng composition `Thumbnail` với props của ld003 và `biaMau` lần lượt A, B, C, ra `.tmp/bia-mau/ld003-A.png`, `-B.png`, `-C.png`. Xem từng ảnh bằng mắt; chữ không đè mặt, nhãn không chạm mép.
- [ ] **Bước 5.** Viết một script dùng một lần trong `.tmp/bia-mau/` dùng `sharp` ghép một ảnh `so-sanh.png`: ba mẫu và bìa cũ thu còn 160 px ngang, xếp cạnh các bìa `.jpg` trong `/Users/haopv/Documents/research/chang-0/data/2026-12-23/chi-tiet/<kênh>/` của sáu kênh truyện cùng ngách. Ảnh này không đưa vào repo.
- [ ] **Bước 6.** Chạy `npm run typecheck`, không lỗi. Xuất lại bìa TikTok của một tập (`node scripts/render-episode.mjs ld003 --only=cover`) chỉ để xem `TikTokCover` không vỡ vì thay đổi chung; không commit ảnh đó.
- [ ] **Bước 7.** Gửi người dùng ba ảnh lớn và ảnh `so-sanh.png`, hỏi chọn mẫu nào làm chuẩn, và nếu Việc 1 thấy có "Thử nghiệm và so sánh" thì hỏi thêm hai mẫu nào đem thử. **Dừng chờ trả lời.**
- [ ] **Bước 8.** Commit mã (chưa dọn các mẫu không được chọn; Việc 5 dọn).

### Việc 4: Luật kiểm tiêu đề mới và cờ tắt TikTok

**File:** tạo `scripts/lib/tieu-de.mjs`, `scripts/test/tieu-de.test.mjs`; sửa `scripts/status.mjs`, `channel/channel.json`, `package.json`.

**Giao diện:**
- Tạo ra: `kiemTieuDe(tieuDe: string, {nhan: string, tenKenh: string, series?: {name: string, no: number}}): string[]` trả về danh sách lỗi bằng tiếng Việt, rỗng khi đạt. `tachTieuDe(tieuDe): {nhan: string, ten: string, moc: string, duoi: string}`.

- [ ] **Bước 1. Viết test trước** trong `scripts/test/tieu-de.test.mjs` (dùng `node:test` và `node:assert/strict`), với `nhan: 'Truyện linh dị'`, `tenKenh: 'Nửa Đêm Gõ Cửa'`:

| Tên test | Đầu vào | Mong đợi |
|---|---|---|
| đạt khuôn truyện lẻ | `[Truyện linh dị] MƯỢN MẶT: sáng ra em tôi không còn mặt` | `[]` |
| thiếu nhãn đầu | `MƯỢN MẶT: sáng ra em tôi không còn mặt \| Truyện linh dị` | một lỗi có chữ `phải mở đầu bằng "[Truyện linh dị]"` |
| câu móc dài | câu móc 46 ký tự | một lỗi có chữ `câu móc 46 ký tự (tối đa 45)` |
| quá 100 ký tự | tiêu đề 101 ký tự | một lỗi có chữ `101 ký tự (tối đa 100)` |
| không có câu móc | `[Truyện linh dị] MƯỢN MẶT` | một lỗi có chữ `thiếu câu móc`, không văng lỗi |
| còn tên kênh | tiêu đề chứa `Nửa Đêm Gõ Cửa` | một lỗi có chữ `còn tên kênh` |
| series tập 2 có đuôi | `[Truyện phá án] NGƯỜI KHÓC THUÊ: tôi nghe tiếng cuối của người đã khuất \| Tiếng Gõ Nửa Đêm 2`, `nhan: 'Truyện phá án'`, `series: {name: 'Tiếng Gõ Nửa Đêm', no: 2}` | `[]` |
| series tập 2 bỏ đuôi vẫn đạt | cùng tiêu đề không có đuôi | `[]` |
| series tập 1 có đuôi | đuôi `Tiếng Gõ Nửa Đêm 1`, `no: 1` | một lỗi có chữ `tập 1 không ghi series` |

  Độ dài đếm theo ký tự sau khi chuẩn hóa NFC (`[...s.normalize('NFC')].length`).

- [ ] **Bước 2.** Thêm `"test": "node --test scripts/test/"` vào `package.json`. Chạy `npm test`, thấy các test trên hỏng vì chưa có `tieu-de.mjs`.
- [ ] **Bước 3.** Viết `tachTieuDe` và `kiemTieuDe` trong `scripts/lib/tieu-de.mjs`, không đọc file, không phụ thuộc gì ngoài tham số.
- [ ] **Bước 4.** Chạy `npm test`, tất cả đạt.
- [ ] **Bước 5.** `status.mjs`: thay khối kiểm tiêu đề (đoạn dùng `titleTag`, `endsWith`, giới hạn 78) bằng lời gọi `kiemTieuDe`; tên truyện để so với chữ bìa lấy từ `tachTieuDe(...).ten`.
- [ ] **Bước 6.** `channel/channel.json`: thêm `"tiktok": false`. `status.mjs`: khi cờ này là `false`, bỏ mọi mục thiếu về TikTok (lời chuyển phần, `tiktok n/N`, bìa TikTok, caption TikTok, đồng bộ câu móc phần). Thiếu cờ thì giữ hành vi cũ.
- [ ] **Bước 7.** Chạy `node scripts/status.mjs ld008`: không còn dòng nào về TikTok; còn báo thiếu `dang-bai.md`. Chạy `node scripts/status.mjs ld003`: báo tiêu đề phải mở đầu bằng `[Truyện linh dị]` (đúng, vì chưa đổi).
- [ ] **Bước 8.** Commit.

### Việc 5: Chốt chuẩn theo mẫu người dùng chọn

**Dùng:** câu trả lời ở Việc 3 bước 7.

- [ ] **Bước 1.** Giữ lại bố cục và tranh của mẫu được chọn. Xóa trường tạm `biaMau`, xóa các nhánh mẫu không dùng; nếu chọn B hoặc C thì `ld003b` thành `ld003` và xóa tranh cũ. `Subscribe` không còn nơi dùng thì xóa cùng phần nạp font chỉ nó dùng.
- [ ] **Bước 2.** Ghi vào `edit-yeu-cau.md` (mục Ảnh bìa và Nhật ký) mẫu nào được chọn, ngày chọn, và các số đo bố cục chính (vị trí nhãn, cỡ chữ tối đa của tên truyện).
- [ ] **Bước 3.** Sửa chú thích đầu `src/Thumbnail.tsx` cho đúng bố cục mới. `npm run typecheck` sạch.
- [ ] **Bước 4.** Xuất lại `out/thumb.png` cho ld003, ld002, ld001, ld008 (`node scripts/render-episode.mjs <mã> --only=thumb`). Xem cả bốn bằng mắt. Tranh của ld002, ld001, ld008 chưa theo điểm 3 của chuẩn thì ghi vào `tap.md` của tập đó là "tranh bìa còn theo lối cũ", không vẽ lại trong việc này.
- [ ] **Bước 5.** Commit mã, tài liệu và bốn ảnh bìa.

### Việc 6: Đổi trên ld003 và ld002, ghi mốc

**File:** sửa `dang-bai.md` và `tap.md` của hai tập.

- [ ] **Bước 1.** Viết tiêu đề mới theo khuôn cho ld003 và ld002 vào `dang-bai.md` của từng tập (khối đầu file). Chữ trong tiêu đề phải có thật ở chương 1 và 2. Chạy `node scripts/status.mjs ld003` và `ld002`: không còn lỗi tiêu đề, tên truyện trùng chữ bìa.
- [ ] **Bước 2.** Gửi người dùng, cho từng video: tiêu đề cũ và mới, bìa cũ và mới, và (riêng ld003) phần mô tả sẽ dán từ `dang-bai.md`. Hỏi đồng ý từng video. **Dừng chờ trả lời.**
- [ ] **Bước 3.** Ngay trước khi đổi, đọc lại lượt hiển thị và tỉ lệ nhấp của video trong Studio, ghi vào `tap.md` kèm ngày giờ.
- [ ] **Bước 4.** Đổi trong Studio theo `dang-bai.md` mục 9. Nhánh thường: thay bìa, tiêu đề, mô tả. Nhánh có "Thử nghiệm và so sánh" (chỉ ld003): tải bìa cũ và hai mẫu người dùng chọn vào phép thử, **không đổi tiêu đề** cho tới khi phép thử kết thúc.
- [ ] **Bước 5.** Mở lại trang chi tiết để kiểm các ô. Ghi vào nhật ký `tap.md`: ngày giờ đổi, đổi những gì, và **ngày đọc kết quả** (7 ngày sau).
- [ ] **Bước 6.** Commit. Việc đọc kết quả nằm ở Việc 14.

---

## Phần B. Bước soát trước giọng đọc

### Việc 7: Lõi bước soát

**File:** tạo `scripts/lib/soat.mjs`, `scripts/test/soat.test.mjs`.

**Giao diện** (mọi hàm thuần, không đọc ghi file, không nhắc tên kênh; `Chuong = {f: string, text: string}` với `f` dạng `ch01.tts.txt`):

- `vanTay(chuong: Chuong[]): string`. Mã băm SHA-256, lấy 16 ký tự hex đầu, tính trên tên file và nội dung đã chuẩn hóa: NFC, `\r\n` thành `\n`, bỏ khoảng trắng cuối mỗi dòng và dòng trống cuối file.
- `bangTen(chuong, tenDanY: string[], tuThuong: string[]): {ten: string, soLan: number, chuong: string[], coTrongDanY: boolean}[]`. Cách nhận tên lấy từ `scripts/soat-doc.mjs` (chuỗi hai, ba chữ viết hoa liền nhau, chữ đầu không thuộc `tuThuong`).
- `bangSo(chuong, donVi: string[]): {donVi: string, cum: string, f: string, dong: number, cau: string}[]`. Chỉ nhận số viết bằng chữ **đứng ngay trước** một đơn vị trong `donVi`.
- `timTuRuiRo(chuong, tu: string[], soChuMoDau = 150): {tu: string, f: string, dong: number, cau: string, moDau: boolean}[]`. `moDau` đúng khi từ nằm trong `soChuMoDau` chữ đầu của chương đầu tiên.
- `tuTieuDeTrongChuong(tieuDe: string, haiChuongDau: Chuong[], tuBoQua: string[]): {tu: string, co: boolean}[]`.
- `docSoat(md: string): {hopLe: boolean, loi?: string, vanTay?: string, muc: {ma: string, muc: 'Cao' | 'Vừa', trangThai: 'mở' | 'đã sửa' | 'bỏ qua'}[]}`.
- `duocGenGiong(soat: ReturnType<typeof docSoat> | null, vanTayHienTai: string): {duoc: boolean, lyDo: string}`.

**Khuôn `soat.md`** mà `docSoat` đọc và Việc 8 ghi:

```markdown
# Soát trước giọng: pa001

- Ngày soát: 2026-12-24
- Vân tay kịch bản: 3f9a1c0b7d2e4a68
- Lớp đọc: cả tập

## Phát hiện

| Mã | Mức | Loại | Chỗ | Câu gốc | Vấn đề | Cách sửa | Trạng thái |
|---|---|---|---|---|---|---|---|
| S1 | Cao | Con số lệch | ch08:47 | "Bốn chỗ còn trống." | Chương 6 đã biết tên Sinh | Đổi thành "ba chỗ" | đã sửa |

## Bảng của lớp máy
```

- [ ] **Bước 1. Viết test trước** trong `scripts/test/soat.test.mjs`:

| Tên test | Mong đợi |
|---|---|
| vân tay không đổi khi chỉ khác khoảng trắng cuối dòng và `\r\n` | hai kết quả bằng nhau |
| vân tay đổi khi đổi một chữ | hai kết quả khác nhau |
| bảng số nhận "bảy nhát búa", "sáu tuổi" | có hai dòng, đơn vị `nhát` và `tuổi` |
| bảng số không nhận "ba tôi đi vắng", "năm ấy trời rét" | mảng rỗng |
| bảng tên đánh dấu tên không có trong dàn ý | `coTrongDanY === false` cho tên đó |
| từ rủi ro trong 150 chữ đầu chương 1 có `moDau: true`, ở chương 3 có `moDau: false` | đúng như mô tả |
| từ của tiêu đề: "KIỆU HOA" có trong chương 1, "LÒ THIÊU" không có | `co` lần lượt `true`, `false` |
| `docSoat` đọc khuôn mẫu ở trên | `hopLe: true`, `vanTay: '3f9a1c0b7d2e4a68'`, một mục `{ma: 'S1', muc: 'Cao', trangThai: 'đã sửa'}` |
| `docSoat` với file thiếu dòng vân tay | `hopLe: false`, `loi` có chữ `thiếu dòng "Vân tay kịch bản"` |
| `docSoat` với bảng lệch cột (thiếu cột Trạng thái) | `hopLe: false`, `loi` có chữ `bảng Phát hiện sai khuôn` |
| `duocGenGiong(null, x)` | `duoc: false`, `lyDo` có chữ `chưa có soat.md` |
| `duocGenGiong` khi vân tay khác | `duoc: false`, `lyDo` có chữ `kịch bản đã đổi sau lần soát` |
| `duocGenGiong` khi còn mục Cao ở trạng thái mở | `duoc: false`, `lyDo` có chữ `còn 1 mục Cao chưa xử lý: S2` |
| `duocGenGiong` khi `hopLe: false` | `duoc: false`, `lyDo` chứa nguyên `loi` |
| `duocGenGiong` khi mọi mục Cao đã sửa hoặc bỏ qua, còn mục Vừa mở | `duoc: true` |

- [ ] **Bước 2.** `npm test`: các test trên hỏng vì chưa có file.
- [ ] **Bước 3.** Viết `scripts/lib/soat.mjs`.
- [ ] **Bước 4.** `npm test`: tất cả đạt.
- [ ] **Bước 5.** Commit.

### Việc 8: Lệnh lớp máy, cấu hình kênh, bản giao việc cho trợ lý đọc

**File:** tạo `channel/soat.json`, `scripts/soat-kich-ban.mjs`, `references/soat-truoc-giong.md`; sửa `references/san-xuat.md` (mục 1, phần 4B), `SKILL.md` (dòng bước 4 và bảng lệnh).

**Dùng:** các hàm của Việc 7; `epPaths` từ `scripts/lib/paths.mjs`; `kiemTieuDe`, `tachTieuDe` của Việc 4.

- [ ] **Bước 1.** `channel/soat.json` có ba khóa: `tuRuiRo` (lấy đủ các từ trong bảng "Từ nhạy cảm" ở `references/van-phong.md` mục 5), `donVi` (`tuổi`, `năm`, `tháng`, `ngày`, `đêm`, `giờ`, `người`, `nhát`, `tiếng`, `lần`, `đồng`, `tệ`, `vạn`, `chiếc`, `cái`), `tuThuong` (chuyển danh sách `NOT_NAME` từ `soat-doc.mjs` sang).
- [ ] **Bước 2.** `scripts/soat-kich-ban.mjs <mã> [--ghi] [--chot]`:
  - Không cờ: in bốn bảng (tên, con số xếp theo đơn vị rồi theo chương, từ rủi ro theo chương, từ của tiêu đề trong chương 1 và 2 kèm 150 chữ mở đầu). Tiêu đề lấy từ `dang-bai.md`, không có thì lấy từ ô "Tiêu đề YouTube" của `tap.md`. Bảng tên lấy tên từ bảng tên trong `outline.md`.
  - `--ghi`: tạo `soat.md` theo khuôn ở Việc 7 nếu chưa có (bảng Phát hiện rỗng), hoặc thay phần "Bảng của lớp máy" nếu đã có; không đụng bảng Phát hiện.
  - `--chot`: tính lại vân tay và ghi vào dòng "Vân tay kịch bản", cập nhật "Ngày soát".
  - Tập chưa có chương nào, hoặc `outline.md` không có bảng tên: in lý do và thoát với mã 1, không ghi gì.
- [ ] **Bước 3.** Chạy thử: `node scripts/soat-kich-ban.mjs pa001` in đủ bốn bảng; `node scripts/soat-kich-ban.mjs ld004` (chưa có chương) thoát mã 1 với dòng "chưa có chương nào". Chạy thử `--ghi` rồi `--chot` trên pa001, xem `soat.md` đúng khuôn, rồi xóa file thử đó (Việc 10 mới soát thật).
- [ ] **Bước 4.** Viết `references/soat-truoc-giong.md`, hai phần:
  - **Phần chung:** việc của người đọc soát là tìm chỗ sai, không chấm hay dở, không đề nghị đổi cách kể. Đọc trọn mọi chương, `outline.md`, bảng của lớp máy. Trả về bảng đúng tám cột của khuôn `soat.md`; cột Chỗ dạng `chNN:dòng`, cột Câu gốc chép nguyên văn. Sáu loại: mâu thuẫn tình tiết; tên, con số, ngày giờ lệch; ai biết gì lúc nào; motif rủi ro; văn án với tiêu đề; khác. Định nghĩa mức Cao và Vừa chép từ mục 7.2 của bản thiết kế. Trước khi ghi một mục Cao, tự tìm xem kịch bản có giải thích ở chương khác không. Không sửa file nào.
  - **Phần của kênh:** ngưỡng motif rủi ro ở mục 7.2 của bản thiết kế (truyện có án mạng không phải là lỗi); tập series `pa` đọc thêm `stories/pha-an/series-tieng-go-nua-dem.md` và soát cả sự khớp với các tập trước; lời dẫn `script/loi-dan.tts.txt` cũng thuộc phạm vi đọc.
  - Kèm phần cho phiên điều phối: đọc lại đoạn gốc của mọi mục Cao, bỏ báo động giả; lỗi sửa bằng tối đa một câu và không đổi việc ai làm gì thì sửa thẳng, ghi câu trước và câu sau vào cột Cách sửa, trạng thái "đã sửa"; lỗi phải thêm bỏ cảnh hoặc đổi tình tiết thì để "mở" và nêu hai cách sửa; xong thì chạy `--ghi` rồi `--chot`. Khi kịch bản đổi về sau: chạy lại lớp máy cả tập, giao lớp đọc riêng những chương có thay đổi kèm phần chữ đã đổi (`git diff`), ghi nối vào bảng, rồi `--chot`.
- [ ] **Bước 5.** `san-xuat.md` phần 4B: thêm bước soát này sau `soat-doc`, trỏ tới `soat-truoc-giong.md`. `SKILL.md`: cột Đầu ra và "Xong khi" của bước 4 thêm `soat.md` không còn mục Cao mở; thêm dòng lệnh `node scripts/soat-kich-ban.mjs ld001 [--ghi] [--chot]` vào bảng lệnh; thêm `references/soat-truoc-giong.md` vào bảng file hướng dẫn.
- [ ] **Bước 6.** Commit.

### Việc 9: Chốt chặn ở lệnh gen giọng và dòng trạng thái

**File:** sửa `scripts/gen-voice.mjs`, `scripts/status.mjs`, `episode.json` của ld001, ld002, ld003, ld008.

**Dùng:** `vanTay`, `docSoat`, `duocGenGiong` của Việc 7.

- [ ] **Bước 1.** `gen-voice.mjs`, ngay sau khi có `E` và trước mọi lời gọi API, kể cả khi `--dry-run`: nếu không phải `channel`, `episode.json` không có `"soat": "mien"`, và không có cờ `--bo-qua-soat`, thì đọc `soat.md`, gọi `duocGenGiong`. Không được thì in `Chưa gen giọng: <lyDo>. Chạy bước soát (references/soat-truoc-giong.md) hoặc thêm --bo-qua-soat.` rồi thoát mã 1. Với `--dry-run` chỉ in cảnh báo đó rồi chạy tiếp.
- [ ] **Bước 2.** Thêm `"soat": "mien"` vào `episode.json` của ld001, ld002, ld003, ld008 (các tập đã có giọng trước khi có bước soát).
- [ ] **Bước 3.** `status.mjs`: dòng bước 4 thêm một trong bốn ghi chú: `soát: miễn`, `soát: chưa có soat.md`, `soát: kịch bản đã đổi sau lần soát`, `soát: còn n mục Cao mở`, hoặc `soát: sạch`. Bước 4 chỉ được tính là xong khi là "miễn" hoặc "sạch".
- [ ] **Bước 4.** Kiểm bằng tay, không gọi API thật:
  - `node scripts/gen-voice.mjs pa002` thoát mã 1 với lý do `chưa có soat.md`.
  - `node scripts/gen-voice.mjs ld008 --dry-run` chạy như trước, không cảnh báo.
  - `node scripts/gen-voice.mjs pa002 --dry-run --bo-qua-soat` chạy, không cảnh báo.
  - `node scripts/status.mjs pa002` hiện `soát: chưa có soat.md`.
- [ ] **Bước 5.** `npm test` vẫn đạt. Commit.

### Việc 10: Phép kiểm năm lỗi cài sẵn, rồi soát thật pa001 đến pa003

**File:** tạo `episodes/pha-an/pa001-*/soat.md`, `pa002-*/soat.md`, `pa003-*/soat.md`; có thể sửa kịch bản ba tập; sửa `tap.md` ba tập.

- [ ] **Bước 1.** Chép thư mục tập ld002 (kịch bản đã duyệt) vào thư mục tạm của phiên làm việc. Cài năm lỗi và ghi lại vị trí từng lỗi: đổi một tên nhân vật ở một chương thành tên gần giống; đổi một con số ("bốn đêm" thành "ba đêm" ở một chỗ); cho một nhân vật nói ra điều mà tới hai chương sau họ mới biết; thêm một đoạn ba câu tả vết thương chi tiết; sửa tiêu đề cho hứa một điều không có trong chương 1 và 2.
- [ ] **Bước 2.** Chạy lớp máy trên bản chép, rồi giao một trợ lý phụ đọc theo `references/soat-truoc-giong.md`. Trợ lý không được biết có lỗi cài sẵn.
- [ ] **Bước 3.** Chấm: đạt khi bắt được ít nhất bốn trên năm lỗi và có không quá hai mục Cao là báo động giả. Không đạt thì sửa bản giao việc hoặc `channel/soat.json` rồi chạy lại với một trợ lý mới. Ghi kết quả (bắt mấy, sót gì, báo giả gì) vào cuối `references/soat-truoc-giong.md`, mục "Đã kiểm", kèm ngày. Xóa bản chép.
- [ ] **Bước 4.** Soát thật pa001, pa002, pa003: mỗi tập một trợ lý đọc, chạy song song. Phiên điều phối đọc lại đoạn gốc của mọi mục Cao, sửa lỗi nhỏ, để "mở" lỗi lớn, chạy `--ghi` và `--chot`.
- [ ] **Bước 5.** Với mỗi tập, đề xuất lại tiêu đề theo khuôn mới, có nói ra năng lực của Khương Dực, ghi vào ô "Tiêu đề YouTube" của `tap.md` kèm chữ "chưa duyệt". Thêm một dòng nhật ký.
- [ ] **Bước 6.** `node scripts/status.mjs pa001` (và pa002, pa003) hiện tình trạng soát đúng với `soat.md`. Commit.
- [ ] **Bước 7.** Báo người dùng: ba kịch bản đã sẵn để duyệt, mỗi tập có mấy mục Cao còn mở cần chọn cách sửa. Nhắc lại điểm bỏ ngỏ về giọng của series.

---

## Phần C. Vận hành ra tập

Lịch dự kiến (thứ Tư, thứ Bảy, 19:00). Lịch này lùi được; không rút ngắn bước soát hay bước người dùng xem để giữ lịch.

| Ngày | Tập | Điều kiện |
|---|---|---|
| Thứ Bảy 26/12/2026 | ld008 | Việc 11 |
| Thứ Tư 30/12/2026 | ld001 | Việc 11 |
| Thứ Bảy 02/01/2027 | pa001 | Đã duyệt kịch bản, đã chốt giọng series |
| Thứ Tư 06/01/2027 | pa002 | Như trên |
| Thứ Bảy 09/01/2027 | pa003 | Như trên |
| Thứ Tư 13/01/2027 | hm003 | Việc 12, đã duyệt |
| Thứ Bảy 16/01/2027 | ld004 | Việc 12, đã duyệt. Cùng ngày: đọc số series (Việc 14) |

Nếu tới 28/12/2026 giọng của series phá án chưa chốt: ba ô của pa001 đến pa003 lùi lại, hm003 và ld004 tiến lên nếu đã duyệt, và báo người dùng lịch mới.

### Việc 11: Đăng ld008 và ld001

- [ ] **Bước 1 (ld008).** Chạy `node scripts/build-audio.mjs ld008` để có mốc chương. Viết `dang-bai.md` theo `references/dang-bai.md` mục 1 và 3 (tiêu đề khuôn mới, mô tả, câu hỏi ghim; bỏ mục caption TikTok). Bìa đã xuất lại ở Việc 5. `node scripts/status.mjs ld008` không còn mục thiếu ngoài ghi chú độ dài 29 phút 60.
- [ ] **Bước 2 (ld008).** Chạy `node scripts/gom-dang.mjs ld008`. Gửi người dùng tiêu đề, mô tả, bìa để duyệt, và nhờ tải file trong `out/ld008/youtube/` lên YouTube. **Dừng chờ.**
- [ ] **Bước 3 (ld008).** Sau khi người dùng tải lên và đồng ý: cài đặt và lên lịch 19:00 ngày 26/12/2026 theo `dang-bai.md` mục 9, kiểm lại trang chi tiết, ghi ngày giờ và địa chỉ video vào `tap.md`. Commit.
- [ ] **Bước 4 (ld001).** Theo kết quả Việc 1 bước 5. Nếu hai chương chỉ thiếu ghi nhận mà chữ không đổi: không gen lại. Nếu chữ đã đổi: gen lại hai chương đó, chạy lại `moc-cau --giong-that`, `tron-am`, `render-canh.mjs ld001` cả tập, xem lướt đầu và cuối. Viết lại tiêu đề trong `dang-bai.md` theo khuôn mới và hỏi người dùng duyệt lại tiêu đề (bản cũ đã duyệt theo khuôn cũ).
- [ ] **Bước 5 (ld001).** Như bước 2 và 3, lịch 19:00 ngày 30/12/2026.

### Việc 12: Lô viết đầu, hm003 và ld004

Chỉ bắt đầu sau Việc 10, để kịch bản mới đi qua bước soát.

- [ ] **Bước 1.** Hỏi người dùng duyệt dàn ý của hm003 và ld004 (hai dàn ý đang ghi "chưa duyệt"). Đây là một lần duyệt ngắn, không tính vào ba kịch bản mỗi tuần. **Dừng chờ.**
- [ ] **Bước 2.** Hai trợ lý phụ, mỗi trợ lý một truyện, viết theo `references/kich-ban-hang-loat.md` (hm003 viết tiếp từ chương đã có). Tiêu đề theo khuôn mới.
- [ ] **Bước 3.** Mỗi tập: `normalize-vi`, `soat-doc`, rồi bước soát đầy đủ (lớp máy, lớp đọc, sửa lỗi nhỏ, `--ghi`, `--chot`). `node scripts/names.mjs` không báo trùng tên giữa các tập.
- [ ] **Bước 4.** Commit. Đưa hai kịch bản vào hàng chờ duyệt của tuần thứ hai, cùng pa004.
- [ ] **Bước 5.** Quy tắc cho các lô sau: mỗi thứ Hai đếm số kịch bản truyện lẻ đã soát mà chưa duyệt; dưới 3 thì mở lô hai truyện kế tiếp theo đúng các bước trên (thứ tự: ld005, hm001, ld006, hm002, ld007, hm004, hm005, hm006; hai truyện một lô khác thể loại). Tập phá án từ pa004 chỉ soát khi tới lượt người dùng duyệt nó.

### Việc 13: Vòng làm một tập (lặp cho pa001, pa002, pa003, hm003, ld004 và các tập sau)

Mỗi tập đi qua đúng các bước này. Bốn chỗ in đậm là chỗ cần tay người dùng.

- [ ] **Bước 1. Người dùng duyệt kịch bản**: đọc `soat.md` trước, chọn cách sửa cho các mục còn mở, duyệt tiêu đề và tên. Ghi quyết định vào bảng Quyết định của `tap.md`.
- [ ] **Bước 2.** Nếu kịch bản đổi khi duyệt: soát lại phần đổi theo `references/soat-truoc-giong.md`, `--chot`. `node scripts/status.mjs <mã>` hiện `soát: sạch`.
- [ ] **Bước 3.** `node scripts/gen-voice.mjs <mã> --only 1`. **Người dùng nghe chương 1.** Đạt thì gen phần còn lại.
- [ ] **Bước 4.** `build-audio`, `moc-cau --giong-that`, lập hoặc soát `bang-canh.md`, dựng cảnh chương 1 theo `references/san-xuat.md` mục 3 và `art/kho-code.md`. Vẽ tranh bìa theo chuẩn mới, xuất `thumb.png`.
- [ ] **Bước 5. Người dùng xem chương 1 đã dựng và bìa.**
- [ ] **Bước 6.** Dựng các chương còn lại, `tron-am`, `render-canh.mjs <mã>` cả tập, xem lướt đầu và cuối. Viết `dang-bai.md`. `status` sạch. `gom-dang.mjs <mã>`.
- [ ] **Bước 7. Người dùng tải file lên YouTube và đồng ý lịch.** Cài đặt và lên lịch theo `dang-bai.md` mục 9, ghi địa chỉ và ngày giờ vào `tap.md`. Commit.

Dựng cảnh là phần lâu nhất. Tập nào không kịp ô của mình trong lịch thì lùi sang ô kế tiếp và báo người dùng; không đăng tập chưa xem lướt.

### Việc 14: Đọc số hằng tuần, quyết định series, đo cuối chặng

Người dùng khởi động bằng cách mở phiên và nói "đọc số tuần này". Mỗi phiên xin phép đọc Studio một lần.

- [ ] **Bước 1 (mỗi thứ Hai).** Với mỗi tập vừa đủ 7 ngày: ghi lượt xem, lượt hiển thị, tỉ lệ nhấp (cả tổng và riêng nguồn video đề xuất), thời lượng xem trung bình vào bảng Hiệu suất của `tap.md`. Đếm hàng chờ duyệt (Việc 12 bước 5). Báo người dùng ba dòng: tập nào lên, tập nào không, tuần này cần duyệt gì.
- [ ] **Bước 2 (7 ngày sau lần đổi ở Việc 6).** Đọc ld003 và ld002. Chưa đủ 3.000 lượt hiển thị kể từ lúc đổi thì ghi số hiện có và hẹn lại, tối đa tới ngày thứ 14. Đủ thì so tỉ lệ nhấp trước và sau trong cùng nguồn, đối chiếu bảng ngưỡng, ghi kết luận vào `tap.md` của ld003 và một dòng vào Nhật ký của `edit-yeu-cau.md` (số liệu kèm ngày quan sát, ghi rõ đây là so trước với sau trên một video). Nhánh "Thử nghiệm và so sánh": ghi nguyên kết quả của YouTube, hỏi người dùng đặt bìa thắng và đổi tiêu đề, rồi tính lại mốc 7 ngày từ lúc đổi tiêu đề. Kết quả dưới 1,3%: hỏi người dùng có đổi bìa cũ trở lại không.
- [ ] **Bước 3 (7 ngày sau khi pa003 công khai).** So lượt xem 7 ngày của pa002 và pa003 với pa001, kèm tỉ lệ nhấp và giữ chân. Theo `references/truyen.md` mục 6: tập mới nhất dưới khoảng 40% tập 1 thì đề nghị dừng series và xen truyện lẻ; từ mức đó trở lên thì đề nghị dựng tiếp tới tập 6. Ghi số và đề nghị vào `stories/pha-an/series-tieng-go-nua-dem.md`. **Người dùng quyết.**
- [ ] **Bước 4 (cuối chặng, khoảng 20/01/2027).** Chạy lại script đo của chặng 0 theo mục "Cách đo lại" trong `/Users/haopv/Documents/research/chang-0/bao-cao.md`, ghi thêm kết quả vào báo cáo đó. Đối chiếu mục 9 của bản thiết kế ("Xong chặng 1 khi nào") từng dòng, báo người dùng dòng nào đạt, dòng nào chưa, và đề nghị có chuyển sang chặng 2 không.

## Việc để lại sau chặng này

- Lệnh `status` chưa biết tập nào đã đăng, và báo "bước 1" cho tập chỉ thiếu điểm chấm.
- Tranh bìa của ld001, ld002, ld008 còn theo lối cũ (Việc 5 bước 4).
- Chép bước soát sang quyt-nho-audio: ba file `scripts/lib/soat.mjs`, `scripts/soat-kich-ban.mjs`, `references/soat-truoc-giong.md`, và viết lại `channel/soat.json` cùng phần "của kênh" trong bản giao việc. Thuộc chặng 3.
