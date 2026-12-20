// Chương 8 ld003 (Mọi cánh cửa), cảnh 60–67. Nhịp nhanh 2–4 giây. Bốn người ướt chỉ đứng im; anh Vũ lên gác thì chỉ là bàn chân ướt và bóng dưới khe cửa.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {CanhNhip, type DanCanh, type Nhip} from '../../../hoat-hinh/phang/nhip';
import {DAO_CU} from '../../../hoat-hinh/phang/dao-cu';
import {GHE, quanA, Svg, Y} from './chung';
import {AO_THU, CanNamCua, DA_THU, GheTua} from './do-ld003';
import {DongHoCan} from './do-quan';
import {
  CanCong, ChuongNut, CuaBuong, CuaDap, DemHan, HinhNhanCam, vatKhe, lopMay, NganKeo, NuocDang, NuocMat, phuLanh, TranNha, TuKhach, uotNguoi, VoiPhun, VongGao, Vung,
} from './do-sau';
import {KHO_X, WC_X} from './nen-ld003';
import {Ai, C, CN, D, DEN_NHA, E, GN, M, NamGiuong, PHONG, SANG_VANG} from './gon';

const HIEN = 'ld003-hien-thuong', ME = 'ld003-me-uot', NHAN = 'ld003-ong-nhan', VU = 'ld003-vu-xan';
const Chuong = DAO_CU.chuongDong, Gao = DAO_CU.nhumGaoMuoi;
const canh = (dan: DanCanh, nhip: Nhip[], han: string, mo?: [boolean, boolean]): React.FC => () => <><CanhNhip dan={dan} nhip={nhip} mo={mo} /><DemHan chu={han} gap /></>;
const nuoc = (cao: number, nong = false) => lopMay(() => <NuocDang cao={cao} nong={nong} mo={0.5} />);
const CAM = {T: <HinhNhanCam cham />, P: null}, CAMP = {P: <HinhNhanCam cham />, T: null};
const mua = {gio: 'dem' as const, thoiTiet: 'mua' as const};

