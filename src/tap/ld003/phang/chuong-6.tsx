// Chương 6 ld003 (Ông Nhẫn), cảnh 39–50. Lối viết gọn D, M, C, H, E ở gon.tsx.
// Không vẽ mặt anh Vũ lúc gục (6.2). Mặt người đứng bếp vẫn khuất dưới mũ và tóc, chỉ lộ ở 9.8. Hồi ức về bố thì hiện rõ mặt.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {CanhNhip, type DanCanh, type Nhip} from '../../../hoat-hinh/phang/nhip';
import {DAO_CU} from '../../../hoat-hinh/phang/dao-cu';
import {TayTronCan} from '../../../hoat-hinh/phang/ban-tay';
import {khachCua} from './chuong-3';
import {GHE, MAY, quanA, quanB, Svg, THANG, Y} from './chung';
import {CanNamCua, DA_ME, DoChoiCan, GheTua, VetSachBui} from './do-ld003';
import {CaiBong, CanMiengCuoi, DongHoCan, DtCam, GapDau, GheNhua, MatNuoc, MoRau, MuoiGo, SoMiKe, TuiVaiBuoc, XoNuoc} from './do-quan';
import {
  BatCam, CanBatCon, ChiaNha, ChiDo, ChiDuoiDat, CHU, DoiCho, GiayNiem, HaiDongHo, LUAT1, LUAT2, lopMan, lopMay, MuoiCam, NuocDang, NuocMat, phuLanh, SapPhu, SauBatMi, SongMu, TayVetBong, theLuat, uotNguoi,
} from './do-sau';
import {DaiXanh, GHE_A, GHE_B} from './nen-quan';
import {KHO_X} from './nen-ld003';
import {Ai, C, chu, CN, D, DEN_NHA, E, GN, H, KHOI_NOI, M, NamGiuong, PHONG, SANG_VANG} from './gon';

const HIEN = 'ld003-hien', VU = 'ld003-vu', NHAN = 'ld003-ong-nhan', IM = 'ld003-quan-pho-im';
const Hu = DAO_CU.huTroCot, Tui = DAO_CU.tuiXach;

// ======================================================================== cảnh 39: tính giờ bằng hai mặt đồng hồ
const SANG39 = PHONG('ld003-buong', {gio: 'ngay', nguoi: {thu: {vai: 'ld003-thu', x: 1060, y: Y - 90, tu: 'bet', h: 0}}});
// @@canh 39
export const NHIP39: Nhip[] = [
  C('Gần sáng tôi mới', 'gần sáng tôi mới thiếp đi', <NamGiuong ds={[{vai: 'ld003-thu', x: 960, bieu: 'nham'}]} toi={0.3} />, {chuyen: {vao: 'den', dai: 0.6}}),
  E(D('Lúc tôi mở mắt ra', 'nắng đã chiếu vào tận chân giường', [1060, 640], [1.15, 1.3], {thu: {nhin: -0.6, bieu: 'met'}}, {them: [chu('23 THÁNG SÁU', 0.3, 2.6, 460, 640, 88, -4)]}), SANG39),
  E(M('Tôi nằm nghe tiếng', 'nghe tiếng tích tắc, rồi bật dậy', 'thu', {nhin: 0.2, bieu: [[0, 'met'], [1.3, 'haHoc']], giat: [1.3]}), SANG39),
  C('Ba người kia đặt bát', 'mười hai giờ trưa tới mười hai giờ trưa', <HaiDongHo gio={12} ten="BA NGƯỜI KHÁCH" />, {phong: [1.0, 1.04]}),
  C('Anh Vũ đặt bát', 'anh Vũ: chín giờ sáng', <HaiDongHo gio={9} ten="ANH VŨ" trua="SÁNG" hoi tu={16} />, {phong: [1.02, 1.1]}),
  E(D('Tôi chạy xuống cầu thang', 'chạy xuống cầu thang', [1200, 600], [1.2, 1.25], {thu: {di: {x: 900, tu: 0, den: 1.1, chay: true}, nhin: -1, bieu: 'hoangSo'}}), CN('', {nguoi: {thu: {vai: 'ld003-thu', x: 1480, y: Y - 60, h: -1}}})),
  C('Kim đồng hồ chỉ', 'chín giờ kém mười lăm', <DongHoCan gio={[[0, 8.75]]} />, {phong: [1.05, 1.2]}),
];
export const Canh39: React.FC = () => <CanhNhip dan={SANG39} nhip={NHIP39} mo={[true, false]} />;

