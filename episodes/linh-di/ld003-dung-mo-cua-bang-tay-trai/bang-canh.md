# Bảng cảnh ld003 (2026-12-16)

Lập sau khi người dùng chốt kịch bản 10 chương. Giây ước theo 268 chữ mỗi phút, chưa tính khoảng lặng: tổng khoảng **48 phút 53 giây, 84 cảnh**. Cột **Neo** là mấy chữ đầu câu mở cảnh, dùng thẳng khi khai cảnh trong `index.ts`; neo trong ngoặc vuông là mốc hiệu ứng. Cột Dòng là số dòng trong `script/chNN.tts.txt`; kịch bản đổi thì tin cột Neo. Nền có tiền tố `ld003-` và đồ ghi **(mới)** là chưa có trong kho.

## Quy tắc chung của tập

1. **Trái phải phải đúng, vì đây là luật của truyện.** Mọi cảnh mở cửa quay **từ sau lưng** hoặc cận bàn tay cùng hướng đó: tay trái nằm bên trái màn hình, cửa kho bên trái, cửa nhà vệ sinh bên phải. Tham số `cam: {T, P}` trong code tính **theo màn hình**, nên người quay mặt ra thì tay trái thật nằm ở bên phải màn hình. Không lật gương cảnh nào. Soát riêng: 1.6, 2.5, 3.6, 4.2, 5.3, 8.8, 9.9, 9.10, 10.1, 10.6.
2. **Các khung phải lặp đúng một góc:**

| Khung | Ở đâu |
|---|---|
| Trên nóc tủ | 1.4 có quán, 1.5 trống, 10.2 năm người tí hon |
| Quán từ ngưỡng cửa | 2.2 đủ người đứng bếp, 4.3 quầy trống, 5.4 mở bằng tay phải |
| Cận tay trên nắm cửa | chị Loan 1.6, mẹ 3.6, bà bán rau 4.2, chú Hiển (tay phải) 5.3, Thư 2.5, 8.8, 10.1 |
| Miếng cuối | 3.4 bị nhấc đi, 4.3 ăn nốt, 6.10 hiểu ra, 9.5 hình nhân ăn nốt |
| Ngón tay lên môi | anh Vũ 5.7 và 9.3 |
| Đồng hồ treo tường | 12:00 (4.5), 9:00 (5.6, 6.1), 12:05 (7.1), 11:00 (7.9), 11:57 (8.7), 12:00 tới 12:05 (9.3 tới 9.10) |
| Mẹ gắp đậu, mắt không nhìn lên | 2.7, gọi lại ở 6.6 |

3. **Người đứng bếp luôn bị mũ và tóc mái che mắt** tới 9.8, chỉ lộ mũi miệng, không làm nhòe mặt (người dùng chốt 2026-12-17). Bố trong hồi ức thì hiện rõ mặt như người thường, không che (người dùng chốt 2026-12-17). Vết bỏng ở mu **tay phải** của bố.
4. **Nước của người đã mất nhỏ từ miệng và tóc**, trong hoặc đục lờ, không có màu đỏ. Năm cái bóng không có mắt, chỉ có hõm tối.
5. **Không vẽ người gục xuống nước** (4.8, 6.2): dùng cửa hé, đôi dép, mặt nước phẳng dần, dáng quay lưng.
6. **Màu:** nhà ban ngày sáng trung tính; quán vàng đục; đêm xanh lạnh; hồi ức gia đình nâu ấm; lời ông Nhẫn về cõi âm xanh nhạt.
7. **Biểu cảm `so`** mỗi chương tối đa một lần: 2.1, 4.4, 5.4, 6.12, 8.3, 9.5. Chương 1, 3, 7, 10 không dùng.
8. **Câu luật** hiện chữ lớn, đúng nguyên văn, ở 6.4, 7.8, 9.5, 9.7.
9. Một cảnh chia nhiều nhịp theo lời kể, mỗi nhịp 3–6 giây, chương 8 nhanh hơn. Cảnh ghi nhiều nền thì khi dựng dùng `chuyenCanh` hoặc tách thành hai cảnh.

## Lịch hiện trên hình

Nguồn đúng là bảng dòng thời gian trong `outline.md`. Thẻ ngày: giữa tháng Tư (1.1), 20 tháng Sáu (4.1), 21 (4.7), 22 (5.2), 23 (6.1), mùng 3 tháng Năm (6.6, hồi ức). Không hiện năm. Bộ đếm hạn của mẹ chạy từ 24 giờ (7.1) tới hết (9.10), tính từ mười hai giờ năm phút đêm.

| Năm ghế trong quán | Lúc nào |
|---|---|
| 5 bóng | trước trưa 21 tháng Sáu |
| 3 người, 2 bóng | sau 4.8 |
| 4 người, 1 bóng | sau 6.2 |
| 4 người, không còn bóng | sau 9.6, hình nhân đã thế chỗ mẹ |

## Chương 1: Quà của bố (7 cảnh, khoảng 3 phút 55 giây)