// ======================================================================== cảnh 60: tủ tự bật
const TU = (p: React.ComponentProps<typeof TuKhach> = {}) => ({C: () => <TuKhach {...p} />, x: 1430, y: Y - 100});
const DAN60: DanCanh = {...GN('-23h', 23, {...mua, nguoi: {nhan: {vai: NHAN, x: 270, h: 1}, me: {vai: ME, x: 640, y: GHE, tu: 'ghe', h: 0}, thu: {vai: 'ld003-thu', x: 980, h: 1}}, vat: {ghe: {C: GheTua, x: 640, y: Y}, tu: TU({khe: true})}})};
const bo60 = (nguoi: DanCanh['nguoi'], tu: React.ComponentProps<typeof TuKhach>, vat: DanCanh['vat'] = {}): DanCanh => ({...DAN60, nguoi, vat: {lich: DAN60.vat!.lich, tu: TU(tu), ...vat}});
const BAT60 = bo60(DAN60.nguoi, {bat: 10}, {ghe: {C: GheTua, x: 640, y: Y}});
const DUNG60 = bo60({me: {vai: ME, x: 640, h: 1}, hien: {vai: HIEN, x: 1010, h: -1}}, {mo: 1});
const CHAN60 = bo60({khai: {vai: 'ld003-khai', x: 1430, y: Y - 10, h: -1}, me: {vai: ME, x: 880, h: 1}, hien: {vai: HIEN, x: 300, y: Y - 30, tu: 'bet', h: 1}}, {giat: true}, {may: {do: 'mayKhauDap', x: 560, y: Y - 40, cao: 285}});
const GAO60 = GN('-23h', 23, {...mua, nguoi: {nhan: {vai: NHAN, x: 960, h: 0}}, vat: {vong: {C: () => <VongGao />, x: 960, y: Y - 6}}});
const VaNguoi: React.FC = () => { const f = useCurrentFrame(); return <Svg>{Array.from({length: 14}, (_, i) => { const t = Math.max(0, (f - 26) / 30), a = -2.6 + i * 0.17, r = 260 * Math.min(1.4, t) * (0.6 + (i % 4) * 0.2); return t > 0 ? <g key={i} transform={`translate(${560 + Math.cos(a) * r} ${700 + Math.sin(a) * r + 300 * t * t}) rotate(${f * 8 + i * 40})`} opacity={t < 1.15 ? 1 : 0}>{i % 2 ? <rect x={-11} y={-16} width={22} height={32} rx={5} fill={['#c2554a', '#5f86a8', '#d9b45a', '#6f9a6a'][i % 4]} stroke="#1b1414" strokeWidth={4} /> : <circle r={9} fill="#f3ead4" stroke="#1b1414" strokeWidth={4} />}</g> : null; })}</Svg>; };
// @@canh 60
export const NHIP60: Nhip[] = [
  M('Đừng mở cửa nào hết', 'đừng mở cửa nào hết', 'nhan', {nhin: 0.4, bieu: 'haHoc', noi: [['Đừng mở cửa', 0, -0.7]]}, {rung: [0.1], them: [DEN_NHA]}),
  E(D('Nhưng chẳng cần ai', 'cánh tủ tự bật tung', [1330, 600], [1.25, 1.4], {thu: {nhin: 1, bieu: 'kinhHai'}}, {an: ['me', 'nhan'], doiMat: false, cang: true, rung: [0.4]}), bo60(DAN60.nguoi, {bat: 42}, {ghe: {C: GheTua, x: 640, y: Y}})),
  E(D('Mấy bộ đồ của khách', 'không còn bộ đồ nào', [1430, 560], [1.7, 1.85], {}, {an: ['thu', 'me', 'nhan']}), bo60(DAN60.nguoi, {mo: 1})),
  E(D('Sau cánh tủ là tường', 'tường vôi vàng, quầy phở', [1430, 600], [1.85, 2.1], {}, {an: ['thu', 'me', 'nhan']}), bo60(DAN60.nguoi, {mo: 1})),
  E(D('Sau cánh tủ là tường', 'trước ghế cuối, một bát phở đầy', [1440, 600], [1.35, 1.6], {}, {lech: 3.2}), quanA({bep: null, nen: 'ld003-quan-pho-im', q: {can: 3, con: true, day5: true}})),
  E(D('Mẹ đứng dậy', 'mẹ đứng dậy', [760, 620], [1.2, 1.3], {me: {nhin: 1, bieu: 'dai'}}, {an: ['hien'], rung: [0.1]}), DUNG60),
  E(M('Từ lúc xẩm tối', 'từ xẩm tối mẹ ngồi im như ngủ', 'me', {nhin: 0, nhinY: 0.5, bieu: 'nham'}, {them: [DEN_NHA]}), BAT60),
  E(M('Giờ mắt mẹ mở to', 'mắt mở to, dại đi, không chớp', 'me', {nhin: 0, nhinY: 0, bieu: 'matTrang'}, {phong: [1.8, 2.15], cang: true, them: [SANG_VANG]}), DUNG60),
  E(D('Mẹ bước về phía cánh', 'bước về cánh tủ, hai tay đưa ra', [900, 620], [1.15, 1.22], {me: {di: {x: 840, tu: 0, den: 2.0}, nhin: 1, bieu: 'dai', tayT: 74, tayP: 84}}, {an: ['hien'], doiMat: false}), DUNG60),
  E(D('Chị ơi, chú Hiển', 'dang tay chặn lại', [900, 620], [1.3, 1.36], {hien: {nhin: -1, bieu: 'haHoc', tayT: 88, tayP: 88, noi: [['Chị ơi, chú Hiển', 0, -1.4]]}, me: {nhin: 1, bieu: 'dai', tayP: 80}}), DUNG60),
  E(M('Mẹ tôi nặng chưa', 'nặng chưa đầy bốn mươi lăm cân', 'me', {nhin: 1, bieu: 'matTrang'}, {them: [SANG_VANG]}), DUNG60),
  E(D('Vậy mà mẹ chỉ gạt', 'gạt nhẹ, chú va vào bàn máy khâu', [640, 640], [1.15, 1.2], {me: {nhin: -1, bieu: 'dai', tayT: [[0, 10], [0.4, 92], [0.9, 20]]}, hien: {di: {x: 560, tu: 0.35, den: 0.85, chay: true}, nhin: 1, bieu: 'haHoc', run: [[0.8, 2.4]]}}, {rung: [0.85], doiMat: false, them: [lopMay(VaNguoi)]}), bo60({hien: {vai: HIEN, x: 820, h: 1}, me: {vai: ME, x: 1160, h: -1}}, {mo: 1}, {may: {do: 'mayKhauDap', x: 480, y: Y + 30, cao: 285, truoc: true}})),
  E(D('Anh Khải lao tới', 'đóng sập cánh tủ, lấy lưng chặn', [1230, 620], [1.15, 1.3], {khai: {di: {x: 1430, tu: 0, den: 0.8, chay: true}, nhin: -1, bieu: 'dutKhoat'}}, {rung: [0.9], doiMat: false}), bo60({khai: {vai: 'ld003-khai', x: 700, y: Y - 10, h: 1}}, {mo: 1, sap: 24})),
  E(D('Cánh tủ giật lên', 'giật từng hồi sau lưng anh', [1430, 600], [1.5, 1.65], {khai: {nhin: -0.4, bieu: 'kinhHai', run: true, moHoi: true}}, {an: ['me', 'hien'], cang: true, rung: [0.3, 1.0, 1.7, 2.4]}), CHAN60),
  E(M('Giữ lấy chị ấy', 'giữ lấy chị ấy', 'nhan', {nhin: 0.6, bieu: 'dutKhoat', noi: [['Giữ lấy chị', 0, -0.6]]}, {them: [DEN_NHA]}), GAO60),
  E(D('Ông đứng giữa nhà', 'lắc chuông, rắc vòng gạo muối', [960, 700], [1.2, 1.28], {nhan: {nhin: 0.2, nhinY: 0.4, bieu: 'dutKhoat', tayT: [[0, 60], [0.3, 96], [0.6, 70], [0.9, 98], [1.2, 70], [1.5, 98], [1.8, 70], [2.1, 98], [2.4, 70], [2.8, 96]], tayP: [[0, 20], [1, 74], [2, 34], [3, 74]], cam: {T: <Chuong />, P: <Gao />}}}, {them: [DEN_NHA]}), GAO60),
];
export const Canh60 = canh(DAN60, NHIP60, '50 PHÚT', [true, false]);

