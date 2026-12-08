# Kế hoạch: đoàn diễn viên nét phẳng dùng chung

Chốt 2026-12-08. Chuẩn hình ở `references/edit-yeu-cau.md` mục "Nét phẳng". Sổ vai gốc: `art/doan-dien-vien.md` (giữ nguyên mã `dv-*`, mô tả vai lấy từ đó).

## Mục tiêu

- Mọi vai trong sổ vai có bản nét phẳng vẽ bằng code, **dùng chung cho mọi truyện**, không riêng ld001.
- Một **khung người chung** cho cả đoàn; mỗi vai chỉ là một bản mô tả (tóc, mũ, râu, kính, áo, dáng, da). Hai cảnh khác nhau gọi cùng mã vai thì ra cùng một nhân vật.
- Tư thế và biểu cảm là thông số của khung chung, không vẽ riêng cho từng cảnh.

## Hiện có

- `src/hoat-hinh/phang/NguoiPhang.tsx`: Đồng (`dv-co-gai-tre`) đã duyệt. Giữ nguyên tỉ lệ, cỡ viền, cách cử động (biểu cảm chuyển 8 khung, chớp mắt, thở, bước chân, run, mồ hôi, hít mũi, nói, `quay`, `lat`, `vienSang`).
- `src/hoat-hinh/phang/ThuPhang.tsx`: bản thử 1 phút. Sau khi đổi, bản thử phải ra hình giống hệt bản đã duyệt (`out/ld001/thu-phang-2.mp4`).

## Cấu trúc file

| File | Nội dung |
|---|---|
| `src/hoat-hinh/phang/vai.ts` | Kiểu `VaiPhang` và bảng `DOAN: Record<string, VaiPhang>` cho 26 vai |
| `src/hoat-hinh/phang/toc.tsx` | Các kiểu tóc, mũ, râu, kính, nếp nhăn. Mỗi hàm trả về phần vẽ sau thân, sau mặt, trước mặt |
| `src/hoat-hinh/phang/ao.tsx` | Các kiểu áo, quần, giày, tay áo |
| `src/hoat-hinh/phang/NguoiPhang.tsx` | Khung người: nhận `vai` (mã hoặc bản mô tả), tư thế `tu`, `ma` (hồn ma) và mọi props cử động hiện có |
| `src/hoat-hinh/phang/BangDoan.tsx` | Hai `Still`: bảng cả đoàn, bảng tư thế và biểu cảm |

## Kiểu `VaiPhang`

```ts
type VaiPhang = {
  ten: string;                 // mô tả ngắn, hiện dưới hình trên bảng
  da: string; toc: string;     // màu da, màu tóc
  kieuToc: 'duoiNgua' | 'ngan' | 'huiCua' | 'vuotNguoc' | 'chaiDau' | 'hoi' | 'cao' | 'buiThap' | 'buiCao'
         | 'xoanNgan' | 'bimDoi' | 'bimMot' | 'maiBang' | 'bob' | 'daiUot' | 'toiNgan';
  mu?: 'khanXep' | 'nonLa' | 'khanMoQua' | 'muCongAn'; mauMu?: string;
  rau?: ('ria' | 'riaMong' | 'de' | 'lunPhun')[]; mauRau?: string;
  kinh?: boolean;
  mat?: 'cham' | 'him' | 'cong';   // chấm (mặc định), híp mi (lạnh lùng), cong (hiền)
  tuoi?: 0 | 1 | 2;                 // 1: nếp mũi má; 2: thêm nếp trán, bọng mắt
  maHop?: boolean; ma?: boolean;    // ma: da xám, không má hồng (chỉ dv-ma-nu-ao-do vẽ sẵn kiểu này)
  maHong?: boolean;                 // má hồng: nữ và trẻ con
  ao: {kieu: 'aoYem' | 'baBa' | 'soMi' | 'vest' | 'aoDai' | 'caSa' | 'thun' | 'dongPhuc';
       mau: string; phu?: string;   // phu: yếm, sơ mi trong vest, viền
       tayNgan?: boolean; caVat?: string; tranhHat?: boolean};
  quan: {mau: string; kieu?: 'dai' | 'sooc' | 'xanGau'};
  giay: 'giay' | 'dep' | 'chanTran'; mauGiay?: string;
  dang?: {cao?: number; rong?: number; gu?: number; dauTo?: number}; // cao: 1 người lớn, 0.62 trẻ 7 tuổi, 0.75 trẻ 12 tuổi
};
```

## Khung người

