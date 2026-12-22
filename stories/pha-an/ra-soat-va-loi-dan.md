# Rà soát mười tập và lời dẫn đầu video (2026-12-22)

Trạng thái: 13 lỗi ở mục 2 **đã sửa vào kịch bản ngày 2026-12-22**. Mục 4 (lời dẫn) **đã duyệt ngày 2026-12-22**, bản dùng để đọc nằm ở `script/loi-dan.tts.txt` của từng tập. Mục 3 (độ cuốn) còn chờ người dùng quyết. Số dòng ở mục 2 là số dòng trước khi sửa.

Cách làm: năm subagent Sonnet đọc trọn mười tập, mỗi người hai tập. Người điều phối đọc lại đoạn gốc của các lỗi nặng, bỏ những lỗi mà kịch bản đã tự giải thích. Mục "chưa kiểm lại" là lời subagent, chưa đối chiếu.

## 1. Điểm từng tập

Điểm do subagent chấm, thang 10, năm người chấm nên có thể lệch tay; chỉ dùng để so tương đối.

| Tập | Cốt truyện | Hấp dẫn | Hợp lý | Cảm xúc |
|---|---|---|---|---|
| 1. Bảy nhát búa | 9 | 8,5 | 8 | 9,5 |
| 2. Người khóc thuê | 8,5 | 8 | 7 | 9,5 |
| 3. Người về dự giỗ mình | 9 | 8 | 7 | 9 |
| 4. Người thứ tám nằm im | 8,5 | 9 | 7 | 9,5 |
| 5. Chương mười ba | 8,5 | 7,5 | 6,5 | 9 |
| 6. Đêm nay không ai gõ cửa | 7,5 | 8,5 | 6,5 | 8,5 |
| 7. Sai một nốt | 8,5 | 7 | 6,5 | 9 |
| 8. Chín khách, mười vé | 8,5 | 8 | 5,5 | 7,5 |
| 9. Nhà chỉ có hai bà cháu | 8,5 | 8 | 7,5 | 9,5 |
| 10. Không cài then | 8,5 | 8 | 7 | 9 |

## 2. Lỗi nên sửa trước khi gen giọng (đã đọc lại đoạn gốc)

| # | Chỗ | Vấn đề | Cách sửa |
|---|---|---|---|
| 1 | pa010 ch01:83, ch06:77–85 | Bà ngoại biết con vừa về gõ cửa, đang đau chân, mà nói với ông Nghiêm là "nó chưa về". Ông chính là người có thể đi tìm. Truyện chỉ giải thích vì sao bà giấu tờ giấy, không giải thích câu này | Ở ch06 cho bà tự nói: lúc ấy bà sợ và xấu hổ, không dám nhận mình nghe con gõ mà không mở; bà tưởng nó trốn được rồi; đến khi ông ký tờ "bỏ đi" thì bà không còn tin ông |
| 2 | pa010 ch03:29 | "Nhắc đến chữ đẹp thì ai cũng nhắc đến một người", nhưng chín tập trước không nơi nào nói chú Hứa nổi tiếng chữ đẹp. Gần nhất là chú chép bài hộ mẹ (pa005 ch06:85) và viết nhãn (pa006 ch10:69) | Thêm một câu lúc giới thiệu chú ở pa002 ch01:43 và pa007 ch01:47: biển tên các phòng đều nhờ chú viết |
| 3 | pa002 ch09:1 | Biết cậu bé sắp gặp nguy, sư phụ gọi về đội rồi đi xe gần một ngày. Không ai hỏi sao không gọi thẳng mỏ Bạch Nhai | Một câu: mỏ Bạch Nhai không có điện thoại, hoặc đường dây đứt vì tuyết |
| 4 | pa002 ch08:47 | Để trống cả bốn cái tên, trong khi tôi đã biết cậu có chiếc cúc tên Sinh từ ch06:19 và không nói cho bà Tiết | Cho tôi điền tên Sinh, nói với bà, đổi "bốn chỗ" thành "ba chỗ" |
| 5 | pa002 ch08:7 | Bà đang ở Thanh Nham mà nói "ở đây này, tôi gọi điện"; cú gọi là từ Ô Lĩnh | "Lần này, ở Ô Lĩnh, tôi gọi điện" |
| 6 | pa005 ch01:39, ch10:1 | Không bao giờ nói cậu khách trọ mất vì sao, chỉ có "không phải do bệnh" và "đêm ấy xong việc" | Một câu trong bản cung: ông ta khai đã bỏ thứ gì đó vào chén trà. Không nêu loại, liều |
| 7 | pa005 ch09:77 | Chị gái mang lá thư có tên Mạnh Tử Ngôn và tên nhà trọ lên huyện, huyện chỉ hỏi sổ trọ rồi thôi, dù ở đó vừa có một thanh niên mất | Cho chị tìm thấy lá thư về sau, khi dỡ nhà; năm ấy chị chỉ báo tên em |
| 8 | pa007 ch02:27, ch04:15, ch05:9–15 | Chồng bà Nga thấp hơn bà nửa cái đầu, ông chủ xưởng phải cúi đầu qua cửa. Tôi nghi ông ta giả mà không nhắc chiều cao, còn nói không có căn cứ. Người nghe thấy trước cảnh sát | Ở ch04 cho tôi thấy gợn rồi tự gạt đi; hoặc ở ch05 nêu ra và bị đội trưởng bác |
| 9 | pa007 ch08:53–69 | Tôi mang vật chứng là con én đồng về đưa luôn cho gia đình trước khi bắt hung thủ | Một câu: chị Ôn đã chụp ảnh, lập biên bản, đội trưởng ký cho mượn |
| 10 | pa008 ch05:15–21 | Chị Ôn chỉ nói "có người đưa ông ấy đi", không nêu căn cứ nào | Một câu về dấu vết trên người, không tả cách ra tay |
| 11 | pa006 ch07:67 | A Lựu lẻn vào nghe Nhụy dặn rất lâu, mà bà Tạ vốn ngồi canh trong từ đường | Thêm: bà Tạ cũng ra sân đếm phu |
| 12 | pa009 ch10:113 với pa010 ch02:43 | Tập 9: ông Nghiêm bảo bà vào dỗ cháu rồi mới lấp hố. Tập 10: lấp xong ông vào, bà mới mở buồng nhốt cháu | Tập 9 đổi thành "bảo bà vào nhà đi" |
| 13 | pa009 ch10:55 | Nói bà khai đúng ngày mười chín, nhưng lời khai ở ch09:17 chỉ có "đêm ấy cuối thu" | Ở ch09:17 thêm ngày |