| # | Dòng | Neo | Giây | Nền | Vai trong khung | Đạo cụ, cận cảnh, hiệu ứng | Ghi chú dựng |
|---|---|---|---|---|---|---|---|
| 1.1 | 1–15 | Giữa tháng Tư năm tôi | 52 | ld003-gian-ngoai (ngày) | Thư, mẹ, anh Khải (thò đầu từ cầu thang) | gói giấy báo dây đỏ (mới), `mayKhauDap`, mảnh giấy chữ bố (cận); thẻ "giữa tháng Tư" | Khung đầu là gói hàng trong tay chú đưa thư, chú chỉ hiện tay và xe đạp. CẬN MẢNH GIẤY "Quà cho Thư. Bố sắp về." Mẹ cầm giấy lâu: giữ máy ở tay mẹ, không báo trước gì trên mặt. |
| 1.2 | 17–19 | Bố tôi làm công trình | 26 | hồi ức nâu: ben-xe (đêm); rồi ld003-gian-ngoai | bố, Thư | bánh pía (mới), tờ lịch gạch đỏ (mới) | Bố hiện rõ mặt. CẬN BÀN TAY PHẢI của bố xoa đầu, vết bỏng trên mu lướt qua nhanh. Gieo tờ lịch cạnh máy khâu. |
| 1.3 | 21–27 | Tôi lắp quán phở | 51 | ld003-buong (đêm) | Thư, anh Khải | BỘ ĐỒ CHƠI QUÁN PHỞ (mới), mảnh nhựa rời, `sachGiaoKhoa`, tai nghe (mới) | Lắp dần qua ba nhịp: đế, tường và ghế, rồi người tí hon. Cận góc trên bên trái bị lệch và cái chân ghế kênh. Không vẽ rõ mặt người tí hon. |
| 1.4 | 29–31 | Tôi đặt quán phở lên | 19 | ld003-buong (sáng) | Thư | bộ đồ chơi trên nóc tủ | Khung TRÊN NÓC TỦ lần 1: máy đặt ngang mặt quán, Thư kiễng chân ở phía sau. |
| 1.5 | 33–41 | Rồi một sáng đầu tháng | 35 | ld003-buong (sáng), ld003-gian-ngoai | Thư, anh Khải, mẹ (bên bàn là) | vệt chữ nhật sạch bụi trên nóc tủ (mới), bàn là (mới), hơi nước | Khung TRÊN NÓC TỦ lần 2, đúng góc cũ nhưng trống. Câu "Mẹ đang là quần áo" cắt sang gian ngoài; hơi nước che nửa mặt mẹ. |
| 1.6 | 43–55 | Tôi ngồi xuống bậc | 42 | ld003-cuoi-nha (ngày) | Thư (bậc cầu thang), chị Loan, mẹ (xa, ở gian ngoài) | túi váy cưới (mới), hai cánh cửa xanh rêu | Khung toàn cảnh đầu tiên chỉ rõ vị trí: cầu thang, cửa trái là kho, cửa phải là nhà vệ sinh. CẬN TAY TRÁI chị Loan đặt lên nắm cửa trái. |
| 1.7 | 57–59 | Tôi định gọi chị | 10 | ld003-cuoi-nha (ngày) | Thư, chị Loan (lưng) | cửa hé, vệt sáng vàng, VetMui | Câu treo. Chỉ thấy ánh vàng tràn ra, chưa cho thấy trong quán. Câu tên kênh: chữ hiện trên khe sáng. |

## Chương 2: Tay trái (7 cảnh, khoảng 4 phút 43 giây)

| # | Dòng | Neo | Giây | Nền | Vai trong khung | Đạo cụ, cận cảnh, hiệu ứng | Ghi chú dựng |
|---|---|---|---|---|---|---|---|
| 2.1 | 1–7 | Mùi ấy tràn ra | 25 | ld003-cuoi-nha (ngày) | Thư (chân trần) | VetMui, vệt sáng vàng trên gạch hoa | Đi theo Thư từ cầu thang tới ngưỡng cửa. Biểu cảm `so` của chương ở câu "Tôi đứng sững". |
| 2.2 | 9–13 | Sau cánh cửa không có | 49 | ld003-quan-pho | Thư (lưng, ở ngưỡng cửa) | bóng đèn tròn, biển đỏ, năm ghế, nồi sôi, `radioCu` đổi vỏ xanh | KHUNG QUÁN TỪ NGƯỠNG CỬA lần 1: khung chuẩn, dùng lại cả tập. Máy lùi để thấy quán dài gấp đôi gian ngoài. Cận góc tường lệch và ghế kênh, khớp với 1.3. |
| 2.3 | 15–17 | Sau quầy có người đứng | 21 | ld003-quan-pho | người đứng bếp, Thư | hiệu ứng KHÔNG NHỚ MẶT (mới) | Mắt người đứng bếp khuất sau mũ và tóc mái; dáng đổi liên tục (bản đầu: nhòe như mực gặp nước ngay khi máy dừng lại). Không dùng mặt trơn, vì đó là dấu của ld002. |
| 2.4 | 19–41 | Chị Loan ngồi ở cái | 82 | ld003-quan-pho, rồi ld003-cuoi-nha | chị Loan (mắt dại), Thư, tay người đứng bếp | bát phở (mới), đôi đũa, túi váy | Mắt chị Loan mở to, không chớp. Bát đặt xuống: tiếng sứ. Ra khỏi ngưỡng cửa thì chị chớp mắt, mắt trở lại bình thường. |
| 2.5 | 43–57 | Tôi đóng cửa kho lại | 58 | ld003-cuoi-nha, ld003-quan-pho, ld003-kho | Thư (lưng), bàn tay trái, bàn tay phải | hai khung chia đôi: TRÁI là quán, PHẢI là kho | CẬN TAY lặp nhanh dần theo lời kể. Đây là khung dạy luật cửa, phải hiểu được cả khi tắt tiếng. Soát trái phải theo quy tắc 1. |
| 2.6 | 59–67 | Tôi không thấy sợ | 28 | ld003-cuoi-nha (ngày) | Thư | cửa kho đóng | Ba tiếng gõ muôi vọng sau cửa. Mỗi tiếng một nấc đẩy máy vào cánh cửa. |
| 2.7 | 69–71 | Tối hôm ấy, trong bữa | 20 | ld003-bep (đêm) | Thư, mẹ, anh Khải | mâm cơm, đĩa đậu rán (mới) | Mẹ gắp đậu, mắt không nhìn lên: khung này được gọi lại ở 6.6. |

## Chương 3: Khách quen (7 cảnh, khoảng 4 phút 9 giây)

