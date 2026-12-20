// Chương 5 ld003 (Tay phải), cảnh 31–38. Lối viết gọn D, M, C, H, E ở gon.tsx.
import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {tinhHinh} from '../../../hoat-hinh/phang/ao';
import {DOAN} from '../../../hoat-hinh/phang/vai';
import {CanhNhip, type DanCanh, type Nhip} from '../../../hoat-hinh/phang/nhip';
import {khachCua} from './chuong-3';
import {quanA, Svg, Y} from './chung';
import {CanNamCua, GheTua} from './do-ld003';
import {BatPho, CaiBong, DongHoCan} from './do-quan';
import {BatCam, CanBatCon, CanKeo, CanMuc, CanQuetBot, lopMay, NgonTayMoi, SapPhu, SoDoNha, TranNha, uotNguoi} from './do-sau';
import {GHE_A} from './nen-quan';
import {C, chu, CN, D, DEN_NHA, E, GN, KHOI_NOI, M, NamGiuong, PHONG, SANG_VANG} from './gon';

const IM = 'ld003-quan-pho-im'; // từ hôm hai mươi đài đã tắt, quầy không có ai
const HIEN = 'ld003-hien', VU = 'ld003-vu';
// ======================================================================== cảnh 31: cả ngõ ngồi nhớ lại
const DAN31: DanCanh = {
  nen: 'ngo-hem', gio: 'chieu', y: Y, s: 1.15,
  nguoi: {nam: {vai: 'dv-dan-lang-nam', x: 190, h: 1}, nu: {vai: 'dv-dan-lang-nu', x: 500, h: 1}, to: {vai: 'ld003-to-truong', x: 810, h: 0}, vo: {vai: 'dv-nong-dan-vo', x: 1120, h: -1}, cu: {vai: 'dv-ba-cu', x: 1770, h: -1}},
  vat: {sap: {C: SapPhu, x: 1450, y: Y + 40}},
};
const NHA31 = GN('-chieu', 20, {gio: 'chieu', nguoi: {thu: {vai: 'ld003-thu', x: 470, y: Y - 30, tu: 'boGoi', h: -1}, me: {vai: 'ld003-me', x: 800, h: -1}}});
const DONG31 = GN('-dong', 20, {gio: 'chieu', nguoi: {thu: {vai: 'ld003-thu', x: 760, y: Y - 30, tu: 'boGoi', h: -1}, me: {vai: 'ld003-me', x: 440, h: -1}}});
const dai = {nhin: 0, bieu: 'lo' as const};
// @@canh 31
export const NHIP31: Nhip[] = [
  D('Chiều hôm ấy, cả ngõ', 'cả ngõ không ai đi làm nổi', [960, 600], [1.0, 1.05], {}, {chuyen: {vao: 'den', dai: 0.8}}),
  D('Người ta tụ lại', 'cạnh sạp rau phủ bao tải ướt', [1300, 760], [1.3, 1.4], {vo: {nhin: 1, nhinY: 0.4, bieu: 'buon'}, cu: {nhin: -1, nhinY: 0.4, bieu: 'buon'}}, {doiMat: false}),
  E(D('Mẹ đứng trong nhà', 'mẹ nhìn ra, Thư ngồi thụp ôm gối', [620, 660], [1.2, 1.3], {me: {nhin: -1, bieu: 'lo'}, thu: {nhin: -0.6, nhinY: 0.3, bieu: 'lo'}}, {doiMat: false}), NHA31),
  D('Lúc đầu họ chỉ bàn', 'bàn chuyện hương khói', [650, 600], [1.2, 1.25], {to: {nhin: -1, noi: ['Lúc đầu họ chỉ bàn']}}),
  M('Rồi bác tổ trưởng', 'im lặng giữa chừng, nhíu mày', 'to', {nhin: 0.4, nhinY: 0.2, bieu: [[0, 'thuong'], [1.2, 'nghiNgo']]}),
  M('Này, dạo này các bà', 'có hay đi ăn phở không', 'to', {nhin: -0.8, bieu: 'nghiNgo', noi: [['Này, dạo này các bà', 0, -0.5]]}, {giu: true, phong: [1.4, 1.46]}),
  D('Không ai cười', 'không ai cười', [650, 600], [1.1, 1.14], {nam: dai, nu: dai, to: {nhin: -0.6}, vo: {nhin: -1, bieu: 'lo'}}, {doiMat: false}),
  M('Một bà thím từ từ', 'bà thím đặt tay lên cổ họng', 'nu', {nhin: 0.4, bieu: 'lo', tayMat: {P: [[0, 0], [1.0, 0.72]]}, noi: ['Có, thím nói', 'Nước dùng thơm mùi']}),
  D('Tôi ngồi cái ghế thứ hai', 'tôi cũng ngồi ghế thứ hai', [650, 600], [1.2, 1.25], {nu: {nhin: 1, noi: ['Tôi ngồi cái ghế']}, vo: {nhin: -1, bieu: 'lo', noi: [['Tôi cũng ngồi', 0, -0.5]]}, to: {nhin: 0.5}}),
  D('Rồi cả đám', 'cả đám xôn xao', [800, 600], [1.0, 1.08], {nam: {nhin: 1, noi: ['Rồi cả đám'], bieu: 'lo'}, nu: {nhin: -1, noi: ['Rồi cả đám'], bieu: 'lo'}, vo: {nhin: 1, noi: ['Rồi cả đám']}, cu: {nhin: -1, noi: ['Rồi cả đám']}}),
  E(D('Người nhớ cái đài', 'cái đài vỏ xanh', [1640, 420], [1.9, 2.0]), quanA()),
  E(D('Người nhớ cái đài', 'cái ghế cuối kênh một chân', [1570, 900], [1.9, 2.0], {}, {lech: 2.4}), quanA()),
  E(D('Họ tả cùng một cái quán', 'cùng một cái quán', [960, 560], [1.0, 1.1], {}, {them: [KHOI_NOI]}), quanA()),
  D('Chỉ đến khi có người', 'quán ấy nằm ở đâu, tất cả ngẩn ra', [650, 600], [1.1, 1.2], {nam: {nhin: 0.6, bieu: [[0, 'thuong'], [1.7, 'dai']]}, nu: {nhin: -0.4, bieu: [[0, 'thuong'], [1.7, 'dai']]}, to: {nhin: 0.5, bieu: [[0, 'nghiNgo'], [1.7, 'dai']], noi: [['Chỉ đến khi', 0, -1.2]]}, vo: {nhin: -0.6, bieu: [[0, 'thuong'], [1.7, 'dai']]}}, {doiMat: false}),
  D('Không ai nhớ mình đã', 'đi đường nào, trả tiền cho ai', [500, 600], [1.35, 1.45], {nam: {nhin: 0.4, nhinY: -0.5, bieu: 'nghiNgo'}, nu: {nhin: -0.4, nhinY: 0.4, bieu: 'lo'}, to: {nhin: 0, bieu: 'lo'}}, {doiMat: false}),
  M('Hình như là ở trong', 'trong nhà cô thợ may', 'to', {nhin: 0, bieu: 'lo', noi: [['Hình như là ở trong', 0, -1.4]]}),
  D('Từng người một quay', 'từng người một quay nhìn về nhà tôi', [780, 560], [1.15, 1.35], {nam: {...dai, giat: [0.1]}, nu: {...dai, giat: [0.5]}, to: {...dai, giat: [0.8]}, vo: {...dai, giat: [1.1]}, cu: {...dai, giat: [1.3]}}, {doiMat: false, cang: true}),
  E(D('Mẹ kéo cánh cửa sắt', 'mẹ kéo cửa sắt, tay run', [560, 620], [1.25, 1.4], {me: {nhin: -1, bieu: 'lo', tayT: 78, run: true}, thu: {nhin: -0.6, nhinY: -0.6, bieu: 'hoangSo', giat: [1.3]}}, {doiMat: false, rung: [0.2]}), DONG31),
];
export const Canh31: React.FC = () => <CanhNhip dan={DAN31} nhip={NHIP31} mo={[true, false]} />;

