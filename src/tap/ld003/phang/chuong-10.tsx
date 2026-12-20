// Chương 10 ld003 (Sau quầy), cảnh 78–84. Ban ngày, tông ấm, nhịp thưa. Không cho thấy người đứng bếp trong bộ đồ chơi ở cảnh 83; cảnh 84 là góc bình.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {CanhNhip, type DanCanh, type Nhip} from '../../../hoat-hinh/phang/nhip';
import {GHE, MAY, Svg, TU, Y} from './chung';
import {AO_THU, CanNamCua, DA_THU, GheTua, NocTu} from './do-ld003';
import {AnhBo, BanThoBo, BatComChua, BonHoSo, CanRauRoi, CanTayNhan, CongRau, GocBinh, LichLat, lopMay, MoVu, MuoiCam, RoRau} from './do-sau';
import {KHO_X} from './nen-ld003';
import {C, CN, chu, D, E, GN, LICH, M, PHONG} from './gon';

const THU = 'ld003-thu', LON = 'ld003-thu-lon', ME = 'ld003-me', GIA = 'ld003-me-gia', NHAN = 'ld003-ong-nhan', KHAI = 'ld003-khai', BE = 'ld003-con-gai', HIEN = 'ld003-hien-thuong';
const canh = (dan: DanCanh, nhip: Nhip[], mo?: [boolean, boolean]): React.FC => () => <CanhNhip dan={dan} nhip={nhip} mo={mo} />;
const ngay = {gio: 'ngay' as const};

// ======================================================================== cảnh 78: tay phải rồi tay trái
const CUOI78 = CN('', {...ngay, nguoi: {nhan: {vai: NHAN, x: 1180, h: -1}, thu: {vai: THU, x: 820, h: -1}}});
const KHO78 = PHONG('ld003-kho', {...ngay, nguoi: {}});
const THU78 = CN('', {...ngay, nguoi: {thu: {vai: THU, x: 820, h: -1}}});
// @@canh 78
export const NHIP78: Nhip[] = [
  D('Trời sáng, ông Nhẫn', 'ông Nhẫn bảo tôi ra mở cửa kho', [960, 600], [1.1, 1.16], {nhan: {nhin: -0.7, bieu: 'nheNhom', tayT: 60}, thu: {nhin: -0.3, bieu: 'lo'}}, {doiMat: false}),
  C('Tôi mở bằng tay phải', 'mở bằng tay phải', <CanNamCua da={DA_THU} mauTay={AO_THU} tay="P" ngap={-30} nam={14} />, {phong: [1.1, 1.2], tam: [860, 560]}),
  E(D('Bức tường gạch, mấy', 'tường gạch, mấy tấm ván, cái quạt hỏng', [960, 560], [1.0, 1.08]), KHO78),
  E(M('Tôi đóng lại, hít', 'đóng lại, hít một hơi', 'thu', {nhin: -0.4, bieu: [[0, 'lo'], [0.9, 'nham'], [1.8, 'dutKhoat']]}, {phong: [1.5, 1.65]}), THU78),
  C('Vẫn là bức tường', 'tay trái đặt lên nắm cửa', <CanNamCua da={DA_THU} mauTay={AO_THU} ngap={-30} nam={1} />, {phong: [1.2, 1.25], tam: [820, 560]}),
  E(D('Mọi thứ khô ráo', 'khô ráo, phủ một lớp bụi mỏng', [960, 620], [1.25, 1.35]), KHO78),
];
export const Canh78 = canh(CUOI78, NHIP78);

// ======================================================================== cảnh 79: năm người tí hon
const NOC79: DanCanh = {nen: 'ld003-buong', gio: 'ngay', y: 1150, s: 2.6, nguoi: {thu: {vai: THU, x: 1420, h: -0.7}}};
const DUNG79 = PHONG('ld003-buong', {...ngay, nguoi: {khai: {vai: KHAI, x: 420, h: 1}, me: {vai: ME, x: 760, h: 1}, nhan: {vai: NHAN, x: 1100, h: 1}}, vat: {tu: TU}});
const XOA79 = PHONG('ld003-buong', {...ngay, nguoi: {nhan: {vai: NHAN, x: 760, h: 1}, thu: {vai: THU, x: 1100, h: -1}}, vat: {tu: TU}});
const noc = (neo: string, ten: string, tam: [number, number], phong: [number, number], an = true, o: Parameters<typeof D>[5] = {}): Nhip =>
  E(D(neo, ten, tam, phong, an ? {} : {thu: {nhin: -0.8, nhinY: 0.3, bieu: 'haHoc'}}, {...(an ? {an: ['thu']} : {}), loc: 'brightness(0.95)', giua: <NocTu quan nguoi={false} nam />, ...o} as Parameters<typeof D>[5]), NOC79);