// ======================================================================== cảnh 61: vòi nước đã khóa
const DAN61 = GN('-23h', 23, {...mua, nguoi: {khai: {vai: 'ld003-khai', x: 1430, y: Y - 10, h: 1}}, vat: {tu: TU({giat: true})}});
const BEP61 = PHONG('ld003-bep', {thoiTiet: 'mua', nguoi: {}});
const VONG61 = GN('-23h', 23, {...mua, nguoi: {nhan: {vai: NHAN, x: 960, h: 1}}, vat: {vong: {C: () => <VongGao vo={14} />, x: 960, y: Y - 6}}});
const QUY61 = GN('-23h', 23, {...mua, nguoi: {me: {vai: ME, x: 900, y: Y - 10, tu: 'boGoi', h: 0}, khai: {vai: 'ld003-khai', x: 1600, h: -1, an: true}, hien: {vai: HIEN, x: 300, h: 1, an: true}}});
const DIU61: DanCanh = CN('', {...mua, nguoi: {khai: {vai: 'ld003-khai', x: 640, h: 1}, me: {vai: ME, x: 950, h: 1}, hien: {vai: HIEN, x: 1260, h: 1}}});
const VUNG61 = lopMay(() => <Svg><g><Vung x={900} y={Y + 24} rx={330} tu0={1} nong /></g></Svg>);
// @@canh 61
export const NHIP61: Nhip[] = [
  C('[voi-nuoc-ung-uc]', 'vòi nước ùng ục', <VoiPhun phun={999} />, {phong: [1.1, 1.25], rung: [0.2, 1.0, 1.8]}),
  M('Tiếng động vọng ra', 'anh Khải tái mặt', 'khai', {nhin: 0.8, bieu: [[0, 'lo'], [1.2, 'kinhHai']], run: true}, {}),
  M('Van nước anh đã khóa', 'chính tay anh vặn đến hết cỡ', 'khai', {nhin: 0.6, bieu: 'hoangSo'}, {phong: [1.9, 2.1]}),
  C('Vậy mà vòi nước đang', 'phun ra dòng nước đục ngầu, nóng hổi', <VoiPhun phun={44} />, {phong: [1.0, 1.1], rung: [1.4]}),
  E(D('Nước dùng tràn khỏi', 'tràn khỏi chậu, lan xuống nền', [1100, 640], [1.1, 1.18], {}, {them: [lopMay(() => <NuocDang cao={[[0, 1100], [80, 950]]} nong />)]}), BEP61),
  E(D('Vòng gạo muối của', 'vòng gạo muối trôi mất một góc', [1000, 880], [1.5, 1.6], {nhan: {nhinY: 0.9, bieu: 'haHoc'}}), VONG61),
  E(D('Mẹ quỳ xuống', 'mẹ quỳ xuống', [900, 700], [1.3, 1.4], {me: {nhin: 0, nhinY: 0.8, bieu: 'dai'}}, {rung: [0.1], them: [VUNG61]}), QUY61),
  E(D('Mẹ chống hai tay', 'cúi dần về phía vũng nước', [900, 760], [1.4, 1.8], {me: {nhin: 0, nhinY: 1, bieu: 'dai', cui: [[0, 0], [5, 0.7]]}}, {cang: true, them: [VUNG61]}), QUY61),
  E(M('Mẹ, anh Khải hét', 'mẹ', 'khai', {nhin: -0.6, bieu: 'kinhHai', noi: [['Mẹ, anh Khải hét', 0, -0.7]]}, {phong: [1.8, 2.1], rung: [0.1]}), DAN61),
  E(D('Anh bỏ cánh tủ', 'bỏ cánh tủ, ôm ngang người mẹ', [1000, 640], [1.25, 1.35], {khai: {di: {x: 1150, tu: 0, den: 0.7, chay: true}, nhin: -1, bieu: 'haHoc', tayT: [[0.6, 10], [0.9, 88]]}, me: {nhin: 0, nhinY: 0.8, bieu: 'dai'}}, {doi: {khai: {an: false}}, doiMat: false, them: [VUNG61]}), QUY61),
  E(D('Chú Hiển giữ hai tay', 'chú Hiển giữ hai tay mẹ', [960, 640], [1.3, 1.36], {khai: {nhin: 1, bieu: 'haHoc', tayP: 84}, hien: {nhin: -1, bieu: 'dutKhoat', tayT: 84}, me: {nhin: 0, bieu: 'dai', run: true}}, {them: [nuoc(960, true)]}), DIU61),
  E(D('Hai người đàn ông', 'dìu mẹ lên, trượt chân mấy lần', [1150, 600], [1.1, 1.2], {khai: {di: {x: 840, tu: 0, den: 3.6}, nhin: 1, bieu: 'haHoc', tayP: 80, giat: [1.2, 2.4]}, me: {di: {x: 1150, tu: 0, den: 3.6}, nhin: -0.6, bieu: 'dai'}, hien: {di: {x: 1460, tu: 0, den: 3.6}, nhin: -1, bieu: 'dutKhoat', tayT: 80}}, {doiMat: false, rung: [1.2, 2.4], them: [nuoc(960, true)]}), DIU61),
  E(M('Đưa lên gác, ông', 'càng xa nước càng tốt', 'nhan', {nhin: 0.8, bieu: 'haHoc', noi: [['Đưa lên gác', 0, -0.5], 'Càng xa nước']}, {them: [DEN_NHA]}), VONG61),
];
export const Canh61 = canh(DAN61, NHIP61, '40 PHÚT');

