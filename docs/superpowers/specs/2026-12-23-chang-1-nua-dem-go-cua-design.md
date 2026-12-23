# Chặng 1: cải thiện kênh Nửa Đêm Gõ Cửa (bản thiết kế)

Ngày lập: 2026-12-23. Trạng thái: người dùng đã duyệt ngày 2026-12-23, cùng plan thi công; thi công bằng trợ lý phụ trên nhánh `chang-1-nua-dem-go-cua`.

Thuộc lộ trình ba dự án: `/Users/haopv/Documents/research/docs/superpowers/specs/2026-12-23-lo-trinh-cai-thien-3-du-an-design.md`. Số liệu nền: `/Users/haopv/Documents/research/chang-0/bao-cao.md`.

Trong tài liệu này, chỗ nào ghi "(quyết định của tôi)" là điều người viết tự chọn, bạn chưa nói ra; bạn sửa được.

## 1. Ý định và lý do

Kênh là nguồn thu nhập phụ lâu dài, bạn có 2 đến 3 giờ mỗi ngày. Chặng 1 nhằm hai kết quả: video được bấm vào nhiều hơn, và kênh ra tập đều mà không ngốn thời gian duyệt của bạn vào những lỗi máy bắt được.

Số liệu YouTube Studio, kỳ 28 ngày tính đến 21/12/2026, cho video dài duy nhất của kênh (ld003):

| Lượt hiển thị | Tỉ lệ nhấp | Lượt xem | Thời lượng xem trung bình | Nguồn lớn nhất |
|---|---|---|---|---|
| 35.900 | 1,3% | 927 | 11 phút 54 giây trên 48 phút | Video đề xuất, 70,8% |

Cách đọc: YouTube đã đưa video tới người xem, nhưng rất ít người bấm. Vì vậy tiêu đề và bìa đi trước mọi việc khác. Đây là cách đọc từ một video, chưa được chứng minh; phép thử ở mục 5 là để kiểm nó.

## 2. Hiện trạng đã kiểm (2026-12-23)

**Bìa và tiêu đề**

- `references/dang-bai.md` mục 2 tả bìa có nhãn thể loại (`thumbTag`). `references/edit-yeu-cau.md` mục Ảnh bìa ghi "không có nhãn thể loại" và có nút SUBSCRIBE. Mã vẽ bìa `src/Thumbnail.tsx` làm theo file sau: vẽ nút SUBSCRIBE, không vẽ nhãn. Trường `thumbTag` có trong `src/types.ts`, `stories/genres.json` và `scripts/new-episode.mjs` nhưng không được dùng.
- Bìa ld003 đã đăng: tên truyện, tên kênh, nút SUBSCRIBE, một em bé hoạt hình mặt tròn đang toát mồ hôi. Bảy bìa kênh cùng ngách tôi xem lại đều có dòng "Truyện audio", tên truyện rất to, tranh theo lối người lớn, và không có nút đăng ký.
- Tiêu đề của kênh đặt thể loại ở cuối: `ĐỪNG MỞ CỬA BẰNG TAY TRÁI: cửa kho nhà tôi mở tay trái thì ra quán phở năm ghế | Truyện linh dị`. Sáu kênh cùng ngách đều đặt thể loại ở đầu, trong ngoặc vuông, rồi tới tên truyện ngắn: `[Truyện Linh Dị] ĐẠO SĨ GIẢ, ĐẠI SƯ THẬT`.
- `edit-yeu-cau.md` đang ghi "một bìa mỗi tập, không A/B test".

**Kho truyện** (đối chiếu `node scripts/status.mjs` với `tap.md` từng tập; lệnh `status` không biết tập nào đã đăng và báo "bước 1" cho tập chỉ thiếu điểm chấm)

| Nhóm | Thực tế |
|---|---|
| ld003 | Đã đăng 19/12. Mô tả trên YouTube vẫn là bản mặc định của kênh, chưa phải bản trong `dang-bai.md` |
| ld002 | Hẹn giờ công khai 19:00 ngày 23/12 |
| ld001 | Tiêu đề, mô tả đã duyệt, chờ bạn tải lên. `status` báo 7 trên 9 chương có giọng mới nhất và thiếu file video cả tập: cần kiểm trước khi đăng |
| ld008 | Đã render cả tập (29 phút 60), đã commit. Thiếu mốc chương, lời chuyển phần và bản TikTok, `dang-bai.md` |
| pa001 đến pa010 | Đủ kịch bản, đã qua hai vòng đọc độc lập và sửa 13 lỗi ngày 22/12. **Cả mười đang chờ bạn duyệt.** pa001 đã có mã dựng cảnh |
| ld004 đến ld007, hm001, hm002, hm004 đến hm006 | Mới có dàn ý, chưa duyệt, chưa viết chương |
| hm003 | Dàn ý và một chương |