// ======================================================================== cảnh 40: cái xô trong sân phường
const XO = {C: () => <g transform="scale(1.35)"><XoNuoc /></g>, x: 1390, y: Y + 10};
const SAN40: DanCanh = PHONG('ld003-san-phuong', {gio: 'ngay', nguoi: {thu: {vai: 'ld003-thu', x: 330, h: 1}, vu: {vai: 'ld003-vu-xan', x: 1080, h: 1}}, vat: {xo: XO}});
const UOT40 = uotNguoi([{vai: VU, x: 1080, y: Y}]);
const OM40: DanCanh = {...SAN40, vat: {xo: {...XO, x: 1700}}, nguoi: {hien: {vai: HIEN, x: 960, y: Y - 40, tu: 'bet', lung: true}, thu: {vai: 'ld003-thu', x: 1340, h: -1}}};
const MAT40: DanCanh = {...SAN40, nguoi: {hien: {vai: HIEN, x: 960, y: Y - 40, tu: 'bet', h: 0.6}}};
const DO_MAT = lopMay(() => <Svg mo={0.4}>{[918, 1002].map((x) => <ellipse key={x} cx={x} cy={700} rx={26} ry={20} fill="#d0453c" style={{filter: 'blur(6px)'}} />)}</Svg>);
// @@canh 40
export const NHIP40: Nhip[] = [
  E(D('Tôi không kịp xỏ dép', 'chân trần chạy ra ngõ', [900, 700], [1.4, 1.45], {thu: {di: {x: 560, tu: 0, den: 1.0, chay: true}, bieu: 'hoangSo'}}), GN('-845', 22, {nguoi: {thu: {vai: 'ld003-thu', x: 1150, h: -1}}})),
  E(D('Tôi chạy ra ngõ', 'qua cái sạp rau bỏ trống', [960, 620], [1.1, 1.15], {thu: {di: {x: 1250, tu: 0, den: 2.0, chay: true}, bieu: 'hoangSo'}}), PHONG('ngo-hem', {gio: 'ngay', nguoi: {thu: {vai: 'ld003-thu', x: 260, h: 1}}, vat: {sap: {C: SapPhu, x: 1400, y: Y - 60}}})),
  E(D('Tôi chạy ra ngõ', 'qua hai dãy phố', [960, 620], [1.1, 1.2], {thu: {di: {x: 1600, tu: 0, den: 3.2, chay: true}, bieu: 'hoangSo'}}, {lech: 2.0}), PHONG('pho-tran', {gio: 'ngay', nguoi: {thu: {vai: 'ld003-thu', x: 200, h: 1}}})),
  D('Từ ngoài cổng, tôi', 'từ ngoài cổng đã thấy anh Vũ', [960, 560], [1.0, 1.08], {thu: {di: {x: 480, tu: 0, den: 1.2, chay: true}, bieu: 'lo'}, vu: {nhin: 1, nhinY: 0.9}}, {doiMat: false, them: [UOT40]}),
  M('Anh đứng một mình', 'tay áo xắn cao, tóc ướt sũng', 'vu', {nhin: 0.9, nhinY: 0.9, bieu: 'dai'}, {phong: [1.5, 1.7], them: [UOT40]}),
  D('Anh đang cúi nhìn', 'nhìn vào xô như nhìn thứ gì hay lắm', [1250, 740], [1.5, 1.65], {vu: {nhin: 1, nhinY: 1, bieu: 'dai'}}, {an: ['thu'], them: [UOT40]}),
  M('Anh Vũ ơi, tôi gọi', 'lần này tôi gọi rất to', 'thu', {nhin: 0.8, bieu: 'haHoc', noi: [['Anh Vũ ơi', 0, 0]], tayP: 60}),
  M('Anh ngẩng lên', 'anh nhận ra tôi, sắp cười', 'vu', {nhin: -0.8, nhinY: [[0, 0.8], [0.5, 0]], bieu: [[0, 'dai'], [1.5, 'nheNhom']]}, {them: [UOT40]}),
  C('Trong phòng trực', 'đồng hồ điểm tiếng đầu tiên', <DongHoCan gio={[[0, 9]]} boong />, {phong: [1.1, 1.25]}),
  D('Anh gập người xuống', 'nhẹ nhàng như cúi xuống bát cơm', [1180, 640], [1.25, 1.35], {vu: {cui: [[0, 0], [2.0, 1]]}}, {doi: {vu: {lung: true}}, an: ['thu'], cang: true}),
  D('Tôi lao tới, túm', 'túm lấy lưng áo anh mà kéo', [1000, 660], [1.2, 1.3], {thu: {di: {x: 860, tu: 0, den: 0.8, chay: true}, nhin: 1, bieu: 'khoc', tayP: 84, run: true}, vu: {cui: 1}}, {doiMat: false, cang: true}),
  M('Một đứa con gái', 'kéo sao nổi', 'thu', {nhin: 0.9, bieu: 'khoc', run: true, tayP: 80}),
  E(D('Chú Hiển từ trong phòng', 'chú Hiển chạy ra', [1000, 620], [1.1, 1.2], {hien: {di: {x: 1050, tu: 0, den: 1.2, chay: true}, nhin: -1, bieu: 'kinhHai', noi: [['Chú Hiển từ trong', 1.2, 0]]}, thu: {nhin: 1, bieu: 'khoc'}}, {rung: [1.2], doiMat: false}), {...SAN40, nguoi: {hien: {vai: HIEN, x: 1750, h: -1}, thu: {vai: 'ld003-thu', x: 640, h: 1}}}),
  C('Nước trong xô sóng', 'sóng sánh rồi phẳng lặng trở lại', <MatNuoc phang={50} />),
  E(D('Chú Hiển ngồi bệt', 'ôm anh Vũ trong lòng', [1060, 560], [1.0, 1.02], {thu: {nhin: -1, nhinY: 0.5, bieu: 'khoc'}}, {doiMat: false}), OM40),
  E(M('Tôi đứng trước mặt', 'chân trần, vừa khóc vừa nói', 'thu', {nhin: -0.6, bieu: 'khoc', noi: ['Tôi đứng trước mặt', 'Tôi nói hết'], run: true}, {them: [lopMay(() => <NuocMat x={1340} y={738} s={0.8} />)]}), OM40),
  C('Tôi nói về cái bát', 'về cái bát con', <CanBatCon dat={-40} />, {phong: [1.1, 1.14]}),
  E(D('Tôi nói về cái bát', 'về mấy cái bóng', [900, 520], [1.2, 1.35], {}, {lech: 1.3, them: [phuLanh(0.6)]}), quanB({vat: Object.fromEntries([0, 1, 2, 3].map((i) => [`b${i}`, {C: () => <CaiBong seed={`b${i}`} />, x: GHE_B[i], y: 812}]))})),
  E(M('Chú không ngắt lời', 'chú chỉ nhìn tôi, mắt đỏ dần lên', 'hien', {nhin: 0.7, nhinY: -0.1, bieu: 'buon'}, {phong: [1.7, 1.95], them: [DO_MAT]}), MAT40),
];
export const Canh40: React.FC = () => <CanhNhip dan={SAN40} nhip={NHIP40} />;

// ======================================================================== cảnh 41: ông cụ một mắt đục
const DAN41 = GN('-toi', 22, {gio: 'dem', nguoi: {nhan: {vai: NHAN, x: 270, h: 1}, hien: {vai: HIEN, x: 590, h: 1}, me: {vai: 'ld003-me', x: 920, h: -1}, thu: {vai: 'ld003-thu', x: 1220, h: -1}, khai: {vai: 'ld003-khai', x: 1530, h: -1}}, vat: {thang: {...THANG, x: 1790}}});
const CUOI41 = CN('', {gio: 'dem', nguoi: {nhan: {vai: NHAN, x: 1500, h: -1}}});
// @@canh 41
export const NHIP41: Nhip[] = [
  D('Tối hôm ấy, chú Hiển', 'chú Hiển dẫn theo một ông cụ', [760, 600], [1.05, 1.12], {}, {doiMat: false, them: [DEN_NHA], nen: undefined}),
  M('Ông tên là Nhẫn', 'một con mắt đục, miệng nhai trầu', 'nhan', {nhin: 0.5, bieu: 'nghiNgo', noi: [['Ông gầy, lưng hơi', 0.4, 0]]}, {phong: [1.7, 1.95], them: [DEN_NHA]}),
  D('Trên vai ông là', 'túi vải nâu vá mấy chỗ', [300, 800], [1.9, 2.1], {nhan: {nhin: 0.4}}, {an: ['hien'], them: [DEN_NHA]}),
  D('Chú Hiển bảo mẹ', 'vụ không viết được vào sổ', [760, 600], [1.3, 1.36], {hien: {nhin: 1, noi: ['Chú Hiển bảo mẹ', 'Vụ ấy, ông Nhẫn']}, me: {nhin: -1, bieu: 'lo'}}, {an: ['nhan', 'khai'], them: [DEN_NHA]}),
  E(D('Ông Nhẫn không chào', 'đi một vòng quanh nhà, hít một hơi', [1100, 600], [1.1, 1.16], {nhan: {di: {x: 1000, tu: 0.4, den: 4.0}, nhin: -1, ngui: [[3.0, 4.4]]}}, {them: [DEN_NHA]}), CUOI41),
  E(D('Đến trước cửa kho', 'cúi nhìn tờ giấy niêm phong', [780, 600], [1.4, 1.55], {nhan: {nhin: -0.7, nhinY: 0.3, bieu: 'nghiNgo'}}, {them: [DEN_NHA]}), {...CUOI41, nguoi: {nhan: {vai: NHAN, x: 930, h: -1}}}),
  C('Tờ giấy đã ướt nhũn', 'giấy ướt nhũn, bong một nửa', <GiayNiem />),
];
export const Canh41: React.FC = () => <CanhNhip dan={DAN41} nhip={NHIP41} />;