// ======================================================================== cảnh 62: bốn người ướt
const BON = [['rau', 'ld003-ba-ban-rau', 360], ['giao', 'ld003-giao-hang', 690], ['om', 'ld003-xe-om', 1010], ['vu', VU, 1330]] as const;
const BON62 = CN('', {...mua, nguoi: Object.fromEntries(BON.map(([k, vai, x]) => [k, {vai, x, h: 0}]))});
const UOT62 = uotNguoi(BON.map(([, vai, x]) => ({vai, x, y: Y})));
const BAC62 = CN('', {...mua, s: 1.15, nguoi: {thu: {vai: 'ld003-thu', x: 1330, y: Y - 60, h: -1}, hien: {vai: HIEN, x: 1640, y: Y - 190, h: -1}}});
const THANG63 = CN('', {...mua, s: 1.15, nguoi: {khai: {vai: 'ld003-khai', x: 1040, y: Y - 90, h: 1}, me: {vai: ME, x: 1350, y: Y - 120, h: 0}, hien: {vai: HIEN, x: 1660, y: Y - 150, h: -1}}});
const CHET = {nhin: 0, nhinY: 0.1, bieu: 'matTrang' as const};
const BONC = {rau: CHET, giao: CHET, om: CHET, vu: CHET};
const LANH62 = [phuLanh(0.55), UOT62, nuoc(972)];
const LANH1 = (k: string) => { const b = BON.find((z) => z[0] === k)!; return [phuLanh(0.55), uotNguoi([{vai: b[1], x: b[2], y: Y}]), nuoc(972)]; };
// @@canh 62
export const NHIP62: Nhip[] = [
  E(D('Tôi ôm chặt hình nhân', 'ôm chặt hình nhân chạy theo', [1300, 600], [1.2, 1.26], {thu: {di: {x: 1480, tu: 0, den: 1.5, chay: true}, nhin: 1, bieu: 'hoangSo', tayT: 40, cam: CAM}}, {them: [nuoc(960, true)]}), CN('', {...mua, nguoi: {thu: {vai: 'ld003-thu', x: 900, h: 1}}})),
  E(D('Lên đến giữa cầu thang', 'tôi ngoái lại nhìn', [1330, 560], [1.4, 1.5], {thu: {nhin: -1, nhinY: 0.4, bieu: [[0, 'lo'], [1.0, 'hoangSo']], tayT: 40, cam: CAM}}, {an: ['hien']}), BAC62),
  D('Ở cuối nhà, trước', 'bốn người đứng trước hai cánh cửa', [860, 560], [1.0, 1.06], BONC, {doiMat: false, giuNguoi: true, them: LANH62}),
  D('Họ đứng thành một hàng', 'vai kề vai, quần áo ướt sũng', [860, 620], [1.12, 1.22], BONC, {doiMat: false, giuNguoi: true, cang: true, them: LANH62}),
  M('Bà bán rau vẫn đội', 'bà bán rau vẫn đội nón lá', 'rau', CHET, {them: LANH1('rau')}),
  M('Anh giao hàng vẫn', 'anh giao hàng vẫn khoác túi chéo', 'giao', CHET, {them: LANH1('giao')}),
  M('Chú xe ôm ngửa cổ', 'ngửa cổ, đúng cái dáng húp cạn bát', 'om', {...CHET, nhinY: -1, cui: -0.4}, {them: LANH1('om')}),
  M('Người đứng ngoài cùng', 'trẻ lắm, tay áo xắn cao', 'vu', CHET, {phong: [1.6, 1.95], cang: true, them: LANH1('vu')}),
  E(M('Chú Hiển cũng nhìn', 'chú Hiển cũng nhìn thấy', 'hien', {nhin: -0.8, nhinY: 0.4, bieu: 'haHoc'}), THANG63),
  E(D('Chú đứng khựng lại', 'bàn tay đang giữ mẹ lỏng ra', [1400, 560], [1.3, 1.4], {hien: {nhin: -1, nhinY: 0.4, bieu: 'haHoc', tayT: [[0, 84], [0.9, 84], [1.8, 8]]}, me: {nhin: -0.4, bieu: 'dai'}, khai: {nhin: 1, bieu: 'lo'}}, {doiMat: false}), THANG63),
];
export const Canh62 = canh(BON62, NHIP62, '35 PHÚT');