// @@canh 79
export const NHIP79: Nhip[] = [
  D('Anh Khải gọi tôi từ', 'giọng anh lạ lắm', [600, 600], [1.2, 1.28], {khai: {nhin: 0.8, nhinY: -0.5, bieu: 'haHoc', tayP: 100}, me: {nhin: 0.8, nhinY: -0.5, bieu: 'haHoc'}}, {an: ['nhan'], doiMat: false}),
  noc('Trên nóc tủ quần áo', 'bộ đồ chơi đã nằm lại ở đó', [960, 540], [1.0, 1.06], false),
  noc('Tường vàng, biển đỏ', 'góc trên bên trái vẫn lệch', [700, 690], [1.5, 1.6]),
  noc('Nhưng hồi tháng Tư', 'hồi tháng Tư chỉ lắp có một người', [760, 640], [1.35, 1.4]),
  noc('Giờ trên năm cái ghế', 'năm người đang ngồi', [760, 760], [1.6, 1.75], true, {cang: true}),
  noc('Một người đội nón lá', 'một người đội nón lá', [560, 790], [2.6, 2.65]),
  noc('Một người đeo túi chéo', 'một người đeo túi chéo', [660, 790], [2.6, 2.65]),
  noc('Người ngồi ghế thứ tư', 'ghế thứ tư có tay áo xắn cao', [860, 790], [2.6, 2.7]),
  noc('Người ngồi ghế cuối', 'ghế cuối cùng mặc áo hoa', [960, 790], [2.6, 2.7]),
  noc('Sau quầy không có ai', 'sau quầy không có ai', [760, 730], [2.0, 2.1]),
  D('Ông Nhẫn nhìn bộ đồ', 'để nguyên đấy, đừng tháo, đừng đem cho ai', [900, 600], [1.15, 1.22], {nhan: {nhin: 0.8, nhinY: -0.5, bieu: 'nghiNgo'}, me: {nhin: 0.8, bieu: 'lo'}}, {an: ['khai'], doiMat: false}),
  E(M('Bố cháu đi rồi ạ', 'bố cháu đi rồi ạ', 'thu', {nhin: -0.6, nhinY: -0.3, bieu: 'buon', noi: [['Bố cháu đi rồi ạ', 0, -0.4]]}), XOA79),
  E(D('Ông xoa đầu tôi', 'dọn hàng xong thì người ta về', [930, 600], [1.35, 1.42], {nhan: {nhin: 0.7, nhinY: 0.3, bieu: 'nheNhom', tayP: 96}, thu: {nhin: -0.5, nhinY: -0.2, bieu: 'nheNhom'}}, {doiMat: false}), {...XOA79, nguoi: {nhan: {vai: NHAN, x: 790, h: 1}, thu: {vai: THU, x: 1102, h: -1}}}),
  E(M('Ông không nói là về', 'ông không nói là về đâu', 'thu', {nhin: -0.2, nhinY: -0.6, bieu: 'buon'}, {phong: [1.7, 1.8]}), XOA79),
];
export const Canh79 = canh(DUNG79, NHIP79);