// ======================================================================== cảnh 42: luật miếng cuối, luật năm mạng
const DAN42 = CN('-mo', {gio: 'dem', nguoi: {thu: {vai: 'ld003-thu', x: 390, h: 1}, nhan: {vai: NHAN, x: 850, h: -1}, hien: {vai: HIEN, x: 1170, h: -1}, khai: {vai: 'ld003-khai', x: 1490, h: -1}}});
const DONG42: DanCanh = {...DAN42, nen: 'ld003-cuoi-nha'};
const BON42 = quanA({bep: null, nen: IM, q: {can: 3, con: true}});
const DEM_BAT = lopMay(() => { const f = useCurrentFrame(); return <Svg>{[0, 15, 30, 45].map((t, i) => (f >= t ? <text key={i} x={GHE_A[i]} y={530} textAnchor="middle" fontFamily={CHU} fontWeight={700} fontSize={120} fill="#c23b30" stroke="#fff" strokeWidth={16} paintOrder="stroke">{i + 1}</text> : null))}</Svg>; });
// @@canh 42
export const NHIP42: Nhip[] = [
  D('Ông đẩy cửa', 'ông đẩy cửa', [860, 580], [1.15, 1.25], {nhan: {nhin: -1, tayT: 78}, thu: {nhin: 1, bieu: 'lo'}}, {nen: 'ld003-cuoi-nha-mo-dan', doiMat: false, them: [DEN_NHA]}),
  M('Ánh đèn vàng hắt', 'ánh vàng hắt lên con mắt đục', 'nhan', {nhin: -0.8, bieu: 'nghiNgo'}, {phong: [1.8, 2.0], them: [SANG_VANG]}),
  D('Ông nhìn vào quán', 'không bước qua ngưỡng cửa', [860, 600], [1.2, 1.26], {nhan: {nhin: -1, tayT: [[2.2, 10], [2.8, 80]]}, hien: {nhin: -1}, thu: {nhin: 1, bieu: 'lo'}}, {doiMat: false, them: [SANG_VANG]}),
  E(D('Một.', 'một, hai, ba, bốn', [800, 600], [1.3, 1.35], {}, {them: [DEM_BAT]}), BON42),
  E(D('Trên quầy có ba', 'ba bát to, một bát con', [800, 620], [1.35, 1.5], {}), BON42),
  C('Cả bốn cái đều', 'sạch bong, không còn một giọt', <CanBatCon dat={-40} />, {phong: [1.15, 1.3]}),
  D('Cậu công an trẻ ăn', 'cậu ấy ăn cái bát con này', [1010, 600], [1.35, 1.4], {nhan: {nhin: 1, noi: [['Cậu công an trẻ', 0, -0.6]]}, hien: {nhin: -1, bieu: 'buon'}}, {an: ['khai', 'thu'], them: [SANG_VANG]}),
  M('Cậu ấy chỉ nếm', 'có nửa muôi', 'hien', {nhin: -0.7, nhinY: 0.3, bieu: 'buon', noi: [['Cậu ấy chỉ nếm', 0, -1.2], 'Có nửa muôi']}, {them: [SANG_VANG]}),
  M('Nửa muôi mà hết', 'hết bát thì vẫn là hết bát', 'nhan', {nhin: 0.7, noi: [['Nửa muôi mà hết', 0, -0.6]]}, {them: [SANG_VANG]}),
  E(D('Ông khép cửa lại', 'quay ra nhìn cả nhà tôi', [900, 600], [1.1, 1.2], {nhan: {nhin: 0, bieu: 'dutKhoat'}, thu: {nhin: 1, bieu: 'lo'}, hien: {nhin: -1}, khai: {nhin: -1, bieu: 'lo'}}, {doiMat: false, them: [DEN_NHA]}), DONG42),
  E(M('Rồi ông nói, từng', 'từng chữ một', 'nhan', {nhin: 0, bieu: 'dutKhoat'}, {phong: [1.7, 1.8], them: [DEN_NHA]}), DONG42),
  E(M('Ăn ở quán ấy', 'phải chừa lại một miếng cuối', 'nhan', {nhin: 0, bieu: 'dutKhoat', noi: ['Ăn ở quán ấy']}, {phong: [1.5, 1.55], them: [DEN_NHA, theLuat(LUAT1, 0, 3.2, {y: 740})]}), DONG42),
  C('Một miếng cuối cùng', 'một gắp bánh phở, một lát thịt', <CanMiengCuoi dua={false} />, {phong: [1.1, 1.3]}),
  E(M('Tôi đã nhìn thấy nó', 'nhìn bao nhiêu lần mà không hiểu', 'thu', {nhin: 0.3, nhinY: 0.3, bieu: 'haHoc'}, {them: [DEN_NHA]}), DONG42),
  E(M('Còn chừa lại thì', 'chừa lại là khách, ăn cạn là nhận chỗ', 'nhan', {nhin: -0.6, nhinY: 0.2, noi: [['Còn chừa lại', 0, -0.6], 'Ăn cạn tức là'], bieu: 'dutKhoat'}, {them: [DEN_NHA]}), DONG42),
  C('Cái thứ đứng sau', 'một ngày một đêm rồi đổi chỗ', <DoiCho doi={78} />, {phong: [1.0, 1.06]}),
  E(D('Anh Khải hỏi, giọng', 'thế còn cái ghế thứ năm', [1300, 600], [1.35, 1.42], {khai: {nhin: -1, bieu: 'lo', noi: ['Thế còn cái ghế']}, hien: {nhin: 1, bieu: 'buon'}}, {an: ['nhan', 'thu'], them: [DEN_NHA]}), DONG42),
  E(M('Ông Nhẫn nhai trầu', 'nhai trầu một lúc lâu', 'nhan', {nhin: 0.4, nhinY: 0.3, noi: ['Ông Nhẫn nhai trầu'], bieu: 'buon'}, {them: [DEN_NHA]}), DONG42),
  E(M('Quán ăn đủ năm mạng', 'quán ăn đủ năm mạng thì quán đi', 'nhan', {nhin: 0, bieu: 'dutKhoat', noi: ['Quán ăn đủ năm']}, {phong: [1.5, 1.6], them: [DEN_NHA, theLuat(LUAT2, 0, 3.2, {y: 780})]}), DONG42),
  C('Còn thiếu một người', 'còn thiếu một người thì nó còn ở đây', <DoiCho nam={4} />, {phong: [1.0, 1.1]}),
];
export const Canh42: React.FC = () => <CanhNhip dan={DAN42} nhip={NHIP42} />;