// ======================================================================== cảnh 63: chú ơi, ở đây dột lắm
const XUONG63 = CN('', {...mua, nguoi: {vu: {vai: VU, x: 560, h: 1}, hien: {vai: HIEN, x: 1500, y: Y - 150, h: -1}}});
const LUNG63 = CN('', {...mua, nguoi: {vu: {vai: VU, x: 480, h: 1}, hien: {vai: HIEN, x: 1180, y: Y - 60, lung: true}, khai: {vai: 'ld003-khai', x: 1560, y: Y - 130, h: -1}}});
const MeVai: React.FC = () => <Ai vai={ME} x={1262} y={Y - 168} s={1.04} lung tayT={96} tayP={20} />;
const UOTVU = (x: number) => uotNguoi([{vai: VU, x, y: Y}]);
// @@canh 63
export const NHIP63: Nhip[] = [
  E(M('Chú ơi, anh Vũ gọi', 'giọng như vọng từ đáy giếng', 'vu', {nhin: 0.8, nhinY: -0.3, bieu: 'dai', noi: [['Chú ơi, anh Vũ', 0, -0.4]]}, {them: [phuLanh(0.5), UOTVU(560)]}), XUONG63),
  E(M('Chú ơi, ở đây dột', 'ở đây dột lắm', 'vu', {nhin: 0.8, nhinY: -0.3, bieu: 'buon', noi: ['Chú ơi, ở đây']}, {phong: [1.9, 2.1], them: [phuLanh(0.5), UOTVU(560)]}), XUONG63),
  E(M('Tôi thấy yết hầu', 'yết hầu chạy lên chạy xuống', 'hien', {nhin: -0.7, nhinY: 0.3, bieu: 'buon'}, {phong: [1.9, 2.1]}), XUONG63),
  E(D('Chú bước xuống một', 'bước xuống một bậc, rồi một bậc', [1100, 580], [1.1, 1.18], {hien: {di: {x: 1290, tu: 0.1, den: 1.6}, nhin: -1, bieu: 'buon'}, vu: {nhin: 1, bieu: 'dai'}}, {doiMat: false, them: [phuLanh(0.35), UOTVU(560)]}), XUONG63),
  E(M('Chú Hiển, anh Khải', 'cháu không giữ nổi một mình đâu', 'khai', {nhin: 0.8, bieu: 'khoc', run: true, noi: [['Chú Hiển, anh Khải', 0, -1.3], 'Cháu không giữ']}), THANG63),
  E(M('Chú Hiển nhắm mắt', 'chú nhắm mắt lại', 'hien', {nhin: -0.3, bieu: 'nham'}, {phong: [1.9, 2.0]}), XUONG63),
  E(M('Khi chú mở mắt ra', 'hai hàng nước mắt chảy tới cằm', 'hien', {nhin: -0.3, nhinY: 0.2, bieu: 'khoc'}, {phong: [1.9, 2.05]}), XUONG63),
  E(D('Khi chú mở mắt ra', 'quay lưng về phía anh Vũ, xốc mẹ lên vai', [960, 560], [1.05, 1.15], {vu: {nhin: 1, bieu: 'buon'}, khai: {nhin: -1, bieu: 'khoc'}}, {lech: 2.6, doiMat: false, them: [lopMay(MeVai), UOTVU(480)]}), LUNG63),
];
export const Canh63 = canh(THANG63, NHIP63, '30 PHÚT');

