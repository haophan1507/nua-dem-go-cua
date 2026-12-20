// Chương 7 ld003 (Một ngày một đêm), cảnh 51–59. Bộ đếm hạn của mẹ ở góc khung, mưa từ cảnh 57 tới hết chương 9.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {CanhNhip, type DanCanh, type Nhip} from '../../../hoat-hinh/phang/nhip';
import {DAO_CU} from '../../../hoat-hinh/phang/dao-cu';
import {GHE, GHE_MAY, MAY, quanA, quanB, Svg, THANG, XeDap, Y} from './chung';
import {DoCodeC} from '../../../hoat-hinh/phang/do-code';
import {DoChoiCan, GheTua} from './do-ld003';
import {CaiBong, CanMiengCuoi, DongHoCan, TayDatBat} from './do-quan';
import {
  AnTay, AoHoa, BacCua, BatSoi, CanHinhNhan, CanTayNhan, CatToc, ChauGiat, DauChan, DemHan, DocBat, HinhNhanCam, KhauVaiHoa, KhoaVan, vatKhe, LUAT1, LUAT2, lopMay, NhoiHinhNhan, NuocDang, phuLanh, TayVetBong, theLuat, TuKhach, uotNguoi, Vung, XoUp,
} from './do-sau';
import {GHE_B} from './nen-quan';
import {KHO_X, WC_X} from './nen-ld003';
import {Ai, C, CN, D, DEN_NHA, E, GN, H, M, PHONG, SANG_VANG} from './gon';

const HIEN = 'ld003-hien-thuong', HIEN_CA = 'ld003-hien', ME = 'ld003-me-uot', NHAN = 'ld003-ong-nhan', IM = 'ld003-quan-pho-im';
const MayKhau = DoCodeC("mayKhauDap", 285);
const Coc = DAO_CU.coc;
const DEN_BEP = lopMay(() => <Svg><circle cx={960} cy={420} r={760} fill="#ffcf7a" opacity={0.16} style={{filter: 'blur(50px)'}} /></Svg>);
const canh = (dan: DanCanh, nhip: Nhip[], han: string, mo?: [boolean, boolean], gap?: boolean): React.FC => () => <><CanhNhip dan={dan} nhip={nhip} mo={mo} /><DemHan chu={han} gap={gap} /></>;
const uot = (x: number, y = Y, tu?: 'ghe') => uotNguoi([{vai: ME, x, y, tu}]);
const ghe = (x: number, lung = true) => ({C: () => <GheTua lung={lung} />, x, y: Y});

// ======================================================================== cảnh 51: bát sạch trơn
const BEP51 = PHONG('ld003-bep', {nguoi: {thu: {vai: 'ld003-thu', x: 560, h: 1}, me: {vai: ME, x: 920, h: -1}, khai: {vai: 'ld003-khai', x: 1280, h: -1, an: true}}});
const NGOI51: DanCanh = {...BEP51, nguoi: {thu: {vai: 'ld003-thu', x: 560, h: 1}, me: {vai: ME, x: 920, y: GHE, tu: 'ghe', h: 0}, khai: {vai: 'ld003-khai', x: 1290, h: -1}}, vat: {ghe: ghe(920)}};
// @@canh 51
export const NHIP51: Nhip[] = [
  D('Tôi giật lấy cái bát', 'giật lấy cái bát', [740, 640], [1.5, 1.6], {thu: {nhin: 1, bieu: 'haHoc', tayP: [[0, 90], [0.5, 40]]}, me: {nhin: -1, bieu: 'nheNhom', tayT: [[0, 80], [0.5, 20]]}}, {doiMat: false, rung: [0.1], them: [DEN_BEP]}),
  C('Tôi lật nó lên', 'úp xuống, dốc vào lòng bàn tay', <DocBat />),
  M('Không còn một sợi', 'không còn một giọt nước nào', 'thu', {nhin: 0.2, nhinY: 0.8, bieu: 'haHoc'}, {them: [DEN_BEP]}),
  C('Cái bát sạch đến mức', 'soi thấy cả bóng đèn', <BatSoi />, {phong: [1.0, 1.12]}),
  M('Anh Khải ơi, tôi hét', 'tôi hét thất thanh', 'thu', {nhin: 0, bieu: 'kinhHai', noi: ['Anh Khải ơi, tôi hét']}, {phong: [1.7, 2.0], rung: [0.1], them: [DEN_BEP]}),
  C('Đồng hồ treo tường chỉ', 'mười hai giờ năm phút', <DongHoCan gio={[[0, 0.084]]} />, {phong: [1.05, 1.2]}),
  D('Anh Khải lao vào bếp', 'nhìn bát, nhìn tóc mẹ, rồi hiểu ra', [980, 620], [1.1, 1.22], {khai: {di: {x: 1280, tu: 0, den: 0.9, chay: true, vao: true}, nhin: -1, bieu: [[0, 'lo'], [2.0, 'hoangSo']]}, thu: {nhin: 1, bieu: 'khoc'}, me: {nhin: 0.4, bieu: 'nheNhom'}}, {doi: {khai: {x: 1800, an: false}}, doiMat: false, them: [DEN_BEP]}),
  D('Anh nắm lấy hai vai', 'nắm lấy hai vai mẹ mà lắc', [1060, 620], [1.45, 1.55], {khai: {nhin: -1, bieu: 'haHoc', tayT: 84, tayP: 40, run: true}, me: {nhin: 1, bieu: 'dai', run: true}}, {doi: {khai: {x: 1232, an: false}}, an: ['thu'], cang: true, them: [DEN_BEP]}),
  M('Mẹ làm cái gì thế', 'mẹ có nghe ông cụ nói gì không', 'khai', {nhin: -0.8, bieu: 'haHoc', noi: ['Mẹ làm cái gì', 'Mẹ có nghe ông']}, {doi: {khai: {an: false}}, them: [DEN_BEP]}),
  M('Từ bé đến giờ', 'chưa từng nghe anh quát mẹ', 'thu', {nhin: 0.8, bieu: 'khoc'}, {them: [DEN_BEP]}),
  E(D('Mẹ để yên cho anh', 'mẹ ngồi xuống cái ghế con', [940, 640], [1.1, 1.22], {me: {nhin: 0, nhinY: 0.4, bieu: 'buon'}, thu: {nhin: 1, bieu: 'khoc'}, khai: {nhin: -1, bieu: 'lo'}}, {doiMat: false, them: [DEN_BEP]}), NGOI51),
];
export const Canh51 = canh(BEP51, NHIP51, '24 GIỜ', [true, false]);