Với sức duyệt 2 đến 3 kịch bản mỗi tuần, riêng mười tập phá án đã là ba đến bốn tuần duyệt. Hàng chờ duyệt đang đầy; chỗ thiếu là truyện lẻ `hm` và `ld` để xen giữa series.

## 3. Mục tiêu, ngoài phạm vi, điều phải tránh

**Mục tiêu**

1. Có chuẩn bìa và chuẩn tiêu đề mới, đã thử trên video thật, có số trước và sau.
2. Hai file quy định và mã vẽ bìa nói cùng một điều.
3. Mỗi kịch bản qua một bước soát trước khi bạn đọc và trước khi gen giọng; kết quả ghi thành file cạnh `tap.md`.
4. Kênh ra hai tập mỗi tuần, bạn biết trước mỗi tập cần mình làm gì.
5. Sau ba tập đầu của series "Tiếng Gõ Nửa Đêm" có số liệu để quyết dựng tiếp hay dừng.

**Ngoài phạm vi**

- Đổi nét vẽ của phần hoạt hình trong video. Chỉ bìa thay đổi.
- TikTok. Bạn chốt ngày 2026-12-23: chặng này chỉ làm YouTube. Không render, không đăng, không đo các phần TikTok; mã và quy định về TikTok giữ nguyên để dùng lại sau.
- Gộp mã dùng chung của hai repo truyện thành một gói. Bước soát chỉ cần chép sang được.
- Sửa lệnh `status` để nó biết tập đã đăng. Đáng làm, nhưng không cản việc ra tập; ghi lại làm việc tiếp theo.

**Điều phải tránh**

- Viết thêm kịch bản khi hàng chờ duyệt còn đầy.
- Gen giọng cho kịch bản chưa soát.
- Đổi tiêu đề, bìa, mô tả trên YouTube mà chưa hỏi bạn từng lần.
- Biến chuẩn mới thành khuôn cứng làm các tập giống nhau. Mục "Truyện hay là chính" của `SKILL.md` vẫn thắng: chuẩn ở đây là về bao bì và về lỗi, không về cách kể.
- Kết luận từ số liệu quá mỏng. Mọi mốc đọc ở dưới đều kèm điều kiện tối thiểu về số lượt hiển thị.

## 4. Ràng buộc

- Mọi việc tác động ra ngoài (đăng, đổi tiêu đề, bìa, mô tả, lên lịch) hỏi bạn trước, từng lần.
- Sửa chuẩn hình, bìa: sửa `references/edit-yeu-cau.md` trước, rồi `dang-bai.md`, rồi mới sửa mã (`SKILL.md` mục Quy tắc).
- Không ghi tên kênh khác trong `references/`; chỉ mô tả đặc điểm. Tên kênh chỉ nằm ở `research/`.
- Đo số liệu công khai bằng `yt-dlp` với `--ignore-config`, không truyền `lang=vi`. Không dùng TubeLab.
- Số trong YouTube Studio chỉ đọc được khi bạn đã đăng nhập trong trình duyệt và cho phép tôi đọc.

## 5. Tiêu đề và bìa

### 5.1 Các hướng đã cân nhắc về cách thử

| Hướng | Nội dung | Được gì | Mất gì |
|---|---|---|---|
| **1. Sửa trên video đã đăng** (bạn chọn ngày 2026-12-23) | Đổi bìa và tiêu đề của ld003 và ld002, đọc tỉ lệ nhấp trước và sau | Tín hiệu nhanh nhất, dùng đúng video đang được hiển thị | So trước với sau trên một video thì nhiễu: lượt hiển thị tự giảm khi video cũ đi |
| 2. Chỉ áp dụng từ tập sau | Giữ nguyên hai video, chuẩn mới từ ld008 | Không đụng video đang chạy | So hai truyện khác nhau, không tách được bìa với truyện; chậm một đến hai tuần |
| 3. Tính năng "Thử nghiệm và so sánh" của YouTube | YouTube chia người xem cho hai, ba bìa | Sạch nhất | Chưa biết kênh 5 đăng ký có được dùng không; chọn bìa thắng theo thời lượng xem, không theo tỉ lệ nhấp |

