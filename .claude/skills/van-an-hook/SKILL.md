---
name: van-an-hook
description: Viết văn án (30 giây đầu), hook chương và hook phần TikTok cho một truyện. Dùng ở bước 2 khi lập dàn ý, ở bước 3 khi viết chương 1, hoặc khi người dùng nói "viết văn án", "hook yếu quá", "sửa câu mở", "30 giây đầu".
---

# Viết văn án và hook

> **Chỉ để tham khảo.** Truyện hay là thước đo; lệch khỏi file này mà truyện hấp dẫn hơn thì cứ lệch. Xem "Truyện hay là chính" ở `SKILL.md`.

Hỏi trước: truyện này có cần văn án không? Ld003 bỏ văn án vì tóm tắt trước làm mất bí ẩn.

Quy tắc nền (hai khuôn, nhịp 0–6 phút, hai tầng hook) nằm ở `references/truyen.md` mục 4; skill này là **cách làm từng bước** và kho mẫu. Văn án phải do kênh viết mới, không dịch câu mở của bản gốc, và không cùng kiểu mở hay dáng câu với văn án các tập gần đây (skill `nguyen-ban`).

## Mục tiêu

30 giây đầu (khoảng 80–130 chữ ở ~239 chữ/phút) làm người nghe muốn nghe tiếp. Người nghe quyết định ở đây, nên đây là phần viết kỹ nhất.

## Cách làm

1. **Tìm câu hỏi người nghe sẽ tự hỏi.** Nhìn khung truyện, chọn một điều gây tò mò mạnh nhất, thường là một trong sáu loại ở bảng mẫu dưới.
2. **Viết 3 bản văn án** theo ba loại khác nhau (không viết ba bản cùng loại).
3. **Chấm từng bản** bằng bảng kiểm. Chọn bản cao điểm nhất, ghép hai bản nếu mỗi bản mạnh một chỗ.
4. **Đọc to và đếm giờ**: ≤ 35 giây ở tốc độ kể. Dài hơn thì cắt chi tiết, giữ câu chốt.
5. **Viết câu treo cho các chương** và hook từng phần TikTok (đăng full, mỗi phần khoảng 15 phút) cho caption và bìa.
6. Ghi vào `outline.md`: mục `## Văn án`, câu treo từng chương, hook từng phần TikTok.

## Sáu loại hook (từ mẫu các kênh cùng thể loại, 2026-12-01 đến 02)

| Loại | Cách hoạt động | Hướng ví dụ |
|---|---|---|
| Hiện trường và lời đe dọa | Mở bằng một cái chết lạ rồi đẩy nguy hiểm về phía "tôi" | Nạn nhân chết theo cách phi lý; cảnh sát nghi mục tiêu tiếp theo là tôi |
| Lời hứa với người nghe | Nói trước rằng đáp án nằm ngay câu đầu, nghe xong sẽ quay lại nghe lại | Một vụ tưởng bình thường, nhưng đủ chi tiết để người nghe tin |
| Mâu thuẫn trong vài câu đầu | Hai lời kể đối nghịch nhau, người nghe muốn biết ai nói dối | Trẻ con kể một chuyện, người lớn đưa bằng chứng ngược lại |
| Tin nhắn hoặc điềm lạ gần gũi | Một chi tiết đời thường bỗng sai, nhắm thẳng vào "tôi" | Tin nhắn nửa đêm kèm ảnh chính mình đang ngủ trong căn nhà không ai |
| Hiểu lầm gây hài (`hm`) | Hai bên hiểu một câu theo hai nghĩa | Cả nhà tưởng đạo sĩ nói chuyện với người chết là học pháp y |
| Luật cấm | Tình huống, một luật gọn, rồi luật vừa bị phạm | "Một vị thần tài vào nhà thì đại cát, hai vị thì mạng vong" |

## Bảng kiểm văn án

- [ ] Câu đầu đứng một mình được, có hành động hoặc chi tiết lạ, không giới thiệu tuổi, nghề, gia cảnh.
- [ ] Có **một** câu hỏi lớn chưa trả lời, không phải ba.
- [ ] Có **chi tiết cụ thể** (số, tên vật, giờ, hành động), không chỉ "chuyện kinh khủng".
- [ ] Kết bằng **câu chốt**: một câu thoại hoặc một câu đảo, không phải câu tả.
- [ ] Không kể sẵn kết hoặc twist; chỉ hứa.
- [ ] Không có từ thừa kiểu "chuyện này xảy ra vào một ngày..." hay "xin chào các bạn".
- [ ] Không dịch hay sao chép câu mở của bản gốc.
- [ ] Đọc liền văn án 2 tập gần nhất: không cùng kiểu mở, không cùng tiếng động mở cảnh, không cùng dáng câu chốt.

## Hook chương và hook TikTok

- **Không viết hook chương**: chương 2 trở đi mở bằng câu nối liền chương trước, cả truyện là một mạch (`van-phong.md` mục 4).
- **Hook phần TikTok**: một câu gây tò mò cho caption và bìa phần (`parts[].hook`), không đọc trong chương. TikTok đăng full; lời chuyển "Mời bạn sang phần…", "Tiếp tục với phần…" do render thêm (`edit-yeu-cau.md` mục TikTok).
- **Câu treo cuối chương**: một điềm lạ mới, một câu hỏi chưa trả lời, hoặc một chi tiết rợn còn sót; không kết phẳng.

## Mẫu prompt

```
Viết 3 bản văn án 80–150 chữ cho truyện sau, mỗi bản dùng một loại hook khác nhau trong: hiện trường và lời đe dọa / lời hứa với người nghe / mâu thuẫn / điềm lạ gần gũi / luật cấm.
Ngôi thứ nhất "tôi", câu 8–20 chữ, nêu ai nói trước mỗi câu thoại, không ngoặc đơn, số viết bằng chữ.
Kết mỗi bản bằng một câu chốt (thoại hoặc câu đảo). Không kể kết, không kể twist.
Khung truyện: [khung đã đổi, không phải văn bản gốc]
Bảng tên: [bảng tên]
```