**Chưa kiểm lại**: pa001 (sáu chỗ gợn nhẹ), pa004 (hai câu về ngày).

**Đã xét và bỏ**, vì kịch bản có lời giải hoặc hiểu được trong ngữ cảnh: không nhận ra số máy của đồn (pa008 ch10:84), Nhụy không kêu ban ngày (pa006 ch09:71), kế nấp trên xe (pa008 ch09), bốn lỗi "chắc chắn sai" ở pa003, cái đài ở nhà trọ (pa005 ch03, ch07).

## 3. Độ cuốn cả series

- **Trùng khuôn tập 5 và 6** (đáng lo nhất): nạn nhân nói chậm hoặc nói lắp, chữ đẹp, bị kẻ khác nói hộ; bà cụ kể cô cảnh sát "ngồi đúng chỗ cậu đang ngồi" (pa005 ch03:51, pa006 ch04:39). Sửa rẻ nhất: đổi câu ấy ở tập 6.
- **Cảnh "xong việc thì họ đến chào"** ở cuối nhiều tập, tập 1 và 2 gần giống nhau. Nên có tập chỉ nhắc một câu.
- **"Gạch đi, viết lại bên cạnh"** là xương sống của series, nhưng tập 10 nhắc ở năm chương. Bớt một hai lần.
- **Vĩ thanh dài** ở pa003 ch10, pa004 ch10, pa006 ch09, pa010 ch10.
- **Tiêu đề lộ trước**: "im lặng là còn sống" (tập 6) nói mất điều tôi phải tự hiểu ra. Đề xuất: "ĐÊM NAY KHÔNG AI GÕ CỬA: nắm tro này không phải con tôi".

## 4. Lời dẫn đầu video

Nguyên tắc:
- Người dẫn kênh xưng "mình", gọi "các bạn"; nhân vật xưng "tôi". Đoạn dẫn tách hẳn khỏi truyện.
- Khoảng 70–100 chữ, chừng 20 giây.
- Nhắc vụ trước bằng dư âm, **không nêu tên hay nghề của kẻ thủ ác**, để người vào từ giữa vẫn muốn quay lại nghe tập cũ.
- Mỗi tập nối một kiểu, không lặp "còn nguy hiểm hơn".
- Tập 9 không gọi ai là kẻ thủ ác.

### Tập 1
Chào các bạn, hôm nay chúng ta bắt đầu một series mới, Tiếng Gõ Nửa Đêm. Đó là hành trình phá án của Khương Dực, một cảnh sát hai mươi lăm tuổi, mới vào nghề được mười chín ngày. Cậu có một bí mật không ghi được vào hồ sơ. Cứ ký tên nhận vụ án nào, thì ba đêm liền, đúng nửa đêm, cậu sẽ nghe thấy những âm thanh cuối cùng mà người đã khuất từng nghe. Và ở vụ đầu tiên này, thứ vọng đến trước cửa phòng cậu là tiếng búa.

