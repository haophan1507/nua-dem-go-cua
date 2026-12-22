# Kho truyện và các tập

AI đọc file này để hiểu "truyện số N" và "tập X" là gì. Cách làm một tập: `SKILL.md`, mục "Làm một tập".

## Quy ước tên

**Một truyện = một tập, dùng chung một mã và một slug.** Mã = **2 chữ thể loại + số thứ tự trong thể loại** (`ld001`). Truyện và tập đều nằm trong thư mục thể loại.

| Thứ | Đường dẫn | Ví dụ |
|---|---|---|
| Truyện nguồn | `stories/<thể-loại>/<mã>-slug.md` | `stories/linh-di/ld001-nua-chiec-kieu-hoa.md` |
| Tập | `episodes/<thể-loại>/<mã>-slug/` (cùng tên file truyện, bỏ `.md`) | `episodes/linh-di/ld001-nua-chiec-kieu-hoa/` |
| Lệnh | truyền mã ngắn, script tự tìm thư mục | `node scripts/build-audio.mjs ld001` |

**Ba thể loại** (nguồn duy nhất: `stories/genres.json`; thêm thể loại thì thêm một dòng ở đó và tạo thư mục cùng tên trong `stories/` và `episodes/`):

| Mã | Thư mục | Thể loại | Gồm các motif |
|---|---|---|---|
| `ld` | `linh-di` | Linh dị (giọng nghiêm, rùng rợn) | âm hôn, dưỡng quỷ, mượn mệnh, mượn thọ, tà thuật, làng tế người, nghề tẩm liệm, hàng mã |
| `hm` | `huyen-mon` | Huyền môn hài (thiên sư, đạo sĩ, xem bói, có chất hài) | đạo sĩ tham tiền sợ chết, đạo quán nghèo, sạp xem bói, bắt quỷ làm giàu, gia tộc bắt ma, ma có bằng tiến sĩ, đại lão huyền học vả mặt |
| `pa` | `pha-an` | Phá án tâm linh (pháp y, hình sự) | pháp y nghe người chết, chiêu hồn phá án, đạo sĩ hợp tác cảnh sát, án cũ có điềm, hiện trường phạm luật âm |

Ranh giới: trục chính là điều tra một vụ án thì là `pa`, kể cả khi giọng hài hoặc chỉ pha ít tâm linh. Còn lại: truyện có ma thật, giọng châm biếm, nhân vật chính mạnh, người nghe vừa rợn vừa cười thì là `hm`; nỗi sợ và bí ẩn là chính, cái giá phải trả có thật thì là `ld`. Trinh thám hoàn toàn không có tâm linh nằm ngoài phạm vi (`references/truyen.md` mục 1).

- **Số đếm riêng từng thể loại**, tối thiểu 3 chữ số (`ld001` … `ld999`). Truyện mới = số lớn nhất của thể loại đó + 1; không tái dùng số.
- **Mã không đổi sau khi đặt.** Chỉ chuyển thể loại khi thật sự nhầm (khi đó đổi cả mã và thư mục, sửa `tap.md`).
- **Trạng thái chưa / đang / đã làm** không ghi tay: chạy `node scripts/stories.mjs` (lọc: `--todo`, `--doing`, `--done`, `--genre=ld`).

## Series

Series = nhiều truyện cùng nhân vật chính (cùng thiên sư, cùng tiệm hàng mã), đánh số tập. Quy ước:
- **Mỗi tập của series vẫn là một truyện, một mã, một file** (`hm004`, `hm005`...). Không gom cả series vào một mã.
- File truyện có dòng `Series: <Tên series> #<số>`; `episode.json` của tập có `"series": {"name": "<Tên series>", "no": <số>}` (bìa hiện nhãn đỏ "TÊN SERIES" + ô số xanh).
- Mỗi tập **khép một vụ** trong tập (người nghe vào từ tập này vẫn hiểu); xuyên series chỉ có một sợi chỉ nhỏ (bí mật thân thế, kẻ thù chưa lộ) và câu treo cuối tập.
- Bảng "Series" dưới đây ghi các series đang chạy. Cách quyết khi nào mở series mới: `references/truyen.md` mục 6.

| Series | Thể loại | Nhân vật chính (tên, nghề, nét riêng) | Các tập | Ghi chú |
|---|---|---|---|---|
| Tiếng Gõ Nửa Đêm | `pa` | Khương Dực, cảnh sát hình sự mới vào nghề, nửa đêm nghe được âm thanh cuối cùng của người đã khuất. Sư phụ: Nghiêm Bách, cảnh sát già, cũng nghe được | pa001–pa010 | 10 tập, có điểm dừng sau tập 3 và tập 6 (chốt 2026-12-20). Luật, bí mật xuyên series, bảng 10 tập: `stories/pha-an/series-tieng-go-nua-dem.md`, đọc trước khi lập dàn ý |

## Kho nguyên liệu

Mọi file truyện cùng một cấu trúc: tiêu đề `# <mã>. <tên>`, các dòng Thể loại, Series (nếu có), Nguồn, Dạng lưu, Độ dài, Nhân vật, Điểm chấm, Hook gợi ý, Luật cấm / điềm báo, Cần làm ở bước 2; mục `## Khung truyện` (5 bước + Kết); dưới đường `---` là văn bản truyện (`## Bản dịch sát (tiếng Việt)` với chương là `###`, hoặc `## Nguyên văn (tiếng Trung)`). Phút ước theo bản dịch sát: số chữ / 180 (bản cuối đọc ~266 chữ/phút, xem `references/truyen.md`).

Nguồn và cách lọc: `references/truyen.md` mục 2.

| Mã | Truyện (`stories/`) | Lô | Series | Motif | Điểm | Phút | Lưu ý bước 2 |
|---|---|---|---|---|---|---|---|

## Các tập

Chỉ thêm dòng khi đã chốt giọng hoặc có ghi chú.

| Mã | Giọng | Ghi chú |
|---|---|---|