// ======================================================================== cảnh 32: hai chú công an
const TOI32 = GN('-toi', 20, {gio: 'dem', nguoi: {thu: {vai: 'ld003-thu', x: 1330, h: 0}, khai: {vai: 'ld003-khai', x: 960, h: 1}, me: {vai: 'ld003-me', x: 560, h: -1}}});
const DAN32 = GN('-820', 21, {nguoi: {hien: {vai: HIEN, x: 250, h: 1}, vu: {vai: VU, x: 570, h: 1}, thu: {vai: 'ld003-thu', x: 900, h: -1}, me: {vai: 'ld003-me', x: 1215, h: -1}, khai: {vai: 'ld003-khai', x: 1640, h: -1}}});
const HOI32 = GN('-820', 21, {nguoi: {hien: {vai: HIEN, x: 480, y: Y - 96, tu: 'ghe', h: 1, cam: {T: 'soTayCongAn'}}, vu: {vai: VU, x: 170, h: 1}, thu: {vai: 'ld003-thu', x: 1130, h: -1}, me: {vai: 'ld003-me', x: 815, h: -1}, khai: {vai: 'ld003-khai', x: 1500, h: -1}}, vat: {ghe: {C: GheTua, x: 480, y: Y}}});
// @@canh 32
export const NHIP32: Nhip[] = [
  E(D('Đêm ấy nhà tôi', 'không ai nói với ai câu nào', [960, 600], [1.0, 1.06], {thu: {nhin: 0.4, nhinY: 0.5, bieu: 'buon'}, khai: {nhin: 0, nhinY: 0.5, bieu: 'buon'}, me: {nhin: -1, bieu: 'buon'}}, {doiMat: false, them: [DEN_NHA]}), TOI32),
  C('Tôi nằm đếm từng', 'nằm đếm tiếng đồng hồ', <NamGiuong ds={[{vai: 'ld003-thu', x: 960, bieu: 'lo', nhinY: -0.2}]} toi={0.42} />),
  C('Nhưng hơn tám giờ', 'hơn tám giờ sáng', <DongHoCan gio={[[0, 8.33]]} />, {them: [chu('22 THÁNG SÁU', 0.2, 2.2, 270, 540, 60, -4)]}),
  E(D('Nhưng hơn tám giờ', 'có người gõ cửa', [620, 600], [1.2, 1.28], {thu: {nhin: -1, bieu: 'lo', giat: [0.3]}, me: {nhin: -1, bieu: 'lo'}}, {lech: 2.2, doiMat: false, an: ['khai', 'hien', 'vu'], them: [chu('CỘC CỘC CỘC', 0.2, 1.4, 380, 560, 92, -6)]}), DAN32),
  E(D('Đứng ngoài hiên', 'hai chú công an phường', [430, 600], [1.25, 1.32], {hien: {nhin: 0.4}, vu: {nhin: 0.4}}, {doiMat: false, an: ['thu']}), DAN32),
  M('Người đi trước tên', 'chú Hiển, tóc muối tiêu', 'hien', {nhin: 0.5}),
  M('Người đi sau còn trẻ', 'mắt thâm quầng mà vẫn cười', 'vu', {nhin: 0.4, bieu: 'vui'}),
  D('Anh cúi xuống ngang', 'anh cúi xuống ngang tầm mắt', [740, 700], [1.5, 1.56], {vu: {nhin: 1, bieu: 'vui', noi: [['Anh cúi xuống ngang', 0.4, -1.6]]}, thu: {nhin: -1, nhinY: -0.2}}, {doi: {vu: {tu: 'xom', x: 600}}, an: ['hien', 'me', 'khai']}),
  C('Anh cúi xuống ngang', 'một cái kẹo dừa', <CanKeo dua />, {lech: 2.4}),
  E(D('Chú Hiển ngồi xuống', 'mở sổ ra', [660, 660], [1.25, 1.3], {hien: {nhin: 0.2, nhinY: 0.7, tayT: 58}}, {an: ['khai']}), HOI32),
  E(M('Ba người mất cùng', 'ba người mất cùng một giờ', 'hien', {nhin: 0.8, nhinY: -0.2, tayT: 58, noi: [['Ba người mất cùng', 0, -0.8], 'Trưa hôm kia cả ba']}), HOI32),
  E(D('Từ chiều qua, cả ngõ', 'cả ngõ lên phường khai', [660, 620], [1.15, 1.22], {hien: {nhin: 1, tayT: 58, noi: [['Từ chiều qua', 0, 0]]}, me: {nhin: -1, bieu: 'lo'}, vu: {nhin: 1}}, {an: ['khai']}), HOI32),
  E(M('Nhà chị có bán phở', 'mẹ: chỉ sửa quần áo thôi anh ạ', 'me', {nhin: -0.8, nhinY: 0.2, bieu: [[0, 'lo'], [1.3, 'cuoiGuong']], noi: [['Nhà em chỉ sửa', 0, -0.5]]}), HOI32),
  E(D('Chú Hiển gật đầu', 'ghi một dòng, quay sang tôi', [800, 660], [1.3, 1.36], {hien: {nhin: 1, nhinY: [[0, 0.7], [1.4, 0.6], [1.8, 0]], tayT: 58, tayP: 50}, thu: {nhin: -1, bieu: 'lo'}}, {an: ['khai'], doiMat: false}), HOI32),
  E(M('Hôm ấy cháu ở nhà', 'cháu có thấy họ ăn gì ở đây không', 'hien', {nhin: 0.9, nhinY: 0.2, tayT: 58, noi: ['Hôm ấy cháu ở nhà', 'Cháu có thấy ba']}), HOI32),
  C('Cái kẹo dừa chảy', 'kẹo chảy dính trong lòng bàn tay', <CanKeo chay />, {phong: [1.2, 1.4], tam: [960, 640]}),
  E(M('Tôi nhìn mẹ, nhìn', 'nhìn mẹ, nhìn anh, nhìn đôi dép', 'thu', {liec: [[0, -0.9], [0.9, -0.9], [1.2, 0.9], [2.5, 0.9], [2.8, 0]], nhinY: [[0, -0.2], [2.5, -0.2], [2.9, 0.9]], bieu: 'lo'}), HOI32),
  E(M('Cháu không biết ạ', 'cháu không biết ạ', 'thu', {nhin: -0.5, nhinY: 0.6, bieu: 'buon', noi: [['Cháu không biết', 0, -0.4]]}, {phong: [1.95, 2.05]}), HOI32),
];
export const Canh32: React.FC = () => <CanhNhip dan={DAN32} nhip={NHIP32} />;