Hướng 3 được dùng bên trong hướng 1 nếu Studio có nút đó cho ld003 (quyết định của tôi). Khi ấy ld003 đi theo nhánh riêng:

- Đem thử ba bìa: bìa cũ và hai mẫu mới bạn thích nhất. **Chưa đổi tiêu đề** của ld003 cho tới khi phép thử kết thúc, để kết quả chỉ nói về bìa.
- Kết quả là kết luận của YouTube (phần thời lượng xem mỗi bìa giành được), ghi nguyên vào `tap.md`. Bảng ngưỡng tỉ lệ nhấp ở mục 5.4 không dùng cho ld003 trong nhánh này.
- Phép thử xong thì đặt bìa thắng, rồi mới đổi tiêu đề và đọc tiếp theo mục 5.4.
- ld002 vẫn đổi theo cách trước và sau.

### 5.2 Chuẩn bìa mới

Giữ: nét vẽ bằng code, nền tối hai ánh màu theo thể loại, tên truyện trắng to có cụm tô màu nhấn, logo và tên kênh nhỏ ở góc trái trên, vật trung tâm dạng bóng tối.

Đổi:

1. **Bỏ nút SUBSCRIBE.** Người chưa bấm vào video thì chưa có gì để đăng ký; chỗ đó dành cho thông tin giúp họ quyết định bấm.
2. **Thêm nhãn thể loại**, là một thẻ nền màu đặc đặt ngay trên tên truyện: `ld` "TRUYỆN AUDIO LINH DỊ", `hm` "TRUYỆN AUDIO HUYỀN MÔN", `pa` "TRUYỆN AUDIO PHÁ ÁN". Lấy từ `thumbTag` trong `stories/genres.json`, tập nào cần thì ghi đè trong `episode.json`. Tập thuộc series có thêm tên series và số tập cạnh nhãn.
3. **Phần tranh nghiêng về thứ đáng sợ.** Thứ ma quái hoặc vật trung tâm chiếm diện tích ít nhất bằng nhân vật chính. Trên bìa, nhân vật không dùng các nét làm dễ thương: má hồng, giọt mồ hôi, miệng gợn sóng; nỗi sợ thể hiện bằng mắt, bóng đổ và ánh sáng. Đây là giả thuyết về lý do người lướt qua không bấm (bìa trông như phim thiếu nhi), chưa có số chứng minh.

Chuẩn này là khung; cụ thể trông ra sao do bạn chọn trên ảnh thật. Việc thi công đầu tiên là vẽ **ba mẫu bìa cho ld003** để bạn chọn:

- Mẫu A: chỉ thay nút SUBSCRIBE bằng nhãn thể loại, tranh giữ nguyên.
- Mẫu B: nhãn thể loại, tranh vẽ lại theo điểm 3.
- Mẫu C: như B, tên truyện to hơn và chiếm rộng hơn, tên kênh thu nhỏ.

Mỗi mẫu xuất thêm bản thu nhỏ 160 px ngang, đặt cạnh các bìa kênh cùng ngách đã tải về ở chặng 0 (các file `.jpg` trong `/Users/haopv/Documents/research/chang-0/data/2026-12-23/chi-tiet/<kênh>/`), để nhìn đúng như người lướt thấy. Ảnh ghép này chỉ để bạn xem, không đưa vào repo. Mẫu bạn chọn trở thành chuẩn; nếu Studio cho chia thử thì đưa hai mẫu bạn thích nhất vào thử.

### 5.3 Chuẩn tiêu đề mới

Khuôn (quyết định của tôi, chờ bạn duyệt cùng tiêu đề cụ thể của ld003):

- Truyện lẻ: `[<Thể loại>] <TÊN TRUYỆN>: <câu móc ngắn>`
- Series, từ tập 2: `[<Thể loại>] <TÊN TRUYỆN>: <câu móc ngắn> | <Tên Series> <n>`

Nhãn trong ngoặc vuông phải ngắn: `ld` "Truyện linh dị", `hm` "Truyện huyền môn", `pa` "Truyện phá án" (bỏ chữ "tâm linh" của nhãn hiện tại, vì nhãn dài chiếm gần nửa phần tiêu đề còn hiện ra). Đích là 90 ký tự, giới hạn cứng vẫn là 100 như chuẩn cũ. Khi tập series vượt 100 ký tự thì bỏ đuôi tên series khỏi tiêu đề; tên series và số tập đã có trên bìa và trong danh sách phát. Caption TikTok đổi theo cùng khuôn, vì quy tắc đồng bộ ngày 2026-12-08 vẫn giữ.