// ======================================================================== cảnh 43: món đồ chơi ấy, ai cho cháu
const DAN43 = GN('-toi', 22, {gio: 'dem', nguoi: {me: {vai: 'ld003-me', x: 280, h: 1}, nhan: {vai: NHAN, x: 640, y: GHE, tu: 'ghe', h: 1}, thu: {vai: 'ld003-thu', x: 980, h: -1}, khai: {vai: 'ld003-khai', x: 1290, h: -1}}, vat: {may: {...MAY, x: 270, y: Y + 30}, ghe: {C: GheTua, x: 640, y: Y}}});
const SUP43: DanCanh = {...DAN43, nguoi: {...DAN43.nguoi, me: {vai: 'ld003-me', x: 300, y: Y - 20, tu: 'boGoi', h: 0}}, vat: {...DAN43.vat, may: {...MAY, x: 250, y: Y - 60, truoc: false}}};
const OM_MAT = {bieu: 'khoc' as const, tayMat: {T: [[0, 0.92]] as [number, number][], P: [[0, 0.92]] as [number, number][]}, nhin: 0, nhinY: 0.6};
const UOT_ME = uotNguoi([{vai: 'ld003-me-uot', x: 960, y: Y}]);
// @@canh 43
export const NHIP43: Nhip[] = [
  D('Gian nhà im phăng phắc', 'ông ngồi xuống trước mặt tôi', [800, 600], [1.05, 1.14], {nhan: {nhin: 1}, thu: {nhin: -1, nhinY: 0.4, bieu: 'lo'}, khai: {nhin: -1, bieu: 'lo'}, me: {nhin: 1, bieu: 'lo'}}, {doiMat: false, them: [DEN_NHA]}),
  M('Con mắt lành của ông', 'không có vẻ gì là giận', 'nhan', {nhin: 0.8, bieu: 'nheNhom'}, {them: [DEN_NHA]}),
  D('Cái quán ấy ở đâu', 'cái quán ấy ở đâu ra hả cháu', [810, 640], [1.4, 1.46], {nhan: {nhin: 1, noi: [['Cái quán ấy ở đâu', 0, -0.6]]}, thu: {nhin: -1, bieu: 'lo'}}, {an: ['khai', 'me'], them: [DEN_NHA]}),
  M('Tôi òa khóc', 'tôi òa khóc', 'thu', {nhin: -0.4, bieu: 'khoc', run: true}, {doi: {ghe: {an: true}}, them: [DEN_NHA]}),
  C('Tôi kể từ đầu', 'kể bộ đồ chơi trên nóc tủ', <DoChoiCan nguoi />, {phong: [1.0, 1.06]}),
  C('Tôi kể từ đầu', 'kể chị Loan, tay trái với tay phải', <CanNamCua da={khachCua('ld003-loan').da} mauTay={khachCua('ld003-loan').tay} ngap={0} nam={30} />, {lech: 2.0, tam: [820, 560]}),
  E(D('Tôi kể cả người đứng', 'người đứng bếp không nhớ nổi mặt', [800, 420], [1.5, 1.8], {}), quanA()),
  D('Anh Khải đứng bên', 'chân ghế kênh là do anh lắp', [1130, 620], [1.4, 1.45], {khai: {nhin: -0.6, nhinY: 0.5, bieu: 'buon', noi: ['Anh Khải đứng bên']}, thu: {nhin: 1, bieu: 'khoc'}}, {an: ['nhan', 'me'], them: [DEN_NHA]}),
  M('Ông Nhẫn nghe hết', 'món đồ chơi ấy, ai cho cháu', 'nhan', {nhin: 0.8, noi: ['Món đồ chơi ấy']}, {them: [DEN_NHA]}),
  M('Bố cháu ạ', 'bố cháu làm trong Nam, sắp về rồi', 'thu', {nhin: -0.7, bieu: [[0, 'buon'], [1.4, 'nheNhom']], noi: [['Bố cháu ạ', 0, -0.4], 'Bố cháu làm ở']}, {doi: {ghe: {an: true}}, them: [DEN_NHA]}),
  D('Ông Nhẫn không nhìn', 'ông từ từ quay sang mẹ', [520, 620], [1.2, 1.3], {nhan: {nhin: -1}, me: {nhin: 0.2, nhinY: 0.6, bieu: 'buon'}}, {an: ['thu', 'khai'], doiMat: false, them: [DEN_NHA]}),
  M('Người nhà mất được', 'người nhà mất được bao lâu rồi', 'nhan', {nhin: -0.8, bieu: 'buon', noi: [['Người nhà mất', 0, -0.5]]}, {them: [DEN_NHA]}),
  M('Tôi không hiểu ông', 'nhà cháu không có ai mất cả', 'thu', {nhin: -0.7, bieu: [[0, 'nghiNgo'], [2.6, 'lo']]}, {doi: {ghe: {an: true}}, them: [DEN_NHA]}),
  E(D('Nhưng mẹ đã ngồi sụp', 'mẹ ngồi sụp bên chân máy khâu', [420, 700], [1.2, 1.45], {me: OM_MAT, nhan: {nhin: -1, bieu: 'buon'}, thu: {nhin: -1, bieu: 'lo'}}, {doiMat: false, an: ['khai'], them: [DEN_NHA]}), SUP43),
];
export const Canh43: React.FC = () => <CanhNhip dan={DAN43} nhip={NHIP43} />;