// ======================================================================== cảnh 33: tay phải đặt lên nắm cửa kho
const DAN33 = CN('', {nguoi: {thu: {vai: 'ld003-thu', x: 400, h: 1}, hien: {vai: HIEN, x: 800, h: -0.4, cam: {T: 'soTayCongAn'}}, vu: {vai: VU, x: 1120, h: -1}, me: {vai: 'ld003-me', x: 1430, h: -1}}});
const XEM_BEP = PHONG('ld003-bep', {gio: 'ngay', nguoi: {hien: {vai: HIEN, x: 420, h: 1}, vu: {vai: VU, x: 1180, h: 1}}});
// @@canh 33
export const NHIP33: Nhip[] = [
  E(M('Đó là lần thứ hai', 'lần thứ hai tôi im lặng', 'thu', {nhin: 0, nhinY: 0.5, bieu: 'buon'}), HOI32),
  E(D('Lần thứ nhất là lúc', 'ba người đi ra ngõ dưới nắng', [900, 600], [1.1, 1.16], {a: {di: {x: -150}, nhin: -1}, b: {di: {x: 260}, nhin: -1}, c: {di: {x: 560}, nhin: -1}, thu: {nhin: -1, bieu: 'buon'}}, {doiMat: false}),
    GN('-12', 19, {nguoi: {a: {vai: 'ld003-rau-uot', x: 260}, b: {vai: 'ld003-hang-uot', x: 600}, c: {vai: 'ld003-om-uot', x: 930}, thu: {vai: 'ld003-thu', x: 1400, h: -1}}})),
  E(D('Chú Hiển không hỏi', 'đứng dậy, xin xem qua nhà', [560, 600], [1.2, 1.25], {hien: {nhin: 1, noi: [['Chú đứng dậy', 0.5, -0.2]]}, me: {nhin: -1, bieu: 'lo'}}), {...HOI32, nguoi: {hien: {vai: HIEN, x: 460, h: 1, cam: {T: 'soTayCongAn'}}, me: {vai: 'ld003-me', x: 820, h: -1}}}),
  E(D('Chú nhìn gầm cầu thang', 'nhìn bếp, mở từng nắp nồi', [900, 620], [1.15, 1.22], {hien: {di: {x: 840, tu: 0, den: 2.0}, nhin: 0.6, nhinY: 0.4, tayP: 50}, vu: {nhin: 1}}, {doiMat: false}), XEM_BEP),
  D('Chú nhìn gầm cầu thang', 'dừng lại trước hai cánh cửa xanh rêu', [820, 560], [1.0, 1.1], {hien: {nhin: -0.2, tayT: 40}, vu: {nhin: -1}, me: {nhin: -1, bieu: 'lo'}, thu: {nhin: 1, bieu: 'lo'}}, {lech: 3.0, doiMat: false}),
  D('Hai cửa này là cửa', 'hai cửa này là cửa gì đây chị', [1000, 600], [1.2, 1.24], {hien: {nhin: 1, tayT: 40, noi: ['Hai cửa này']}, me: {nhin: -1, bieu: 'lo'}}),
  M('Bên phải là nhà vệ', 'bên trái là cái kho để đồ cũ', 'me', {nhin: -0.8, bieu: 'cuoiGuong', noi: ['Bên phải là nhà', 'Bên trái là cái']}, {giu: true, phong: [1.5, 1.55]}),
  D('Chú Hiển cầm quyển sổ', 'sổ ở tay trái', [800, 660], [1.6, 1.7], {hien: {nhin: -0.4, tayT: 56}}, {an: ['vu', 'thu']}),
  C('Tôi nhìn bàn tay phải', 'bàn tay phải đặt lên nắm cửa kho', <CanNamCua da={khachCua(HIEN).da} mauTay={khachCua(HIEN).tay} ngap={16} nam={52} tay="P" />, {tam: [820, 560], phong: [1.0, 1.15], them: [chu('TAY PHẢI', 1.4, 5.0, 1440, 220, 92, 3)]}),
  M('Tay phải thì chỉ có', 'tay phải thì chỉ có tường gạch', 'thu', {nhin: 0.8, bieu: [[0, 'lo'], [0.6, 'nheNhom']]}),
  M('Bảy tuần nay tôi đã', 'thử cả trăm lần, chưa sai lần nào', 'thu', {nhin: 0.8, bieu: 'nheNhom'}, {phong: [1.95, 2.05]}),
];
export const Canh33: React.FC = () => <CanhNhip dan={DAN33} nhip={NHIP33} />;