- Gốc ở giữa hai bàn chân. Hình học tính từ `dang`: chân `88*cao`, hông `-(chân+4)`, thân `130*cao`, vai = hông − thân, tâm mặt = vai − 70 (gù thì hạ đầu thêm `14*gu`). Rộng vai `58*rong`, rộng hông `70*rong`. Người lớn chuẩn phải ra **đúng tọa độ của Đồng hiện tại** (vai −222, hông −92, tâm mặt −292).
- Vẽ đầu trong hệ tọa độ lấy tâm mặt làm gốc, rồi dịch tới vị trí. Mọi chi tiết mặt dời theo `fx = quay*18` như bây giờ.
- Thứ tự lớp: phần tóc sau lưng (đuôi ngựa, tóc dài), chân, tay sau, thân, chi tiết áo, bóng nửa thân, tay trước, tóc sau đầu, mặt, nếp nhăn, má, mắt, mày, mũi, miệng, râu, tóc trước, mũ, kính, mồ hôi.
- **Tư thế `tu`**: `dung` (mặc định), `ngoi` (hạ thân `0.45*chân`, cẳng chân ngắn, đầu gối hơi xòe), `quy` (hạ thân `chân − 8`, đùi thành một hình bầu dục màu quần ngang đáy), `xom` (hạ thân `0.75*chân`, hai đầu gối xòe hai bên, bàn chân dưới). Tay vẫn theo `tayT`, `tayP`.
- **Áo dài, cà sa** che chân: thân kéo xuống gần đất, loe ra hai bên; tay áo rộng.
- **Tay ngắn**: ống tay dài khoảng nửa tay, phần còn lại màu da.
- **Quần**: `sooc` thì nửa dưới chân màu da; `xanGau` thì 30% dưới màu da.
- **Giày**: `giay` bầu dục sẫm; `dep` bàn chân màu da kèm vạch đế sẫm; `chanTran` bàn chân màu da.
- **Hồn ma** (prop `ma: number`, 0..1): lọc màu xám xanh, viền sáng lạnh, mờ theo `ma`, chân tan dần (mask dưới lên). Dùng cho mọi vai.
- Trẻ con (`cao` < 0.8): đầu giữ cỡ, thân và chân ngắn.
- Mắt `him`: một đường mi ngang che nửa trên con ngươi. Mắt `cong`: lúc thường là con ngươi chấm, mi dưới cong nhẹ. Nam: mày dày hơn (8), không má hồng. Tóc bạc thì mày cùng màu tóc.

## Bảng vai (mô tả theo `art/doan-dien-vien.md`)

| Mã | Tóc, mũ, râu | Áo, quần, giày | Dáng, mặt |
|---|---|---|---|
| `dv-co-gai-tre` | `duoiNgua` đen | `aoYem` áo #2e3452, yếm #ece2c6; quần nâu; giày | giữ như bản đã duyệt |
| `dv-co-gai-tre-2` | `bob` đen | `soMi` xanh nhạt; quần jean; giày | nhanh nhẹn |
| `dv-chang-trai-tre` | `ngan` đen | `soMi` tay ngắn trắng ngà; quần xám; dép | `rong` 0.9 |
| `dv-chang-trai-quyen-quy` | `chaiDau` đen | `vest` tối, sơ mi trắng, cà vạt đỏ sẫm; giày | mắt `him` |
| `dv-dan-ong-gay` | `toiNgan` xám đen; râu `lunPhun`, `riaMong` | `baBa` nâu bạc; quần nâu `xanGau`; chân trần | `rong` 0.85, `maHop`, `tuoi` 1, da sạm |
| `dv-phu-nu-trung-nien` | `xoanNgan` đen | `baBa` hoa nhạt; quần tối; dép | `rong` 1.1, `tuoi` 1, má hồng |
| `dv-dai-gia` | `vuotNguoc` bạc | `vest` tối, sơ mi trắng mở cổ; giày | `rong` 1.3, `tuoi` 2, mắt `him` |
| `dv-ong-cu` | `hoi` chỏm bạc; `ria` bạc | `baBa` xám; quần tối; chân trần | `gu` 1, `tuoi` 2 |
| `dv-ba-cu` | `buiCao` bạc | `baBa` nâu; quần tối; dép | `gu` 1.5, `cao` 0.92, `tuoi` 2 |
| `dv-thay-cung` | mũ `khanXep` đen; râu `de`, `riaMong` | `aoDai` đen, quần trắng ngà; giày | `cao` 1.08, `rong` 0.85, `maHop`, `tuoi` 1 |
| `dv-cong-an` | `huiCua` đen; mũ `muCongAn` | `dongPhuc` xanh ô liu; giày | dáng thẳng |
| `dv-can-bo-xa` | `chaiDau` muối tiêu; kính | `soMi` trắng tay ngắn; quần xanh tối; giày | `tuoi` 1 |
| `dv-be-gai` | `bimDoi` đen | `thun` hồng; quần `sooc`; dép | `cao` 0.62, má hồng |
| `dv-be-trai` | `huiCua` đen | `thun` trắng; quần `sooc` xanh rêu; dép | `cao` 0.65 |
| `dv-ma-nu-ao-do` | `daiUot` đen, lọn che nửa mặt | `aoDai` đỏ #a3131d; chân trần | da xám xanh, `ma` |
| `dv-thieu-nu` | `bimMot` đen | `baBa` xanh sage; quần nâu; dép | má hồng |
| `dv-be-gai-2` | `maiBang` đen | `thun` vàng nghệ; quần `sooc` xanh; dép | `cao` 0.75 |
| `dv-ba-cu-2` | `buiThap` bạc; mũ `nonLa` | `baBa` nâu bạc; quần tối; chân trần | da sạm, `tuoi` 2 |
| `dv-phu-nu-tre` | `buiThap` đen | `baBa` xanh nhạt; quần tối; dép | má hồng |
| `dv-dan-ong-trung-nien` | `ngan` đen | `soMi` xanh bạc; quần nâu `xanGau`; chân trần | da sạm, `tuoi` 1 |
| `dv-su-thay` | `cao` (đầu cạo) | `caSa` nâu, tràng hạt; dép | `tuoi` 2 |
| `dv-dan-lang` | mũ `nonLa` | `baBa` nâu; quần tối; dép | |
| `dv-quan-gia` | `chaiDau` đen; `riaMong` | `vest` tối, sơ mi trắng, nơ hoặc cà vạt đen; giày | mắt `him` |
| `dv-dan-lang-nam` | `ngan` xám đen | `soMi` bạc màu; quần nâu; dép | `tuoi` 1 |
| `dv-dan-lang-nu` | `buiThap` đen; mũ `khanMoQua` | `baBa` xanh rêu; quần đen; dép | `tuoi` 1 |
| `dv-co-gai-lang` | `buiThap` đen | `baBa` vải thô bạc; quần nâu; chân trần | mặt tròn, mắt `cong`, má hồng |