Ví dụ: `[Truyện linh dị] ĐỪNG MỞ CỬA BẰNG TAY TRÁI: mở tay trái là ra quán phở của người đã khuất`.

- Thể loại lên đầu, vì ở cột video đề xuất tiêu đề bị cắt sau khoảng 50 ký tự, và đây là nơi 70,8% lượt xem của kênh đi qua. Đặt ở cuối thì người lướt không thấy.
- Câu móc tối đa khoảng 45 ký tự, cả tiêu đề tối đa 90 ký tự. Câu móc vẫn giữ vì đó là điểm kênh khác các kênh chỉ ghi tên truyện.
- **Tập phá án**: tên truyện hoặc câu móc phải nói ra nghề hay năng lực lạ của nhân vật (Khương Dực nghe được âm thanh cuối cùng của người đã khuất). Các tiêu đề dự kiến của pa001 đến pa010 chưa làm điều này và sẽ được đề xuất lại, bạn duyệt từng cái khi duyệt kịch bản.
- Các quy tắc cũ còn giữ: tên truyện in hoa trùng chữ bìa, ưu tiên nghịch lý hoặc đảo vai, chữ trong tiêu đề phải có thật ở chương 1 và 2, không ghi tên kênh.

### 5.4 Cách thử và mốc đọc

Trước khi đổi bất cứ thứ gì, đọc và ghi lại trong `tap.md` của ld003 và ld002 (chỉ đọc, cần bạn cho phép đọc Studio):

- Lượt hiển thị và tỉ lệ nhấp theo ngày, tách theo nguồn (video đề xuất, trang chủ, tìm kiếm).
- **Video nào đang đề xuất ld003** (Studio, mục nguồn lưu lượng, "Video đề xuất"). Nếu phần lớn là phim thiếu nhi thì vấn đề không chỉ ở bìa: khi đó bìa mới càng phải nói rõ đây là truyện người lớn, và phải xem lại cả cài đặt "không dành cho trẻ em", danh mục, thẻ.
- Biểu đồ giữ chân của ld003 trong 30 giây đầu và 5 phút đầu.
- Studio có nút "Thử nghiệm và so sánh" cho ld003 hay không.

Rồi đổi, sau khi bạn đồng ý từng video:

| Video | Đổi gì | Số nền để so |
|---|---|---|
| ld003 | Bìa và tiêu đề cùng lúc; dán mô tả đã soạn trong `dang-bai.md` | Chính nó: 1,3% trong kỳ 28 ngày, và số theo ngày của 7 ngày trước khi đổi |
| ld002 | Bìa và tiêu đề cùng lúc, ngay khi mẫu bìa được duyệt | Một, hai ngày đầu dưới bìa cũ (công khai từ 23/12): số nền mỏng |

**ld003 là phép thử chính.** Với ld002, việc đổi chủ yếu là đưa video về chuẩn mới sớm, vì những ngày đầu của một video là lúc nó được hiển thị nhiều nhất; không hoãn đổi ld002 để lấy số nền (quyết định của tôi). Nếu hai video cho kết quả ngược nhau thì theo ld003, vì nó có nhiều lượt hiển thị hơn. Nếu sau 14 ngày vẫn chưa đủ 3.000 lượt hiển thị thì ghi "không đủ số để kết luận", giữ chuẩn mới và chờ số của các tập kế tiếp.

Đổi cả bìa lẫn tiêu đề cùng lúc vì mục đích là nâng tỉ lệ nhấp, không phải tách xem phần nào đóng góp bao nhiêu; tách riêng thì mỗi phép thử mất thêm một tuần trên một video đang cũ dần (quyết định của tôi).

**Mốc đọc**: 7 ngày sau khi đổi, và chỉ đọc khi video đã có ít nhất 3.000 lượt hiển thị kể từ lúc đổi; chưa đủ thì chờ tới đủ, tối đa 14 ngày. So tỉ lệ nhấp **trong cùng một nguồn** (video đề xuất với video đề xuất), vì tỉ lệ các nguồn thay đổi theo thời gian.

**Đọc kết quả** (ngưỡng là quyết định của tôi, để tham khảo, không phải luật):

