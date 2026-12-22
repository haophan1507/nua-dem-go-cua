---
name: twist-luat-cam
description: Thiết kế luật cấm (hoặc nghi lễ trung tâm), cú đảo (twist) và manh mối công bằng cho một truyện, nhất là khi cần tách truyện khỏi các tập trước của kênh hoặc khỏi bản kênh khác đã kể. Dùng ở bước 2, khi người dùng nói "nghĩ twist", "luật cấm", "đổi cái kết", "gieo manh mối", "truyện thiếu bất ngờ".
---

# Luật cấm và twist

> **Chỉ để tham khảo.** Truyện hay là thước đo; lệch khỏi file này mà truyện hấp dẫn hơn thì cứ lệch. Xem "Truyện hay là chính" ở `SKILL.md`.

Hỏi trước: truyện này có cần luật cấm không? Luật và twist chỉ dùng khi làm truyện hay hơn.

Quy tắc nền ở `references/truyen.md` (chấm điểm mục 2, nhịp mục 4) và `references/van-phong.md` (luật nhắc lại nguyên văn). Skill này là cách thiết kế, dùng cùng skill `nguyen-ban` để kiểu twist, kiểu luật, kiểu kết không lặp các tập trước và khác bản kênh khác đã kể.

## 1. Luật cấm hoặc nghi lễ trung tâm

Một câu duy nhất, dùng **nguyên văn** mỗi lần nhắc (người nghe nhận ra, rợn hơn).

Bảng kiểm:
- [ ] Nói được trong một câu, có thể đọc thành lời.
- [ ] **Cụ thể và kiểm được**: có số, giờ, vật hoặc hành động ("hai vị thần tài vào nhà thì mạng vong", "đồ làm cho người chết không được dính ngày sinh người sống").
- [ ] **Có giá**: phạm luật thì mất gì, nhìn thấy được.
- [ ] **Phạm luật có lý do**: nhân vật phạm vì hoàn cảnh ép, không phải vì ngốc.
- [ ] Xuất hiện đủ ba lần: lúc nêu (văn án), lúc bị phạm, lúc ứng nghiệm.
- [ ] Loại luật (kiêng kỵ, nghi lễ, giao kèo, điềm báo, luật nhà nghề) không trùng tập liền trước; truyện đã có kênh kể thì luật khác luật họ dùng.

Cách nghĩ luật mới: chọn một vật hoặc nghề trong truyện (đồ hàng mã, nước giếng, gương, tiếng gõ cửa), rồi đặt **một điều cấm** và **một cái giá** cho nó.

## 2. Thiết kế twist

Tìm cú đảo bằng ba câu hỏi, trả lời khác bản kênh khác đã kể (nếu có) ít nhất một câu, và kiểu twist không trùng 2 trong 5 tập gần nhất (skill `nguyen-ban`):
- **Ai làm?** Kẻ ác là người ta tin nhất, hoặc người đã chết, hoặc chính "tôi".
- **Vì sao?** Động cơ ngược với điều người nghe đoán (cứu chứ không hại, giữ lời hứa chứ không báo thù).
- **Ai biết?** Có người biết từ đầu và im lặng.

Các kiểu twist đã thắng ở thể loại: con ma không phải ma mà là người; người thuê, người nhờ mới là kẻ ác; người chết là người thân; ân nhân là hung thủ; vật tưởng hại người lại đang giữ mạng; lời kể của "tôi" hóa ra thiếu một mảnh.

Chọn **một twist chính** ở 40–50% truyện (ngoặt lớn) và **một cú chốt nhỏ** ở 85–95%. Đừng dồn hai cú đảo lớn vào một chỗ.

## 3. Manh mối công bằng

Người nghe phải nghĩ "mình đáng lẽ đoán được" khi twist lộ. Mỗi twist cần:
- **Ít nhất 2 manh mối** gieo trước, một ở khoảng 20–30% truyện, một ở 40–60%, mỗi manh mối nằm trong cảnh khác, đừng đặt cạnh nhau.
- Manh mối **trông bình thường** ở lúc gieo: một chi tiết giác quan, một câu thoại, một vật.
- **Một mồi nhử** dẫn người nghe nghi nhầm người khác (với `pa`: nghi nhầm người).
- Sau twist, **gọi lại manh mối** trong một hai câu để người nghe thấy khớp.

Với `pa`: ghi 3–5 chứng cứ, chương gieo từng chứng cứ; điềm âm chỉ đường, chứng cứ mới chốt án.

## 4. Ghi vào dàn ý

Trong `outline.md` thêm bảng:

```
| Chương | Gieo / ứng nghiệm | Chi tiết cụ thể |
|---|---|---|
| 2 | Manh mối 1 | ... |
| 4 | Mồi nhử | ... |
| 5 | Manh mối 2 | ... |
| 6 | Twist chính | ... |
| 9 | Cú chốt nhỏ | ... |
```

Cột này cũng là nguồn cho mục "Kiểu twist" và "Kiểu kết" trong dấu vân tay (mục "Khác biệt").

## Mẫu prompt

```
Với khung truyện [khung đã đổi] và luật cấm hiện có [luật], đề xuất 3 twist chính khác nhau. Mỗi twist: ai làm, vì sao, ai biết từ đầu; 2 manh mối công bằng và chương gieo; một mồi nhử. Loại bỏ twist giống bản kênh khác đã kể: [twist của họ, nếu có]; tránh các kiểu twist các tập gần đây đã dùng: [kiểu twist 5 tập gần nhất].
Sau đó chọn twist hợp nhất và viết bảng gieo / ứng nghiệm theo từng chương.
```