// ======================================================================== cảnh 52: đêm nào mẹ cũng xuống
const KHE52 = CN('', {gio: 'dem', nguoi: {me: {vai: 'ld003-me-dem', x: 1500, h: -1}}, vat: {k: vatKhe(KHO_X, 800, 206)}});
const LUNG_BEP = <><Ai vai="ld003-bo-bep" x={800} y={812} s={1.2} lung /><Svg><g transform="translate(800 812) scale(1.2)"><path d="M -80 -318 Q -128 -356 -94 -388 Q -80 -424 -36 -408 Q 0 -434 36 -408 Q 80 -424 94 -388 Q 128 -356 80 -318 Z" fill="#fbfaf5" stroke="#1b1414" strokeWidth={5} /><rect x={-92} y={-326} width={184} height={40} rx={8} fill="#f3f0e6" stroke="#1b1414" strokeWidth={5} /></g></Svg></>;
// @@canh 52
export const NHIP52: Nhip[] = [
  M('Mẹ thấy cái quán từ', 'mẹ thấy cái quán từ hôm ở Nam về', 'me', {nhin: 0.1, nhinY: 0.4, bieu: 'buon', noi: ['Mẹ thấy cái quán']}, {them: [DEN_BEP]}),
  E(D('Đêm ấy mẹ xuống uống', 'có ánh đèn dưới khe cửa kho', [1000, 620], [1.1, 1.2], {me: {di: {x: 1120, tu: 0, den: 1.8}, nhin: -1, bieu: 'nghiNgo'}}, {them: [phuLanh(0.4)]}), KHE52),
  E(D('Mẹ mở ra thì thấy', 'có người đứng quay lưng về phía mẹ', [800, 480], [1.2, 1.4], {}), quanA({bep: LUNG_BEP})),
  M('Mẹ cũng không nhớ nổi', 'mẹ cũng không nhớ nổi mặt', 'me', {nhin: 0, nhinY: 0.3, bieu: 'buon', noi: ['Mẹ cũng không nhớ']}, {them: [DEN_BEP]}),
  C('Nhưng mẹ ở với bố', 'nhìn cái tay dọn bát là mẹ biết', <Svg><rect width={1920} height={1080} fill="#e3bd5c" /><circle cx={960} cy={520} r={560} fill="#f0d58c" /><g transform="translate(960 500) scale(1.35)"><TayVetBong ao="#f2efe6" /></g></Svg>, {phong: [1.0, 1.15]}),
  M('Mẹ đã nói dối tôi', 'mẹ bảo không ngửi thấy gì', 'thu', {nhin: 0.7, nhinY: 0.1, bieu: 'haHoc'}, {doi: {ghe: {an: true}}, them: [DEN_BEP]}),
  E(D('Đêm nào các con ngủ', 'đêm nào mẹ cũng xuống ngồi', [GHE_B[1], 540], [1.25, 1.35], {k2: {nhin: 0, bieu: 'buon'}}), {...quanB(), nguoi: {k2: {vai: 'ld003-me-dem', x: GHE_B[1], y: 868, tu: 'ghe', h: 0}}}),
  E(D('Mẹ gọi, bố con', 'mẹ gọi, bố không thưa', [620, 520], [1.2, 1.28], {}), quanA({khach: ['ld003-me-dem']})),
  E(D('Bố con chỉ đặt bát', 'đặt bát phở xuống rồi lại dọn đi', [GHE_B[1], 620], [1.4, 1.5], {k2: {nhin: 0, nhinY: 0.5, bieu: 'buon'}}, {them: [lopMay(() => <TayDatBat x={GHE_B[1]} dat={14} rut={60} />)]}), {...quanB(), nguoi: {k2: {vai: 'ld003-me-dem', x: GHE_B[1], y: 868, tu: 'ghe', h: 0}}}),
  M('Thế mà mẹ cũng', 'thế mà mẹ cũng thấy đỡ', 'me', {nhin: 0, bieu: 'nheNhom', noi: ['Thế mà mẹ']}, {them: [DEN_BEP]}),
  E(D('Từ hôm làm lễ về', 'không còn ai ở đấy nữa', [620, 520], [1.15, 1.1], {}), quanA({bep: null, nen: IM, khach: ['ld003-me-dem']})),
  C('Mẹ nhìn hai bàn tay', 'đầu ngón tay nhăn như ngâm nước', <CanTayNhan />, {phong: [1.0, 1.12]}),
];
export const Canh52 = canh(NGOI51, NHIP52, '24 GIỜ');