| Tỉ lệ nhấp sau khi đổi | Việc làm |
|---|---|
| Từ 2,5% trở lên | Giữ. Chuẩn mới áp dụng cho mọi tập |
| Từ 1,3% đến dưới 2,5% | Chưa rõ. Vẫn dùng chuẩn mới cho tập sau, và thử mẫu bìa còn lại trên ld003 |
| Dưới 1,3% | Xem lại giả thuyết. Hỏi bạn có đổi bìa cũ trở lại không |

Từ tập thứ ba trở đi, mỗi tập mới đăng theo chuẩn mới cũng là một điểm dữ liệu: ghi lượt hiển thị, tỉ lệ nhấp, giữ chân sau 7 ngày vào bảng Hiệu suất trong `tap.md`.

### 5.5 File phải sửa

Theo thứ tự: `references/edit-yeu-cau.md` (mục Ảnh bìa và Nhật ký; bỏ câu "không A/B test", thay bằng quy tắc thử ở trên), `references/dang-bai.md` (mục 1, 2, 7, 8), `stories/genres.json` (`thumbTag`, thêm khuôn nhãn tiêu đề), `src/Thumbnail.tsx` và `src/tap/bia-code.tsx`, phần kiểm tiêu đề trong `scripts/status.mjs` (hiện bắt tiêu đề phải kết thúc bằng thể loại), `references/kich-ban-hang-loat.md` nếu có nhắc khuôn tiêu đề. Bìa phần TikTok dùng chung thành phần với bìa YouTube nên phải xuất lại và xem bằng mắt.

Tiêu đề trong `dang-bai.md` của các tập chưa đăng (ld001, ld004 đến ld008, hm001 đến hm006) được viết lại theo khuôn mới khi tới lượt tập đó, không sửa hàng loạt trước.

## 6. Kho truyện

### 6.1 Thứ tự ra tập

Nguyên tắc: tập nào không cần bạn duyệt kịch bản nữa thì ra trước; series ra ba tập rồi dừng đọc số; có truyện `hm` sớm để sau khoảng mười tập so được ba thể loại (`dang-bai.md` mục 8).

| Tuần (ước lượng) | Tập đăng | Việc cần trước khi đăng |
|---|---|---|
| 1 (24/12 đến 30/12) | ld008, ld001 | ld008: mốc chương, `dang-bai.md`, bìa theo chuẩn mới. ld001: kiểm hai chương thiếu giọng mới và file video, bìa theo chuẩn mới |
| 2 | pa001, pa002 | Bạn duyệt kịch bản ở tuần 1; gen giọng; dựng (pa001 đã có mã dựng) |
| 3 | pa003, hm003 | Bạn duyệt ở tuần 2. hm003 được viết và soát trong tuần 1 và 2 |
| 4 | một truyện `ld` mới (ld004), và một tập tùy kết quả series | Đọc số ba tập phá án rồi quyết: dựng pa004 hay ra thêm truyện lẻ |

Mỗi tập cần dựng cảnh bằng code, đây là phần nặng nhất về máy và về thời gian chờ render. Nếu một tuần không kịp hai tập thì ra một, không rút ngắn bước soát hay bước bạn xem (quyết định của tôi).

### 6.2 Thứ tự bạn duyệt kịch bản

Mỗi tuần ba kịch bản, đã qua bước soát ở mục 7 trước khi tới tay bạn.

| Tuần | Bạn duyệt |
|---|---|
| 1 | pa001, pa002, pa003 |
| 2 | hm003, ld004, pa004 |
| 3 | hai truyện lẻ kế tiếp, pa005 |
| 4 trở đi | Tùy quyết định về series ở mục 6.3 |

### 6.3 Series "Tiếng Gõ Nửa Đêm"

- Đăng pa001, pa002, pa003. **Không dựng cảnh pa004 trở đi** trước khi đọc số.
- Mốc đọc: 7 ngày sau khi pa003 công khai. So lượt xem 7 ngày của pa002 và pa003 với pa001, cùng tỉ lệ nhấp và giữ chân.
- Quy tắc sẵn có ở `references/truyen.md` mục 6: tập mới nhất dưới khoảng 40% tập 1 thì dừng series, xen truyện lẻ. Trên mức đó thì dựng tiếp tới điểm dừng sau tập 6.
- Việc bạn duyệt kịch bản pa004 và pa005 trong lúc chờ không lãng phí nhiều: nếu series dừng, hai kịch bản ấy vẫn nằm trong kho. Nhưng không duyệt quá pa005 trước khi có số (quyết định của tôi).