// ======================================================================== cảnh 34: cửa mở ra cái quán
const DAN34: DanCanh = {...DAN33, nen: 'ld003-cuoi-nha-mo', nguoi: {thu: {vai: 'ld003-thu', x: 400, h: 1}, hien: {vai: HIEN, x: 850, h: -1, cam: {T: 'soTayCongAn'}}, vu: {vai: VU, x: 1148, h: -1}, me: {vai: 'ld003-me', x: 1455, h: -1}, khai: {vai: 'ld003-khai', x: 1770, h: -1}}};
// @@canh 34
export const NHIP34: Nhip[] = [
  D('[nam-cua]', 'cửa mở, mùi hồi mùi quế ùa ra', [860, 560], [1.0, 1.1], {hien: {nhin: -1, bieu: [[0, 'thuong'], [1.4, 'nghiNgo']], tayT: [[0, 74], [1.2, 74], [2.0, 40]]}, vu: {nhin: -1, ngui: [[1.4, 3.6]]}, me: {nhin: -1, bieu: 'lo'}, khai: {nhin: -1}, thu: {nhin: 1, bieu: [[0, 'nheNhom'], [1.5, 'hoangSo']], giat: [1.5]}}, {nen: 'ld003-cuoi-nha-mo-dan', doiMat: false}),
  M('Cánh cửa mở rộng', 'ánh vàng hắt lên mặt chú Hiển', 'hien', {nhin: -0.9, bieu: 'nghiNgo'}, {them: [SANG_VANG]}),
  E(D('Bên trong là tường vôi', 'tường vôi vàng, biển đỏ, năm ghế đẩu', [960, 540], [1.0, 1.14], {}, {them: [KHOI_NOI]}), quanA({bep: null, nen: IM, q: {can: 3}})),
  M('Da gà nổi dọc', 'da gà nổi dọc hai cánh tay', 'thu', {nhin: 0.8, bieu: 'kinhHai', run: true}, {phong: [1.9, 2.1], cang: true, them: [SANG_VANG]}),
  C('Từ ngày có cái quán', 'tay phải là kho, vậy mà', <CanNamCua da={khachCua(HIEN).da} mauTay={khachCua(HIEN).tay} ngap={-30} nam={-20} tay="P" />, {tam: [820, 560], phong: [1.1, 1.25], them: [chu('TAY PHẢI ?!', 1.2, 4.6, 1440, 220, 92, 3)]}),
  M('Tôi đã tưởng mình', 'thật ra tôi chẳng biết gì cả', 'thu', {nhin: 0.4, nhinY: 0.3, bieu: 'hoangSo'}, {them: [SANG_VANG]}),
  D('Tôi ngước lên nhìn', 'chờ mắt chú dại đi', [620, 620], [1.3, 1.4], {thu: {nhin: 1, nhinY: -0.6, bieu: 'lo'}, hien: {nhin: -0.6, bieu: 'nghiNgo'}}, {an: ['vu', 'me', 'khai'], doiMat: false, them: [SANG_VANG]}),
  M('Nhưng không', 'mắt chú vẫn tỉnh táo', 'hien', {nhin: -0.5, bieu: [[0, 'thuong'], [2.2, 'nghiNgo']]}, {phong: [1.9, 2.05], them: [SANG_VANG]}),
  M('Anh Vũ đứng sau lưng', 'anh Vũ cũng thế', 'vu', {nhin: -0.8, bieu: 'nghiNgo'}, {them: [SANG_VANG]}),
  D('Họ nhìn thấy cái quán', 'nhìn bằng đôi mắt của người đang thức', [880, 600], [1.1, 1.25], {hien: {nhin: -1, bieu: 'nghiNgo'}, vu: {nhin: -1, bieu: 'nghiNgo'}, thu: {nhin: 1, bieu: 'hoangSo'}, me: {nhin: -1, bieu: 'buon'}}, {doiMat: false, an: ['khai'], them: [SANG_VANG]}),
  D('Kho để đồ cũ đây', 'kho để đồ cũ đây hả chị', [1140, 600], [1.2, 1.24], {hien: {nhin: 1, bieu: 'nghiNgo', noi: [['Kho để đồ cũ', 0, -0.6]]}, me: {nhin: -1, bieu: 'lo'}}, {an: ['khai', 'thu']}),
  M('Mẹ nhìn qua vai chú', 'mắt đưa từ đầu này sang đầu kia', 'me', {liec: [[0, -1], [1.4, -1], [2.4, -0.2], [3.6, -0.9]], nhin: -0.8, bieu: 'buon'}, {them: [SANG_VANG]}),
  E(D('Trông mẹ không hề', 'sau quầy không có ai', [800, 440], [1.2, 1.3], {}, {them: [KHOI_NOI]}), quanA({bep: null, nen: IM, q: {can: 3}})),
  D('Người ngạc nhiên là', 'anh Khải bước tới', [1500, 600], [1.2, 1.3], {khai: {di: {x: 1740, tu: 0.4, den: 1.6}, nhin: -1, bieu: 'haHoc'}, me: {nhin: -1}}, {doiMat: false, an: ['thu', 'hien']}),
  E(D('Anh nhìn chỗ góc tường', 'góc tường lệch', [300, 160], [1.8, 1.95]), quanA({bep: null, nen: IM, q: {can: 3}})),
  E(D('Anh nhìn chỗ góc tường', 'cái ghế kênh anh từng mò dưới gầm giường', [1500, 900], [1.9, 2.0], {}, {lech: 1.8}), quanA({bep: null, nen: IM, q: {can: 3}})),
  M('Rồi anh quay sang', 'anh quay sang nhìn tôi', 'khai', {nhin: -0.7, nhinY: 0.3, bieu: [[0, 'haHoc'], [1.0, 'nghiNgo']]}, {them: [SANG_VANG]}),
  M('Thấy mặt tôi xanh', 'mặt tôi xanh xao, sợ sệt', 'thu', {nhin: 0.9, nhinY: -0.4, bieu: 'hoangSo', run: true}, {them: [SANG_VANG]}),
];
export const Canh34: React.FC = () => <CanhNhip dan={DAN34} nhip={NHIP34} />;