// ======================================================================== cảnh 53: một hình nhân thế mạng
const BEP53 = PHONG('ld003-bep', {nguoi: {hien: {vai: HIEN_CA, x: 250, h: 1}, nhan: {vai: NHAN, x: 590, h: 1}, me: {vai: ME, x: 930, y: GHE, tu: 'ghe', h: 0}, thu: {vai: 'ld003-thu', x: 1270, h: -1}, khai: {vai: 'ld003-khai', x: 1590, h: -1}}, vat: {ghe: ghe(930)}});
const KHONG53: DanCanh = {...BEP53, vat: {}};
const DapXe: React.FC = () => { const f = useCurrentFrame(), x = 120 + f * 15; return <><Ai vai="ld003-khai" x={x - 30} y={Y - 60} bieu="dutKhoat" quay={0.7} tayP={62} /><Svg><g transform={`translate(${x} ${Y + 50})`}><XeDap /></g></Svg></>; };
const VE53 = PHONG('ngo-hem', {nguoi: {bo: {vai: 'ld003-bo', x: 300, h: 1, ma: 0.42}}});
const BONG53 = quanB({vat: Object.fromEntries([1, 2, 3].map((i) => [`b${i}`, {C: () => <CaiBong seed={`g${i}`} />, x: GHE_B[i], y: 812}]))});
// @@canh 53
export const NHIP53: Nhip[] = [
  M('Đằng nào cũng phải', 'không phải mẹ thì là con nhà người ta', 'me', {nhin: 0.2, nhinY: 0.2, bieu: 'buon', noi: ['Đằng nào cũng', 'Không phải mẹ']}, {them: [DEN_BEP, uot(920, GHE, 'ghe')]}),
  D('Đủ năm thì quán đi', 'mẹ thì được đi cùng bố con', [940, 640], [1.15, 1.25], {me: {nhin: 0.6, bieu: 'nheNhom', noi: ['Đủ năm thì', 'Mà mẹ thì được']}, thu: {nhin: 1, bieu: 'khoc'}, khai: {nhin: -1, bieu: 'haHoc'}}, {doiMat: false, them: [DEN_BEP]}),
  M('Thế còn bọn con', 'bố mất rồi, mẹ cũng bỏ anh em con sao', 'khai', {nhin: -0.8, nhinY: 0.2, bieu: 'khoc', run: true, noi: ['Thế còn bọn con', 'Bố mất rồi', 'mẹ cũng tính bỏ']}, {doi: {ghe: {an: true}}, phong: [1.8, 2.05], them: [DEN_BEP]}),
  M('Mẹ há miệng ra', 'mẹ há miệng ra, rồi ngậm lại', 'me', {nhin: 0.5, bieu: [[0, 'haHoc'], [1.1, 'buon']]}, {phong: [1.85, 2.0], them: [DEN_BEP]}),
  D('Có lẽ đến lúc ấy', 'đến lúc ấy mẹ mới nghĩ tới', [940, 640], [1.2, 1.12], {me: {nhin: 0, nhinY: 0.6, bieu: 'buon'}, thu: {nhin: 1, bieu: 'khoc'}, khai: {nhin: -1, bieu: 'khoc'}}, {doiMat: false, them: [DEN_BEP]}),
  D('Anh Khải không chờ', 'anh không chờ mẹ trả lời', [1150, 620], [1.1, 1.14], {khai: {di: {x: 1900, tu: 0, den: 1.1, chay: true, ra: true}, nhin: 1, bieu: 'dutKhoat'}, me: {nhin: 1, bieu: 'haHoc'}}, {doiMat: false, them: [DEN_BEP]}),
  E(D('Anh dắt xe đạp', 'lao đi trong đêm về phía chùa', [960, 600], [1.05, 1.12], {}, {them: [lopMay(DapXe)]}), PHONG('pho-tran', {nguoi: {}})),
  E(D('Gần hai giờ sáng', 'ông Nhẫn và chú Hiển về tới', [920, 600], [1.05, 1.1], {hien: {nhin: 1, bieu: 'lo'}, nhan: {nhin: 1, bieu: 'nghiNgo'}, thu: {nhin: -1, bieu: 'lo'}, khai: {nhin: -1, bieu: 'lo'}, me: {nhin: -0.4, bieu: 'buon'}}, {doiMat: false, giuNguoi: true, them: [DEN_BEP]}), BEP53),
  E(D('Ông Nhẫn sờ tóc', 'sờ tóc mẹ, nắm cổ tay', [760, 640], [1.5, 1.6], {nhan: {nhin: 1, bieu: 'nghiNgo', tayP: [[0, 20], [0.5, 112], [1.6, 60]]}, me: {nhin: -0.6, bieu: 'buon'}}, {them: [DEN_BEP]}), BEP53),
  C('Ông Nhẫn sờ tóc', 'lật lòng bàn tay mẹ lên xem', <CanTayNhan mot />, {lech: 1.9, phong: [1.0, 1.1]}),
  E(M('Ông thở ra một hơi', 'tưởng vào đấy là gặp được chú ấy à', 'nhan', {nhin: 0.6, bieu: 'buon', noi: [['Chị tưởng vào đấy', 0, -0.6]]}, {them: [DEN_BEP]}), KHONG53),
  E(D('Chú ấy không còn', 'chú ấy không còn ở trong ấy', [800, 500], [1.2, 1.28]), quanA({bep: null, nen: IM})),
  E(D('Chị ngồi vào ghế', 'chỉ ngồi với người dưng thôi', [720, 540], [1.05, 1.15], {me: {nhin: 0, bieu: 'buon'}}, {them: [phuLanh(0.5)]}), {...BONG53, nguoi: {me: {vai: ME, x: 1420, y: 868, tu: 'ghe', h: 0}}}),
  E(D('Chú ấy đi bao nhiêu', 'đi bao nhiêu đường đất để về nhà', [960, 620], [1.05, 1.15], {bo: {di: {x: 1100, tu: 0, den: 3.0}, nhin: 1, bieu: 'met'}}, {them: [phuLanh(0.4)]}), VE53),
  E(M('Mẹ cúi đầu', 'mẹ cúi đầu, nước rơi từng giọt', 'me', {nhin: 0, nhinY: 0.8, bieu: 'khoc'}, {phong: [1.6, 1.4], them: [DEN_BEP, uot(930, GHE, 'ghe'), lopMay(() => <Vung x={930} y={Y + 26} rx={210} den={90} />)]}), BEP53),
  E(M('Còn cách nào không', 'còn cách nào không cụ', 'hien', {nhin: 0.8, bieu: 'lo', noi: [['Còn cách nào', 0, -0.5]]}, {them: [DEN_BEP]}), KHONG53),
  E(M('Ông Nhẫn nhìn lên', 'ông nhìn lên đồng hồ', 'nhan', {nhin: 0.3, nhinY: -0.8, bieu: 'nghiNgo'}, {them: [DEN_BEP]}), KHONG53),
  C('Chị ấy cạn bát', 'mười hai giờ năm phút, tới đêm mai', <DongHoCan gio={[[0, 0.084], [1.7, 0.084], [3.2, 12.084]]} />, {phong: [1.05, 1.16]}),
  E(M('Trước giờ ấy, phải', 'một hình nhân thế mạng', 'nhan', {nhin: -0.6, bieu: 'dutKhoat', noi: ['Trước giờ ấy', 'Một hình nhân']}, {them: [DEN_BEP]}), KHONG53),
  E(D('Rồi ông quay sang', 'cháu biết khâu không', [930, 620], [1.2, 1.3], {nhan: {nhin: 1, noi: ['Cháu biết khâu']}, me: {nhin: 0.4, bieu: 'buon'}, thu: {nhin: -1, bieu: [[0, 'lo'], [2.6, 'haHoc']]}}, {an: ['hien', 'khai'], doiMat: false, them: [DEN_BEP]}), BEP53),
];
export const Canh53 = canh(NGOI51, NHIP53, '22 GIỜ');