### 6.4 Cỡ lô viết mới

- Hàng "đã soát, chờ bạn duyệt" giữ ở mức 3 đến 6 kịch bản. Chỉ viết thêm khi hàng này sắp xuống dưới 3.
- Mỗi lô viết **hai truyện**, mỗi truyện một trợ lý phụ, theo `references/kich-ban-hang-loat.md`. Hai truyện trong một lô khác thể loại hoặc khác kiểu mở.
- Lô đầu: hm003 và ld004. hm003 đi trước vì tên kiểu "đạo sĩ giả, đại sư thật" là kiểu tên đứng đầu ở một kênh cùng ngách cỡ nhỏ; đây là lý do về tiêu đề, còn truyện có hay không thì bạn quyết khi duyệt.
- Chín tập phá án còn lại không tính vào hàng này cho tới khi có quyết định về series.

## 7. Bước soát trước giọng đọc

### 7.1 Các hướng đã cân nhắc

| Hướng | Nội dung | Được gì | Mất gì |
|---|---|---|---|
| A. Chỉ dùng script | Mở rộng `soat-doc.mjs`: so tên, so số, tìm từ nhạy cảm | Rẻ, chạy tức thì, kết quả lặp lại được | Không hiểu tình tiết: không thấy "bà biết con đã về mà nói chưa về" |
| B. Chỉ dùng trợ lý đọc | Một trợ lý phụ đọc trọn kịch bản, như đợt rà soát 22/12 | Bắt được mâu thuẫn tình tiết | Hay bỏ sót lỗi máy móc, mỗi lần báo một kiểu, khó chặn lệnh gen giọng |
| **C. Hai lớp** (chọn, quyết định của tôi) | Script lo phần đếm được; trợ lý đọc lo phần phải hiểu, có sẵn bảng số liệu của script trong tay | Mỗi lớp làm đúng việc nó giỏi; kết quả có khuôn cố định | Phải giữ hai thứ: một script và một bản giao việc |

### 7.2 Hai lớp

**Lớp máy**: lệnh `node scripts/soat-kich-ban.mjs <mã>`. Không sửa kịch bản. Nó lập bảng:

- Tên riêng: tên có trong kịch bản mà không có trong bảng tên của `outline.md`; tên chỉ xuất hiện một, hai lần; hai tên gần giống nhau (phần này lấy từ `soat-doc.mjs`).
- Con số: mọi cụm số bằng chữ đi với đơn vị (tuổi, năm, ngày, người, nhát, tiếng, tiền), xếp theo đơn vị và theo chương, để thấy ngay "bảy nhát" ở chương 1 mà "sáu nhát" ở chương 8. Script chỉ liệt kê, không phán.
- Từ và motif rủi ro: đếm theo chương các từ trong danh sách của kênh (mục "Từ nhạy cảm" ở `van-phong.md`, giới hạn nội dung ở `truyen.md` mục 3).
- Tiêu đề với chương 1 và 2: các từ chính của tên truyện và câu móc có xuất hiện trong hai chương đầu không; in 150 chữ mở đầu chương 1 để đọc cạnh tiêu đề.

**Lớp đọc**: một trợ lý phụ nhận bản giao việc cố định `references/soat-truoc-giong.md`, đọc trọn kịch bản, `outline.md`, bảng của lớp máy, và với tập series thì đọc thêm file luật của series. Nó trả về danh sách phát hiện theo đúng khuôn:

| Trường | Nội dung |
|---|---|
| Mức | Cao (người nghe sẽ thấy sai, hoặc dễ bị hạn chế phân phối, hoặc tiêu đề hứa điều truyện không có) hay Vừa (nên sửa, không sửa vẫn đăng được) |
| Loại | Mâu thuẫn tình tiết; tên, con số, ngày giờ lệch; ai biết gì lúc nào; motif rủi ro; văn án với tiêu đề; khác |
| Chỗ | Chương và dòng, kèm câu gốc chép nguyên văn |
| Vấn đề | Một, hai câu |
| Cách sửa đề nghị | Cụ thể tới câu chữ khi được |

Phiên điều phối **đọc lại đoạn gốc của mọi mục Cao** rồi mới ghi nhận; mục nào kịch bản đã tự giải thích thì bỏ. Đây là cách đợt rà soát 22/12 đã làm và nó loại được các báo động giả.

Bước này không chấm truyện hay hay dở và không bắt truyện theo khuôn. Nó chỉ tìm chỗ sai.