| # | Dòng | Neo | Giây | Nền | Vai trong khung | Đạo cụ, cận cảnh, hiệu ứng | Ghi chú dựng |
|---|---|---|---|---|---|---|---|
| 3.1 | 1–7 | Ăn cơm xong | 31 | ld003-cuoi-nha (đêm) | Thư, anh Khải | `sachGiaoKhoa`, tai nghe | Cắt xuyên tường: bên phải Thư trong nhà vệ sinh, bên trái cái kho tối om. |
| 3.2 | 9–13 | Hôm sau mẹ đi lấy | 25 | ld003-gian-ngoai (cửa đóng), rồi ld003-cuoi-nha | mẹ (túi du lịch), Thư | `tuiXach`, cửa sắt; thẻ "gần một tuần" | Mẹ đi chỉ một nhịp, không nhấn. Sau đó Thư áp tai vào cửa kho. |
| 3.3 | 15–21 | Nhà tôi vốn không thiếu | 62 | ld003-gian-ngoai, ld003-cuoi-nha | bà bán rau, anh giao hàng, chú xe ôm, mẹ, Thư | mớ rau, cuộn vải (mới), `voOLy` có gạch đếm | Giới thiệu rõ ba người, mỗi người một nét: nón lá, túi chéo, mũ bảo hiểm. Bộ đếm gạch bút chì tăng dần. |
| 3.4 | 23–27 | Tôi vẫn không dám bước | 38 | ld003-quan-pho | Thư (ngưỡng cửa), khách, tay người đứng bếp | bát còn MIẾNG CUỐI (cận), chậu nước rửa | KHUNG MIẾNG CUỐI lần 1: đũa sắp gắp thì tay nhấc bát đi. Mảng da sáng màu trên mu tay phải chỉ hiện thoáng, không dừng máy. |
| 3.5 | 29–41 | Nhà tôi thì vẫn y như | 40 | ld003-gian-ngoai (đêm) | anh Khải, mẹ, Thư | điện thoại đời cũ (mới), SƠ MI KẺ Ô XANH (mới), kim chỉ | Mẹ nghe máy quay lưng lại. Màn hình điện thoại không sáng: manh mối nhỏ cho người tinh mắt. |
| 3.6 | 43–51 | Một đêm cuối tháng | 29 | ld003-cuoi-nha (đêm) | mẹ (tóc xõa), Thư (núp) | ánh đèn đường qua khe cửa | CẬN TAY TRÁI mẹ trên nắm cửa. Không cho thấy ánh sáng dưới khe cửa, để dành cho lời mẹ ở 7.2. |
| 3.7 | 53–57 | Từ hôm bố hứa | 24 | ld003-gian-ngoai (đêm) | Thư | TỜ LỊCH, vòng tròn đỏ nét run quanh ngày 20 | Câu treo. Cận vòng đỏ, máy đẩy chậm. |

## Chương 4: Quầy trống (9 cảnh, khoảng 6 phút 4 giây)

| # | Dòng | Neo | Giây | Nền | Vai trong khung | Đạo cụ, cận cảnh, hiệu ứng | Ghi chú dựng |
|---|---|---|---|---|---|---|---|
| 4.1 | 1–11 | Sáng hai mươi tháng Sáu | 48 | ld003-gian-ngoai (tờ mờ sáng), ld003-cuoi-nha | mẹ (áo dài nâu), Thư | túi vải buộc kín miệng (mới), móc áo trống; thẻ "20 tháng Sáu" | Móc áo trống là chỗ treo chiếc sơ mi. Cuối cảnh Thư áp tai vào cửa kho, im. |
| 4.2 | 13–19 | Gần trưa thì nhà | 38 | ld003-gian-ngoai, rồi ld003-cuoi-nha | bà bán rau, anh giao hàng, chú xe ôm, Thư | cuộn vải, bộ com lê; VetMui đậm, ngả nâu | Ba người cùng quay mặt một lúc rồi đi thành hàng. CẬN TAY TRÁI bà bán rau. |
| 4.3 | 21–31 | Chưa bao giờ có ba | 51 | ld003-quan-pho | ba người (mắt dại), Thư (ở khe cửa) | nồi trào bọt, đài tắt, khăn vắt; ba bát đầy | KHUNG QUÁN TỪ NGƯỠNG CỬA, sau quầy trống. KHUNG MIẾNG CUỐI lần 2: lần này không có tay nào nhấc bát. |
| 4.4 | 33–47 | Đúng lúc ấy, tôi nhìn | 59 | ld003-quan-pho, ld003-cuoi-nha, ld003-buong | năm cái bóng (mới), ba người, Thư | nước nhỏ từ miệng há | Biểu cảm `so` của chương. Thấy bóng một nhịp rồi Thư chạy. Phần tả kỹ là hồi ức khi trốn trong chăn, tông xanh lạnh. Bóng không có mắt, chỉ có hõm tối. |
| 4.5 | 49–61 | Dưới nhà có tiếng ba | 48 | ld003-cuoi-nha, ld003-gian-ngoai | Thư, ba người (tóc ướt) | ĐỒNG HỒ TREO TƯỜNG 12:00 (mới) | CẬN ĐỒNG HỒ lần 1. Sau lưng ba người không có gì; chỉ tóc ướt, một giọt rơi xuống nền. |
| 4.6 | 63–69 | Xế chiều mẹ về | 31 | ld003-gian-ngoai (chiều), ld003-buong (đêm) | mẹ, Thư | `coc` nước, ghế nhựa chặn cửa; vệt mùi leo cầu thang | Ba tiếng ghế kéo: máy đứng ở Thư, không cắt xuống quán. |
| 4.7 | 71–73 | Sáng hôm sau, việc | 24 | quan-nuoc (đổi thành gốc bàng đầu ngõ) | Thư (sau cửa sắt), bà bán rau, chú xe ôm | xô nước, vòi nước công cộng (mới); thẻ "21 tháng Sáu" | Hai người nhìn nước. Cận mặt nước có bóng mặt họ. |
| 4.8 | 75–81 | Trưa hôm ấy, tôi đang | 39 | ld003-bep, rồi ngo-hem | Thư, mẹ, đám đông mờ, vợ chú xe ôm | cửa nhà vệ sinh hé, đôi dép, vòng sóng nước | KHÔNG vẽ người gục. Chỉ cửa hé, dép ngoài cửa, mặt nước phẳng dần. Đám đông một lớp mờ. |
| 4.9 | 83–91 | Một lát sau, cửa hàng | 26 | ld003-gian-ngoai (trưa) | mẹ, Thư | điện thoại rơi bung nắp, đồng hồ gần 1 giờ | Câu treo. CẬN ĐỒNG HỒ lần 2: kim quay ngược về 12:00 hôm trước rồi đi đủ hai vòng. |

## Chương 5: Tay phải (8 cảnh, khoảng 5 phút 39 giây)