## Bảng duyệt

- `Still` id `BangDoanPhang`, 2400×1600, nền xám trung tính `#8a8a8a`: 26 vai đứng thẳng, nhìn thẳng, biểu cảm `thuong`, xếp 7 cột, cùng một tỉ lệ để thấy cao thấp. Dưới mỗi vai ghi mã và mô tả ngắn.
- `Still` id `BangTuThePhang`, 2400×1200: hàng 1 là `dv-co-gai-tre` ở 4 tư thế (đứng, ngồi, quỳ, ngồi xổm) và `quay` −1, 0, 1; hàng 2 là 7 biểu cảm; hàng 3 là `dv-ong-cu`, `dv-dai-gia`, `dv-thay-cung` ở tư thế ngồi và quỳ, và `dv-dan-ong-gay` với `ma` 1.
- Đăng ký hai Still trong `src/Root.tsx`.

## Xong khi

1. `npx tsc --noEmit -p .` sạch.
2. Bản thử `ThuPhang` vẫn chạy, Đồng ra hình như cũ (so khung 772 và 1491 với bản trước).
3. Hai bảng render được bằng `npx remotion still`, xem bằng mắt: không vai nào lệch tỉ lệ, viền đều, tóc mũ không lệch khỏi đầu, áo không tràn ra ngoài thân.
4. `art/doan-dien-vien.md` thêm cột hoặc ghi chú "bản nét phẳng: có" cho từng vai.

Không commit. Không sửa các cảnh cũ trong `src/tap/ld001/`.

## Kết quả (2026-12-08)

Sonnet dựng theo kế hoạch; Claude review và sửa. `tsc` sạch; Đồng trong `ThuPhang` khung 772 giống bản đã duyệt. Bảng: `out/doan-phang/bang-doan.png`, `out/doan-phang/bang-tu-the.png` (render lại bằng `npx remotion still BangDoanPhang|BangTuThePhang <file>`).

- Lệch kế hoạch, giữ lại: thêm `nam` (mày dày, không má hồng) và `ao.tayRong` (áo thụng); trẻ con thân hẹp hơn một chút.
- Sửa khi review: tư thế quỳ thành hai đùi chúc về phía người xem (bản đầu như cái đĩa); người béo có bụng phình (`rong` > 1.2), đại gia `rong` 1.45; búi thấp nhỏ lại, ló sau gáy; ông cụ thành vài sợi tóc bạc trên tai (bản đầu giống tai); thầy cúng bỏ tóc trùm quanh mặt (`kieuToc: 'cao'` dưới khăn xếp).
- `quay` chỉ dời mặt 18 đơn vị, đúng như bản thử đã duyệt; trên bảng thu nhỏ khó thấy, không phải lỗi.
- Còn bỏ ngỏ: hồn ma chưa có viền sáng lạnh riêng; chưa có tư thế nằm, chạy; chưa có trang phục cưới, tang.
- Sửa sau góp ý (2026-12-08): tay xoay ngược dấu nên một tay chéo trước ngực, một tay khuất sau lưng, nhìn như cụt tay. Nay `goc` dương là giơ tay ra ngoài; tay buông có hai bên thân. Đã soát lại bảng đoàn, bảng tư thế và cảnh sợ hãi, cảnh với tay tới kiệu trong bản thử.