**Ngưỡng cho motif rủi ro** (quyết định của tôi, dựa trên giới hạn nội dung ở `truyen.md` mục 3). Truyện có án mạng, có người khuất không phải là lỗi; truyện phá án vốn xoay quanh điều đó.

- Mức Cao: tả chi tiết quá một, hai câu về máu me, tra tấn, trẻ nhỏ bị hại, tự hại; chỉ cách làm một nghi lễ hay một cách ra tay mà người nghe làm theo được; nói truyện hư cấu là có thật; từ nhạy cảm nằm ngay trong tiêu đề, chữ bìa hoặc 150 chữ mở đầu.
- Mức Vừa: từ trong bảng nói tránh của `van-phong.md` xuất hiện ở thân truyện mà chưa nói tránh.

### 7.3 Kết quả: file `soat.md`

Đặt cạnh `tap.md` trong thư mục tập. Gồm: ngày soát; dấu vân tay của các file kịch bản lúc soát (để biết kịch bản đã đổi sau khi soát hay chưa); bảng các mục Cao và Vừa, mỗi mục có trạng thái "mở", "đã sửa" hoặc "bỏ qua" kèm lý do.

Ai sửa:

- Lỗi sửa bằng tối đa một câu và không đổi việc ai làm gì (tên lệch, số lệch, một câu giải thích còn thiếu, một từ cần nói tránh): trợ lý sửa thẳng vào kịch bản, ghi "đã sửa" kèm câu trước và câu sau.
- Lỗi phải thêm, bỏ cảnh hoặc đổi tình tiết: để "mở", nêu hai cách sửa, bạn chọn khi duyệt.

Khi duyệt một kịch bản, bạn đọc `soat.md` trước rồi mới đọc truyện.

### 7.4 Chặn ở lệnh gen giọng

`gen-voice.mjs` từ chối chạy khi tập chưa có `soat.md`, khi kịch bản đã đổi sau lần soát, hoặc khi còn mục Cao ở trạng thái "mở".

Kịch bản gần như luôn đổi sau lần soát đầu (trợ lý sửa lỗi nhỏ, bạn sửa khi duyệt), nên cách gỡ trạng thái "đã đổi" phải nhẹ (quyết định của tôi): các sửa của chính bước soát được tính là thuộc lần soát đó, dấu vân tay lấy sau khi sửa xong. Khi kịch bản đổi về sau, chạy lại lớp máy cho cả tập (vài giây) và lớp đọc chỉ cho những chương có thay đổi, kèm phần chữ đã đổi; kết quả ghi nối vào `soat.md` và cập nhật dấu vân tay. Có một cờ để bỏ qua một lần khi bạn chủ động muốn thế. `status.mjs` hiện tình trạng soát ở dòng bước 4. Hai tập đã có giọng (ld008, ld001) không bị chặn ngược; nếu ld001 phải gen lại chương mà chữ không đổi thì vẫn được miễn.

Lưu ý: tài khoản giọng đọc còn nhiều credit, nên việc chặn ở đây không nhằm tiết kiệm tiền mà nhằm không phải gen lại, dựng lại mốc câu và render lại vì một lỗi chữ.

### 7.5 Dùng lại ở quyt-nho-audio

Hai repo có `soat-doc.mjs` gần như giống hệt và cùng `scripts/lib/paths.mjs`. Thiết kế để chép sang được, không dựng gói chung:

- Phần lõi nằm trong một file, `scripts/lib/soat.mjs`, không nhắc tới linh dị hay tên kênh.
- Mọi thứ riêng của kênh nằm trong một file cấu hình, `channel/soat.json`: danh sách từ và motif rủi ro, đơn vị đếm, các loại lỗi riêng. Bên quyt-nho-audio sẽ là các motif của đợt review 20 tập (tự hại, cưỡng ép, trẻ nhỏ bị hại, văn án hứa trả thù trong khi truyện ngọt).
- Bản giao việc `soat-truoc-giong.md` chia hai phần: phần chung và phần của kênh.

Chặng 3 chỉ cần chép ba file và viết lại file cấu hình.

### 7.6 Kiểm bước soát có chạy đúng không

Lấy một kịch bản đã duyệt, chép ra thư mục tạm, cài vào năm lỗi biết trước (một tên lệch, một con số lệch, một mâu thuẫn "ai biết gì", một cảnh tả quá tay, một tiêu đề hứa sai), rồi chạy cả hai lớp. Đạt khi bắt được ít nhất bốn trên năm và không có quá hai mục Cao là báo động giả. Chạy thêm trên pa001 đến pa003 thật trước khi đưa bạn duyệt.