// ======================================================================== cảnh 44: đêm mùng hai tháng Năm
// @@canh 44
export const NHIP44: Nhip[] = [
  M('Hôm hai mươi vừa rồi', 'hôm hai mươi là đủ bốn mươi chín ngày', 'me', {nhin: 0.2, nhinY: 0.5, bieu: 'khoc', noi: [['Hôm hai mươi', 0, -0.5]]}, {doi: {ghe: {an: true}}, them: [DEN_NHA]}),
  C('Tiếng tích tắc của', 'tiếng tích tắc to lạ thường', <DongHoCan gio={[[0, 21.6]]} />, {phong: [1.1, 1.25]}),
  M('Mẹ kể, giọng đều', 'giọng đều đều như chuyện nhà ai', 'me', {nhin: 0, nhinY: 0.4, bieu: 'buon', noi: ['Mẹ kể, giọng đều']}, {doi: {ghe: {an: true}}, phong: [1.9, 2.05], them: [DEN_NHA]}),
  H('Đêm mùng hai tháng', 'bố làm ca đêm ở công trình bắc cầu', 'gam-cau', <Ai vai="ld003-bo-mu" x={960} quay={0.4} tayP={30} />, {gio: 'dem'}),
  H('Nước lên, bố trượt', 'nước lên', 'gam-cau', <><Ai vai="ld003-bo-mu" x={960} quay={-0.4} bieu="haHoc" tayT={100} tayP={110} run /><NuocDang cao={[[0, 1060], [48, 640]]} mau="#3f5f70" mo={0.85} /></>, {gio: 'dem', rung: [0.4]}),
  C('Nước lên, bố trượt', 'chỉ còn cái mũ trôi đi', <SongMu />, {lech: 1.5, phong: [1.0, 1.06]}),
  H('Chiều mùng ba, một', 'điện thoại gọi lúc mẹ đang nhặt rau', 'ld003-bep', <Ai vai="ld003-me" x={960} bieu="haHoc" quay={-0.3} tayT={118} camT={<DtCam />} tayP={30} cam={<MoRau />} />, {them: [chu('MÙNG 3 THÁNG NĂM', 0.2, 3.0, 560, 250, 72, -4)]}),
  C('Cũng chính sáng hôm', 'cũng sáng ấy, nóc tủ trống trơn', <VetSachBui />),
  C('Tối hôm ấy mẹ gắp', 'mẹ gắp miếng đậu, mắt không nhìn lên', <GapDau da={DA_ME} mauTay="#6f8288" />),
];
export const Canh44: React.FC = () => <CanhNhip dan={SUP43} nhip={NHIP44} />;

// ======================================================================== cảnh 45: sáu ngày ăn mì
const XA45: DanCanh = {...SUP43, nguoi: {...SUP43.nguoi, khai: {vai: 'ld003-khai', x: 1290, lung: true}}};
// @@canh 45
export const NHIP45: Nhip[] = [
  M('Rồi tôi nhớ ra chuyến', 'tôi nhớ ra chuyến đi lấy vải', 'thu', {nhin: -0.4, nhinY: 0.2, bieu: 'haHoc'}, {doi: {ghe: {an: true}}, them: [DEN_NHA]}),
  H('Mẹ đã khóa máy', 'xếp vội mấy bộ quần áo vào túi', 'ld003-gian-ngoai', <><Ai vai="ld003-me" x={700} bieu="cuoiGuong" quay={0.6} cam={<Tui />} tayP={16} noi={[[70, 140]]} /><Ai vai="ld003-thu" x={1050} quay={-0.7} /><Ai vai="ld003-khai" x={1360} quay={-0.7} /></>, {phong: [1.1, 1.16]}),
  C('Mẹ đi sáu ngày', 'sáu ngày, bữa nào cũng mì', <SauBatMi buoc={14} />, {phong: [1.0, 1.06]}),
  H('Anh Khải nấu mì', 'đến ngày thứ tư thì tôi khóc', 'ld003-bep', <><Ai vai="ld003-khai" x={800} bieu="lo" quay={0.7} /><Ai vai="ld003-thu" x={1120} bieu="khoc" nhinY={0.6} run /></>, {lech: 2.2, phong: [1.2, 1.3], tam: [960, 640]}),
  H('Ngày thứ sáu mẹ về', 'mắt sưng húp, không cuộn vải nào', 'ld003-gian-ngoai', <><Ai vai="ld003-me" x={420} di={[0, 720, 50]} bieu="buon" quay={0.4} cam={<Tui />} tayP={16} /><Ai vai="ld003-thu" x={1120} quay={-0.7} /></>),
  H('Tôi hỏi sao mắt', 'ngồi xe hai ngày hai đêm', 'ld003-gian-ngoai', <><Ai vai="ld003-me" x={780} bieu="cuoiGuong" quay={0.6} noi={[[48, 110]]} /><Ai vai="ld003-thu" x={1120} quay={-0.7} noi={[[2, 38]]} /></>, {phong: [1.35, 1.42], tam: [950, 620]}),
  M('Tôi đã tin', 'người lớn nói gì tôi cũng tin', 'thu', {nhin: 0, nhinY: 0.4, bieu: 'buon'}, {doi: {ghe: {an: true}}, them: [DEN_NHA]}),
  D('Thế còn những lần bố', 'mẹ lắc đầu, không nói được nữa', [640, 660], [1.15, 1.22], {thu: {nhin: -1, bieu: 'lo', noi: [['Thế còn những lần', 0, -0.4]]}, me: OM_MAT, nhan: {nhin: -1, bieu: 'buon'}}, {doiMat: false, an: ['khai'], them: [DEN_NHA]}),
  M('Anh Khải đứng lặng', 'sao mẹ không nói với con', 'khai', {nhin: -0.8, nhinY: 0.2, bieu: 'haHoc', noi: ['Sao mẹ không nói']}, {doi: {ghe: {an: true}}, them: [DEN_NHA]}),
  M('Còn mười hôm nữa', 'còn mười hôm nữa là con thi', 'me', {nhin: 0.7, nhinY: -0.2, bieu: 'khoc', noi: ['Còn mười hôm', 'Bố con chỉ mong', 'Mẹ định đợi']}, {doi: {ghe: {an: true}}, them: [DEN_NHA]}),
  E(D('Anh Khải quay mặt', 'quay vào tường, vai rung lên', [1290, 600], [1.4, 1.55], {khai: {run: true}, thu: {nhin: 0.8, bieu: 'buon'}}, {an: ['nhan'], doiMat: false, them: [DEN_NHA]}), XA45),
];
export const Canh45: React.FC = () => <CanhNhip dan={SUP43} nhip={NHIP45} />;