// ======================================================================== cảnh 64: còng số tám
const GIUONG = (bieu: 'dai' | 'matTrang' | 'nham' | 'buon', nhin = 0, run = false, nghieng = 0) => <NamGiuong ds={[{vai: ME, x: 960, bieu, nhin, run, nghieng}]} toi={0.3} uot />;
const DAN64 = PHONG('ld003-buong', {thoiTiet: 'mua', nguoi: {hien: {vai: HIEN, x: 620, h: 1}, khai: {vai: 'ld003-khai', x: 1240, h: -1}, thu: {vai: 'ld003-thu', x: 1560, h: -1}}});
const CUA64 = PHONG('ld003-buong', {thoiTiet: 'mua', nguoi: {hien: {vai: HIEN, x: 960, h: 0}}});
// Cầu thang nhìn cận: bàn chân ướt in từng bậc
const BacUot: React.FC = () => { const f = useCurrentFrame(); return <Svg><rect width={1920} height={1080} fill="#2b3242" />{[0, 1, 2, 3, 4].map((i) => <g key={i}><path d={`M ${-40 + i * 120} ${1010 - i * 190} H ${1960} V ${1200 - i * 190} H ${-40 + i * 120} Z`} fill={i % 2 ? '#5c4630' : '#664e36'} stroke="#1b1414" strokeWidth={9} /><path d={`M ${-40 + i * 120} ${1010 - i * 190} H 1960 v 34 H ${-40 + i * 120} Z`} fill="#8a6a44" stroke="#1b1414" strokeWidth={7} />{f > i * 24 ? <g transform={`translate(${820 + i * 120 + (i % 2) * 130} ${1022 - i * 190})`} opacity={0.85}><ellipse rx={62} ry={13} fill="#a9c6d2" /><ellipse cx={78} cy={-2} rx={22} ry={10} fill="#a9c6d2" /><path d={`M -30 8 q 4 ${30 + (f % 40) * 0.6} 10 0`} fill="#a9c6d2" /></g> : null}</g>)}<rect width={1920} height={1080} fill="#101626" opacity={0.3} /></Svg>; };
// @@canh 64
export const NHIP64: Nhip[] = [
  C('Trên gác, chú đặt mẹ', 'đặt mẹ xuống giường sắt', GIUONG('dai'), {phong: [1.0, 1.06]}),
  C('Trên gác, chú đặt mẹ', 'khóa một tay mẹ vào chân giường', <CanCong />, {lech: 2.2, phong: [1.0, 1.08], rung: [0.85]}),
  C('Mẹ giằng mạnh, cái', 'giường xê đi cả gang tay', GIUONG('matTrang', 0.4, true, 3), {phong: [1.15, 1.25], rung: [0.3, 1.2, 2.1]}),
  E(M('Tôi xin lỗi chị', 'tôi xin lỗi chị', 'hien', {nhin: 0.6, nhinY: 0.4, bieu: 'buon', noi: [['Tôi xin lỗi', 0, -0.4]]}), DAN64),
  E(D('Rồi chú ra đứng chắn', 'ra đứng chắn ngoài cửa buồng', [760, 600], [1.15, 1.2], {hien: {di: {x: 300, tu: 0, den: 1.4}, nhin: -1, bieu: 'dutKhoat'}, khai: {nhin: -1, bieu: 'lo'}, thu: {nhin: -1, bieu: 'lo'}}, {doiMat: false}), DAN64),
  C('Tiếng bước chân ướt', 'chậm rãi, từng bậc một', <BacUot />, {phong: [1.0, 1.1], cang: true}),
  C('Chú đứng rất thẳng', 'bóng người dừng dưới khe cửa', <CuaBuong den={20} />, {phong: [1.0, 1.1]}),
  C('Cậu về đi, Vũ', 'ở đây để tôi trông', <CuaBuong den={1} />, {phong: [1.1, 1.3]}),
  C('Không có tiếng trả lời', 'chỉ có tiếng nước nhỏ giọt', <CuaBuong den={1} />, {phong: [1.5, 1.7], tam: [960, 760]}),
  E(D('Không ai trong chúng', 'không biết đã giữ mẹ bao nhiêu phút', [1380, 600], [1.2, 1.28], {khai: {nhin: -0.6, nhinY: 0.5, bieu: 'met'}, thu: {nhin: -0.4, nhinY: 0.4, bieu: 'khoc', tayT: 40, cam: CAM}}, {an: ['hien'], doiMat: false}), DAN64),
];
export const Canh64 = canh(CUA64, NHIP64, '25 PHÚT');