// ======================================================================== cảnh 80: đón bố về
const THO = (com = false): DanCanh['vat'] => ({lich: {...LICH(23), an: true}, may: MAY, tho: {C: () => <BanThoBo com={com} />, x: 1060, y: Y - 40}});
const ANH: ReturnType<typeof lopMay> = lopMay(() => <AnhBo x={1060} y={Y - 370} s={1.25} />);
const THO80 = GN('-6h', 23, {...ngay, nguoi: {me: {vai: ME, x: 400, y: Y + 20, h: 1}, khai: {vai: KHAI, x: 1480, y: Y + 20, h: -1}}, vat: THO()});
const COM80 = PHONG('ld003-bep', {...ngay, nguoi: {me: {vai: ME, x: 520, y: GHE, tu: 'ghe', h: 1}, thu: {vai: THU, x: 900, y: GHE, tu: 'ghe', h: -0.3}, khai: {vai: KHAI, x: 1330, h: -1}}, vat: {g1: {C: GheTua, x: 520, y: Y}, g2: {C: GheTua, x: 900, y: Y}}});
const NoiCom: React.FC = () => { const f = useCurrentFrame(), g = [26, 50, 74].reduce((a, t) => a + Math.max(0, 1 - Math.abs(f - t) / 6), 0); return <Svg><rect width={1920} height={1080} fill="#c9a36e" /><rect y={760} width={1920} height={400} fill="#8a5a34" stroke="#1b1414" strokeWidth={8} />
  <path d="M 560 470 H 1300 L 1260 880 H 600 Z" fill="#9aa3ab" stroke="#1b1414" strokeWidth={10} strokeLinejoin="round" /><ellipse cx={930} cy={470} rx={370} ry={84} fill="#c9d0d5" stroke="#1b1414" strokeWidth={10} /><ellipse cx={930} cy={476} rx={320} ry={62} fill="#f6f2e6" stroke="#1b1414" strokeWidth={5} />
  <g transform={`translate(${1500 - 110 * g} 520) rotate(${-62 - 12 * g})`}><g transform="scale(2.6)"><MuoiCam /></g><circle cx={0} cy={70} r={66} fill={DA_THU} stroke="#1b1414" strokeWidth={10} /></g>{[26, 50, 74].map((t) => f >= t && f < t + 12 ? <g key={t} opacity={1 - (f - t) / 12}>{[-0.7, 0, 0.7].map((a) => <path key={a} d={`M ${1330 + 40 * Math.cos(a)} ${520 + 40 * Math.sin(a)} l ${70 * Math.cos(a - 1)} ${70 * Math.sin(a - 1)}`} stroke="#fff3d0" strokeWidth={12} strokeLinecap="round" />)}</g> : null)}</Svg>; };
// @@canh 80
export const NHIP80: Nhip[] = [
  E(D('Ngay sáng hôm ấy', 'mẹ lên chùa Phúc Lâm đón bố về nhà', [960, 620], [1.1, 1.18], {me: {di: {x: 900, tu: 0, den: 2.4}, nhin: 1, bieu: 'buon', tayP: 46, tayT: 46}, khai: {nhin: 1, bieu: 'buon'}}, {doiMat: false, giuNguoi: true}), PHONG('chua', {...ngay, nguoi: {me: {vai: 'ld003-me-ao-dai', x: 700, h: 1}, khai: {vai: KHAI, x: 340, h: 1}}})),
  D('Mẹ lập bàn thờ ở', 'mẹ lập bàn thờ cạnh cái máy khâu', [1000, 620], [1.1, 1.18], {me: {nhin: 0.8, bieu: 'buon'}, khai: {nhin: -0.8, bieu: 'buon'}}, {doiMat: false, them: [ANH]}),
  D('Mẹ lập bàn thờ ở', 'chỗ bố hay ngồi uống nước mỗi dịp Tết', [1060, 560], [1.7, 1.85], {}, {lech: 2.1, an: ['me', 'khai'], them: [ANH]}),
  E(D('Bữa cơm đầu tiên', 'có bát cơm của bố, không ai nói gì nhiều', [1060, 570], [1.6, 1.5], {}, {them: [ANH]}), GN('-18h', 23, {gio: 'chieu', nguoi: {}, vat: THO(true)})),
  E(D('Anh Khải lấy cái muôi', 'đứng ngập ngừng một lúc', [1000, 600], [1.2, 1.25], {khai: {nhin: -0.6, nhinY: 0.4, bieu: 'buon', tayT: 50, cam: {T: <MuoiCam />}}, thu: {nhin: 0.8, bieu: 'lo'}, me: {nhin: 0.8, bieu: 'buon'}}, {doiMat: false}), COM80),
  C('Anh Khải lấy cái muôi', 'gõ ba tiếng vào thành nồi', <NoiCom />, {lech: 1.2, phong: [1.0, 1.06]}),
];
export const Canh80 = canh(THO80, NHIP80);