| # | Dòng | Neo | Giây | Nền | Vai trong khung | Đạo cụ, cận cảnh, hiệu ứng | Ghi chú dựng |
|---|---|---|---|---|---|---|---|
| 5.1 | 1–19 | Chiều hôm ấy, cả ngõ | 58 | quan-nuoc (đổi thành gốc bàng đầu ngõ), ld003-gian-ngoai | bác tổ trưởng, hai bà hàng xóm, đám đông mờ, mẹ, Thư | sạp rau phủ bao tải (mới) | Cả ngõ lần lượt quay đầu nhìn vào máy. Mẹ kéo cửa sắt, tay run. |
| 5.2 | 21–37 | Đêm ấy nhà tôi không | 57 | ld003-buong (đêm), ld003-gian-ngoai (sáng) | chú Hiển, anh Vũ, mẹ, Thư, anh Khải | `soTayCongAn`, KẸO DỪA (mới); thẻ "22 tháng Sáu" | Anh Vũ cúi ngang tầm mắt Thư. CẬN KẸO DỪA trong tay, dùng lại ở 9.3 và 10.4. |
| 5.3 | 39–47 | Đó là lần thứ hai | 34 | ld003-gian-ngoai, ld003-cuoi-nha (sáng) | chú Hiển, mẹ, Thư | sổ ở tay trái, CẬN TAY PHẢI trên nắm cửa | Thư thở phào trước khi cửa mở. Giữ tay phải đủ lâu để người xem nhớ luật. |
| 5.4 | 49–63 | [nam-cua] | 60 | ld003-quan-pho | chú Hiển, anh Vũ, mẹ, anh Khải, Thư | vệt sáng vàng, ba bát rỗng trên quầy | Biểu cảm `so` của chương là Thư. Mắt hai công an vẫn tỉnh. Mẹ nhìn sau quầy tìm người. Anh Khải nhìn góc tường lệch. |
| 5.5 | 65–71 | Hai chú cháu bước vào | 37 | ld003-quan-pho | chú Hiển, anh Vũ | hộp đồ nghề, chổi lông (mới), `denPin`; sơ đồ nhà nhìn từ trên | Câu về con hẻm: sơ đồ vẽ tay, cái quán lòi ra ngoài tường nhà. Bếp không lửa mà nồi sôi. |
| 5.6 | 73–89 | Cậu ở đây trông | 57 | ld003-quan-pho | anh Vũ, Thư (ngưỡng cửa) | bát con (mới), `muoi` | Anh Vũ húp một ngụm, đặt bát trước ghế thứ tư. CẬN ĐỒNG HỒ 9:00. |
| 5.7 | 91–99 | Có tiếng chú Hiển gọi | 22 | ld003-quan-pho, ld003-cuoi-nha | anh Vũ, Thư, một cái bóng sau ghế thứ tư | ngón tay lên môi, tóc ướt, giọt nước | KHUNG NGÓN TAY LÊN MÔI lần 1: lặp y hệt ở 9.3. Sau đó cái bóng nhúc nhích sau lưng anh. |
| 5.8 | 101–103 | Tôi ép người vào tường | 14 | ld003-cuoi-nha, ld003-buong (đêm) | Thư, anh Vũ (đi khỏi khung), mẹ | trần nhà | Câu treo. Khung nhìn thẳng lên trần, im. Không có giọt nước nào rơi. |

## Chương 6: Ông Nhẫn (12 cảnh, khoảng 7 phút 4 giây)

| # | Dòng | Neo | Giây | Nền | Vai trong khung | Đạo cụ, cận cảnh, hiệu ứng | Ghi chú dựng |
|---|---|---|---|---|---|---|---|
| 6.1 | 1–7 | Gần sáng tôi mới | 19 | ld003-buong, ld003-gian-ngoai | Thư | đồng hồ 9:00 và 12:00 đặt cạnh nhau, rồi 8:45 | Suy luận bằng hai mặt đồng hồ, không cần chữ. Thẻ "23 tháng Sáu". |
| 6.2 | 9–19 | Tôi không kịp xỏ dép | 51 | pho-tran, rồi ld003-san-phuong | Thư (chạy, chân trần), anh Vũ, chú Hiển | xô nước dưới mái hiên, đồng hồ điểm 9 | Anh Vũ quay lưng khi gập xuống, rồi cắt sang mặt nước sóng sánh. Không vẽ mặt anh trong xô. Chú Hiển ôm anh: khung rộng, tĩnh. |
| 6.3 | 21–25 | Tối hôm ấy, chú Hiển | 28 | ld003-gian-ngoai, ld003-cuoi-nha (đêm) | ông Nhẫn, chú Hiển, mẹ, Thư, anh Khải | túi vải nâu (mới), giấy niêm phong ướt (mới) | Ông Nhẫn hiện ra từ chi tiết: miệng nhai trầu, túi vải, con mắt đục. |
| 6.4 | 27–53 | Ông đẩy cửa | 59 | ld003-quan-pho, ld003-cuoi-nha | ông Nhẫn, chú Hiển, Thư, anh Khải | ba bát to, một bát con; THẺ LUẬT 1, THẺ LUẬT 2 | Đếm bát theo ngón tay ông. Câu luật hiện chữ lớn đúng nguyên văn, giữ 3 giây. Người và bóng đổi chỗ: minh họa kiểu cắt giấy trên năm ghế. |
| 6.5 | 55–69 | Gian nhà im phăng phắc | 40 | ld003-gian-ngoai (đêm) | ông Nhẫn, Thư, anh Khải, mẹ | hồi ức nhanh: nóc tủ, chị Loan, tay trái | Máy dời từ Thư sang mẹ theo mắt ông Nhẫn. Mẹ ngồi sụp bên máy khâu. |
| 6.6 | 71–77 | Hôm hai mươi vừa rồi | 25 | hồi ức nâu: gam-cau (đêm), ld003-bep, ld003-buong | mẹ, bố (hiện mặt, mũ bảo hộ), Thư | điện thoại, mớ rau nhặt dở, nóc tủ trống; thẻ "mùng 3 tháng Năm" | Bố chỉ là bóng trên cầu, rồi mặt sông và cái mũ trôi. Gọi lại đúng khung gắp đậu 2.7 và nóc tủ trống 1.5. |
| 6.7 | 79–95 | Rồi tôi nhớ ra chuyến | 41 | hồi ức nâu: ld003-gian-ngoai, ld003-bep; về ld003-gian-ngoai | mẹ, anh Khải, Thư | túi du lịch, sáu bát mì, điện thoại | Đếm ngày bằng bát mì. Khi anh Khải quay vào tường: khung lưng, vai rung. |
| 6.8 | 97–105 | Thế tro cốt chú ấy | 34 | chua, ld003-cuoi-nha, rồi ld003-gian-ngoai | ông Nhẫn, Thư; bố (bóng ở cửa) | `huTroCot`, `batHuong` | Lời ông thành hồi ức tông xanh: một cái bóng về tới cửa, không có nhang, không ai quay ra; chỉ nóc tủ có ánh sáng. Nhìn thẳng ông Nhẫn ở câu về tục kiêng. |
| 6.9 | 107–111 | Tôi nghe thấy ba tiếng | 30 | hồi ức nâu: ld003-bep; ld003-quan-pho | bố (trẻ, ngược sáng), Thư và Khải bé; người đứng bếp | đài vỏ xanh, vết bỏng, sơ mi kẻ ô | TWIST. Các manh mối chạy nhanh, mỗi thứ chia đôi khung: bên nhà, bên quán. Mặt người đứng bếp vẫn nhòe, chỉ lộ mặt ở 9.8. |
| 6.10 | 113–125 | Vậy là bố cháu hại | 44 | ld003-gian-ngoai; hồi ức ld003-quan-pho | ông Nhẫn, Thư, mẹ, anh Khải; bố, năm bóng | ống bơ, bát còn miếng cuối | KHUNG MIẾNG CUỐI lần 3, giờ mới hiểu là bố cứu người. Năm bóng đứng sau năm ghế từ đầu. |
| 6.11 | 127–131 | Ông Nhẫn đứng dậy | 25 | ld003-cuoi-nha, ld003-buong (đêm) | ông Nhẫn, chú Hiển, anh Khải, mẹ, Thư | chỉ đỏ và chuông nhỏ treo cửa (mới), ghế nhựa | Mẹ vuốt tóc Thư rất lâu: giữ khung, đây là lời từ biệt ngầm. |
| 6.12 | 133–141 | Tôi tỉnh dậy vì | 28 | ld003-buong, ld003-cuoi-nha, ld003-bep (đêm) | Thư, anh Khải (ngủ gục), mẹ (tóc ướt) | chỉ đỏ gỡ gọn, bát sạch trơn | Câu treo. Biểu cảm `so` của chương. Mẹ quay lại chậm, giơ cái bát về phía máy. |