// ======================================================================== cảnh 46: chỗ duy nhất có người đợi
const CHUA: React.FC<{tui?: boolean}> = ({tui}) => <><Svg><g transform="translate(1180 1010)"><rect x={-170} y={-210} width={340} height={210} rx={8} fill="#8a3f2a" stroke="#1b1414" strokeWidth={6} /><path d="M -170 -160 H 170" stroke="#1b1414" strokeWidth={5} /><g transform="translate(0 -290) scale(1.5)"><Hu /></g></g></Svg><Ai vai="ld003-me-ao-dai" x={780} bieu="buon" quay={0.6} nhinY={0.3} cam={tui ? <TuiVaiBuoc /> : undefined} tayP={tui ? 20 : 8} /></>;
const VE46 = GN('-khuya', 4, {gio: 'dem', nguoi: {bo: {vai: 'ld003-bo', x: 440, h: 1, ma: 0.42}, me: {vai: 'ld003-me-dem', x: 1130, lung: true}, thu: {vai: 'ld003-thu', x: 1430, lung: true}}});
const VETCUA46: DanCanh = CN('', {gio: 'dem', nguoi: {bo: {vai: 'ld003-bo', x: 1300, h: -1, ma: 0.42}}});
const SANG_NOC = lopMay(() => <Svg><circle cx={960} cy={640} r={620} fill="#ffc24a" opacity={0.24} style={{filter: 'blur(40px)'}} /></Svg>);
// @@canh 46
export const NHIP46: Nhip[] = [
  D('Thế tro cốt chú ấy', 'thế tro cốt chú ấy để đâu', [480, 640], [1.35, 1.42], {nhan: {nhin: -1, bieu: 'buon', noi: [['Thế tro cốt', 0, -0.8]]}, me: {nhin: 0.6, nhinY: 0.2, bieu: 'khoc'}}, {an: ['thu', 'khai'], them: [DEN_NHA]}),
  H('Cháu gửi ở chùa', 'gửi ở chùa Phúc Lâm', 'chua', <CHUA />, {tam: [980, 640], phong: [1.05, 1.14]}),
  M('Ông Nhẫn gật đầu', 'chưa đủ bốn chín ngày thì chưa đưa về', 'nhan', {nhin: -0.4, bieu: 'buon', noi: [['Người mất ngoài', 0, -0.4], 'Các cụ dặn thế']}, {phong: [1.6, 1.8], them: [DEN_NHA]}),
  M('Nhưng chị không nói', 'nhưng chị không nói cho chú ấy biết', 'nhan', {nhin: -0.8, bieu: 'dutKhoat', noi: ['Nhưng chị không nói']}, {phong: [1.9, 2.0], them: [DEN_NHA]}),
  E(D('Người mới mất có biết', 'chú ấy chỉ biết là phải về nhà', [1000, 600], [1.1, 1.2], {bo: {di: {x: 820, tu: 0, den: 3.2}, bieu: 'met', nhin: -1}}, {them: [phuLanh(0.45)]}), VETCUA46),
  E(D('Về tới cửa thì không', 'không bát hương, không ai đón', [860, 600], [1.05, 1.15], {bo: {nhin: 1, bieu: 'buon'}}, {doiMat: false, them: [phuLanh(0.45)]}), VE46),
  C('Trong cả cái nhà này', 'một chỗ ngày nào cũng có người đợi', <><DoChoiCan nguoi /></>, {them: [SANG_NOC], phong: [1.0, 1.2]}),
  D('Ông nhìn tôi', 'ông nhìn tôi', [810, 640], [1.35, 1.42], {nhan: {nhin: 1, bieu: 'buon'}, thu: {nhin: -1, bieu: 'buon'}}, {an: ['khai', 'me'], them: [DEN_NHA]}),
  H('Sáng nào tôi cũng', 'thì thầm với người tí hon', 'ld003-buong', <><Svg><g transform="translate(1180 1010)"><rect x={-240} y={-560} width={480} height={560} fill="#7a4e2c" stroke="#1b1414" strokeWidth={7} /><path d="M 0 -560 V 0" stroke="#1b1414" strokeWidth={5} /><rect x={-262} y={-584} width={524} height={34} fill="#a06c40" stroke="#1b1414" strokeWidth={6} /></g></Svg><Ai vai="ld003-thu" x={780} bieu="vui" quay={0.7} nhinY={-0.8} tayP={120} noi={[[20, 140]]} /></>, {phong: [1.15, 1.2], tam: [960, 620]}),
  M('Đợi bố về rồi', 'đợi bố về rồi mình mở quán thật', 'thu', {nhin: -0.3, nhinY: 0.3, bieu: 'khoc', noi: ['Đợi bố về rồi']}, {doi: {ghe: {an: true}}, phong: [1.9, 2.05], them: [DEN_NHA]}),
];
export const Canh46: React.FC = () => <CanhNhip dan={SUP43} nhip={NHIP46} />;

// ======================================================================== cảnh 47: người đứng bếp là bố tôi
// @@canh 47
export const NHIP47: Nhip[] = [
  M('Tôi nghe thấy ba tiếng', 'ba tiếng gõ muôi trong trí nhớ', 'thu', {nhin: 0, nhinY: [[0, 0.3], [1.2, -0.3]], bieu: [[0, 'khoc'], [1.2, 'haHoc']]}, {doi: {ghe: {an: true}}, phong: [1.8, 2.1], them: [DEN_NHA]}),
  H('Hồi tôi còn bé xíu', 'chiều nào bố cũng gõ muôi vào nồi', 'ld003-bep', <Ai vai="ld003-bo" x={960} bieu="vui" quay={-0.3} tayP={60} cam={<MuoiCam />} />, {phong: [1.15, 1.25], tam: [960, 600]}),
  C('[go-muoi-ba-tieng]', 'ba tiếng gõ muôi', <MuoiGo />),
  H('Thế là hai anh em', 'hai anh em chạy ùa vào bếp', 'ld003-bep', <><Ai vai="ld003-bo" x={1240} bieu="vui" quay={-0.6} tayP={50} cam={<MuoiCam />} /><Ai vai="ld003-khai-be" x={160} di={[0, 840, 40]} bieu="vui" quay={0.6} /><Ai vai="ld003-thu-be" x={-120} di={[0, 560, 44]} bieu="vui" quay={0.6} /></>, {phong: [1.05, 1.1]}),
  C('Cái đài vỏ xanh', 'cái đài bố xách theo hôm đi', <ChiaNha tu={18} trai={<g transform="translate(0 80) scale(2.6)"><DaiXanh hat={false} /></g>} phai={<g transform="translate(0 80) scale(2.6)"><DaiXanh /></g>} />, {phong: [1.0, 1.04]}),
  C('Mảng da sáng màu', 'vết bỏng nước dùng trên mu bàn tay', <ChiaNha tu={18} trai={<TayVetBong ao="#6f93b8" />} phai={<TayVetBong ao="#f2efe6" />} />, {phong: [1.0, 1.04]}),
  C('Chiếc sơ mi kẻ ô', 'cái áo mẹ hứa may cho bố', <Svg><rect width={1920} height={1080} fill="#d8c8a4" /><circle cx={960} cy={540} r={520} fill="#eadcba" /><g transform="translate(960 320) scale(2.5)"><SoMiKe id="sm1" /></g></Svg>, {phong: [1.0, 1.06]}),
  H('Hôm hai mươi, mẹ gói', 'mang lên chùa hóa cho bố', 'chua', <CHUA tui />, {tam: [900, 640], phong: [1.1, 1.2]}),
  E(D('Người đứng bếp mà', 'người đứng bếp là bố tôi', [800, 430], [1.2, 1.75], {}, {them: [KHOI_NOI]}), quanA()),
];
export const Canh47: React.FC = () => <CanhNhip dan={SUP43} nhip={NHIP47} />;