// ======================================================================== cảnh 81: kẹo dừa trên mộ
const NGO81 = PHONG('ngo-hem', {...ngay, nguoi: {a: {vai: 'dv-ba-ban-hang-cho', x: 700, h: 1}, b: {vai: 'ld003-to-truong', x: 1120, h: -1}}});
const HIEN81 = PHONG('ld003-san-phuong', {...ngay, nguoi: {hien: {vai: HIEN, x: 960, h: 0}}});
const MO81 = PHONG('nghia-dia', {...ngay, nguoi: {hien: {vai: HIEN, x: 700, h: 1}, thu: {vai: THU, x: 1060, h: 1}}});
// @@canh 81
export const NHIP81: Nhip[] = [
  C('Vụ việc trong ngõ khép', 'đột tử, chia đều cho bốn bộ hồ sơ', <BonHoSo />, {phong: [1.0, 1.06]}),
  D('Không ai trong ngõ', 'không ai còn nhắc tới quán phở nữa', [910, 620], [1.15, 1.2], {a: {nhin: -0.8, bieu: 'lo'}, b: {nhin: 0.8, bieu: 'lo'}}, {doiMat: false}),
  D('Có người quên thật', 'có người quên thật, có người giả vờ quên', [1120, 520], [1.7, 1.78], {b: {nhin: 0.8, bieu: 'cuoiGuong'}}, {an: ['a'], doiMat: false}),
  E(D('Chú Hiển xin nghỉ hưu', 'chú Hiển xin nghỉ hưu sớm', [960, 560], [1.4, 1.46], {hien: {nhin: 0.3, nhinY: 0.4, bieu: 'met'}}), HIEN81),
  E(D('Trước hôm chú về quê', 'theo chú ra thắp hương cho anh Vũ', [900, 620], [1.15, 1.22], {hien: {nhin: 0.7, nhinY: 0.5, bieu: 'buon'}, thu: {nhin: 0.7, nhinY: 0.5, bieu: 'buon'}}, {doiMat: false}), MO81),
  C('Tôi đặt cái kẹo dừa', 'đặt cái kẹo dừa lên mộ anh', <MoVu dat={8} />, {phong: [1.0, 1.1]}),
  E(M('Tôi đặt cái kẹo dừa', 'nói câu trong quán không nói ra được tiếng', 'thu', {nhin: 0.4, nhinY: 0.5, bieu: 'nheNhom', noi: [['Tôi đặt cái kẹo dừa', 2.0, -0.4]]}, {lech: 1.9}), MO81),
];
export const Canh81 = canh(NGO81, NHIP81);

// ======================================================================== cảnh 82: hơn hai mươi năm
const THI82 = PHONG('ld003-buong', {...ngay, nguoi: {khai: {vai: KHAI, x: 960, h: 0}}});
const LON82 = CN('', {...ngay, nguoi: {thu: {vai: LON, x: 900, h: 0}}});
const GIA82 = PHONG('ld003-bep', {...ngay, nguoi: {me: {vai: GIA, x: 960, y: GHE, tu: 'ghe', h: 0}}, vat: {ghe: {C: GheTua, x: 960, y: Y}}});
const NGOAI82 = GN('', 0, {...ngay, nguoi: {me: {vai: GIA, x: 700, h: 1}}, vat: {lich: {...LICH(0), an: true}}});
const NOCLON: DanCanh = {...NOC79, nguoi: {thu: {vai: LON, x: 1420, h: -0.7}}};
const nocLon = (neo: string, ten: string, tam: [number, number], phong: [number, number], thu?: Record<string, unknown>): Nhip =>
  E(D(neo, ten, tam, phong, thu ? {thu} as never : {}, {...(thu ? {} : {an: ['thu']}), loc: 'brightness(0.9) sepia(0.12)', giua: <NocTu quan nguoi={false} nam />} as Parameters<typeof D>[5]), NOCLON);