## Chương 7: Một ngày một đêm (9 cảnh, khoảng 5 phút 6 giây)

| # | Dòng | Neo | Giây | Nền | Vai trong khung | Đạo cụ, cận cảnh, hiệu ứng | Ghi chú dựng |
|---|---|---|---|---|---|---|---|
| 7.1 | 1–11 | Tôi giật lấy cái bát | 29 | ld003-bep (đêm) | Thư, mẹ, anh Khải | bát rỗng, ĐỒNG HỒ 12:05; BỘ ĐẾM HẠN (mới) 24 giờ | Bộ đếm hạn bắt đầu ở góc khung. |
| 7.2 | 13–19 | Mẹ thấy cái quán từ | 33 | hồi ức xanh: ld003-cuoi-nha, ld003-quan-pho; về ld003-bep | mẹ, người đứng bếp (lưng), Thư | ánh đèn dưới khe cửa, bát phở nguyên | Mẹ ngồi một mình trước người quay lưng. Trở về: cận ngón tay mẹ nhăn. |
| 7.3 | 21–41 | Đằng nào cũng phải có | 59 | ld003-bep (đêm) | mẹ, anh Khải, Thư; ông Nhẫn, chú Hiển | `xeDapCu`, hình nhân vẽ bằng nét chỉ; bộ đếm còn 22 giờ | Cận mặt anh Khải ở câu "Bố mất rồi". Câu cuối ông hỏi Thư: cận Thư. |
| 7.4 | 43–47 | Sáu giờ sáng, tôi | 30 | ld003-gian-ngoai (sáng) | Thư, mẹ | ÁO HOA PHAI (mới), `kimCham`, HÌNH NHÂN VẢI HOA bước 1 (mới); bộ đếm còn 18 giờ | Kim đâm: chỉ giật tay, không vẽ vết thương. Tay mẹ đưa ra rồi rụt về. |
| 7.5 | 49–53 | Mười giờ, tôi ngẩng | 23 | ld003-bep (sân sau, sáng) | mẹ, anh Khải, Thư | chậu nước giặt, xô úp, van nước, lọ hoa; bộ đếm còn 14 giờ | Mẹ cúi trước chậu: nhìn từ sau lưng. Dấu chân ướt đi theo mẹ khắp nhà. |
| 7.6 | 55–61 | Hai giờ chiều, tay | 23 | ld003-gian-ngoai (ngày) | mẹ, Thư, chú Hiển (thường phục), anh Khải | cái ghế trống; bộ đếm còn 10 giờ | Nhìn bằng mắt mẹ: gian nhà tối dù ngoài hiên nắng. |
| 7.7 | 63–67 | Năm giờ chiều thì | 32 | ld003-gian-ngoai (chiều mưa) | mẹ, anh Khải, ông Nhẫn, Thư | mưa, nước dâng bậc cửa, cỏ khô, `buaVang`, bông gòn; bộ đếm còn 7 giờ | Mưa chạy liền tới hết chương 9. Nhồi hình nhân là chuỗi cận tay. |
| 7.8 | 69–89 | Hơn mười giờ đêm | 58 | ld003-gian-ngoai (đêm mưa) | ông Nhẫn, Thư, chú Hiển, anh Khải | HÌNH NHÂN bước 2 có chấm đỏ; THẺ LUẬT 1 và 2; bộ đếm còn chưa đầy 2 giờ | Chích tay: chỉ cận ngón tay ấn xuống vải. Ông đặt hình nhân vào lòng Thư. |
| 7.9 | 91–95 | Đồng hồ treo tường điểm | 19 | ld003-gian-ngoai, ld003-cuoi-nha, ld003-bep | Thư, ông Nhẫn | đồng hồ 11:00; vệt sáng vàng dưới mọi khe cửa | Câu treo. Sáng lên lần lượt từng cánh cửa, rồi khung rộng thấy tất cả. |