// ======================================================================== cảnh 54: áo hoa
const DAN54 = GN('-6h', 23, {nguoi: {nhan: {vai: NHAN, x: 330, h: 1}, thu: {vai: 'ld003-thu', x: 700, y: GHE, tu: 'ghe', h: 0.3}, me: {vai: ME, x: 1130, y: GHE, tu: 'ghe', h: -1}}, vat: {gheMay: GHE_MAY, may: MAY, ghe: ghe(1130)}});
// @@canh 54
export const NHIP54: Nhip[] = [
  D('Sáu giờ sáng, tôi', 'tôi ngồi vào chỗ của mẹ', [760, 640], [1.2, 1.28], {thu: {nhin: 0, nhinY: 0.6, bieu: 'dutKhoat'}, me: {nhin: -1, bieu: 'buon'}, nhan: {nhin: 1}}, {doiMat: false}),
  M('Ông Nhẫn bảo, hình', 'phải do người ruột thịt khâu', 'nhan', {nhin: 0.8, noi: ['Ông Nhẫn bảo'], bieu: 'dutKhoat'}),
  C('Tôi lấy chiếc áo hoa', 'áo hoa mẹ mặc từ hồi tôi chưa đi học', <Svg><rect width={1920} height={1080} fill="#b08a5c" /><path d="M 0 360 H 1920 M 0 760 H 1920" stroke="#8a6a44" strokeWidth={6} /><g transform="translate(960 190) scale(2.5)"><AoHoa /></g></Svg>, {phong: [1.0, 1.1]}),
  C('Tôi không biết dùng', 'không biết dùng máy nên khâu tay', <KhauVaiHoa />),
  H('Mười năm ngồi dưới', 'ngồi dưới gầm bàn nhìn mẹ làm', 'ld003-gian-ngoai', <><Svg><g transform={`translate(860 ${Y})`}><GheTua lung={false} /></g></Svg><Ai vai="ld003-me" x={860} y={GHE} tu="ghe" bieu="nheNhom" quay={0.2} nhinY={0.8} /><Svg><g transform={`translate(860 ${Y + 36})`}><MayKhau /></g></Svg><Ai vai="ld003-thu-be" x={1230} y={Y - 30} tu="bet" bieu="nheNhom" quay={-0.7} nhinY={-0.4} /></>, {phong: [1.15, 1.25], tam: [1000, 660]}),
  C('Vậy mà kim vẫn đâm', 'kim đâm ngay từ mũi thứ ba', <KhauVaiHoa dam={46} />, {phong: [1.1, 1.2], rung: [1.5]}),
  D('Mẹ ngồi trên ghế', 'mẹ ngồi trên ghế của khách nhìn tôi', [920, 640], [1.3, 1.36], {thu: {nhin: 0, nhinY: 0.8, bieu: 'buon'}, me: {nhin: -1, bieu: 'buon'}}, {an: ['nhan'], doiMat: false}),
  M('Tóc mẹ chải mấy', 'chải mấy lần vẫn không khô', 'me', {nhin: -0.4, bieu: 'dai'}, {them: [uot(1130, GHE, 'ghe')]}),
  D('Có lúc mẹ đưa tay', 'đưa tay ra rồi lại rụt về', [930, 640], [1.35, 1.42], {thu: {nhin: 0, nhinY: 0.8, bieu: 'buon'}, me: {nhin: -1, bieu: [[0, 'nheNhom'], [2.2, 'buon']], tayT: [[0, 10], [1.0, 86], [1.9, 86], [2.5, 12]]}}, {an: ['nhan'], doiMat: false}),
];
export const Canh54 = canh(DAN54, NHIP54, '18 GIỜ');