const TAY82 = {mot: true, da: '#e9e4da', tay: '#efe0b4', nen: '#b9a78c', giot: false};
// @@canh 82
export const NHIP82: Nhip[] = [
  E(M('Năm ấy anh Khải không', 'năm ấy anh Khải không đi thi', 'khai', {nhin: 0.4, nhinY: 0.5, bieu: 'buon'}, {phong: [1.4, 1.45]}), THI82),
  E(M('Năm sau anh đỗ', 'năm sau anh đỗ', 'khai', {nhin: 0, bieu: 'vui'}, {phong: [1.6, 1.65]}), THI82),
  C('Tôi lớn lên, đi học', 'lớn lên, đi học, đi làm, lấy chồng', <LichLat />, {phong: [1.0, 1.05]}),
  D('Đến giờ đã hơn hai', 'đã hơn hai mươi năm', [900, 600], [1.3, 1.35], {thu: {nhin: 0, bieu: 'nheNhom'}}),
  C('Tay trái tôi mùa hè', 'mảng da sáng màu chưa bao giờ mờ đi', <CanTayNhan {...TAY82} vet />, {phong: [1.1, 1.25]}),
  C('Tôi tập cầm đũa', 'không mở cánh cửa nào bằng tay trái nữa', <CanNamCua da={DA_THU} mauTay="#efe0b4" tay="P" ngap={-30} nam={40} />, {phong: [1.1, 1.2], tam: [860, 560]}),
  M('Chồng tôi tưởng', 'chồng tôi tưởng tôi kiêng khem gì đó', 'thu', {nhin: 0.5, nhinY: 0.2, bieu: 'cuoiGuong'}, {phong: [1.7, 1.8]}),
  E(D('Mẹ tôi vẫn sống', 'mẹ vẫn sống trong căn nhà ống ấy', [760, 600], [1.2, 1.25], {me: {nhin: 0.4, bieu: 'nheNhom'}}), NGOAI82),
  E(M('Mẹ già rồi, tóc bạc', 'mẹ già rồi, tóc bạc trắng', 'me', {nhin: 0.2, nhinY: 0.5, bieu: 'nheNhom'}, {phong: [1.7, 1.75]}), GIA82),
  C('Mẹ già rồi, tóc bạc', 'ăn gì cũng chừa lại một miếng cuối', <BatComChua />, {lech: 1.6, phong: [1.0, 1.1]}),
  E(D('Đi ăn cỗ', 'bảo bà cụ này khách sáo', [960, 620], [1.3, 1.36], {me: {nhin: 0.5, bieu: 'cuoiGuong'}}), GIA82),
  nocLon('Bộ đồ chơi thì vẫn', 'vẫn nằm trên nóc tủ', [760, 620], [1.1, 1.16]),
  nocLon('Năm nào giỗ bố', 'tôi về cũng kiễng chân lên nhìn', [960, 540], [1.0, 1.06], {nhin: -0.8, nhinY: 0.3, bieu: 'lo'}),
  nocLon('Năm người vẫn ngồi', 'năm người vẫn ngồi đó', [760, 780], [1.8, 1.85]),
  nocLon('Sau quầy vẫn trống', 'sau quầy vẫn trống', [760, 730], [2.0, 2.1]),
  nocLon('Và lần nào nhìn', 'thở phào, rồi lại thấy buồn', [1300, 520], [1.3, 1.4], {nhin: -0.8, nhinY: 0.3, bieu: [[0, 'nheNhom'], [2.2, 'buon']]}),
];
export const Canh82 = canh(LON82, NHIP82);