### Tập 2
Chào các bạn. Ở vụ án trước, chúng ta đã thấy một người mẹ phải đến đồn cảnh sát tới bốn lần, mới có người chịu ghi lại chuyện con mình mất tích. Hôm nay, Khương Dực cùng sư phụ lên một mỏ than giữa mùa tuyết, và lại gặp một người mẹ khác. Một vụ tai nạn hầm lò tưởng chừng đơn giản, giấy tờ đủ cả, tiền đền cũng sắp trả xong. Chỉ có điều, bà mẹ ấy khóc một đứa con, mà gọi đến bảy cái tên.

### Tập 3
Chào các bạn. Sau chuyến đi lên mỏ than, chúng ta đã thấy có những kẻ coi mạng người chỉ là một món tiền. Vụ án hôm nay lại mở đầu bằng một bữa giỗ. Cả làng đang ăn uống thì người được cúng bước vào cổng, hỏi nhà này giỗ ai. Vậy mười một năm nay, người nằm dưới mộ là ai? Và lần này, người mà Khương Dực phải ngồi đối diện để hỏi cung lại chính là sư phụ của mình.

### Tập 4
Chào các bạn. Sau vụ án ở làng Thượng Oa, chiếc bàn đối diện Khương Dực đã bỏ trống, và từ nay cậu phải tự mình phá án. Vụ lớn đầu tiên cậu làm một mình xảy ra vào ngày giáp Tết, trong căn phòng ký túc xá của tám cô thợ may. Đêm nào các cô cũng điểm danh trước khi ngủ. Sáng hôm ấy, chỉ còn một người trả lời được. Nhưng nửa đêm, ngoài cửa phòng Khương Dực, có ai đó vẫn đếm đủ tám.

### Tập 5
Chào các bạn. Vụ án ở xưởng may đã để lại cho Khương Dực một bài học rất đắt, rằng viết đúng tên một người vẫn có thể hại chính người ấy. Lần này, cậu tìm thấy manh mối ở một nơi không ai ngờ tới, một cuốn tiểu thuyết trinh thám đang bán chạy. Chương mười ba của cuốn sách kể lại một vụ án mạng đã hai mươi mốt năm chưa ai phá được, và kể đúng cả một chi tiết mà cảnh sát chưa từng công bố.

### Tập 6
Chào các bạn. Ở vụ án trước, chúng ta đã thấy một kẻ thủ ác có thể sống yên ổn với tội lỗi của mình suốt hai mươi mốt năm. Còn vụ án hôm nay thì không cho Khương Dực nhiều thời gian đến thế. Một gia đình nhận về nắm tro của con gái, giấy chứng tử có dấu đỏ hẳn hoi. Vậy mà trong tro lại có một thứ không thể là của cô. Khương Dực ký tên nhận vụ, rồi ngồi chờ đến nửa đêm.

### Tập 7
Chào các bạn. Sau ba ngày chạy đua giữa núi tuyết, hôm nay chúng ta đến với một vụ án mà lúc đầu chẳng ai nghĩ là vụ án. Một người vợ đến đồn cảnh sát, chỉ để xin một cái địa chỉ. Hai mươi hai năm nay, tháng nào chồng bà cũng gửi thư và tiền về, đúng ngày mùng mười, nhưng chưa một lần về nhà. Một lời nhờ tưởng chừng đơn giản, mà đằng sau lại là một bí mật bị chôn giấu suốt hai mươi hai năm.

### Tập 8
Chào các bạn. Những lá thư ở vụ án trước đã khép lại, nhưng Khương Dực vẫn còn một câu hỏi chưa có lời đáp, đó là mẹ cậu đã đi đâu. Lần này, có một người lái xe già hẹn gặp để kể cho cậu nghe chuyện năm xưa. Ông không bao giờ đến được chỗ hẹn. Chuyến xe cuối cùng của ông chở chín người khách, mà lại có mười tấm vé đã bấm. Vậy người thứ mười là ai?

### Tập 9
Chào các bạn. Sau chuyến xe đêm hôm ấy, Khương Dực hiểu rằng có người ở rất gần không muốn cậu tìm ra sự thật về mẹ. Nhưng vụ án tiếp theo lại đưa cậu về đúng nơi cậu thấy yên lòng nhất, là nhà bà ngoại. Mưa lớn làm sập cái lò gạch cũ sau nhà, và dưới đó có một bộ hài cốt. Lần này, người mà Khương Dực phải hỏi chuyện là người đã nuôi cậu khôn lớn.

### Tập 10
Chào các bạn, chúng ta đã đi đến tập cuối của Tiếng Gõ Nửa Đêm. Qua chín vụ án, Khương Dực đã tìm lại tên tuổi và công bằng cho rất nhiều người. Chỉ còn một người mà suốt hai mươi hai năm nay chưa ai đi tìm, đó là mẹ của cậu. Hôm nay, Khương Dực tự tay viết tờ phiếu trình báo ấy, và tự ký tên vào ô người phụ trách. Bạn nào chưa nghe các tập trước thì nên nghe từ đầu, để đêm nay trọn vẹn hơn.