// ======================================================================== cảnh 55: dấu chân ướt
const TRONG55: DanCanh = {...GN('-10h', 23, {nguoi: {thu: {vai: 'ld003-thu', x: 700, y: GHE, tu: 'ghe', h: 0.5}}, vat: {gheMay: GHE_MAY, may: MAY, ghe: ghe(1130)}}), nen: 'ld003-gian-ngoai'};
const SAN55 = PHONG('ld003-bep', {gio: 'ngay', nguoi: {me: {vai: ME, x: 940, lung: true}, khai: {vai: 'ld003-khai', x: 1700, h: -1, an: true}}, vat: {chau: {C: ChauGiat, x: 640, y: Y + 10}}});
const KEO55: DanCanh = {...SAN55, nguoi: {me: {vai: ME, x: 1010, h: 1}, khai: {vai: 'ld003-khai', x: 1340, h: -1}}};
const UP55 = PHONG('ld003-bep', {gio: 'ngay', nguoi: {khai: {vai: 'ld003-khai', x: 960, h: 0.4}}, vat: {a: {C: XoUp, x: 420, y: Y + 10}, b: {C: () => <XoUp mau="#c2554a" />, x: 660, y: Y + 30}, c: {C: () => <XoUp mau="#6f9a6a" />, x: 1290, y: Y + 20}, d: {C: () => <XoUp mau="#d9b45a" />, x: 1520, y: Y}}});
const DI55: DanCanh = {...GN('', 23, {nguoi: {me: {vai: ME, x: 380, h: 1}}}), nen: 'ld003-gian-ngoai'};
const LoHoa: React.FC = () => { const f = useCurrentFrame(), p = Math.min(1, f / 18); return <Svg><rect width={1920} height={1080} fill="#d8c8a4" /><rect y={820} width={1920} height={260} fill="#8a6a4c" stroke="#1b1414" strokeWidth={8} /><g transform={`translate(960 460) rotate(${128 * p})`}><path d="M -20 -150 Q -60 -260 -110 -290 M 0 -150 V -320 M 20 -150 Q 60 -250 120 -280" stroke="#5f8a4a" strokeWidth={12} fill="none" />{[[-110, -300], [0, -330], [120, -290]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={40} fill="#e58aa0" stroke="#1b1414" strokeWidth={6} />)}<path d="M -60 -160 H 60 Q 40 -90 90 0 Q 120 130 50 160 H -50 Q -120 130 -90 0 Q -40 -90 -60 -160 Z" fill="#8fb4c4" stroke="#1b1414" strokeWidth={8} /></g>{[0, 1, 2].map((i) => { const t = ((f + i * 4) % 12) / 12; return p < 1 ? null : <path key={i} d="M 0 -16 Q 11 3 0 10 Q -11 3 0 -16 Z" transform={`translate(${1100 + i * 22} ${580 + 250 * t}) scale(1.6)`} fill="#b9dbe6" stroke="#5f8796" strokeWidth={2} opacity={f < 44 ? 1 - t * 0.4 : 0} />; })}</Svg>; };
// @@canh 55
export const NHIP55: Nhip[] = [
  E(D('Mười giờ, tôi ngẩng', 'ngẩng lên thì không thấy mẹ', [900, 620], [1.2, 1.28], {thu: {nhin: 1, nhinY: [[0, 0.7], [0.6, 0]], bieu: [[0, 'buon'], [0.8, 'hoangSo']]}}, {doiMat: false}), TRONG55),
  D('Anh Khải tìm thấy', 'mẹ ở sân sau', [940, 620], [1.1, 1.15], {khai: {di: {x: 1420, tu: 0, den: 1.1, chay: true, vao: true}, nhin: -1, bieu: 'hoangSo'}}, {doiMat: false, doi: {khai: {an: false}}}),
  D('Mẹ đứng trước chậu', 'mặt chỉ còn cách mặt nước một gang', [800, 700], [1.35, 1.65], {me: {cui: [[0, 0.3], [3.0, 1]]}}, {cang: true, an: ['khai']}),
  E(D('Anh kéo mẹ ra', 'anh kéo mẹ ra', [1170, 620], [1.4, 1.45], {khai: {nhin: -1, bieu: 'haHoc', tayT: 88}, me: {nhin: 1, bieu: 'dai'}}, {rung: [0.1]}), KEO55),
  E(M('Mẹ ngơ ngác nhìn', 'mẹ chỉ định vò mấy cái áo thôi mà', 'me', {nhin: 0.7, bieu: 'dai', noi: ['Mẹ ngơ ngác nhìn']}, {them: [uot(1010)]}), KEO55),
  E(D('Anh Khải đổ hết', 'đổ hết chậu, úp hết xô', [960, 700], [1.1, 1.18], {khai: {nhin: 0.6, nhinY: 0.6, bieu: 'dutKhoat'}}), UP55),
  C('Anh Khải đổ hết', 'khóa luôn cả van nước', <KhoaVan />, {lech: 1.9, phong: [1.0, 1.08]}),
  C('Anh đổ cả lọ hoa', 'cả lọ hoa trên bàn', <LoHoa />, {phong: [1.0, 1.05]}),
  E(D('Cả căn nhà không', 'đi đến đâu cũng để lại dấu chân ướt', [900, 640], [1.05, 1.15], {me: {di: {x: 1300, tu: 0.2, den: 4.2}, nhin: 0.6, bieu: 'dai'}}, {them: [lopMay(() => <DauChan x0={400} x1={1200} y={Y - 8} n={8} buoc={14} />)]}), DI55),
];
export const Canh55 = canh(SAN55, NHIP55, '14 GIỜ');