## 8. Nhịp ra tập

**Hai tập mỗi tuần**, đăng thứ Tư và thứ Bảy (bạn chốt ngày 2026-12-23). Giờ đăng 19:00 là quyết định của tôi, lấy theo khung giờ bạn đã dùng cho ld002 và ld003; bạn đổi được. Giọng đọc không giới hạn nên nhịp do sức duyệt và thời gian dựng quyết định.

Mỗi tập cần tay bạn ở bốn chỗ:

| # | Việc của bạn | Khi nào | Ước lượng |
|---|---|---|---|
| 1 | Đọc `soat.md`, duyệt kịch bản, tiêu đề, tên | Trước khi gen giọng | 45 đến 60 phút |
| 2 | Nghe chương 1 đã gen | Sau khi gen chương 1 | 5 phút |
| 3 | Xem chương 1 đã dựng và bìa | Trước khi dựng tiếp | 10 phút |
| 4 | Tải file video lên YouTube, cho ngày giờ, đồng ý cho cài đặt và lên lịch | Khi tập render xong | 10 phút |

Mọi việc khác do Claude làm: soát, sửa lỗi nhỏ, gen giọng, mốc câu, dựng cảnh, render, viết `dang-bai.md`, cài đặt trong Studio sau khi bạn đồng ý.

Việc đọc số do bạn khởi động: bạn mở phiên làm việc và nói "đọc số tuần này"; không dựng tác vụ hẹn giờ, vì đọc Studio cần bạn đang đăng nhập và mỗi phiên tôi xin phép đọc một lần (quyết định của tôi).

Mỗi thứ Hai: ghi số 7 ngày của các tập vừa đủ tuổi vào `tap.md`, và báo bạn ba dòng: tập nào lên, tập nào không, tuần này bạn cần duyệt gì.

Cuối chặng (khoảng bốn tuần): chạy lại script đo của chặng 0, ghi thêm vào báo cáo, xem lại lộ trình.

## 9. Xong chặng 1 khi nào

- Hai file quy định và mã vẽ bìa khớp nhau; chuẩn bìa và tiêu đề mới đã có số trước và sau trên ld003.
- Bước soát chạy được, đã qua phép kiểm ở mục 7.6, `gen-voice` chặn đúng.
- Ít nhất sáu video dài công khai (hiện có hai), mỗi video có dòng số 7 ngày trong `tap.md`.
- Có quyết định về series sau pa003.
- Hàng chờ duyệt có 3 đến 6 kịch bản đã soát.

Đích về số, để biết hướng chứ không phải cam kết: tỉ lệ nhấp của các tập theo chuẩn mới từ 2,5% trở lên.

## 10. Phần để người thi công tự quyết

- Vị trí, cỡ, màu chính xác của nhãn thể loại, miễn là đọc được ở bản thu nhỏ 160 px.
- Cách script nhận ra cụm số và tên; định dạng dấu vân tay kịch bản.
- Tên cờ bỏ qua của `gen-voice`.
- Chia việc cho trợ lý phụ khi viết và khi dựng, theo mục 7 của bản lộ trình.

## 11. Điểm còn bỏ ngỏ

1. **ld003 đang được đề xuất cạnh những video nào?** Chưa đọc được. Câu trả lời có thể đổi trọng tâm của mục 5 (đọc ở bước đầu của plan).
2. **Kênh có nút "Thử nghiệm và so sánh" không?** Xem trong Studio.
3. **ld001** có phải gen lại hai chương và render lại cả tập trước khi đăng không? Kiểm ở bước đầu của plan.
4. ~~TikTok.~~ Đã có (2026-12-23): chỉ YouTube.
5. ~~Ngày đăng cố định.~~ Đã có (2026-12-23): thứ Tư và thứ Bảy.
6. **Giọng của series phá án**: ô Giọng trong `tap.md` của pa001 còn trống, dù đã có thư mục nghe thử `out/nghe-thu-pa001`. Bạn đang nghiên cứu (2026-12-23). Giữ một giọng cho cả series. Nếu tới đầu tuần 2 chưa chốt thì các tập phá án lùi lại, và chỗ của chúng trong lịch do truyện lẻ `ld` và `hm` đã duyệt lấp vào (quyết định của tôi).