// ======================================================================== cảnh 35: khám quán, không có dấu tay nào
const DAN35 = quanA({bep: null, nen: IM, gheTruoc: true, q: {can: 3}, nguoi: {hien: {vai: HIEN, x: 700, y: 960, h: 1}, vu: {vai: VU, x: 1080, y: 960, h: -1}}});
// @@canh 35
export const NHIP35: Nhip[] = [
  D('Hai chú cháu bước', 'hai chú cháu bước vào quán', [900, 600], [1.0, 1.06], {hien: {nhin: 0.4, nhinY: -0.4, bieu: 'nghiNgo'}, vu: {nhin: -0.6, nhinY: -0.4, bieu: 'nghiNgo'}}, {doiMat: false}),
  D('Chú Hiển đi dọc', 'vừa đi vừa đếm bước chân', [1100, 620], [1.1, 1.14], {hien: {di: {x: 1480, tu: 0, den: 2.6}, nhin: 1, nhinY: 0.5, noi: ['Chú Hiển đi dọc']}}, {an: ['vu']}),
  D('Đến cuối quán, chú', 'gõ gõ vào tường', [1500, 560], [1.4, 1.5], {hien: {nhin: 1, bieu: 'nghiNgo', tayP: [[0, 70], [0.4, 82], [0.6, 66], [0.8, 82], [1.0, 66], [1.2, 82]]}}, {doi: {hien: {x: 1560}}, an: ['vu'], them: [chu('CỐC CỐC', 0.3, 1.5, 1230, 360, 72, -5)]}),
  C('Sau nhà tôi là con', 'sau nhà là con hẻm cụt', <SoDoNha hem={20} quan={138} />, {phong: [1.0, 1.06]}),
  D('Trên quầy, trước ba', 'ba cái bát vẫn để đó', [640, 620], [1.6, 1.75], {}, {an: ['hien', 'vu']}),
  C('Anh Vũ mở hộp', 'quét bột mịn rồi soi đèn pin', <CanQuetBot soi={118} />),
  M('Anh làm đi làm lại', 'lạ thật chú ạ', 'vu', {nhin: -0.5, nhinY: [[0, 0.7], [1.0, 0.7], [1.4, 0]], bieu: 'nghiNgo', noi: [['Lạ thật chú ạ', 0, -0.4], 'Không có dấu tay']}),
  D('Cả cái quán này', 'không có lấy một dấu tay', [960, 540], [1.0, 1.1], {vu: {nhin: -1, bieu: 'lo', noi: ['Cả cái quán này']}, hien: {nhin: 1, bieu: 'nghiNgo'}}, {doi: {hien: {x: 700}}}),
  D('Chú Hiển nhìn nồi', 'bếp không lửa mà nồi vẫn sôi', [520, 560], [1.7, 1.9], {}, {an: ['hien', 'vu'], them: [KHOI_NOI]}),
];
export const Canh35: React.FC = () => <CanhNhip dan={DAN35} nhip={NHIP35} />;