// ======================================================================== cảnh 65: con đi một lát rồi con về
const GOC65 = PHONG('ld003-buong', {thoiTiet: 'mua', nguoi: {khai: {vai: 'ld003-khai', x: 1300, h: -1}, thu: {vai: 'ld003-thu', x: 880, h: 1}}});
const CAY65 = GN('-2330', 23, {...mua, nen: 'ld003-gian-ngoai-23h', nguoi: {thu: {vai: 'ld003-thu', x: 620, h: 1}}, vat: {tu: TU({giat: true})}});
const HE65 = GN('-23h', 23, {...mua, nguoi: {thu: {vai: 'ld003-thu', x: 860, h: 1}}, vat: {tu: TU({mo: 0.6})}});
// @@canh 65
export const NHIP65: Nhip[] = [
  E(M('Cháu Thư, tiếng ông', 'đến giờ rồi', 'thu', {nhin: -0.5, nhinY: 0.5, bieu: 'haHoc', tayP: 34, cam: CAMP}, {phong: [1.55, 1.65]}), GOC65),
  E(M('Tôi nhìn mẹ', 'tôi nhìn mẹ', 'thu', {nhin: 0.8, nhinY: 0.3, bieu: 'buon', tayP: 34, cam: CAMP}, {phong: [1.8, 1.85]}), GOC65),
  C('Mẹ nằm nghiêng trên', 'tóc xõa ướt đẫm cả gối', GIUONG('dai', -0.6, false, 8), {phong: [1.0, 1.1]}),
  C('Mẹ nằm nghiêng trên', 'trong một thoáng, mắt mẹ nhìn đúng vào tôi', GIUONG('buon', 0, false, 8), {lech: 2.6, phong: [1.45, 1.6], tam: [960, 440]}),
  C('Thư, mẹ gọi', 'thư', GIUONG('buon', 0, false, 8), {phong: [1.6, 1.64], tam: [960, 440]}),
  E(M('Con đi một lát rồi', 'con đi một lát rồi con về', 'thu', {nhin: 0.6, nhinY: 0.3, bieu: 'nheNhom', tayP: 34, cam: CAMP, noi: [['Con đi một lát', 0, -0.5]]}, {phong: [1.85, 1.95], them: [lopMay(() => <NuocMat x={880} y={738} s={0.7} />)]}), GOC65),
  E(D('Đó là câu bố vẫn', 'câu bố vẫn nói mỗi lần ra xe', [760, 600], [1.15, 1.25], {bo: {nhin: 0.7, bieu: 'nheNhom', tayP: 120}}, {}), {...GN('', 4, {gio: 'ngay', nguoi: {bo: {vai: 'ld003-bo', x: 620, h: 1}}}), loc: 'sepia(0.5) brightness(0.95)'}),
  E(D('Tôi chạy xuống', 'tôi chạy xuống, cả căn nhà đang đập', [1150, 600], [1.1, 1.15], {thu: {di: {x: 900, tu: 0, den: 1.1, chay: true}, nhin: -1, bieu: 'hoangSo', tayT: 40, cam: CAM}}, {rung: [0.2, 0.8, 1.4], them: [nuoc(950, true)]}), CN('', {...mua, nguoi: {thu: {vai: 'ld003-thu', x: 1480, y: Y - 60, h: -1}}, vat: {k: vatKhe(WC_X, 800, 206)}})),
  C('Cửa tủ, cửa chạn', 'cửa tủ', <CuaDap mau="#8f5f38" nhip={20} />, {phong: [1.0, 1.05], rung: [0.5, 1.1]}),
  C('Cửa tủ, cửa chạn', 'cửa chạn, cửa bếp', <CuaDap mau="#a8783f" nhip={17} lech={6} />, {lech: 1.4, phong: [1.05, 1.1], rung: [0.4, 1.0]}),
  C('Cửa tủ, cửa chạn', 'cửa nhà vệ sinh', <CuaDap mau="#55805f" nhip={15} lech={3} />, {lech: 2.8, phong: [1.0, 1.08], rung: [0.3, 0.8, 1.3]}),
  E(D('Cửa tủ, cửa chạn', 'rầm rầm như cả chục người cùng gõ', [1000, 600], [1.1, 1.18], {thu: {nhin: 0, bieu: 'kinhHai', run: true, tayMat: {T: [[0, 0.8]], P: [[0, 0.8]]}}}, {lech: 4.3, cang: true, rung: [0.1, 0.5, 0.9, 1.3], them: [nuoc(950, true)]}), CAY65),
  E(D('Mỗi lần có cánh cửa', 'hơi nước phả vào mặt, lại thấy dãy ghế ấy', [1180, 600], [1.3, 1.45], {thu: {nhin: 1, bieu: 'hoangSo', tayT: 40, cam: CAM}}, {doiMat: false, them: [nuoc(950, true)]}), HE65),
  C('Chúng ở khắp mọi nơi', 'ở cả trong ngăn kéo đựng cúc áo', <NganKeo />, {phong: [1.0, 1.15]}),
];
export const Canh65 = canh(GOC65, NHIP65, '8 PHÚT');