// ======================================================================== cảnh 56: chú Hiển xin nghỉ
const DAN56 = GN('-14h', 23, {nguoi: {me: {vai: ME, x: 640, y: GHE, tu: 'ghe', h: 0}, thu: {vai: 'ld003-thu', x: 960, h: -1}}, vat: {ghe: ghe(640)}});
const TOI56: DanCanh = {...DAN56, nen: 'ld003-gian-ngoai-toi', gio: 'dem'};
const HIEN56 = GN('-14h', 23, {nguoi: {hien: {vai: HIEN, x: 560, y: GHE, tu: 'ghe', h: 1}, khai: {vai: 'ld003-khai', x: 1270, h: -1}}, vat: {ghe: ghe(560), ghe2: ghe(880)}});
// @@canh 56
export const NHIP56: Nhip[] = [
  D('Hai giờ chiều, tay', 'tay mẹ lạnh ngắt', [800, 640], [1.35, 1.42], {thu: {nhin: -1, bieu: 'lo', tayT: 64}, me: {nhin: 0.6, bieu: 'met', tayP: 64}}, {them: [uot(640, GHE, 'ghe')]}),
  C('Tôi ngồi áp hai bàn', 'áp mãi mà không ấm lên được', <CanTayNhan nen="#6d6656" />, {phong: [1.05, 1.15]}),
  E(M('Mẹ hỏi tôi sao', 'sao trong nhà tối thế', 'me', {nhin: 0.5, bieu: 'dai', noi: ['Mẹ hỏi tôi sao']}, {them: [phuLanh(0.4)]}), TOI56),
  D('Ngoài hiên trời đang', 'ngoài hiên trời đang nắng', [760, 600], [1.1, 1.15], {thu: {nhin: -1, bieu: 'haHoc'}, me: {nhin: -0.5, bieu: 'dai'}}, {doiMat: false}),
  E(D('Chú Hiển ngồi ở gian', 'ngồi từ sáng, không mặc cảnh phục', [760, 620], [1.1, 1.18], {hien: {nhin: 0.6, bieu: 'buon'}, khai: {nhin: -1, bieu: 'thuong'}}, {doiMat: false, an: ['khai']}), HIEN56),
  E(D('Anh Khải rót nước', 'sực nhớ nhà không còn nước', [960, 620], [1.1, 1.16], {khai: {nhin: -1, nhinY: 0.4, bieu: [[0, 'thuong'], [1.4, 'lo']], tayT: 60, cam: {T: <Coc />}}, hien: {nhin: 1, bieu: 'buon'}}, {doiMat: false}), HIEN56),
  E(M('Chú xua tay', 'chú xua tay', 'hien', {nhin: 0.6, bieu: 'nheNhom', tayP: 70}, {}), HIEN56),
  E(M('Chú không phải đi', 'chú không phải đi làm ạ', 'khai', {nhin: -0.8, bieu: 'lo', noi: [['Chú không phải', 0, -0.5]]}), HIEN56),
  E(M('Chú xin nghỉ rồi', 'chú xin nghỉ rồi', 'hien', {nhin: 0.8, bieu: 'buon', noi: [['Chú xin nghỉ', 0, -0.5]]}), HIEN56),
  E(D('Chú nhìn cái ghế', 'cái ghế trống bên cạnh', [740, 720], [1.4, 1.5], {hien: {nhin: 1, nhinY: 0.5, bieu: 'buon'}}, {an: ['khai']}), HIEN56),
  E(M('Vũ đi rồi, chú', 'chú không thể để ai đi thêm nữa', 'hien', {nhin: 0.4, nhinY: 0.2, bieu: 'buon', noi: ['Vũ đi rồi']}, {phong: [1.85, 2.0]}), HIEN56),
];
export const Canh56 = canh(DAN56, NHIP56, '10 GIỜ');

// ======================================================================== cảnh 57: mưa
const DAN57 = GN('-17h', 23, {thoiTiet: 'mua', nguoi: {me: {vai: ME, x: 620, y: GHE, tu: 'ghe', h: -1}, nhan: {vai: NHAN, x: 960, h: 1}, thu: {vai: 'ld003-thu', x: 1270, h: -1}, khai: {vai: 'ld003-khai', x: 1570, h: -1}}, vat: {ghe: ghe(620)}});
const CUA57 = GN('-17h', 23, {thoiTiet: 'mua', nguoi: {khai: {vai: 'ld003-khai', x: 620, h: -1}}});
// @@canh 57
export const NHIP57: Nhip[] = [
  E(D('Năm giờ chiều thì', 'trời sầm lại', [960, 400], [1.1, 1.2]), {...PHONG('ngo-hem', {gio: 'chieu', nguoi: {}}), loc: 'saturate(0.3) brightness(0.6)'}),
  E(D('Mưa đổ xuống, mưa', 'mưa như trút, nước ngập sân', [960, 600], [1.0, 1.08], {}, {them: [lopMay(() => <NuocDang cao={[[0, 1090], [80, 880]]} mau="#6f8f9a" mo={0.75} />)]}), {...PHONG('ngo-hem', {gio: 'chieu', thoiTiet: 'mua', nguoi: {}}), loc: 'saturate(0.3) brightness(0.6)'}),
  C('Anh Khải đứng nhìn', 'nước dâng lên ngoài bậc cửa', <BacCua />, {phong: [1.0, 1.08]}),
  E(M('Anh khóa được vòi', 'không cản được cơn mưa ngoài kia', 'khai', {nhin: -0.8, nhinY: 0.3, bieu: 'hoangSo'}), CUA57),
  M('Mẹ ngồi quay mặt', 'nhìn ra sân, không chớp mắt', 'me', {nhin: -1, bieu: 'dai'}, {phong: [1.6, 1.85], cang: true, them: [uot(620, GHE, 'ghe')]}),
  C('Hình nhân của tôi', 'đã xong phần thân', <CanHinhNhan day={false} s={2.6} />, {phong: [1.0, 1.04]}),
  C('Nó to bằng đứa', 'tay dài tay ngắn, cổ khâu lệch', <CanHinhNhan day={false} s={2.6} />, {phong: [1.1, 1.3]}),
  D('Ông Nhẫn đón lấy', 'từ đây là việc của ông', [1000, 660], [1.55, 1.65], {nhan: {nhin: 0.6, nhinY: 0.5, tayP: 56, cam: {P: <HinhNhanCam />}, noi: [['Ông Nhẫn đón lấy', 0.8, 0]]}}, {an: ['me', 'khai', 'thu'], doi: {ghe: {an: true}}}),
  C('Ông cắt một lọn', 'một lọn tóc ướt của mẹ', <CatToc />),
  C('Ông nhồi tất cả', 'cỏ khô, lá bùa, bông gòn', <NhoiHinhNhan />, {phong: [1.0, 1.08]}),
];
export const Canh57 = canh(DAN57, NHIP57, '7 GIỜ');