// ======================================================================== cảnh 36: anh Vũ húp một ngụm
const DAN36 = quanA({bep: null, nen: IM, gheTruoc: true, q: {can: 3}, nguoi: {vu: {vai: VU, x: 900, y: 960, h: 1}}});
const HUP_VU = lopMay(() => { const f = useCurrentFrame(), y = 960 + tinhHinh(DOAN[VU], 'dung').face * 1.1, k = interpolate(f, [30, 46, 74, 88], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}); return <Svg><g transform={`translate(${948 + 40 * (1 - k)} ${y + 92 + 120 * (1 - k)}) rotate(${-14 * k}) scale(0.5)`}><BatPho day={0} /></g></Svg>; });
const VAO36 = {...DAN35, nguoi: {...DAN35.nguoi}};
// @@canh 36
export const NHIP36: Nhip[] = [
  E(D('Cậu ở đây trông', 'cậu ở đây trông', [890, 600], [1.2, 1.26], {hien: {nhin: 1, bieu: 'dutKhoat', noi: ['Cậu ở đây trông', 'Tôi ra sau nhà', 'Không ai được động']}, vu: {nhin: -1}}), VAO36),
  E(D('Chú kéo mẹ và anh', 'kéo mẹ và anh Khải ra gian ngoài', [1100, 600], [1.05, 1.1], {hien: {di: {x: 1250, tu: 0, den: 2.0}, nhin: 1}, me: {di: {x: 1600, tu: 0, den: 2.0}, nhin: 1}, khai: {di: {x: 1930, tu: 0, den: 2.0}, nhin: 1}, thu: {nhin: 1, bieu: 'lo'}}, {doiMat: false, an: ['vu']}), DAN34),
  E(M('Tôi vẫn đứng ở', 'chân như mọc rễ', 'thu', {nhin: 0.8, bieu: 'lo'}, {them: [SANG_VANG]}), DAN34),
  D('Trong quán chỉ còn', 'chỉ còn lại anh Vũ', [1000, 560], [1.0, 1.04], {vu: {nhin: -0.6}}),
  D('Anh đi qua đi lại', 'dừng trước nồi nước dùng', [800, 560], [1.1, 1.18], {vu: {di: {x: 620, tu: 0.6, den: 3.2}, nhin: -1, nhinY: [[0, -0.4], [2.6, -0.4], [3.2, 0.4]]}}, {an: ['thu'], them: [KHOI_NOI]}),
  M('Cánh mũi anh', 'cánh mũi phập phồng', 'vu', {nhin: -0.8, nhinY: 0.4, ngui: [[0, 3]], bieu: 'ngui'}),
  M('Bụng anh réo lên', 'ngượng, quay ra cười với tôi', 'vu', {nhin: 0.7, bieu: 'vui', noi: ['Anh trực từ tối']}, {phong: [1.6, 1.7], them: [chu('ọt ọt...', 0.4, 1.8, 1330, 800, 70, 4)]}),
  D('Rồi anh với tay', 'lấy cái bát con nhất', [1060, 580], [1.3, 1.4], {vu: {nhin: 1, nhinY: 0.4, tayP: [[0, 30], [1.0, 76], [2.2, 60]], cam: {P: <g transform="scale(0.6)"><BatCam /></g>}}}, {doi: {vu: {x: 940}}, an: ['thu'], doiMat: false}),
  E(M('Anh ơi, tôi gọi', 'giọng bé như muỗi kêu', 'thu', {nhin: 0.8, bieu: 'lo', noi: [['Anh ơi, tôi gọi', 0, -1.2]]}, {them: [SANG_VANG]}), DAN34),
  M('Anh nếm một tí thôi', 'nếm một tí xem có bỏ gì không', 'vu', {nhin: 0.8, bieu: 'vui', tayP: 60, noi: [['Anh nếm một tí', 0, -0.8], 'Cả ngõ này ăn']}, {phong: [1.5, 1.62]}),
  C('Anh múc nửa muôi', 'nước dùng trong veo, lấp lánh váng mỡ', <CanMuc />),
  E(M('Tôi bấu chặt khung', 'trong đầu rối tung', 'thu', {nhin: 0.6, bieu: 'hoangSo', tayP: 70}, {them: [SANG_VANG]}), DAN34),
  E(D('Tôi nhớ ba người', 'ba người ăn hết cả bát đầy', [640, 620], [1.2, 1.3], {}), quanA({bep: null, nen: IM, batDay: 3, khach: ['ld003-ba-ban-rau', 'ld003-giao-hang', 'ld003-xe-om']})),
  D('Còn anh Vũ chỉ đứng', 'một ngụm là hết sạch', [1000, 560], [1.3, 1.42], {vu: {nhin: 0.4, nhinY: [[0, 0.5], [1.6, -0.4]], bieu: [[0, 'thuong'], [2.4, 'vui']], tayMat: {P: [[0.6, 0], [1.4, 0.85], [2.4, 0.85], [2.9, 0.2]]}, }}, {an: ['thu'], doiMat: false, them: [HUP_VU]}),
  E(M('Chắc như thế thì', 'chắc như thế thì không tính', 'thu', {nhin: 0.7, bieu: 'nghiNgo'}, {them: [SANG_VANG]}), DAN34),
  C('[bat-dat-quay]', 'bát con đặt trước ghế thứ tư', <CanBatCon dat={9} />, {phong: [1.0, 1.08]}),
  C('Ở gian ngoài, đồng hồ', 'đồng hồ điểm chín tiếng', <DongHoCan gio={[[0, 9]]} boong />),
];
export const Canh36: React.FC = () => <CanhNhip dan={DAN36} nhip={NHIP36} />;