// ======================================================================== cảnh 83: sau quầy có chú đứng bếp rồi
const VE83 = GN('', 0, {...ngay, nguoi: {thu: {vai: LON, x: 760, h: 1}, be: {vai: BE, x: 1090, h: -0.3}}, vat: {lich: {...LICH(0), an: true}}});
const ro = {C: RoRau, x: 830, y: Y + 10, truoc: true};
const BEP83 = PHONG('ld003-bep', {...ngay, nguoi: {me: {vai: GIA, x: 520, y: GHE, tu: 'ghe', h: 1}, thu: {vai: LON, x: 1000, y: GHE, tu: 'ghe', h: 0.4}, be: {vai: BE, x: 1430, h: -1}}, vat: {g1: {C: GheTua, x: 520, y: Y}, g2: {C: GheTua, x: 1000, y: Y}, ro}});
const CUA83 = CN('', {...ngay, nguoi: {}});
const BE83 = {...BEP83, vat: {}}, ME83 = {...BEP83, vat: {g1: BEP83.vat!.g1}}, THU83 = {...BEP83, vat: {g2: BEP83.vat!.g2, ro}};
// Tay trái của con bé vẽ đè lên bím tóc (bím to che mất tay gốc): dựng: giơ lên rồi giữ; không thì khua theo lời kể
const tayBe = (x: number, dung = false) => lopMay(() => { const f = useCurrentFrame(), g = dung ? -62 + 78 * Math.min(1, f / 10) : 12 + 20 * Math.sin(f / 5), r = (g * Math.PI) / 180, x0 = x - 58, y0 = Y - 158, x1 = x0 - 150 * Math.cos(r), y1 = y0 - 150 * Math.sin(r); return <Svg><path d={`M ${x0} ${y0} L ${x1} ${y1}`} stroke="#1b1414" strokeWidth={42} strokeLinecap="round" /><path d={`M ${x0} ${y0} L ${x1} ${y1}`} stroke="#f0b9a6" strokeWidth={32} strokeLinecap="round" /><circle cx={x1 - 14 * Math.cos(r)} cy={y1 - 14 * Math.sin(r)} r={24} fill="#f2cfb0" stroke="#1b1414" strokeWidth={5} /></Svg>; });
const KE = {nhin: -0.6, bieu: 'vui' as const, anTay: {T: true}};
// @@canh 83
export const NHIP83: Nhip[] = [
  D('Giỗ bố năm nay', 'tôi đưa con gái về', [920, 620], [1.2, 1.25], {thu: {nhin: 0.4, nhinY: 0.2, bieu: 'nheNhom'}, be: {nhin: 0.3, bieu: 'vui'}}, {doiMat: false}),
  M('Con bé vừa tròn bảy', 'tóc tết hai bên, tò mò như tôi ngày trước', 'be', {liec: [[0, -0.7], [1.4, 0.8], [2.6, 0]], bieu: 'vui'}, {phong: [1.6, 1.7]}),
  M('Nó thuận tay trái', 'nó thuận tay trái', 'be', {nhin: 0, bieu: 'vui', anTay: {T: true}}, {phong: [1.5, 1.55], them: [tayBe(1090, true)]}),
  E(D('Tôi đang nhặt rau', 'nhặt rau dưới bếp với mẹ', [780, 660], [1.25, 1.3], {thu: {nhin: -0.4, nhinY: 0.6, bieu: 'thuong', tayT: 40, cam: {T: <CongRau />}}, me: {nhin: 0.5, nhinY: 0.6, bieu: 'nheNhom'}}, {an: ['be'], doiMat: false}), BEP83),
  E(D('Tôi đang nhặt rau', 'tiếng chân chạy lạch bạch từ trên gác xuống', [1200, 620], [1.15, 1.2], {be: {di: {x: 1180, tu: 0, den: 1.3, chay: true}, nhin: -1, bieu: 'vui'}}, {lech: 2.0}), CN('', {...ngay, nguoi: {be: {vai: BE, x: 1560, h: -1}}})),
  E(M('Mặt nó đỏ bừng', 'mặt đỏ bừng vì thích thú', 'be', {nhin: -0.6, nhinY: -0.2, bieu: 'vui'}, {phong: [1.7, 1.75]}), BE83),
  E(D('Mẹ ơi, nó khoe', 'mẹ ơi', [1230, 640], [1.3, 1.34], {be: {...KE, noi: [['Mẹ ơi, nó khoe', 0, -0.4]]}, thu: {nhin: 0.8, bieu: 'nheNhom', tayT: 40, cam: {T: <CongRau />}}}, {an: ['me'], doiMat: false, them: [tayBe(1430)]}), THU83),
  E(M('Bộ đồ chơi trên tủ', 'sau quầy có chú đứng bếp rồi', 'be', {...KE, noi: ['Bộ đồ chơi trên tủ']}, {phong: [1.6, 1.8], them: [tayBe(1430)]}), BE83),
  C('Cọng rau rơi', 'cọng rau rơi khỏi tay tôi', <CanRauRoi />, {phong: [1.0, 1.06]}),
  E(M('Bên cạnh tôi, mẹ', 'mẹ ngồi im phăng phắc', 'me', {nhin: 0.25, nhinY: -0.2, bieu: 'rungRung'}, {phong: [1.75, 1.95]}), ME83),
  E(M('Tôi lau tay vào', 'cố giữ cho giọng bình thường', 'thu', {nhin: 0.4, nhinY: [[0, 0.7], [1.4, 0]], bieu: [[0, 'lo'], [1.6, 'cuoiGuong']], cam: {T: null}}, {phong: [1.6, 1.7]}), THU83),
  E(M('Thế chú ấy trông', 'chú ấy trông thế nào hả con', 'thu', {nhin: 0.7, bieu: 'cuoiGuong', noi: ['Thế chú ấy trông'], cam: {T: null}}, {phong: [1.75, 1.85]}), THU83),
  E(M('Con bé há miệng', 'há miệng định trả lời, rồi ngừng lại', 'be', {nhin: -0.6, bieu: [[0, 'haHoc'], [1.0, 'lo']]}, {phong: [1.6, 1.7]}), BE83),
  E(M('Nó nhíu mày, nghĩ', 'nhíu mày, nghĩ một lúc lâu', 'be', {liec: [[0, -0.6], [0.9, 0.7], [1.8, -0.2]], nhinY: -0.4, bieu: 'nghiNgo'}, {phong: [1.75, 1.95], cang: true}), BE83),
  E(D('Con vừa nhìn xong', 'con vừa nhìn xong mà', [1230, 640], [1.35, 1.4], {be: {nhin: -0.6, bieu: 'lo', noi: [['Con vừa nhìn xong', 0, -0.4]]}, thu: {nhin: 0.8, bieu: 'lo', cam: {T: null}}}, {an: ['me'], doiMat: false}), THU83),
  E(M('Sao con không nhớ', 'sao con không nhớ nhỉ', 'be', {nhin: -0.4, nhinY: 0.2, bieu: 'lo', noi: ['Sao con không nhớ']}, {phong: [1.9, 2.0]}), BE83),
  E(D('Từ phía cuối nhà', 'sau hai cánh cửa gỗ sơn xanh rêu', [800, 560], [1.2, 1.5], {}, {cang: true}), CUA83),
  E(D('[go-muoi-ba-tieng]', 'ba tiếng, chậm và đều', [KHO_X, 560], [1.5, 1.8], {}, {cang: true, them: [chu('KENG', 0.1, 1.0, 1180, 330, 84, 6), chu('KENG', 1.1, 2.0, 1330, 480, 84, -5), chu('KENG', 2.1, 3.1, 1220, 640, 84, 4)], chuyen: {ra: 'den', dai: 0.5}}), CUA83),
];
export const Canh83 = canh(VE83, NHIP83);