// ======================================================================== cảnh 58: nó là chủ
const DAN58 = GN('-22h', 23, {gio: 'dem', thoiTiet: 'mua', nguoi: {me: {vai: ME, x: 240, y: GHE, tu: 'ghe', h: 0}, nhan: {vai: NHAN, x: 600, h: 1}, thu: {vai: 'ld003-thu', x: 920, h: -1}, khai: {vai: 'ld003-khai', x: 1230, h: -1}, hien: {vai: HIEN, x: 1540, h: -1}}, vat: {ghe: ghe(240)}});
const CHU58 = CN('-mo', {gio: 'dem', thoiTiet: 'mua', nguoi: {thu: {vai: 'ld003-thu', x: 1010, h: -1}}});
const CAM = {P: <HinhNhanCam cham />, T: null};
// @@canh 58
export const NHIP58: Nhip[] = [
  D('Hơn mười giờ đêm', 'ông gọi tôi lại gần', [900, 620], [1.1, 1.18], {nhan: {nhin: 1, noi: ['Hơn mười giờ']}, thu: {nhin: -1, bieu: 'lo'}, khai: {nhin: -1, bieu: 'lo'}, hien: {nhin: -1, bieu: 'lo'}, me: {nhin: 0, bieu: 'dai'}}, {doiMat: false, giuNguoi: true, them: [DEN_NHA]}),
  D('Đưa tay cho ông', 'tôi chìa tay trái', [760, 640], [1.5, 1.58], {nhan: {nhin: 1, tayP: 50, noi: [['Đưa tay cho ông', 0, -0.4]]}, thu: {nhin: -1, bieu: 'lo', tayT: [[0, 10], [1.5, 10], [1.9, 78]]}}, {an: ['me', 'khai'], them: [DEN_NHA]}),
  C('Ông chích đầu ngón', 'ấn vào chỗ đáng lẽ là miệng', <AnTay />, {phong: [1.0, 1.1]}),
  C('Một chấm đỏ sẫm', 'chấm đỏ trên nền vải hoa', <CanHinhNhan cham s={3.1} />, {phong: [1.1, 1.3]}),
  M('Có miệng thì mới', 'có miệng thì mới ăn được', 'nhan', {nhin: 0.8, bieu: 'dutKhoat', noi: [['Có miệng thì', 0, -0.5]]}, {doi: {ghe: {an: true}}, them: [DEN_NHA]}),
  E(D('Đến giờ, trước cái', 'ghế thứ năm lại có một bát đầy', [1400, 620], [1.4, 1.6]), quanA({bep: null, nen: IM, q: {can: 3, con: true, day5: true}})),
  C('Cháu đặt nó lên', 'để nó ăn thay mẹ cháu', <CanHinhNhan cham nen="quan" s={2.4} />, {phong: [1.0, 1.1]}),
  M('Nó phải ăn cạn', 'nó phải ăn cạn, không được chừa', 'nhan', {nhin: 0.8, bieu: 'dutKhoat', noi: ['Nó phải ăn']}, {doi: {ghe: {an: true}}, them: [DEN_NHA]}),
  M('Cháu ấy còn bé thế', 'để tôi vào', 'hien', {nhin: -0.8, bieu: 'lo', noi: [['Cháu ấy còn bé', 0, -0.5]]}, {doi: {ghe: {an: true}}, them: [DEN_NHA]}),
  M('Con vào cho, anh', 'con vào cho', 'khai', {nhin: -0.8, bieu: 'dutKhoat', noi: [['Con vào cho', 0, -1.0]]}, {doi: {ghe: {an: true}}, them: [DEN_NHA]}),
  M('Ông Nhẫn lắc đầu', 'cậu vào thì cậu là khách', 'nhan', {nhin: 0.5, bieu: 'dutKhoat', noi: [['Cậu vào thì', 0, -0.6]]}, {doi: {ghe: {an: true}}, them: [DEN_NHA]}),
  E(D('Khách vào quán là', 'đã ngồi thì không ai dọn bát cho', [GHE_B[1], 540], [1.15, 1.28], {hien: {nhin: 0, bieu: 'dai'}}, {them: [phuLanh(0.35)]}), {...quanB(), nguoi: {hien: {vai: HIEN, x: GHE_B[1], y: 868, tu: 'ghe', h: 0}}}),
  C('Cái quán ấy do', 'do con bé lắp, từng viên gạch', <DoChoiCan nguoi />, {phong: [1.0, 1.08]}),
  M('Nó là chủ', 'nó là chủ', 'nhan', {nhin: 0.7, bieu: 'dutKhoat', noi: ['Nó là chủ']}, {doi: {ghe: {an: true}}, phong: [1.95, 2.0], them: [DEN_NHA]}),
  E(D('Bảy tuần nay nó', 'đứng ở cửa, chưa lần nào dại đi', [860, 620], [1.2, 1.3], {thu: {nhin: -1, bieu: 'thuong'}}, {them: [SANG_VANG]}), CHU58),
  D('Ông đặt hình nhân', 'đặt hình nhân vào lòng tôi', [760, 640], [1.5, 1.56], {nhan: {nhin: 1, tayP: 40}, thu: {nhin: -0.6, nhinY: 0.7, bieu: 'lo', tayT: 48, cam: {T: <HinhNhanCam cham />}}}, {an: ['me', 'khai'], them: [DEN_NHA]}),
  M('Nó nhẹ bẫng, mà', 'nhẹ bẫng mà tay tôi trĩu xuống', 'thu', {nhin: 0.3, nhinY: 0.8, bieu: 'lo', tayP: 34, cam: CAM}, {doi: {ghe: {an: true}}, phong: [1.5, 1.6], them: [DEN_NHA]}),
  M('Nhưng cháu phải nhớ', 'nhưng cháu phải nhớ', 'nhan', {nhin: 0.8, bieu: 'dutKhoat', noi: [['Nhưng cháu phải', 0, -0.4]]}, {doi: {ghe: {an: true}}, them: [DEN_NHA]}),
  M('Ăn ở quán ấy', 'phải chừa lại một miếng cuối', 'nhan', {nhin: 0, bieu: 'dutKhoat', noi: ['Ăn ở quán ấy']}, {doi: {ghe: {an: true}}, phong: [1.5, 1.55], them: [DEN_NHA, theLuat(LUAT1, 0, 3.2, {y: 740})]}),
  C('Nên cháu đừng nếm', 'dù chỉ một giọt', <CanMiengCuoi dua={false} />, {phong: [1.1, 1.25]}),
  M('Đặt nó xuống rồi', 'đặt xuống rồi ra ngay', 'nhan', {nhin: 0.7, bieu: 'dutKhoat', noi: ['Đặt nó xuống']}, {doi: {ghe: {an: true}}, them: [DEN_NHA]}),
  M('Quán ăn đủ năm mạng', 'quán ăn đủ năm mạng thì quán đi', 'nhan', {nhin: 0, bieu: 'dutKhoat', noi: ['Quán ăn đủ năm', 'Cháu còn đứng']}, {doi: {ghe: {an: true}}, phong: [1.5, 1.6], them: [DEN_NHA, theLuat(LUAT2, 0, 3.1, {y: 780})]}),
  C('Ông buộc nút chỉ', 'buộc nút chỉ cuối cùng ở cổ', <CanHinhNhan cham s={3.1} />, {phong: [1.1, 1.25]}),
];
export const Canh58 = canh(DAN58, NHIP58, 'GẦN 2 GIỜ', undefined, true);