// ======================================================================== cảnh 37: ngón tay lên môi, cái bóng nhúc nhích
const BONG37 = (mo: number): DanCanh => quanA({bep: null, nen: IM, q: {can: 3, con: true}, gheTruoc: true, nguoi: {vu: {vai: VU, x: 900, y: 960, h: 1}}, vat: {bong: {C: () => <g transform="scale(1.06)"><CaiBong seed="b4" mo={mo} /></g>, x: GHE_A[3], y: 1040}}});
const DAN37: DanCanh = {...DAN34, nguoi: {vu: {vai: VU, x: 960, h: 1}, thu: {vai: 'ld003-thu', x: 1330, h: -1}}};
const UOT_VU = (x: number) => uotNguoi([{vai: VU, x, y: Y}]);
// @@canh 37
export const NHIP37: Nhip[] = [
  E(M('Có tiếng chú Hiển', 'có tiếng chú Hiển gọi', 'vu', {nhin: 0.9, bieu: 'haHoc', giat: [0.2]}), BONG37(0)),
  C('Anh Vũ vội chùi mép', 'một ngón tay lên môi', <NgonTayMoi tu={72} nhay />, {phong: [1.0, 1.05]}),
  E(D('Anh quay người đi', 'anh quay người đi ra', [1100, 580], [1.05, 1.1], {vu: {di: {x: 1780, tu: 0, den: 1.6}, nhin: 1}}), BONG37(0)),
  E(D('Sau lưng anh, phía sau', 'có thứ gì đó đang nhúc nhích', [1240, 640], [1.2, 1.5], {bong: {mo: [[0, 0.15], [2.2, 1]], rung: [[1.2, 40, 3]]}}, {an: ['vu'], cang: true}), BONG37(0.9)),
  D('Anh Vũ đi ngang qua', 'đi ngang qua tôi thì dừng lại', [1100, 600], [1.15, 1.2], {vu: {nhin: 1}, thu: {nhin: -1, bieu: 'lo'}}, {them: [SANG_VANG]}),
  M('Anh đưa tay sờ lên', 'sờ lên tóc, đầu ngón tay ướt', 'vu', {nhin: 0.2, nhinY: [[0, 0], [1.4, 0.8], [2.4, 0.8], [2.9, -0.9]], bieu: 'nghiNgo', tayMat: {P: [[0, 0.3], [0.5, 1], [1.2, 1], [1.7, 0.3]]}}, {doi: {vu: {vai: 'ld003-vu-uot'}}, them: [UOT_VU(960)]}),
  E(D('Ngoài hiên, trời vẫn', 'ngoài hiên nắng chang chang', [260, 540], [1.5, 1.6]), GN('', 21, {nguoi: {}})),
  M('Nhà mình bị dột', 'nhà mình bị dột à em', 'vu', {nhin: 0.7, bieu: 'vui', noi: [['Nhà mình bị dột', 0, -0.5]]}, {doi: {vu: {vai: 'ld003-vu-uot'}}, them: [UOT_VU(960)]}),
];
export const Canh37: React.FC = () => <CanhNhip dan={DAN37} nhip={NHIP37} />;