// ======================================================================== cảnh 84: góc bình
const G = (neo: string, ten: string, dong: string[], hoi = false): Nhip => C(neo, ten, <GocBinh chu={dong} hoi={hoi} />, {phong: [1.0, 1.0]});
// @@canh 84
export const NHIP84: Nhip[] = [
  G('Truyện Đừng mở cửa', 'góc bình', ['Đừng mở cửa', 'bằng tay trái']),
  G('Hình ảnh ở lại với', 'người cha cứ đứng dọn bát cho khách lạ', ['Một người cha cứ đứng', 'dọn bát cho khách lạ']),
  G('Ông đã về đến nhà', 'không ai nói cho ông biết là ông đã mất', ['Không ai nói cho ông biết', 'là ông đã mất']),
  G('Mẹ của Thư giấu vì', 'mẹ giấu vì thương con', ['Mẹ giấu vì thương con,', 'Thư im lặng vì sợ']),
  G('Cả nhà ai cũng có', 'những điều không ai chịu nói ra', ['Cái quán mở cửa từ', 'những điều không ai', 'chịu nói ra']),
  G('Còn ba tiếng gõ', 'ba tiếng gõ ở cuối truyện', ['Ba tiếng gõ cuối truyện', 'là của ai?'], true),
  G('Nếu là Thư', 'các bạn có ra mở cánh cửa ấy không', ['Nếu là Thư, bạn có ra', 'mở cánh cửa ấy không?'], true),
  G('Và nếu muốn nghe', 'đăng ký kênh Nửa Đêm Gõ Cửa', ['Đăng ký kênh', 'Nửa Đêm Gõ Cửa']),
];
export const Canh84 = canh(CUA83, NHIP84, [false, true]);