// ======================================================================== cảnh 59: sáng dưới mọi khe cửa
const DAN59 = GN('-23h', 23, {gio: 'dem', thoiTiet: 'mua', nguoi: {nhan: {vai: NHAN, x: 560, h: 1}, thu: {vai: 'ld003-thu', x: 900, h: 1}}, vat: {tu: {C: () => <TuKhach />, x: 1340, y: Y - 110}}});
const TU59: DanCanh = {...DAN59, vat: {thang: THANG, tu: {C: () => <TuKhach khe />, x: 1340, y: Y - 110}}, nguoi: {thu: {vai: 'ld003-thu', x: 820, h: 1}}};
const CUOI59 = CN('', {gio: 'dem', thoiTiet: 'mua', nguoi: {thu: {vai: 'ld003-thu', x: 1350, h: -1}}});
const BEP59 = PHONG('ld003-bep', {thoiTiet: 'mua', nguoi: {}});
// @@canh 59
export const NHIP59: Nhip[] = [
  C('Đồng hồ treo tường điểm', 'mười một tiếng', <DongHoCan gio={[[0, 23]]} boong />, {phong: [1.05, 1.15]}),
  M('Tiếng chuông cuối', 'tôi ngửi thấy mùi hồi, mùi quế', 'thu', {nhin: 0, nhinY: -0.2, bieu: [[0, 'lo'], [1.6, 'hoangSo']], ngui: [[1.2, 2.6]]}, {them: [DEN_NHA]}),
  E(D('Tôi quay đầu nhìn', 'nhìn về phía cửa kho', [960, 600], [1.1, 1.2], {thu: {nhin: -1, bieu: 'lo'}}), CUOI59),
  E(D('Nhưng mùi ấy không', 'cửa kho tối om', [KHO_X, 560], [1.6, 1.75], {}, {an: ['thu']}), CUOI59),
  E(D('Nó đến từ cánh tủ', 'cánh tủ quần áo khép hờ', [1260, 620], [1.2, 1.45], {thu: {nhin: 1, bieu: 'hoangSo'}}, {doiMat: false}), TU59),
  E(D('Nó đến từ cửa nhà vệ', 'từ cửa nhà vệ sinh', [WC_X, 620], [1.5, 1.6], {}, {an: ['thu']}), {...CUOI59, vat: {...CUOI59.vat, k: vatKhe(WC_X, 800, 206)}}),
  E(D('Nó đến từ cửa nhà vệ', 'từ cửa bếp, từ cái chạn bát', [960, 620], [1.0, 1.05], {}, {lech: 1.4}), {...BEP59, vat: {k: vatKhe(1680, 806, 230), k2: vatKhe(275, 800, 300)}}),
  E(D('Dưới khe của mọi cánh', 'cùng một lúc, vệt sáng vàng đục', [960, 600], [1.25, 1.0], {thu: {nhin: -1, bieu: 'hoangSo'}}, {cang: true, chuyen: {ra: 'den', dai: 0.8}}), {...CUOI59, vat: {...CUOI59.vat, k: vatKhe(KHO_X, 800, 206), k2: vatKhe(WC_X, 800, 206)}}),
];
export const Canh59 = canh(DAN59, NHIP59, '1 GIỜ', [false, true], true);