// ======================================================================== cảnh 48: bố cháu giữ mạng cho người ta
const NAM_BONG = Object.fromEntries([0, 1, 2, 3, 4].map((i) => [`b${i}`, {C: () => <CaiBong seed={`b${i}`} />, x: GHE_B[i], y: 812}]));
const SONG48: DanCanh = PHONG('gam-cau', {gio: 'dem', nguoi: {}, vat: Object.fromEntries([0, 1, 2, 3, 4].map((i) => [`b${i}`, {C: () => <g transform="scale(0.95)"><CaiBong seed={`s${i}`} mo={0.85} /></g>, x: 320 + i * 320, y: Y + 60 + (i % 2) * 40}]))});
// @@canh 48
export const NHIP48: Nhip[] = [
  M('Vậy là bố cháu hại', 'vậy là bố cháu hại người ta ạ', 'thu', {nhin: -0.7, bieu: 'hoangSo', run: true, noi: [['Vậy là bố cháu', 0, -1.4]]}, {doi: {ghe: {an: true}}, them: [DEN_NHA]}),
  M('Không, ông Nhẫn nói', 'bố cháu giữ mạng cho người ta', 'nhan', {nhin: 0.8, bieu: 'dutKhoat', noi: [['Không, ông Nhẫn', 0, -0.7], 'Bố cháu giữ mạng', 'Chú ấy không về']}, {them: [DEN_NHA]}),
  E(D('Khúc sông ấy có năm', 'năm người nằm lại từ trước', [960, 620], [1.0, 1.1], {}, {them: [lopMay(() => <NuocDang cao={700} mau="#3f5f70" mo={0.82} />)]}), SONG48),
  E(D('Họ bám theo hơi', 'bám theo hơi chú ấy mà về', [1100, 540], [1.05, 1.15], {}, {them: [phuLanh(0.5)]}), quanB({vat: NAM_BONG})),
  E(D('Cháu lắp năm cái ghế', 'họ đứng sau năm cái ghế', [560, 500], [1.4, 1.5], {}, {tam1: [1200, 500], them: [phuLanh(0.5)]}), quanB({vat: NAM_BONG})),
  D('Ông nhổ miếng bã', 'nhổ bã trầu vào ống bơ', [720, 660], [1.4, 1.46], {nhan: {nhin: -0.2, nhinY: [[0, 0.8], [1.4, 0.8], [1.8, 0]], noi: [['Ông nhổ miếng bã', 1.6, 0]]}}, {an: ['khai', 'thu', 'me'], them: [DEN_NHA]}),
  E(D('Bố cháu thấy người lạ', 'thấy người lạ mở cửa thì cũng hoảng', [640, 560], [1.15, 1.25], {}), quanA({khach: ['ld003-loan']})),
  C('Khách sắp ăn xong', 'bát dọn đi trước miếng cuối', <CanMiengCuoi vet nhac={56} da={khachCua('ld003-loan').da} mauTay={khachCua('ld003-loan').tay} />, {phong: [1.0, 1.08]}),
  E(D('Suốt bảy tuần, cả ngõ', 'cả ngõ còn sống là nhờ bàn tay ấy', [760, 540], [1.1, 1.25], {}), quanA({khach: ['ld003-ba-ban-rau', 'ld003-giao-hang', 'ld003-xe-om']})),
  M('Đến hôm hai mươi', 'không có ai dọn bát nữa', 'khai', {nhin: -0.6, bieu: 'lo', noi: [['Đến hôm hai mươi', 0, -0.6]]}, {doi: {ghe: {an: true}}, them: [DEN_NHA]}),
  M('Hôm ấy ở chùa', 'người ta gọi tên thì phải đi', 'nhan', {nhin: 0.3, nhinY: -0.2, bieu: 'buon', noi: [['Hôm ấy ở chùa', 0, -0.6], 'Chú ấy nghe thấy']}, {them: [DEN_NHA]}),
  E(D('Cái quầy bỏ trống', 'cái quầy bỏ trống', [800, 500], [1.2, 1.3]), quanA({bep: null, nen: IM})),
  M('Mẹ bật khóc thành', 'mẹ bật khóc thành tiếng', 'me', {...OM_MAT, run: true}, {doi: {ghe: {an: true}}, phong: [1.6, 1.8], them: [DEN_NHA]}),
  D('Đó là lần đầu tiên', 'lần đầu tiên tôi nghe thấy mẹ khóc', [700, 660], [1.1, 1.18], {me: {...OM_MAT, run: true}, nhan: {nhin: -1, bieu: 'buon'}, thu: {nhin: -1, bieu: 'khoc'}, khai: {nhin: -1, bieu: 'khoc'}}, {doiMat: false, them: [DEN_NHA]}),
];
export const Canh48: React.FC = () => <CanhNhip dan={SUP43} nhip={NHIP48} />;

