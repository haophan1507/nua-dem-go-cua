# Danh sách sound effect cho ld001 và nguồn không dính bản quyền (2026-12-09)

Ưu tiên: **1** = phải có, **2** = nên có, **3** = có thì hay. Từ khóa viết tiếng Anh để tìm trên Freesound và Pixabay. Mỗi dòng có hai đường dẫn tìm sẵn; **chưa tải và chưa nghe file nào**, nên chưa có tên file cụ thể.

## Nguồn và mức an toàn trên YouTube

| Nguồn | Giấy phép | Rủi ro bị gắn bản quyền | Cách dùng |
|---|---|---|---|
| [YouTube Audio Library](https://studio.youtube.com/channel/UC/music) (mục Sound effects, cần đăng nhập kênh) | Dùng được cho video kiếm tiền khi kênh trong Chương trình đối tác; không cần ghi nguồn với hiệu ứng thường | **Thấp nhất**: YouTube ghi rõ không bị Content ID gắn | Dùng **trước tiên**. Kho nhỏ, thiếu nhiều tiếng chuyên (kiệu, máy thở), bù bằng nguồn dưới |
| [Freesound](https://freesound.org), lọc **Creative Commons 0** | Dùng thương mại, không cần ghi nguồn | Thấp đến vừa: có người đưa âm thanh vào bài nhạc rồi đăng ký Content ID | Chỉ lấy CC0. **Không lấy** CC BY-NC (cấm thương mại); CC BY phải ghi nguồn trong mô tả |
| [Pixabay Sound Effects](https://pixabay.com/sound-effects/) | Giấy phép Pixabay: dùng thương mại | Vừa: chính Pixabay nói một số track có thể bị Content ID gắn | Tải, lưu ảnh chụp trang giấy phép để khiếu nại nếu bị gắn |
| [Sonniss GDC Game Audio Bundle](https://sonniss.com/gameaudiogdc) (gói WAV chất lượng cao, tải miễn phí hằng năm) | Dùng thương mại, không cần ghi nguồn, không dùng để huấn luyện AI | Thấp | Rất hợp tiếng kinh dị, cửa, bước chân; đọc giấy phép của đúng năm trước khi dùng |

Nguồn tôi tìm được: [YouTube Audio Library](https://support.google.com/youtube/answer/3376882), [Pixabay FAQ](https://pixabay.com/service/faq/), [Sonniss GDC bundle](https://80.lv/articles/the-gameaudiogdc-bundle-by-sonniss), diễn đàn Freesound về giấy phép. Phần lớn là trang trung gian và diễn đàn, không phải tư vấn pháp lý.

**Không có nguồn nào bảo đảm 100% không bị gắn bản quyền.** Giấy phép "miễn phí" khác với việc không có ai đăng ký Content ID cho âm thanh đó. Cách giảm rủi ro:

1. Ưu tiên theo thứ tự: YouTube Audio Library, Sonniss, Freesound CC0, Pixabay.
2. Mỗi âm thanh phải **chồng hai đến ba lớp** hoặc chỉnh cao độ, tốc độ, thêm vang; âm thanh nguyên bản nén mỏng dễ bị khớp nhất.
3. Lập file `sfx-giay-phep.md` ghi tên file, đường dẫn trang gốc, giấy phép, ngày tải; chụp màn hình trang giấy phép. Có đủ thì khiếu nại Content ID là xong, và một lần gắn không phải gậy bản quyền.
4. Không dùng nhạc đám cưới, nhạc dân gian có thật, hoặc đoạn trích phim cho cảnh cưới ở chương 8; chỉ dùng tiếng không khí đám đông.
5. Tải về một lượt, nghe từng file, đặt vào `public/sfx/<nhóm>/` rồi mới ghi mốc vào cảnh.

## A. Tiếng nền và không khí (chạy dưới cả cảnh, lặp được)

| # | Âm thanh | Dùng ở | Từ khóa | Ưu tiên | Tìm |
|---|---|---|---|---|---|
| 1 | Gió nhẹ qua mái, gió rít qua khe | ch1 tiệm cháy, ch5, ch9 ngoài trời | wind howling eerie | 1 | [Freesound CC0](https://freesound.org/search/?q=wind+howling+eerie&f=license%3A%22Creative+Commons+0%22) [Pixabay](https://pixabay.com/sound-effects/search/wind%20howling%20eerie/) |
| 2 | Đêm làng quê: dế, ếch, côn trùng | ch1, ch7 bờ hồ, ch9 trước tiệm | night crickets frogs countryside | 1 | [Freesound CC0](https://freesound.org/search/?q=night+crickets+frogs+countryside&f=license%3A%22Creative+Commons+0%22) [Pixabay](https://pixabay.com/sound-effects/search/night%20crickets%20frogs%20countryside/) |
| 3 | Tiếng chó sủa xa, chó tru | ch1, ch5, ch9, kèm cảnh đêm | distant dog barking night | 1 | [Freesound CC0](https://freesound.org/search/?q=distant+dog+barking+night&f=license%3A%22Creative+Commons+0%22) [Pixabay](https://pixabay.com/sound-effects/search/distant%20dog%20barking%20night/) |
| 4 | Gà gáy canh khuya | ch7, ch9 (báo sáng) | rooster crow distant | 2 | [Freesound CC0](https://freesound.org/search/?q=rooster+crow+distant&f=license%3A%22Creative+Commons+0%22) [Pixabay](https://pixabay.com/sound-effects/search/rooster%20crow%20distant/) |
| 5 | Tiếng cú kêu, quạ kêu | ch3 sân phủ, ch5 | owl hoot night | 3 | [Freesound CC0](https://freesound.org/search/?q=owl+hoot+night&f=license%3A%22Creative+Commons+0%22) [Pixabay](https://pixabay.com/sound-effects/search/owl%20hoot%20night/) |
| 6 | Drone trầm đáy (ma quái, căng thẳng) | ch3 kho, ch5, ch6, ch8 | dark ambient drone horror | 1 | [Freesound CC0](https://freesound.org/search/?q=dark+ambient+drone+horror&f=license%3A%22Creative+Commons+0%22) [Pixabay](https://pixabay.com/sound-effects/search/dark%20ambient%20drone%20horror/) |
| 7 | Không khí phòng kín lạnh, tiếng ù nhẹ | ch3 kho | room tone empty cold | 2 | [Freesound CC0](https://freesound.org/search/?q=room+tone+empty+cold&f=license%3A%22Creative+Commons+0%22) [Pixabay](https://pixabay.com/sound-effects/search/room%20tone%20empty%20cold/) |
| 8 | Đám đông tiệc xì xào, tiếng bát đũa | ch8 mở cảnh | crowd murmur banquet outdoor | 1 | [Freesound CC0](https://freesound.org/search/?q=crowd+murmur+banquet+outdoor&f=license%3A%22Creative+Commons+0%22) [Pixabay](https://pixabay.com/sound-effects/search/crowd%20murmur%20banquet%20outdoor/) |
| 9 | Chợ, phố trấn ban ngày | ch1, ch2, ch9 | village market ambience | 2 | [Freesound CC0](https://freesound.org/search/?q=village+market+ambience&f=license%3A%22Creative+Commons+0%22) [Pixabay](https://pixabay.com/sound-effects/search/village%20market%20ambience/) |
| 10 | Nước hồ vỗ bờ, nước nhỏ giọt | ch7 bờ hồ, dấu chân ướt, ch8 Hạnh | water lapping shore night; water drip | 1 | [Freesound CC0](https://freesound.org/search/?q=water+lapping+shore+night&f=license%3A%22Creative+Commons+0%22) [Pixabay](https://pixabay.com/sound-effects/search/water%20lapping%20shore%20night/) · [Freesound CC0](https://freesound.org/search/?q=water+drip&f=license%3A%22Creative+Commons+0%22) [Pixabay](https://pixabay.com/sound-effects/search/water%20drip/) |
| 11 | Sóng sông, tiếng đò máy xa | ch5 bến đò (hồi ức) | river night boat engine distant | 2 | [Freesound CC0](https://freesound.org/search/?q=river+night+boat+engine+distant&f=license%3A%22Creative+Commons+0%22) [Pixabay](https://pixabay.com/sound-effects/search/river%20night%20boat%20engine%20distant/) |

## B. Tiếng động có chủ ý trong truyện

| # | Âm thanh | Dùng ở | Từ khóa | Ưu tiên | Tìm |
|---|---|---|---|---|---|
| 12 | Tiếng gõ cửa (ba tiếng, một tiếng, gõ gỗ nặng) | ch5 "Cộc cộc cộc", ch3 kiệu rung như ba cái gõ tay | door knock three times wood | 1 | [Freesound CC0](https://freesound.org/search/?q=door+knock+three+times+wood&f=license%3A%22Creative+Commons+0%22) [Pixabay](https://pixabay.com/sound-effects/search/door%20knock%20three%20times%20wood/) |
| 13 | Tiếng ho khàn của đàn ông lớn tuổi | ch1 teaser, ch3 "Khụ" hai lần | old man cough hoarse | 1 | [Freesound CC0](https://freesound.org/search/?q=old+man+cough+hoarse&f=license%3A%22Creative+Commons+0%22) [Pixabay](https://pixabay.com/sound-effects/search/old%20man%20cough%20hoarse/) |
| 14 | Kiệu gỗ rung, cọt kẹt, nghiêng | ch3, ch5, ch6 | wood creak shake furniture | 1 | [Freesound CC0](https://freesound.org/search/?q=wood+creak+shake+furniture&f=license%3A%22Creative+Commons+0%22) [Pixabay](https://pixabay.com/sound-effects/search/wood%20creak%20shake%20furniture/) |
| 15 | Tiếng "cạch" một tiếng (khóa, chốt, gỗ) | ch3, ch5 | latch click wooden; padlock click | 1 | [Freesound CC0](https://freesound.org/search/?q=latch+click+wooden&f=license%3A%22Creative+Commons+0%22) [Pixabay](https://pixabay.com/sound-effects/search/latch%20click%20wooden/) · [Freesound CC0](https://freesound.org/search/?q=padlock+click&f=license%3A%22Creative+Commons+0%22) [Pixabay](https://pixabay.com/sound-effects/search/padlock%20click/) |
| 16 | Chìa xoay trong ổ khóa to, hai vòng | ch3 quản gia khóa kho | key turn heavy lock | 1 | [Freesound CC0](https://freesound.org/search/?q=key+turn+heavy+lock&f=license%3A%22Creative+Commons+0%22) [Pixabay](https://pixabay.com/sound-effects/search/key%20turn%20heavy%20lock/) |
| 17 | Cửa sắt nặng mở, đóng, kéo chốt | ch3, ch5 | heavy iron door creak close | 1 | [Freesound CC0](https://freesound.org/search/?q=heavy+iron+door+creak+close&f=license%3A%22Creative+Commons+0%22) [Pixabay](https://pixabay.com/sound-effects/search/heavy%20iron%20door%20creak%20close/) |
| 18 | Cửa gỗ cũ kẽo kẹt, cửa sổ | ch4, ch7 | old wooden door creak window | 2 | [Freesound CC0](https://freesound.org/search/?q=old+wooden+door+creak+window&f=license%3A%22Creative+Commons+0%22) [Pixabay](https://pixabay.com/sound-effects/search/old%20wooden%20door%20creak%20window/) |
| 19 | Bước chân giày da trên gạch, xa dần | ch3 quản gia, ch5 thầy Thạch | leather shoes footsteps tile receding | 1 | [Freesound CC0](https://freesound.org/search/?q=leather+shoes+footsteps+tile+receding&f=license%3A%22Creative+Commons+0%22) [Pixabay](https://pixabay.com/sound-effects/search/leather%20shoes%20footsteps%20tile%20receding/) |
| 20 | Bước chân lê, dép lốp trên gạch vỡ | ch2 bác Lương | shuffling footsteps gravel slippers | 2 | [Freesound CC0](https://freesound.org/search/?q=shuffling+footsteps+gravel+slippers&f=license%3A%22Creative+Commons+0%22) [Pixabay](https://pixabay.com/sound-effects/search/shuffling%20footsteps%20gravel%20slippers/) |
| 21 | Bước chân trần ướt trên gạch/gỗ | ch7 dấu chân, ch8, ch9 Hạnh | wet bare footsteps wood floor | 1 | [Freesound CC0](https://freesound.org/search/?q=wet+bare+footsteps+wood+floor&f=license%3A%22Creative+Commons+0%22) [Pixabay](https://pixabay.com/sound-effects/search/wet%20bare%20footsteps%20wood%20floor/) |
| 22 | Que lửa, đèn dầu, nhang cháy | ch3, ch5 | oil lamp flame small fire crackle | 2 | [Freesound CC0](https://freesound.org/search/?q=oil+lamp+flame+small+fire+crackle&f=license%3A%22Creative+Commons+0%22) [Pixabay](https://pixabay.com/sound-effects/search/oil%20lamp%20flame%20small%20fire%20crackle/) |
| 23 | Giấy cháy, tro bay, lửa xanh nhỏ | ch5, ch6 chữ tro, ch9 đốt kiệu | paper burning fire crackle | 1 | [Freesound CC0](https://freesound.org/search/?q=paper+burning+fire+crackle&f=license%3A%22Creative+Commons+0%22) [Pixabay](https://pixabay.com/sound-effects/search/paper%20burning%20fire%20crackle/) |
| 24 | Lửa lớn cháy tiệm, gỗ nổ lách tách | ch6 cảnh cháy | house fire roaring crackling | 1 | [Freesound CC0](https://freesound.org/search/?q=house+fire+roaring+crackling&f=license%3A%22Creative+Commons+0%22) [Pixabay](https://pixabay.com/sound-effects/search/house%20fire%20roaring%20crackling/) |
| 25 | Ngọn lửa trắng bùng (whoosh lạnh, kèm gió) | ch8 kiệu bốc lửa trắng | magical fire whoosh ethereal | 1 | [Freesound CC0](https://freesound.org/search/?q=magical+fire+whoosh+ethereal&f=license%3A%22Creative+Commons+0%22) [Pixabay](https://pixabay.com/sound-effects/search/magical%20fire%20whoosh%20ethereal/) |
| 26 | Giấy rạch, giấy gấp, giấy sột soạt | ch2, ch3, ch4 | paper tear fold rustle | 2 | [Freesound CC0](https://freesound.org/search/?q=paper+tear+fold+rustle&f=license%3A%22Creative+Commons+0%22) [Pixabay](https://pixabay.com/sound-effects/search/paper%20tear%20fold%20rustle/) |
| 27 | Vải lụa sột soạt, kéo tấm màn | ch3 màn kiệu, ch8 lụa | fabric silk rustle curtain | 2 | [Freesound CC0](https://freesound.org/search/?q=fabric+silk+rustle+curtain&f=license%3A%22Creative+Commons+0%22) [Pixabay](https://pixabay.com/sound-effects/search/fabric%20silk%20rustle%20curtain/) |
| 28 | Chuỗi hạt gỗ lách cách (ông Tần) | ch2, ch6, ch8 | wooden prayer beads clicking | 3 | [Freesound CC0](https://freesound.org/search/?q=wooden+prayer+beads+clicking&f=license%3A%22Creative+Commons+0%22) [Pixabay](https://pixabay.com/sound-effects/search/wooden%20prayer%20beads%20clicking/) |
| 29 | Chuông gió, chuông nhỏ, mõ chùa | ch3, ch9 (không bắt buộc) | wind chime small; wooden fish temple | 3 | [Freesound CC0](https://freesound.org/search/?q=wind+chime+small&f=license%3A%22Creative+Commons+0%22) [Pixabay](https://pixabay.com/sound-effects/search/wind%20chime%20small/) · [Freesound CC0](https://freesound.org/search/?q=wooden+fish+temple&f=license%3A%22Creative+Commons+0%22) [Pixabay](https://pixabay.com/sound-effects/search/wooden%20fish%20temple/) |
| 30 | Điện thoại rung trên bàn | ch1 | phone vibrate table | 2 | [Freesound CC0](https://freesound.org/search/?q=phone+vibrate+table&f=license%3A%22Creative+Commons+0%22) [Pixabay](https://pixabay.com/sound-effects/search/phone%20vibrate%20table/) |
| 31 | Tiếng xe hơi: dừng, phanh, đóng cửa xe | ch1, ch2, ch9 | car door close brake stop engine idle | 1 | [Freesound CC0](https://freesound.org/search/?q=car+door+close+brake+stop+engine+idle&f=license%3A%22Creative+Commons+0%22) [Pixabay](https://pixabay.com/sound-effects/search/car%20door%20close%20brake%20stop%20engine%20idle/) |
| 32 | Tàu hỏa chạy, còi tàu xa | ch1 | train departure passing | 3 | [Freesound CC0](https://freesound.org/search/?q=train+departure+passing&f=license%3A%22Creative+Commons+0%22) [Pixabay](https://pixabay.com/sound-effects/search/train%20departure%20passing/) |
| 33 | Xô gỗ bị đá văng, rầm | ch5 | wooden bucket kick clatter | 2 | [Freesound CC0](https://freesound.org/search/?q=wooden+bucket+kick+clatter&f=license%3A%22Creative+Commons+0%22) [Pixabay](https://pixabay.com/sound-effects/search/wooden%20bucket%20kick%20clatter/) |
| 34 | Đồng hồ điểm mười hai tiếng | ch8 | clock chimes twelve bell | 1 | [Freesound CC0](https://freesound.org/search/?q=clock+chimes+twelve+bell&f=license%3A%22Creative+Commons+0%22) [Pixabay](https://pixabay.com/sound-effects/search/clock%20chimes%20twelve%20bell/) |
| 35 | Máy thở bíp bíp, rồi bíp dài rồi tắt | ch8 giường tre cậu cả | ventilator beep flatline | 1 | [Freesound CC0](https://freesound.org/search/?q=ventilator+beep+flatline&f=license%3A%22Creative+Commons+0%22) [Pixabay](https://pixabay.com/sound-effects/search/ventilator%20beep%20flatline/) |
| 36 | Ghế đổ, bàn tiệc ầm | ch8 ông Tần đứng bật dậy | chair fall over crash | 2 | [Freesound CC0](https://freesound.org/search/?q=chair+fall+over+crash&f=license%3A%22Creative+Commons+0%22) [Pixabay](https://pixabay.com/sound-effects/search/chair%20fall%20over%20crash/) |
| 37 | Nước hất, bát gỗ, tạt nước tanh | ch8 thầy Thạch | water splash thrown liquid | 2 | [Freesound CC0](https://freesound.org/search/?q=water+splash+thrown+liquid&f=license%3A%22Creative+Commons+0%22) [Pixabay](https://pixabay.com/sound-effects/search/water%20splash%20thrown%20liquid/) |
| 38 | Đèn pin bật, quét, click | ch5 | flashlight click on | 2 | [Freesound CC0](https://freesound.org/search/?q=flashlight+click+on&f=license%3A%22Creative+Commons+0%22) [Pixabay](https://pixabay.com/sound-effects/search/flashlight%20click%20on/) |

## C. Giọng người và âm thanh cảm xúc

| # | Âm thanh | Dùng ở | Từ khóa | Ưu tiên | Tìm |
|---|---|---|---|---|---|
| 39 | Tiếng khóc nữ nén, khóc nức | ch3 Đồng, ch4 cô Hà, ch8 | woman crying soft sob | 1 | [Freesound CC0](https://freesound.org/search/?q=woman+crying+soft+sob&f=license%3A%22Creative+Commons+0%22) [Pixabay](https://pixabay.com/sound-effects/search/woman%20crying%20soft%20sob/) |
| 40 | Tiếng khóc của người già nghẹn | ch9 bác Lương mở lời | old man crying sob | 3 | [Freesound CC0](https://freesound.org/search/?q=old+man+crying+sob&f=license%3A%22Creative+Commons+0%22) [Pixabay](https://pixabay.com/sound-effects/search/old%20man%20crying%20sob/) |
| 41 | Thì thầm khó nghe (ma, nhiều giọng) | ch3, ch6 | whispers creepy ghost voices | 2 | [Freesound CC0](https://freesound.org/search/?q=whispers+creepy+ghost+voices&f=license%3A%22Creative+Commons+0%22) [Pixabay](https://pixabay.com/sound-effects/search/whispers%20creepy%20ghost%20voices/) |
| 42 | Hơi thở nặng, thở gấp, thở thành khói | ch3, ch5 nấp sau kiệu | heavy breathing scared | 2 | [Freesound CC0](https://freesound.org/search/?q=heavy+breathing+scared&f=license%3A%22Creative+Commons+0%22) [Pixabay](https://pixabay.com/sound-effects/search/heavy%20breathing%20scared/) |
| 43 | Tiếng nuốt, hít vào | ch3, ch6 (nhỏ) | gasp inhale fear | 3 | [Freesound CC0](https://freesound.org/search/?q=gasp+inhale+fear&f=license%3A%22Creative+Commons+0%22) [Pixabay](https://pixabay.com/sound-effects/search/gasp%20inhale%20fear/) |
| 44 | Cười trẻ con xa (rất ít, một lần) | ch8 hồn cậu cả | child laughter distant creepy | 3 | [Freesound CC0](https://freesound.org/search/?q=child+laughter+distant+creepy&f=license%3A%22Creative+Commons+0%22) [Pixabay](https://pixabay.com/sound-effects/search/child%20laughter%20distant%20creepy/) |
| 45 | Người đàn ông thét | ch8 ông Tần bị bỏng | man scream pain | 2 | [Freesound CC0](https://freesound.org/search/?q=man+scream+pain&f=license%3A%22Creative+Commons+0%22) [Pixabay](https://pixabay.com/sound-effects/search/man%20scream%20pain/) |

## D. Hiệu ứng điện ảnh (nhấn điểm giật mình, chuyển cảnh)

| # | Âm thanh | Dùng ở | Từ khóa | Ưu tiên | Tìm |
|---|---|---|---|---|---|
| 46 | Nhịp tim đập | ch3 sau khi kiệu rung, ch5 nấp | heartbeat slow | 1 | [Freesound CC0](https://freesound.org/search/?q=heartbeat+slow&f=license%3A%22Creative+Commons+0%22) [Pixabay](https://pixabay.com/sound-effects/search/heartbeat%20slow/) |
| 47 | Giật mình ngắn (stinger, hit) | ch5 đèn pin, ch8 Hạnh bước xuống (mỗi chương tối đa một lần) | horror stinger hit short | 1 | [Freesound CC0](https://freesound.org/search/?q=horror+stinger+hit+short&f=license%3A%22Creative+Commons+0%22) [Pixabay](https://pixabay.com/sound-effects/search/horror%20stinger%20hit%20short/) |
| 48 | Tiếng vọng, reverse, riser kéo căng | ch1 sau câu mở, ch3, ch6 mở hồi ức | reverse cymbal riser tension | 2 | [Freesound CC0](https://freesound.org/search/?q=reverse+cymbal+riser+tension&f=license%3A%22Creative+Commons+0%22) [Pixabay](https://pixabay.com/sound-effects/search/reverse%20cymbal%20riser%20tension/) |
| 49 | Whoosh chuyển cảnh nhẹ | giữa các cảnh | whoosh transition soft | 2 | [Freesound CC0](https://freesound.org/search/?q=whoosh+transition+soft&f=license%3A%22Creative+Commons+0%22) [Pixabay](https://pixabay.com/sound-effects/search/whoosh%20transition%20soft/) |
| 50 | Chữ hiện trên hình (ting nhỏ, tiếng bút) | ch1 luật, ch5 tro hiện chữ | soft ping text appear; sand writing | 2 | [Freesound CC0](https://freesound.org/search/?q=soft+ping+text+appear&f=license%3A%22Creative+Commons+0%22) [Pixabay](https://pixabay.com/sound-effects/search/soft%20ping%20text%20appear/) · [Freesound CC0](https://freesound.org/search/?q=sand+writing&f=license%3A%22Creative+Commons+0%22) [Pixabay](https://pixabay.com/sound-effects/search/sand%20writing/) |
| 51 | Chuyển sang hồi ức: tiếng nước, ù ù xa | ch3, ch5, ch6 | dream flashback transition underwater hum | 2 | [Freesound CC0](https://freesound.org/search/?q=dream+flashback+transition+underwater+hum&f=license%3A%22Creative+Commons+0%22) [Pixabay](https://pixabay.com/sound-effects/search/dream%20flashback%20transition%20underwater%20hum/) |
| 52 | Tiếng chuông cuối truyện, khoảng lặng | ch9 cha tan vào lửa | single bell resonance | 3 | [Freesound CC0](https://freesound.org/search/?q=single+bell+resonance&f=license%3A%22Creative+Commons+0%22) [Pixabay](https://pixabay.com/sound-effects/search/single%20bell%20resonance/) |

**Tổng:** 52 loại âm thanh. Ưu tiên 1: 23 loại.

## Việc cần quyết, chưa làm

- **Nhạc nền** chưa có trong danh sách này; cần quyết riêng (nhạc không lời, kinh dị, tránh nhạc có Content ID).
- **Bộ trộn âm:** `build-audio.mjs` hiện ghép giọng kể; chưa có lớp hiệu ứng. Cần thêm khai báo hiệu ứng theo cảnh (mốc câu, tên file, âm lượng) rồi trộn khi render, hạ giọng kể khi hiệu ứng lớn để không át lời.
- **Tiếng "Khụ", "Cạch", "Cộc":** trong lời đọc hiện là chữ, giọng đọc sẽ đọc thành lời. Khi có hiệu ứng thật nên bỏ chữ khỏi `tts.txt` và thay bằng mốc hiệu ứng.
- **Tải file** cần bạn đồng ý từng nguồn (tên file, nguồn, dung lượng) theo quy tắc của phiên này.
## Danh sách chọn lọc nhóm ưu tiên 1 (Freesound CC0, chọn 2026-12-09)

**Chưa tải, chưa nghe thử.** Tôi chỉ đọc trang Freesound: giấy phép ghi trên trang từng file là Creative Commons 0 (đã kiểm từng trang, trừ các chỗ ghi riêng bên dưới), thời lượng lấy từ trang. Chất lượng và độ hợp phải nghe bằng tai trước khi dùng. Mỗi file khuyến nghị chồng lớp hoặc chỉnh để giảm khớp Content ID.

| Nhu cầu | Dùng ở | Ứng viên (bấm vào để nghe) | Thời lượng | Ghi chú |
|---|---|---|---|---|
| Gió rít qua cửa sổ, phòng kín | ch1, ch5, ch9 | [0203wind.wav](https://freesound.org/people/moxobna/sounds/47704/) · moxobna | 2:39 | gió quanh cửa sổ nhà cao tầng, có tiếng cửa rung; hợp nhất |
|  |  | [AMBLM wind interior howling stronger](https://freesound.org/people/LudwigMueller/sounds/202519/) · LudwigMueller | 1:59 | gió hú trong phòng, mạnh rồi nhẹ |
| Đêm làng quê: dế, ếch | ch1, ch7, ch9 | [Countryside at night with frogs, crickets, birds](https://freesound.org/people/felix.blume/sounds/645638/) · felix.blume | 9:56 | dùng làm nền, cắt đoạn |
|  |  | [Night in the countryside in Brazil](https://freesound.org/people/felix.blume/sounds/777702/) · felix.blume | 30:00 | dài, nhiều ếch nhái, nghe thử có tiếng lạ không hợp |
| Chó sủa xa | ch1, ch5, ch9 | [Distant dog going bizerk, late fall night](https://freesound.org/people/nmscher/sounds/85574/) · nmscher | 0:34 | dế nền kèm chó sủa xa; phải nghe có hợp không |
| Drone ma quái | ch3, ch5, ch6, ch8 | [Dark Slow Drone](https://freesound.org/people/kkenny101/sounds/864808/) · kkenny101 | 12:11 | rất trầm, vòng lặp dài |
|  |  | [Dark Planet, horror drone](https://freesound.org/people/szegvari/sounds/609149/) · szegvari | 1:11 | nặng hơn, dùng cho cao trào |
| Đám đông tiệc xì xào | ch8 mở cảnh | [Thailand crowd ext medium restaurant covered](https://freesound.org/people/kyles/sounds/177639/) · kyles | 2:21 | ngoài trời, tiếng thì thầm nước ngoài nên hạ nhỏ, chỉ làm nền |
|  |  | [crowd ext medium close active walla](https://freesound.org/people/kyles/sounds/450646/) · kyles | 2:56 | tiếng nói Tây Ban Nha; hạ thấp, đừng để nghe rõ |
| Gõ cửa ba tiếng | ch5, ch3 (kiệu gõ) | [Knock on door](https://freesound.org/people/jankooiker/sounds/237937/) · jankooiker | 0:00.8 | đúng ba tiếng, ngắn |
|  |  | [Knocking three times](https://freesound.org/people/SoundsForHim/sounds/412858/) · SoundsForHim | 0:03.5 | nghe như từ phía trong cửa |
|  |  | [Door Knock 42 (gói 48 tiếng gõ)](https://freesound.org/people/Ligidium/sounds/193873/) · Ligidium | 0:03 | cả gói để chọn tiếng nặng và nhẹ |
| Ho khàn đàn ông | ch1 teaser, ch3 hai lần | [Strong Double Cough](https://freesound.org/people/qubodup/sounds/743360/) · qubodup | 0:01 | hai tiếng ho liền nghe như bệnh; đúng ch3 |
|  |  | [old man cough](https://freesound.org/people/riippumattog/sounds/848383/) · riippumattog | 0:00.9 | một tiếng, trầm |
| Kiệu gỗ rung, cọt kẹt | ch3, ch5, ch6 | [Creaking in Room 8](https://freesound.org/people/Greg_Surr/sounds/590171/) · Greg_Surr | 0:03 | gỗ cọt kẹt trong cabin |
|  |  | [Wood Creak Single V10](https://freesound.org/people/Rudmer_Rotteveel/sounds/506665/) · Rudmer_Rotteveel | 0:01 | một tiếng cọt kẹt để chồng lớp |
| "Cạch" của chốt hoặc khóa gỗ | ch3, ch5 | [Wooden clicks](https://freesound.org/people/Anzbot/sounds/565027/) · Anzbot | 0:04 | nhiều tiếng gỗ khô |
|  |  | [Wooden Short Click](https://freesound.org/people/Robo9418/sounds/840321/) · Robo9418 | 0:00.1 | một tiếng rất ngắn, hợp "Cạch" |
| Chìa khóa xoay trong ổ khóa | ch3 | [LOCK AND KEY 1](https://freesound.org/people/mucky_pete7/sounds/574204/) · mucky_pete7 | 0:38 | nhiều lần mở khóa, cắt lấy hai vòng xoay |
|  |  | [opening Padlock](https://freesound.org/people/NachtmahrTV/sounds/553258/) · NachtmahrTV | 0:05 | khóa móc, nặng |
| Cửa sắt nặng, cọt kẹt | ch3, ch5 | [Metal Door Squeaking 9](https://freesound.org/people/MathewHenry/sounds/700706/) · MathewHenry | 0:02 | cửa sắt cũ kêu rít |
|  |  | [Metal Door Opening and Closing Horror](https://freesound.org/people/iammokhtari/sounds/529720/) · iammokhtari | 0:06 | mở rồi đóng |
|  |  | [Metal push door open 3](https://freesound.org/people/pagancow/sounds/15316/) · pagancow | 0:08 | cửa công nghiệp, nặng |
| Bước chân giày da trên gạch | ch3, ch5 | [Shoes Footsteps on Tiles](https://freesound.org/people/MainQND/sounds/873814/) · MainQND | 1:44 | giày da, có vọng |
|  |  | [Steady Leather Shoe](https://freesound.org/people/craigsmith/sounds/480607/) · craigsmith | 1:39 | đều, gần mic, hơi rè |
| Bước chân trần ướt | ch7, ch8, ch9 | [Footsteps, barefoot on wet tile](https://freesound.org/people/SpliceSound/sounds/338106/) · SpliceSound | 0:19 | đúng nhu cầu nhất |
|  |  | [Wet Footsteps](https://freesound.org/people/NachtmahrTV/sounds/553241/) · NachtmahrTV | 0:20 | dự phòng |
| Giấy cháy | ch5, ch6, ch9 | [Paper Burn](https://freesound.org/people/Soonus/sounds/528662/) · Soonus | 1:05 | giấy cháy đêm yên tĩnh |
|  |  | [burning-paper](https://freesound.org/people/15GKovacovaJulie/sounds/461075/) · 15GKovacovaJulie | 0:10 | ngắn, cho mỗi tờ giấy vàng |
| Lửa lớn cháy tiệm | ch6 | [Fire, Crackling, Spitting, Roaring](https://freesound.org/people/jamesdrake89/sounds/636178/) · jamesdrake89 | 4:21 | lò sưởi, không phải cháy nhà: chồng với gió, tiếng gỗ nổ, hạ cao độ |
| Ngọn lửa trắng bùng | ch8 | [Magic Fire Spell Movement](https://freesound.org/people/TheLittleCrow/sounds/761330/) · TheLittleCrow | 0:36 | nhiều tiếng "vụt" như lửa phép |
| Xe: mở, đóng cửa | ch1, ch2, ch9 | [Car Door open and close 3](https://freesound.org/people/NachtmahrTV/sounds/556690/) · NachtmahrTV | 0:05 | đủ cho cảnh quản gia mở cửa xe |
| Điểm chuông, đồng hồ | ch8 mười hai tiếng | [church bell ringing field recording](https://freesound.org/people/Garuda1982/sounds/426642/) · Garuda1982 | 3:36 | chuông nhà thờ, phải đếm đủ mười hai tiếng khi dựng |
|  |  | [ChurchBells](https://freesound.org/people/Zabuhailo/sounds/178648/) · Zabuhailo | 7:01 | dự phòng |
| Máy thở, máy theo dõi tim | ch8 | [heart monitor running, speeding up, flatlining](https://freesound.org/people/vestibule-door/sounds/668979/) · vestibule-door | 0:44 | bíp nhanh dần rồi bíp dài: đúng cảnh máy thở tắt |
|  |  | [Heartbeat with beep](https://freesound.org/people/b-train/sounds/410379/) · b-train | 0:12 | dự phòng |
| Khóc nữ | ch3, ch4, ch8 | [crying woman](https://freesound.org/people/AlucardsBride/sounds/172738/) · AlucardsBride | 0:27 | khóc nghẹn run |
|  |  | [crying](https://freesound.org/people/buzzatsea/sounds/468074/) · buzzatsea | 0:29 | nức nở nhỏ |
|  |  | [real soft crying](https://freesound.org/people/Reitanna/sounds/241544/) · Reitanna | 2:31 | dài, nhiều kiểu |
| Nhịp tim | ch3, ch5 | [heartbeat_reverb1](https://freesound.org/people/telezon/sounds/321891/) · telezon | 0:23 | có vang |
|  |  | [Heart pulse](https://freesound.org/people/14GPanskaMuzatko_Matej/sounds/419777/) · 14GPanskaMuzatko_Matej | 0:07 | bốn nhịp, thật |
| Giật mình (stinger) | ch5, ch8, mỗi chương tối đa một lần | [Horror Stinger/Impacts](https://freesound.org/people/waffle.guy/sounds/867757/) · waffle.guy | 0:10 | bốn tiếng nhấn cao độ khác nhau |
|  |  | [jump_scare2](https://freesound.org/people/bainmack/sounds/565803/) · bainmack | 0:09 | đàn guitar hai nốt lệch |
|  |  | [Stingers and Stabs 004](https://freesound.org/people/OverlookHotelRecords/sounds/840810/) · OverlookHotelRecords | 0:08 | nhấn ngắn |

### Chỗ chưa có hoặc chưa chắc

- **Nước vỗ bờ hồ ban đêm (ch7):** hai kết quả đầu có chú thích ghi công trong phần mô tả nên chưa chắc là CC0; chưa chọn. Tìm lại hoặc dùng YouTube Audio Library.
- **Tiếng thì thầm ma, thở nặng:** tìm được ứng viên nhưng thuộc nhóm ưu tiên 2; chưa chọn.
- **Đám cháy lớn (ch6):** Freesound CC0 hầu như chỉ có lò sưởi và lửa trại; nên chồng nhiều lớp. Hoặc thử Sonniss.
- **Điểm đủ mười hai tiếng (ch8):** chưa thấy tiếng chuông điểm mười hai tiếng đúng nghĩa; phải ghép tiếng chuông. Hoặc tìm trong YouTube Audio Library.

### Đã loại khi sàng

Kết quả tìm "woman crying" và "breathing" có file giọng nói người lớn không phù hợp; tôi không chọn các file đó.

## Mức âm đã chuẩn hóa (2026-12-11)

Bản tải về chênh nhau rất xa: từ −55 LUFS (chó sủa xa) đến −7 LUFS (khóc nữ). Đã chuẩn hóa bằng ffmpeg; bản gốc giữ ở `public/sfx/<tên>/goc.mp3`, bản dùng là `<tên>.mp3`.

| Loại | Mục tiêu | File |
|---|---|---|
| Nền dài, chạy dưới lời kể | −23 đến −24 LUFS | gió, đêm làng, drone, đám đông tiệc |
| Tiếng nhấn cần nghe rõ | −18 đến −20 LUFS | chó sủa xa (−19), máy thở, khóc nữ, chân trần ướt, nhịp tim, lửa trắng, giật mình, xe, chuông |
| Tiếng vừa | −21 đến −22 LUFS | giày da, giấy cháy, lửa lớn (đạt −26,5 vì tiếng lách tách rất nhọn) |
| Tiếng rất ngắn (dưới 3 giây) | đỉnh −3 dBFS | gõ cửa, cạch, kiệu cọt kẹt, ho, cửa sắt |

Thêm hai file chó sủa CC0 vì file cũ là tiếng dế có chó sủa rất xa, nâng cả file thì dế cũng to theo: `cho-sua-don` (một tiếng sủa xa, [qubodup](https://freesound.org/people/qubodup/sounds/813116/)) và `cho-sua-nhieu` (vài con chó sủa xa 16 giây, [IENBA](https://freesound.org/people/IENBA/sounds/820267/)), cùng chuẩn −19 LUFS.

Khi trộn: giọng kể khoảng −16 LUFS; tiếng nền đặt thấp hơn giọng 8–10 dB, tiếng nhấn thấp hơn 2–4 dB, hạ giọng nền khi có tiếng nhấn lớn.

## Ứng viên các loại còn thiếu (Freesound CC0, chọn 2026-12-11)

**Chưa tải, chưa nghe.** Giấy phép đã xem trên trang từng file (đều ghi Creative Commons 0). Dung lượng là bản gốc WAV trên trang; bản nghe thử mp3 nhẹ hơn nhiều. Mỗi loại hai ứng viên, ứng viên đầu là gợi ý.

| # | Nhu cầu | Ứng viên | Dài | Ghi chú |
|---|---|---|---|---|
| 10 | Nước vỗ bờ hồ đêm | [Water_Lapping_River](https://freesound.org/people/ceich93/sounds/318064/) · ceich93 | 0:59 | bờ sông ghi ban đêm, sóng nhỏ trên sỏi |
|  |  | [Small Waves Lapping on Lake Ontario](https://freesound.org/people/robotjay/sounds/518467/) · robotjay | 1:02 | hồ thật, gần, sạch |
| 41 | Thì thầm ma | [Ghostly Whispering](https://freesound.org/people/qubodup/sounds/194628/) · qubodup | 1:30 | nhiều lớp, dài, làm nền được |
|  |  | [Ghost Whispers](https://freesound.org/people/IENBA/sounds/656439/) · IENBA | 0:32 | có thể nghe ra chữ, phải nghe trước |
| 42 | Thở gấp vì sợ | [Breathing_scared](https://freesound.org/people/deleted_user_2104797/sounds/166125/) | 0:39 | thở nén sợ, trung tính |
|  |  | [Woman breathing heavily, scared](https://freesound.org/people/khenshom/sounds/534473/) · khenshom | 0:17 | nữ, hoảng; tiêu đề có nhắc ngữ cảnh khác, nghe kỹ |
| 4 | Gà gáy xa | [forrest a rooster afar](https://freesound.org/people/barkenov/sounds/406817/) · barkenov | 1:20 | gà xa, có chim |
|  |  | [Morning, Rooster, Cricket, Distant Dogs](https://freesound.org/people/soundandmelodies/sounds/818471/) · soundandmelodies | 2:46 | làng châu Á trước bình minh |
| 7 | Phòng kín lạnh, ù nhẹ | [Room Tone Low Hum](https://freesound.org/people/gchase/sounds/144046/) · gchase | 2:14 | ù trầm, lạnh |
|  |  | [Soft Room Tone](https://freesound.org/people/callmethefoo/sounds/744447/) · callmethefoo | 1:37 | rất nhỏ, trung tính |
| 9 | Chợ, phố trấn ban ngày | [market street alley morning, Beijing](https://freesound.org/people/kyles/sounds/452403/) · kyles | 4:08 | chợ châu Á, tiếng Quan Thoại, hạ nhỏ |
|  |  | [Flea market ambience](https://freesound.org/people/Frigus_XIII/sounds/494375/) · Frigus_XIII | 6:51 | đám đông châu Âu, nghe kỹ có chữ rõ không |
| 11 | Sông đêm, đò máy xa | [River Boat Engine](https://freesound.org/people/coalcon/sounds/636078/) · coalcon | 4:01 | máy gần, chất lượng thấp; phải lọc cho xa |
|  |  | [Ship Engine River](https://freesound.org/people/szegvari/sounds/530702/) · szegvari | 0:16 | ngắn, phải lặp |
| 18 | Cửa gỗ cũ kẽo kẹt | [Old Creaky Door](https://freesound.org/people/Robo9418/sounds/726860/) · Robo9418 | 0:19 | nhiều tiếng kẹt |
|  |  | [door_creak_5_long](https://freesound.org/people/Brighella/sounds/196152/) · Brighella | 0:27 | kẹt dài, chậm |
| 20 | Dép lê trên gạch | [slippers shuffle on paving](https://freesound.org/people/sturmankin/sounds/273084/) · sturmankin | 0:43 | gần gạch vỡ nhất |
|  |  | [slippers shuffle on concrete](https://freesound.org/people/sturmankin/sounds/272268/) · sturmankin | 0:38 | cùng bộ, nền xi măng |
| 22 | Đèn dầu, nến lách tách | [Crackling Flames (loop)](https://freesound.org/people/NickTayloe/sounds/813328/) · NickTayloe | 0:35 | lặp liền, nhẹ |
|  |  | [Candle Wick crackle](https://freesound.org/people/InMotionAudio/sounds/662891/) · InMotionAudio | 4:23 | đúng tiếng bấc nến; bản gốc 144 MB |
| 26 | Giấy rạch, sột soạt | [Paper tearing & crumpling](https://freesound.org/people/Caitlin_100/sounds/365510/) · Caitlin_100 | 0:19 | xé và vò |
|  |  | [paper_rustling_03](https://freesound.org/people/Spaghetto87/sounds/731484/) · Spaghetto87 | 0:10 | sạch, làm cho kịch truyền thanh |
| 27 | Vải lụa, tấm màn | [Curtains Textile Texture](https://freesound.org/people/RutgerMuller/sounds/51140/) · RutgerMuller | 0:04 | chỉ tiếng vải |
|  |  | [Opening and Closing of Curtains](https://freesound.org/people/Kate_is_yellow/sounds/708206/) · Kate_is_yellow | 0:12 | có tiếng ray nhựa |
| 30 | Điện thoại rung trên bàn | [iPhone Vibrate on Wood Table](https://freesound.org/people/steeltowngaming/sounds/537738/) · steeltowngaming | 0:10 | thu chuyên nghiệp |
|  |  | [Cell phone vibrate on table](https://freesound.org/people/SpliceSound/sounds/369839/) · SpliceSound | 0:10 | sạch |
| 33 | Xô gỗ bị đá văng | [plastic bucket drop](https://freesound.org/people/N.A.N.I./sounds/128618/) · N.A.N.I. | 0:16 | xô nhựa; chồng với tiếng gỗ dưới |
|  |  | [wooden pieces from bucket](https://freesound.org/people/Matislav/sounds/521470/) · Matislav | 0:03 | gỗ lách cách |
| 36 | Ghế đổ | [Wooden chair falls on the ground](https://freesound.org/people/Janijs/sounds/686712/) · Janijs | 0:07 | đúng nhu cầu |
|  |  | [Single Chair hits floor](https://freesound.org/people/issalcake/sounds/115923/) · issalcake | 0:06 | ghế nảy |
| 37 | Hất nước | [Small Bucket of Water](https://freesound.org/people/jbregler/sounds/693570/) · jbregler | 0:15 | đúng động tác, chất lượng thấp |
|  |  | [Splash_throw_2](https://freesound.org/people/cribbler/sounds/440431/) · cribbler | 0:01.5 | một tiếng hất |
| 38 | Bật đèn pin | [Flashlight Clicking On](https://freesound.org/people/baidonovan/sounds/187335/) · baidonovan | 0:00.6 | nút cao su |
|  |  | [Small Flashlight Click](https://freesound.org/people/Rudmer_Rotteveel/sounds/502506/) · Rudmer_Rotteveel | 0:00.1 | rất ngắn |
| 45 | Đàn ông thét đau | [Man screaming](https://freesound.org/people/Archeos/sounds/325548/) · Archeos | 0:30 | nhiều lượt để chọn |
|  |  | [Male increasing scream](https://freesound.org/people/gtrempe/sounds/542128/) · gtrempe | 0:23 | bốn lượt thét tăng dần |
| 48 | Riser, cymbal ngược | [Reverse Cymbal Shiny](https://freesound.org/people/loganzsound/sounds/774635/) · loganzsound | 0:03 | cymbal ngược cổ điển |
|  |  | [Reverse Swell 2.5s](https://freesound.org/people/Qvantor/sounds/877966/) · Qvantor | 0:03 | tổng hợp, dừng ở đỉnh |
| 49 | Whoosh chuyển cảnh nhẹ | [Whoosh Stutter Muted](https://freesound.org/people/Alex_hears_things/sounds/521052/) · Alex_hears_things | 0:04.5 | nghe xem đủ nhẹ không |
|  |  | [digital_whoosh_soft](https://freesound.org/people/ludvique/sounds/71852/) · ludvique | 0:01 | hơi điện tử |
| 50 | Ting khi chữ hiện | [Soft Notification](https://freesound.org/people/Qvantor/sounds/879787/) · Qvantor | 0:02.4 | hai nốt ấm |
|  |  | [UI Hover Glass Ping](https://freesound.org/people/Qvantor/sounds/878247/) · Qvantor | 0:00.4 | ting thủy tinh nhỏ |
| 51 | Chuyển hồi ức, ù dưới nước | [Underwater Ambience](https://freesound.org/people/Tim_Verberne/sounds/482167/) · Tim_Verberne | 2:00 | cắt vài giây, fade |
|  |  | [Underwater Ambience](https://freesound.org/people/Kinoton/sounds/393819/) · Kinoton | 5:11 | ù trầm, bọt nước |

Không có bản CC0 đúng nghĩa: xô gỗ (chồng hai file), đò máy xa (phải lọc), dép trên sỏi (dùng bản gạch), whoosh dưới nước (cắt từ nền).