## Chương 8: Mọi cánh cửa (8 cảnh, khoảng 3 phút 47 giây)

| # | Dòng | Neo | Giây | Nền | Vai trong khung | Đạo cụ, cận cảnh, hiệu ứng | Ghi chú dựng |
|---|---|---|---|---|---|---|---|
| 8.1 | 1–13 | Đừng mở cửa nào hết | 45 | ld003-gian-ngoai (đêm mưa) | mẹ (mắt dại), ông Nhẫn, chú Hiển, anh Khải, Thư | `tuQuanAoGo` bật cánh thấy quán bên trong; `nhumGaoMuoi`, `chuongDong` | Từ đây máy rung nhẹ, nhịp 2–4 giây. Khoảnh khắc mẹ gạt tay là cắt thẳng, không quay chậm. |
| 8.2 | 15–27 | [voi-nuoc-ung-uc] | 36 | ld003-bep, ld003-gian-ngoai | anh Khải, mẹ, chú Hiển, ông Nhẫn | vòi phun nước dùng đục, nước lan nền gạch hoa, vòng gạo muối vỡ | Mẹ cúi xuống vũng nước: dừng máy một nhịp trước khi anh Khải kéo lại. |
| 8.3 | 29–35 | Tôi ôm chặt hình nhân | 25 | ld003-cuoi-nha (đêm, nước) | bốn người ướt; Thư, chú Hiển, anh Khải, mẹ | nước nhỏ giọt, hiệu ứng `ma` | Biểu cảm `so` của chương. Bốn người đứng hàng ngang trước hai cửa; anh Vũ ngoài cùng. |
| 8.4 | 37–43 | Chú ơi, anh Vũ gọi | 20 | ld003-cuoi-nha (cầu thang) | chú Hiển, anh Vũ, anh Khải, mẹ | nước mắt chú Hiển | Cao trào riêng của chú Hiển: chú đứng giữa, dưới là Vũ, trên là mẹ con Thư. Cận nước mắt, rồi quay lưng. |
| 8.5 | 45–53 | Trên gác, chú đặt mẹ | 28 | ld003-buong (đêm mưa) | mẹ, chú Hiển, anh Khải, Thư | giường sắt, `congSoTam`; bóng người dưới khe cửa | Cửa khép: anh Vũ chỉ là hai bàn chân ướt và bóng đổ. Không hiện mặt. |
| 8.6 | 55–65 | Cháu Thư, tiếng ông | 31 | ld003-buong, rồi ld003-cuoi-nha | mẹ, Thư | cửa đập dồn dập, ngăn kéo cúc áo có quán tí hon | Mắt mẹ nhìn đúng vào Thư: một nhịp lặng hẳn trước khi lao xuống. |
| 8.7 | 67–77 | Ông Nhẫn đứng giữa | 30 | ld003-gian-ngoai, ld003-cuoi-nha (nước ngập) | ông Nhẫn, Thư; bà bán rau, anh giao hàng, chú xe ôm | chuông nứt, đồng hồ 11:57; cửa kho đứng im | Thư chạy xuyên qua ba người: khung trắng lạnh. Mọi cửa rung, chỉ một cửa đứng yên. Anh Vũ không còn trong hàng, vì đang ở trên gác. |
| 8.8 | 79–85 | Đúng lúc ấy, từ trên | 12 | ld003-buong, ld003-cuoi-nha | mẹ, anh Khải; tay Thư | giọt nước từ mái, CẬN TAY TRÁI trên nắm cửa | Câu treo. Đúng khung cận tay của chị Loan 1.6. |

## Chương 9: Ghế thứ năm (10 cảnh, khoảng 5 phút 16 giây)

| # | Dòng | Neo | Giây | Nền | Vai trong khung | Đạo cụ, cận cảnh, hiệu ứng | Ghi chú dựng |
|---|---|---|---|---|---|---|---|
| 9.1 | 1–11 | [nam-cua] | 37 | ld003-quan-pho (trong quán, sương) | Thư, bốn người ngồi | nền ướt, quầng đèn đục | Tắt hẳn tiếng và rung của chương 8. Khung ngược: lần đầu nhìn từ trong quán ra. |
| 9.2 | 13–17 | Sáng nào bà bán rau | 22 | ld003-quan-pho; hồi ức quan-nuoc | Thư, bà bán rau, chú xe ôm | quả cà chua, hồi ức cõng về nhà | Hai hồi ức ấm màu chen giữa tông lạnh. Cận chân Thư dính nền. |
| 9.3 | 19–31 | [dong-ho-boong] | 45 | ld003-quan-pho | Thư, cái bóng cuối, anh Vũ | ĐỒNG HỒ 12:00 tới 12:03, bát đầy, KẸO DỪA | Nhịp chậm dần theo kim phút. KHUNG NGÓN TAY LÊN MÔI lần 2, đúng góc 5.7. |
| 9.4 | 33–43 | Và từ rất xa | 26 | ld003-quan-pho | Thư, hình nhân | nước bắn, đồng hồ 12:04 | Chạy một mạch dọc quầy, máy trượt theo. Sau đó im: hình nhân ngồi ngoẹo đầu. |
| 9.5 | 45–59 | Chấm đỏ trên mặt | 41 | ld003-quan-pho | HÌNH NHÂN bước 3 có miệng (mới), cái bóng, Thư | răng mọc, bát vơi, MIẾNG CUỐI; THẺ LUẬT 1 | Biểu cảm `so` của chương. KHUNG MIẾNG CUỐI lần 4: dừng hẳn 2 giây trước khi nó ăn nốt. |
| 9.6 | 61–67 | [bat-dat-quay] | 30 | ld003-quan-pho | hình nhân bước 4 phình dần (mới), cái bóng | nước tuôn, chỉ đứt, bông gòn nổ (mới) | Phình theo ba nấc: lên ba, bằng Thư, bằng mẹ. Nổ ra bông, cỏ và vải, không có gì khác. |
| 9.7 | 69–75 | Quán ăn đủ năm mạng | 18 | ld003-quan-pho (đang sụp) | Thư | THẺ LUẬT 2; vôi bong, đèn tắt dần từ cuối, nước tới gối | Cửa lùi xa bằng phối cảnh kéo dài. Ba tiếng gõ muôi kéo Thư quay lại. |
| 9.8 | 77–85 | Tôi quay lại. Sau | 29 | ld003-quan-pho (đang sụp) | bố, Thư | sơ mi kẻ ô xanh, `muoi`, vết bỏng | MẶT BỐ HIỆN RÕ lần đầu trong cả tập: mũ và tóc mái vén lên, lộ mặt trong ba giây kể. Nước quanh hai người chậm lại. |
| 9.9 | 87–97 | Bố nhìn tôi. Bố nhìn | 32 | ld003-quan-pho (đang sụp), tới ngưỡng cửa | bố, Thư | muôi úp lên nồi; hai trán áp vào nhau | Nhịp chậm nhất tập. Không tiếng giật mình. CẬN bàn tay bố nắm tay trái Thư. |
| 9.10 | 99–109 | Tôi ngã nhào ra nền | 36 | ld003-cuoi-nha (nước rút) | Thư, anh Khải | cửa sập, đồng hồ 12:05; MẢNG DA SÁNG trên mu tay trái | Câu treo. Anh Khải đã chạy xuống chờ ở cửa, chú Hiển ở lại trên gác với mẹ. Cận bàn tay. |