// ======================================================================== cảnh 49: sợi chỉ đỏ, lời từ biệt ngầm
const CHI = {C: () => <ChiDo />, x: KHO_X, y: 540, tuong: true};
const BUOC49 = CN('', {gio: 'dem', nguoi: {nhan: {vai: NHAN, x: 900, h: -1}}, vat: {chi: CHI}});
const CANH49 = CN('', {gio: 'dem', nguoi: {khai: {vai: 'ld003-khai', x: 1240, y: Y - 110, tu: 'ghe', h: -0.6}}, vat: {chi: CHI, ghe: {C: GheNhua, x: 1240, y: Y}}});
const HIEN49 = GN('-toi', 22, {gio: 'dem', nguoi: {nhan: {vai: NHAN, x: 520, h: 1}, hien: {vai: HIEN, x: 200, h: 1}, khai: {vai: 'ld003-khai', x: 960, h: -1}, me: {vai: 'ld003-me', x: 1270, h: -1}}});
const VuotToc: React.FC = () => { const f = useCurrentFrame(), t = Math.sin(f / 26); return <><NamGiuong ds={[{vai: 'ld003-thu', x: 960, bieu: f > 110 ? 'nham' : 'nheNhom', nhin: -0.3}]} toi={0.28} /><TayTronCan x={1130 + 30 * t} y={250 + 80 * t} s={0.75} xoay={-58} da={DA_ME} mauTay="#6f8288" tuDuoi seed="me-vuot" /></>; };
// @@canh 49
export const NHIP49: Nhip[] = [
  E(D('Ông Nhẫn đứng dậy', 'phải lên chùa ngay trong đêm', [740, 600], [1.1, 1.18], {nhan: {nhin: 1, noi: [['Ông Nhẫn đứng dậy', 0.6, 0]]}, hien: {nhin: 1}, khai: {nhin: -1, bieu: 'lo'}, me: {nhin: -1, bieu: 'buon'}}, {them: [DEN_NHA]}), HIEN49),
  E(D('Ông buộc một sợi chỉ', 'chỉ đỏ ngang cửa, treo chuông nhỏ', [760, 600], [1.3, 1.55], {nhan: {nhin: -1, tayT: 78}}, {them: [DEN_NHA]}), BUOC49),
  E(M('Ra đến hiên, ông', 'còn đúng một ghế', 'nhan', {nhin: 0.7, bieu: 'dutKhoat', noi: ['Còn đúng một ghế', 'Đêm nay không ai']}, {them: [DEN_NHA]}), HIEN49),
  E(D('Anh Khải nhận canh', 'ghế nhựa ở chân cầu thang', [1000, 600], [1.1, 1.2], {khai: {nhin: -0.6, bieu: 'dutKhoat'}}, {them: [DEN_NHA]}), CANH49),
  C('Mẹ dắt tôi lên gác', 'ngồi vuốt tóc tôi rất lâu', <VuotToc />, {phong: [1.0, 1.1]}),
];
export const Canh49: React.FC = () => <CanhNhip dan={HIEN49} nhip={NHIP49} />;

// ======================================================================== cảnh 50: ghế thứ năm, mẹ ngồi rồi
const NGU50: DanCanh = {...CANH49, nguoi: {khai: {vai: 'ld003-khai', x: 1240, y: Y - 110, tu: 'ghe', h: 0}, thu: {vai: 'ld003-thu', x: 1560, y: Y - 150, h: -1}}, vat: {ghe: {C: GheNhua, x: 1240, y: Y}}};
const BEP50 = PHONG('ld003-bep', {nguoi: {me: {vai: 'ld003-me-uot', x: 960, lung: true}}});
const QUAY50: DanCanh = {...BEP50, nguoi: {me: {vai: 'ld003-me-uot', x: 960, h: 0, cam: {P: <BatCam />}}}};
const DEN_BEP = lopMay(() => <Svg><circle cx={960} cy={420} r={760} fill="#ffcf7a" opacity={0.16} style={{filter: 'blur(50px)'}} /></Svg>);
// @@canh 50
export const NHIP50: Nhip[] = [
  C('Tôi tỉnh dậy vì', 'một tiếng chuông rất nhỏ', <NamGiuong ds={[{vai: 'ld003-thu', x: 1280, bieu: 'lo', nhin: -0.3}]} goi={[560]} toi={0.45} />, {them: [chu('leng keng...', 0, 1.4, 520, 860, 64, -5)]}),
  C('Chỗ nằm bên cạnh', 'chỗ nằm bên cạnh trống không', <NamGiuong ds={[{vai: 'ld003-thu', x: 1280, bieu: 'lo', nhin: -0.9}]} goi={[560]} toi={0.45} />, {phong: [1.15, 1.3], tam: [760, 480]}),
  E(D('Tôi bước xuống cầu thang', 'anh Khải đã ngủ gục trên ghế', [1300, 620], [1.2, 1.35], {khai: {bieu: 'nham', nhinY: 0.7, cui: 0.35}, thu: {nhin: -0.8, bieu: 'lo'}}, {doiMat: false, them: [DEN_NHA]}), NGU50),
  C('Cuối nhà, sợi chỉ đỏ', 'sợi chỉ được gỡ ra cẩn thận', <ChiDuoiDat />, {phong: [1.0, 1.15]}),
  E(D('Trong bếp có ánh đèn', 'mẹ đứng đó, quay lưng về phía tôi', [960, 600], [1.0, 1.15], {}, {them: [DEN_BEP]}), BEP50),
  E(D('Tóc mẹ ướt sũng', 'nước nhỏ xuống vai áo', [960, 560], [1.6, 1.8], {}, {cang: true, them: [DEN_BEP, UOT_ME]}), BEP50),
  E(D('Mẹ nghe tiếng chân', 'mẹ quay lại', [960, 600], [1.4, 1.5], {me: {nhin: 0, bieu: 'matTrang'}}, {them: [DEN_BEP]}), QUAY50),
  E(D('Trên tay mẹ là', 'một cái bát sạch trơn', [1040, 720], [1.6, 1.9], {me: {nhin: 0, bieu: 'matTrang', tayP: [[0, 20], [0.9, 62]]}}, {them: [DEN_BEP]}), QUAY50),
  E(M('Thư à, mẹ nói', 'bình thản như gọi vào ăn cơm', 'me', {nhin: 0, bieu: 'nheNhom', tayP: 62, noi: [['Thư à', 0, -1.9]]}, {phong: [1.7, 1.8], them: [DEN_BEP]}), QUAY50),
  E(M('Ghế thứ năm, mẹ', 'ghế thứ năm, mẹ ngồi rồi', 'me', {nhin: 0, bieu: 'nheNhom', tayP: 62, noi: ['Ghế thứ năm']}, {phong: [1.9, 2.4], cang: true, them: [DEN_BEP], chuyen: {ra: 'den', dai: 0.8}}), QUAY50),
];
export const Canh50: React.FC = () => <CanhNhip dan={BEP50} nhip={NHIP50} mo={[false, true]} />;
void lopMan;