// ======================================================================== cảnh 38: chờ nghe một giọt nước
// @@canh 38
export const NHIP38: Nhip[] = [
  D('Tôi ép người vào tường', 'hai bàn chân lạnh toát', [1330, 680], [1.3, 1.4], {thu: {nhin: -0.8, bieu: 'kinhHai', run: true}}, {an: ['vu']}),
  M('Môi tôi hé ra', 'không bật nổi tiếng nào', 'thu', {nhin: -0.6, bieu: 'hoangSo', run: true}, {phong: [1.9, 2.0], giu: false}),
  D('Môi tôi hé ra', 'anh Vũ đi khỏi', [1150, 600], [1.1, 1.15], {vu: {di: {x: 300, tu: 0, den: 2.2}, nhin: -1}, thu: {nhin: -1, bieu: 'buon'}}, {lech: 2.2, doiMat: false, them: []}),
  C('Cái lạnh ấy theo tôi', 'nằm cạnh mẹ, mở mắt nhìn trần nhà', <NamGiuong ds={[{vai: 'ld003-me-dem', x: 560, bieu: 'nham'}, {vai: 'ld003-thu', x: 1280, bieu: 'lo', nhinY: -0.1}]} toi={0.5} />, {phong: [1.0, 1.08]}),
  C('Tôi nằm bên cạnh', 'chờ nghe một giọt nước rơi', <TranNha />, {lech: 1.8, phong: [1.0, 1.12], chuyen: {ra: 'den', dai: 0.9}}),
];
export const Canh38: React.FC = () => <CanhNhip dan={DAN37} nhip={NHIP38} mo={[false, true]} />;