// ======================================================================== cảnh 66: cháu là chủ quán
const GIUA66 = GN('-2357', 23, {...mua, nguoi: {nhan: {vai: NHAN, x: 700, h: 1}, thu: {vai: 'ld003-thu', x: 1060, h: -1}}});
const CUOI66 = CN('', {...mua, nguoi: {rau: {vai: 'ld003-ba-ban-rau', x: 480, h: 0}, giao: {vai: 'ld003-giao-hang', x: 800, h: 0}, om: {vai: 'ld003-xe-om', x: 1120, h: 0}}});
const CUA66 = CN('', {...mua, nguoi: {thu: {vai: 'ld003-thu', x: KHO_X, y: Y - 10, lung: true}}});
const CHAY66 = CN('', {...mua, nguoi: {thu: {vai: 'ld003-thu', x: 1300, h: -1}}});
const TRUOC67 = CN('', {...mua, nguoi: {thu: {vai: 'ld003-thu', x: 800, h: -1}}});
const UOT66 = uotNguoi([{vai: 'ld003-ba-ban-rau', x: 480, y: Y}, {vai: 'ld003-giao-hang', x: 800, y: Y}, {vai: 'ld003-xe-om', x: 1120, y: Y}]);
const LaoLanh: React.FC = () => { const f = useCurrentFrame(); return <Svg><rect width={1920} height={1080} fill="#dfeaf0" opacity={Math.min(0.75, f / 14)} />{Array.from({length: 40}, (_, i) => { const a = (i / 40) * Math.PI * 2, r = 300 + ((f * 34 + i * 97) % 900); return <path key={i} d={`M ${960 + Math.cos(a) * r} ${560 + Math.sin(a) * r * 0.7} l ${Math.cos(a) * 130} ${Math.sin(a) * 91}`} stroke="#8fb0c0" strokeWidth={9} strokeLinecap="round" opacity={0.75} />; })}</Svg>; };
// @@canh 66
export const NHIP66: Nhip[] = [
  E(D('Ông Nhẫn đứng giữa', 'nước ngập đến mắt cá chân', [880, 660], [1.15, 1.22], {nhan: {nhin: 1, bieu: 'haHoc'}, thu: {nhin: -1, bieu: 'hoangSo', tayT: 40, cam: CAM}}, {doiMat: false, them: [nuoc(946, true)]}), GIUA66),
  C('Cái chuông trong tay', 'chuông nứt, chỉ còn tiếng lạch cạch', <ChuongNut />),
  E(M('Cửa nào là cửa thật', 'cửa nào là cửa thật hả ông', 'thu', {nhin: -0.6, bieu: 'kinhHai', tayT: 40, cam: CAM, noi: [['Cửa nào là cửa', 0, -0.9]]}, {rung: [0.3, 1.0, 1.7], them: [nuoc(946, true)]}), GIUA66),
  E(M('Cháu là chủ quán', 'mở lần đầu ở đâu thì vào ở đấy', 'nhan', {nhin: 0.8, bieu: 'haHoc', noi: [['Cháu là chủ', 0, -0.7], 'Cháu mở lần đầu']}, {them: [nuoc(946, true)]}), GIUA66),
  E(D('Tôi lội nước chạy', 'lội nước chạy về cuối nhà', [1200, 620], [1.15, 1.2], {thu: {di: {x: 1050, tu: 0, den: 1.1, chay: true}, nhin: -1, bieu: 'dutKhoat', tayT: 40, cam: CAM}}, {them: [nuoc(940)]}), CN('', {...mua, nguoi: {thu: {vai: 'ld003-thu', x: 1560, h: -1}}})),
  E(D('Bà bán rau, anh giao', 'ba người vẫn đứng đó', [800, 600], [1.15, 1.3], {rau: CHET, giao: CHET, om: CHET}, {doiMat: false, cang: true, them: [phuLanh(0.55), UOT66, nuoc(940)]}), CUOI66),
  E(M('Tôi nhắm mắt, ôm', 'nhắm mắt, ôm hình nhân vào ngực', 'thu', {nhin: 0, bieu: 'nham', tayP: 34, cam: CAMP}, {phong: [1.5, 1.7], them: [nuoc(946)]}), CHAY66),
  E(D('Tôi nhắm mắt, ôm', 'chạy xuyên qua họ, lạnh buốt', [800, 560], [1.3, 2.0], {rau: CHET, giao: CHET, om: CHET}, {lech: 1.7, doiMat: false, them: [phuLanh(0.6), lopMay(LaoLanh)]}), CUOI66),
  E(D('Khi mở mắt ra', 'đã đứng trước cánh cửa kho', [KHO_X + 60, 560], [1.4, 1.5], {}, {them: [nuoc(946)]}), CUA66),
  E(D('Giữa bao nhiêu cánh', 'chỉ có mình nó đứng im', [KHO_X, 480], [1.9, 2.05], {}, {an: ['thu']}), CUA66),
  C('Tôi ngoái nhìn đồng hồ', 'mười hai giờ kém ba phút', <DongHoCan gio={[[0, 23.95]]} />, {phong: [1.1, 1.25]}),
];
export const Canh66 = canh(GIUA66, NHIP66, '8 PHÚT');

// ======================================================================== cảnh 67: mái nhà dột
// @@canh 67
export const NHIP67: Nhip[] = [
  C('Đúng lúc ấy, từ trên', 'tiếng mẹ ho sặc sụa', GIUONG('matTrang', 0, true, 8), {phong: [1.2, 1.35], rung: [0.4, 1.3]}),
  E(M('Đúng lúc ấy, từ trên', 'anh Khải kêu thất thanh', 'khai', {nhin: -0.5, nhinY: -0.8, bieu: 'kinhHai', noi: ['Chú ơi, mái nhà', 'Mái nhà dột']}, {lech: 2.4, phong: [1.7, 2.0]}), GOC65),
  C('Nước mưa', 'nước mưa đã tìm ra lối', <TranNha giot />, {phong: [1.0, 1.15]}),
  C('Nó đã tìm ra lối', 'nhỏ xuống đúng chỗ mẹ nằm', <><NamGiuong ds={[{vai: ME, x: 960, bieu: 'matTrang', nghieng: 8}]} toi={0.3} uot /><Giot /></>, {lech: 0.5, phong: [1.2, 1.35]}),
  E(M('Tôi kẹp hình nhân', 'kẹp hình nhân vào nách phải', 'thu', {nhin: -0.3, bieu: 'dutKhoat', tayP: 34, cam: CAMP}, {phong: [1.5, 1.6], them: [nuoc(946)]}), TRUOC67),
  C('Tôi kẹp hình nhân', 'đặt tay trái lên nắm cửa', <CanNamCua da={DA_THU} mauTay={AO_THU} ngap={-30} nam={18} />, {lech: 1.2, phong: [1.1, 1.3], tam: [820, 560], chuyen: {ra: 'den', dai: 0.5}}),
];
function Giot() { const f = useCurrentFrame(); return <Svg>{[0, 1, 2].map((i) => { const t = ((f + i * 9) % 26) / 26; return <path key={i} d="M 0 -22 Q 15 4 0 14 Q -15 4 0 -22 Z" transform={`translate(${920 + i * 46} ${-40 + 460 * t * t}) scale(1.6)`} fill="#cfe6ee" stroke="#5f8796" strokeWidth={2.5} />; })}</Svg>; }
export const Canh67 = canh(GOC65, NHIP67, '7 PHÚT', [false, true]);