## Chương 10: Sau quầy (7 cảnh, khoảng 3 phút 10 giây)

| # | Dòng | Neo | Giây | Nền | Vai trong khung | Đạo cụ, cận cảnh, hiệu ứng | Ghi chú dựng |
|---|---|---|---|---|---|---|---|
| 10.1 | 1–3 | Trời sáng, ông Nhẫn | 13 | ld003-cuoi-nha, ld003-kho | Thư, ông Nhẫn | tay phải rồi tay trái, đều ra kho | Hai khung cận tay như 2.5 nhưng cùng ra tường gạch. |
| 10.2 | 5–15 | Anh Khải gọi tôi từ | 33 | ld003-buong (sáng) | Thư, anh Khải, mẹ, ông Nhẫn | BỘ ĐỒ CHƠI bản năm người (mới) | Khung TRÊN NÓC TỦ lần 3. Lia qua từng người tí hon: nón lá, túi chéo, chú xe ôm, tay áo xắn, áo hoa. Quầy trống. |
| 10.3 | 17–17 | Ngay sáng hôm ấy, mẹ | 14 | chua, ld003-gian-ngoai, ld003-bep | mẹ, anh Khải, Thư | `khungAnhTho` (mặt bố), `batHuong`, bát cơm, `muoi` | Ba tiếng gõ muôi, lần này do anh Khải gõ. Tông ấm. |
| 10.4 | 19–19 | Vụ việc trong ngõ khép | 18 | ld003-san-phuong, nghia-dia | chú Hiển, Thư | `hoSoBiaGiay`, kẹo dừa trên mộ | Kẹo dừa lần cuối. Mộ ghi "Vũ", không ghi năm. |
| 10.5 | 21–27 | Năm ấy anh Khải không | 36 | ld003-cuoi-nha, ld003-bep, ld003-buong | Thư lớn, mẹ già | tờ lịch lật nhanh, bát còn một miếng, nóc tủ phủ bụi | Thời gian trôi bằng lịch lật và bàn tay mở cửa: luôn là tay phải. |
| 10.6 | 29–47 | Giỗ bố năm nay | 36 | ld003-bep (ngày), rồi ld003-cuoi-nha | Thư lớn, mẹ già, con gái Thư | cọng rau rơi; hai cánh cửa xanh rêu | Câu treo cuối. Con bé khua TAY TRÁI khi kể. KHÔNG cho thấy bộ đồ chơi, không cho thấy chú đứng bếp. Dừng ở hai cánh cửa đóng. |
| 10.7 | 49–51 | Truyện Đừng mở cửa | 40 | khung góc bình riêng | không vai | bát còn một miếng cuối, muôi úp trên nồi; chữ "Góc bình" | Khung riêng theo `edit-yeu-cau.md`. Mốc chương YouTube "Góc bình". |

## Phân vai (gợi ý, chờ duyệt)

Biến thể khai ở `src/tap/ld003/phang/vai-ld003.ts`. Ngoài đám đông, không vai nào trùng người của ld001, ld002.

| Nhân vật | Vai gốc | Chỉnh |
|---|---|---|
| Thư 10 tuổi | `dv-hs-tieu-hoc-nu` | bỏ khăn quàng, túi chéo; áo thun vàng nhạt, quần sọt, chân trần |
| Thư ngoài ba mươi | `dv-sinh-vien-nu` | bỏ kính, ba lô; áo sơ mi, già một bậc; mảng da sáng ở mu tay trái |
| Con gái Thư 7 tuổi | `dv-be-gai-bim-ma-nhat` | tóc tết hai bên, da hồng, váy sáng. `dv-be-gai` đã là em Ba ở ld002 |
| Mẹ 44 tuổi | `dv-nong-dan-vo` | bỏ khăn mỏ quạ; áo bà ba xám xanh; bản áo dài nâu (4.1), đồ ngủ tóc xõa (3.6), tóc ướt (từ 6.12), tóc bạc (từ 10.5) |
| Bố | `dv-bo-vo` | bỏ kính; sơ mi kẻ ô xanh, tạp dề; tóc lấm tấm bạc; vết bỏng mu tay phải |
| Anh Khải | `dv-hs-cap-ba-nam` | bỏ kính, ba lô; thêm tai nghe đeo cổ |
| Ông Nhẫn | `dv-cu-ong-chong-gay` | bỏ gậy; một mắt đục; túi vải nâu; áo nâu |
| Chú Hiển | `dv-cong-an` | bỏ mũ, tóc muối tiêu, già một bậc; thường phục ở chương 7, 8 |
| Anh Vũ | `dv-trung-uy-tre` | mắt tròn, hay cười, bọng mắt; tay áo xắn cao |
| Chị Loan | `dv-co-gai-thanh-pho` | bỏ túi chéo |
| Bà bán rau | `dv-ba-ban-hang-cho` | giữ nguyên |
| Anh giao hàng | `dv-shipper` | bỏ khẩu trang; áo sơ mi thay áo mưa |
| Chú xe ôm | `dv-ong-xe-om` | giữ nguyên |
| Bác tổ trưởng, hàng xóm | `dv-can-bo-xa`, `dv-dan-lang-nu`, `dv-dan-lang-nam` | đám đông mờ |

