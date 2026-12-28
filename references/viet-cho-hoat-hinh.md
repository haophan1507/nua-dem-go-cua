# Viết kịch bản cho bản hoạt hình

> **Chỉ để tham khảo.** Truyện hay là thước đo; lệch khỏi file này mà truyện hấp dẫn hơn thì cứ lệch. Xem "Truyện hay là chính" ở `SKILL.md`.

Rút ra từ ld001 (2026-12-08, 2026-12-09). Kịch bản ld001 viết cho audio, sau đó đổi sang hoạt hình nên phải soát và sửa hai lần. Đọc file này **trước bước 2 (dàn ý)** và **trước bước 3 (viết chương)**.

## 1. Thứ tự làm

1. Dàn ý ghi luôn danh sách cảnh: mỗi chương 5–7 cảnh, mỗi cảnh một bối cảnh có sẵn trong kho code (`src/hoat-hinh/phang/canh/ds-canh.tsx`, xem bằng `BangCanh`). Cần nền, vai, đạo cụ chưa có thì ghi **(cần mới)** ngay ở dàn ý.
2. Viết chương xong thì **soát cho hình ngay** (lập `bang-canh.md`), rồi mới sang bước 4 và gen giọng. Lý do: đổi chữ sau khi gen giọng làm hỏng `cau.json` và `chuong-*.tsx`; ld001 mất công dựng lại vì thứ tự ngược (2026-12-09).
3. Sau mỗi lần viết lại lớn, chạy ba subagent soát độc lập: logic, văn phong, dòng thời gian và số liệu. Kiểm từng phát hiện với văn bản rồi mới nhận. Từ chối đề xuất trái quyết định đã chốt (ld001: đổi tiền đồng sang tệ, công an sang cảnh sát).
4. Sửa bằng script thay chữ có kiểm `count == 1`, chạy `normalize-vi.mjs` và đếm chữ từng chương sau mỗi lượt.

## 2. Viết từng chương

| Quy tắc | Lý do, ví dụ |
|---|---|
| Đoạn giải thích quá ba câu thì chuyển thành hồi ức (tông màu khác) hoặc chữ hiện trên hình. Không chèn khi nhân vật đang đi hoặc đang làm việc. | Hình đứng chờ lời kể. ld001 ch4: định nghĩa "hàn y" chen giữa lúc Đồng đi tìm cô Hà. |
| Thoại liền quá khoảng 150 chữ thì chia bằng câu hỏi xen của người nghe hoặc bằng hồi ức. | Lời thú của cô Hà (ch4) là khối thoại dài nhất, hai khuôn mặt đứng nói sẽ chán. |
| Mọi lời nói viết trực tiếp, không viết "tôi hỏi tại sao…". Giữ nhãn người nói sau câu thoại (", tôi nói"). | Trên hình nhân vật mở miệng. Giọng đọc chỉ có một người kể nên nhãn vẫn cần cho người nghe. |
| Nội tâm gói trong vài câu; biến thành hành động, bong bóng suy nghĩ hoặc vật cầm trên tay. | ld001 chỉ có 1–5 câu nội tâm mỗi chương, mức tốt. |
| Đầu mối cốt truyện phải được **gieo bằng cảnh có cận riêng** trước khi dùng. Không giải bằng lời lúc cao trào. | ld001 gieo muộn: canh thiếp, bát nước đen, luật "tên khâu bằng chỉ của chính người ấy". |
| Hình ảnh then chốt dùng lại **đúng một khung**: ngón út cong, đôi giày giấy (mũi vào, mũi ra), kiệu chia đôi. | Người xem nhận ra mà không cần lời nhắc. |
| Số ngày, giờ, tiền viết một lần trong dàn ý, kiểm lịch, rồi hiện thành bộ đếm trên hình. | ld001 lệch một ngày ở bốn chỗ (2026-12-09). |
| Người không hiện mặt khi hợp lý: người trong điện thoại, hồn ma, kẻ đứng ngoài cửa. Hiện bằng bóng, tay, dấu chân, mùi, tiếng. | Giữ rợn và đỡ vẽ. |
| Cảnh đông người: một lớp đám đông mờ chung, tối đa bốn người rõ ở tiền cảnh. Mở cảnh bằng một khung toàn cảnh chỉ vị trí. | Đoàn vai có 116 vai vẽ bằng code, nhưng đám đông vẫn tốn thời gian render. |
| Khi lập `bang-canh.md`, ghi rõ cảnh nào có cú máy và lý do; cảnh không ghi thì để khung tĩnh. Thường 2 đến 4 cú mỗi chương, gợi ý ở `edit-yeu-cau.md` mục Các cú máy. | Người dùng chốt 2026-12-29: khung tĩnh là chính, máy chỉ động ở cảnh phù hợp. |
| Biểu cảm `so` (mắt to, há mồm): tối đa một lần mỗi chương, chỉ cho cú giật mình thật. | Góp ý của người dùng 2026-12-09. |
| Thời gian trôi, đổi nơi: viết thành một câu có hành động ("tôi lật lịch", "xe chạy qua chợ"), không viết "mười năm sau" trống không. | Mỗi câu phải có thứ để vẽ. |

## 3. Kiểm trước khi chốt chương

- Mỗi câu có thứ để vẽ hoặc một cú đổi nhịp trong 3–6 giây.
- Nền, vai, đạo cụ lớn đều có trong kho, hoặc đã ghi **(cần mới)**.
- Một nơi, một tên: ld001 từng lẫn "ao" và "hồ"; Đồng xưng "con" với bác Lương, xưng "cháu" với ông Tần.
- Vật và việc không mâu thuẫn giữa các chương: ai biết gì từ khi nào, ai đang cầm gì, xe đã đi chưa.
- Bối cảnh Việt Nam hiện đại (tiền đồng, công an, trưởng trấn) là ngoại lệ đã chốt cho ld001; tập khác ghi rõ bối cảnh ở `outline.md`.