## Đồ cần làm mới

| Loại | Việc | Dùng ở |
|---|---|---|
| Nền | `ld003-quan-pho`: quầy dọc, năm ghế đẩu, tường vàng lệch góc trên bên trái, biển đỏ, đèn tròn, kệ có đài. Trạng thái: đủ, quầy trống, sương ướt, đang sụp. Hai góc: từ ngưỡng cửa và từ trong ra | ch2–ch7, ch9 |
| Nền | `ld003-cuoi-nha`: hành lang nhà ống, chân cầu thang, hai cửa gỗ xanh rêu tróc sơn giống hệt nhau. Trạng thái: ngày, đêm, nước ngập, cửa đập, cửa hắt sáng | cả tập |
| Nền | `ld003-gian-ngoai`: máy khâu, ghế khách, tủ quần áo khách, cửa sắt, tờ lịch, đồng hồ treo tường. Dựa vào `nha-ong` | cả tập |
| Nền | `ld003-kho`: tường gạch, kệ ván, quạt hỏng, báo cũ, bụi; rất bé | 2.5, 10.1 |
| Nền | `ld003-buong`: giường sắt, tủ cao, bàn học. Dựa vào `phong-tro` | cả tập |
| Nền | `ld003-bep`: bếp nhà ống, chạn bát, vòi nước, cửa ra sân sau. Bếp trong kho là bếp củi nhà quê nên không hợp | cả tập |
| Nền | `ld003-san-phuong`: sân trụ sở phường, mái hiên, phòng trực | 6.2, 10.4 |
| Nền sửa nhẹ | `quan-nuoc` đổi thành gốc bàng đầu ngõ có sạp rau | 4.7, 5.1, 9.2 |
| Đạo cụ chính | bộ đồ chơi quán phở (bản một người, bản năm người); hình nhân vải hoa bốn bước (mới khâu, có chấm đỏ, có miệng răng, phình to); bát phở đầy, vơi, còn miếng cuối, sạch; bát con; sơ mi kẻ ô xanh; tờ lịch gạch đỏ; đồng hồ treo tường chỉnh được kim | cả tập |
| Đạo cụ nhỏ | gói giấy báo dây đỏ, bánh pía, tai nghe, bàn là, túi váy cưới, cuộn vải, điện thoại đời cũ, túi vải buộc miệng, đĩa đậu rán, vòi nước công cộng, sạp rau, kẹo dừa, hộp đồ nghề, túi vải nâu, giấy niêm phong, chỉ đỏ treo chuông nhỏ, áo hoa | theo cột đạo cụ |
| Nhân vật phụ | năm cái bóng: gầy như que, xám, hõm mắt tối, miệng há, nước rỉ | ch4–ch6, ch9 |
| Hiệu ứng | mắt khuất sau mũ và tóc mái, tới 9.8 mới hiện mặt bố; tóc và áo ướt nhỏ giọt; cửa hắt sáng; nước dâng; quán sụp, cửa lùi xa; hình nhân phình và nổ bông; bộ đếm hạn; thẻ luật | ch2–ch9 |

Nên làm trước ba thứ: quán phở, cuối nhà hai cánh cửa, bộ đồ chơi. Chúng có mặt gần như cả tập và quyết định người xem có hiểu luật tay trái hay không.

## Âm thanh

Kịch bản đã thay mọi dòng chữ tượng thanh bằng mốc `[tên giây]` (người dùng chốt 2026-12-16). Tên mốc là tên thư mục trong `public/sfx/`. Sáu file của mốc đã tải và cắt ngày 2026-12-16 từ Freesound (CC0), chi tiết ở `sfx-giay-phep.md`; người dùng đã nghe duyệt.

| Mốc | Ở đâu | Nguồn | Cách làm |
|---|---|---|---|
| `go-muoi-ba-tieng` 3,2 giây | 2.6, 6.9, 9.7, 10.6 | [848445](https://freesound.org/people/3D_Blanco/sounds/848445/) ghép với [560303](https://freesound.org/people/RoyalRose/sounds/560303/) | tiếng chạm của file đầu, tiếng ngân của file sau, lặp ba lần cách đều. Cả tập dùng đúng một file để người nghe nhận ra |
| `ba-bat-dat-quay` 2,4 giây | cuối 4.4 | [528894](https://freesound.org/people/Jae-Aye/sounds/528894/) | ba tiếng nối nhau, nghe xa vì vọng từ dưới nhà |
| `bat-dat-quay` 0,8 giây | cuối 5.6, đầu 9.6 | cùng file trên | một tiếng, gần |
| `nam-cua` 0,9 giây | đầu 5.4, đầu 9.1 | [344355](https://freesound.org/people/amholma/sounds/344355/) | một tiếng bật chốt |
| `voi-nuoc-ung-uc` 2,4 giây | đầu 8.2 | [188841](https://freesound.org/people/unfa/sounds/188841/), tiếng vòi có hơi khi nước về | kéo chậm, lọc trầm, lót nước chảy cho êm |
| `dong-ho-boong` 2,6 giây | đầu 9.3 | [434787](https://freesound.org/people/pooky1/sounds/434787/), đồng hồ đứng điểm mười tiếng | tiếng điểm cuối, ngân trọn rồi nhỏ dần |

Tiếng nhấn khác, khai trong `sfx-moc.json` khi dựng, không cần mốc: bát chị Loan (2.4) và tiếng anh Khải gõ muôi (10.3) dùng lại file trên; đồng hồ điểm giờ (4.5, 5.6, 6.2, 7.9) dùng lại `dong-ho-boong`, vì `chuong-diem` là chuông đổ dài hơn 3 phút. Còn phải tìm: ghế kéo trên gạch (4.6), mưa (7.7, 8.8), nước nhỏ giọt (8.5), cửa đập (8.1, 8.6, 9.10).

Tiếng giật mình tối đa hai lần cả tập: 4.4 (thấy bóng) và 9.5 (răng mọc).

## Còn bỏ ngỏ trước khi gen giọng

- Phân vai chờ duyệt; duyệt xong thì ghi vào `art/doan-dien-vien.md`.
- Vật trung tâm và màu nhấn của bìa chưa chọn.
