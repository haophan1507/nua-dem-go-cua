// Chương 4 ld003 (Quầy trống), cảnh 22–30. Quy ước nhịp như chuong-1.tsx; dàn quán phở ở chung.tsx.
// Không vẽ người gục (4.8). Cái bóng không có mắt, nước từ miệng đục lờ, không đỏ.
import React from 'react';
import {CanhNhip, type ChiTiet, type DanCanh, type Nhip, type Them, type VatLon} from '../../../hoat-hinh/phang/nhip';
import {canMat, canVat, dungNoi, hoiUc} from '../../../hoat-hinh/phang/khuon';
import {DOAN} from '../../../hoat-hinh/phang/vai';
import {MUI} from './chuong-1';
import {DoChoiBong, khachCua} from './chuong-3';
import {BaBat, CanBong, VaNuoc, ChanTrum, ChoDoi, TocUot} from './do-chuong-4';
import {CanNamCua, GheTua, HoiNuoc} from './do-ld003';
import {
  BanCom, CaiBong, CanMiengCuoi, ComLe, CuaHe, CuonVai, DamDong, DongHoCan, DtCam, DtRoi, GheNhua, KhachAn, MatNuoc, MocTrong, NuocTran, SapRau, TuiVaiBuoc, VoiCong, XoNuoc,
} from './do-quan';
import {GHE_B} from './nen-quan';
import {chu, CUOI, DAI, DAI_AN, doiDan, GHE, GHE_MAY, lichTreo, lop, MAY, quanA, quanB, Svg, THANG, THANG2, Y} from './chung';

const THU = 'thu', ME = 'me';
const RAU = 'ld003-ba-ban-rau', HANG = 'ld003-giao-hang', OM = 'ld003-xe-om';
const BA = [RAU, HANG, OM];
// Ba người sau khi ra khỏi quán: bỏ nón mũ để thấy tóc ướt
DOAN['ld003-rau-uot'] = {...DOAN[RAU], mu: undefined};
DOAN['ld003-hang-uot'] = {...DOAN[HANG], mu: undefined};
DOAN['ld003-om-uot'] = {...DOAN[OM], mu: undefined};
const NET = {locNen: 'brightness(1)'};
const LICH_6 = (gach: number) => lichTreo('THÁNG SÁU', 30, gach, true);
const VANG: Them = {loai: 'den', x: 700, y: 520, r: 900, mau: 'rgba(255,200,90,0.9)', muc: 0.35, seed: 'vang'};
const MUI_NAU = (tu: number): Them[] => [
  {loai: 'mui', tu, x0: 1900, y0: 520, x1: -60, y1: 620, mau: 'rgba(176,118,62,0.85)', day: 17, so: 3, mo: 0.6, bien: 70},
  {loai: 'mui', tu: tu + 0.3, x0: 1900, y0: 760, x1: -60, y1: 800, mau: 'rgba(140,90,46,0.8)', day: 14, so: 2, mo: 0.55, bien: 60},
];
// phủ xanh lạnh cho phần nhớ lại khi trốn trong chăn
const LANH: Them = {loai: 'C', lop: 'man', C: () => <div style={{position: 'absolute', inset: 0, background: '#4d6d80', mixBlendMode: 'multiply', opacity: 0.75}} />};

// ======================================================================== cảnh 22: sáng hai mươi tháng Sáu
const DAN_SOM: DanCanh = {
  nen: 'ld003-gian-ngoai-som', gio: 'dem', y: Y, s: 1.2,
  nguoi: {me: {vai: 'ld003-me-ao-dai', x: 620, h: 1, an: true, cam: {P: <TuiVaiBuoc />}}, thu: {vai: 'ld003-thu', x: 1150, h: -1, an: true}},
  vat: {thang: THANG, lich: LICH_6(19)},
};
const DAN_MOT_MINH: DanCanh = {
  nen: 'ld003-gian-ngoai', gio: 'ngay', y: Y, s: 1.2, nguoi: {thu: {vai: 'ld003-thu', x: 1060, h: -0.6}},
  vat: {thang: THANG, lich: LICH_6(19), ghe: GHE_MAY, may: MAY},
};
const SOM_DEN: Them = {loai: 'den', x: 760, y: 420, r: 900, mau: 'rgba(255,205,130,0.8)', muc: 0.45, seed: 'den-som'};

// @@canh 22
export const NHIP22: Nhip[] = [
  dungNoi({neo: 'Sáng hai mươi tháng Sáu', ten: 'mẹ dậy lúc trời còn tối', tam: [860, 560], phong: [1.0, 1.08], chuyen: {vao: 'den', dai: 0.8}, doi: {me: {an: false}}, nguoi: {me: {nhin: -0.6, bieu: 'buon', tayP: 14}}, them: [SOM_DEN, chu('20 THÁNG SÁU', 0.4, 2.9, 1330, 700, 96, -3)]}),
  doiDan(dungNoi({neo: 'Tôi nghe tiếng nước', ten: 'tiếng nước chảy, tiếng guốc đi rất khẽ', tam: [1000, 660], phong: [1.2, 1.3], nguoi: {thu: {nhin: -0.6, nhinY: 0.5, bieu: 'met'}}, them: [chu('cộc... cộc...', 2.0, 4.2, 560, 760, 70, -5)]}), {nen: 'ld003-buong', gio: 'dem', y: Y, s: 1.2, nguoi: {thu: {vai: 'ld003-thu', x: 1060, y: Y - 90, tu: 'ghe', h: -0.5}}}),
  dungNoi({neo: 'Lúc tôi dụi mắt', ten: 'mẹ đã mặc xong chiếc áo dài nâu', tam: [ME, THU], phong: [1.15, 1.25], doi: {thu: {an: false}}, nguoi: {thu: {di: {x: 1080, tu: 0, den: 1.0}, bieu: 'met', nhin: -1}, me: {nhin: 0, nhinY: 0.4, bieu: 'buon', tayP: 14}}, them: [SOM_DEN]}),
  canVat({neo: 'Trên tay mẹ là một', ten: 'túi vải buộc kín miệng', nen: 'ld003-gian-ngoai-som', phong: [1.0, 1.08], vat: [{loai: 'node', node: <Svg><g transform="translate(960 260) scale(4.4)"><TuiVaiBuoc /></g></Svg>}]}),
  dungNoi({neo: 'Mẹ đi đâu sớm thế', ten: 'mẹ đi ăn cỗ bên ngoại', tam: [ME, THU], phong: [1.25, 1.32], nguoi: {thu: {nhin: -1, bieu: 'met', noi: [['Mẹ đi đâu sớm thế', 0, -0.7]]}, me: {nhin: 0.7, bieu: 'cuoiGuong', tayP: 14, noi: [['Mẹ đi ăn cỗ', 0, -0.4]]}}, them: [SOM_DEN]}),
  canMat({neo: 'Con ở nhà trông hàng', ten: 'con ở nhà trông hàng cho mẹ', ai: ME, phong: [1.8, 1.88], nguoi: {me: {nhin: 0.7, nhinY: 0.2, bieu: 'cuoiGuong', tayP: 14, noi: ['Con ở nhà trông hàng', 'Ai đến lấy đồ']}}, them: [SOM_DEN]}),
  dungNoi({neo: 'Mẹ xoa đầu tôi', ten: 'mẹ dắt xe ra ngõ', tam: [760, 620], phong: [1.12, 1.16], nguoi: {me: {di: {x: 160, tu: 0.5, den: 2.0, ra: true}, nhin: -1, bieu: 'buon', tayP: 14}, thu: {nhin: -1, bieu: 'thuong', tayT: 70}}, them: [SOM_DEN]}),
  doiDan(dungNoi({neo: 'Anh Khải cũng đi học', ten: 'còn mình tôi với cái máy khâu nằm im', tam: [900, 560], phong: [1.0, 1.06], nguoi: {thu: {nhin: -0.6, nhinY: 0.2, bieu: 'buon'}}}), DAN_MOT_MINH),
  doiDan(dungNoi({neo: 'Tôi lau bàn, xếp', ten: 'lau bàn, xếp lại mấy túi đồ', tam: [940, 640], phong: [1.25, 1.3], nguoi: {thu: {di: {x: 1000, tu: 0, den: 0.6}, nhin: -0.8, nhinY: 0.6, tayT: [[0, 30], [0.5, 78], [0.9, 60], [1.3, 80], [1.7, 60], [2.1, 80], [2.5, 60]]}}}), DAN_MOT_MINH),
  doiDan(dungNoi({neo: 'Tôi lau bàn, xếp', lech: 3.0, ten: 'móc áo trống, chiếc sơ mi đã không còn', tam: [1100, 560], phong: [1.5, 1.7], nguoi: {thu: {nhin: 0.1, nhinY: -0.8, bieu: 'nghiNgo'}}}), {...DAN_MOT_MINH, nguoi: {thu: {vai: 'ld003-thu', x: 1010, h: 0}}, vat: {thang: THANG, moc: {C: () => <g transform="scale(1.2)"><MocTrong /></g>, x: 1210, y: 470}}}),
  doiDan(dungNoi({neo: 'Suốt buổi sáng, cuối nhà', ten: 'cuối nhà im ắng lạ thường', tam: [820, 560], phong: [1.0, 1.1]}), {...CUOI, y: Y, s: 1.2, nguoi: {}, vat: {thang: THANG2}}),
  doiDan(dungNoi({neo: 'Tôi áp tai lên cửa', ten: 'áp tai lên cửa kho, im cả tiếng đài', tam: [820, 640], phong: [1.4, 1.55], nguoi: {thu: {bieu: 'nghiNgo', tayT: 72, liec: [[0, 0.4], [1.6, -0.6], [2.6, 0.5]]}}}), {...CUOI, y: Y, s: 1.2, nguoi: {thu: {vai: 'ld003-thu', x: 780, y: Y - 40, h: 0.4}}, vat: {thang: THANG2}}),
  doiDan(canMat({neo: 'Tôi nghĩ bụng chắc', ten: 'chắc hôm nay quán nghỉ', ai: THU, phong: [1.8, 1.9], nguoi: {thu: {nhin: 0, bieu: [[0, 'nghiNgo'], [1.7, 'vui']]}}}), {...CUOI, y: Y, s: 1.2, nguoi: {thu: {vai: 'ld003-thu', x: 900, h: 0}}, vat: {thang: THANG2}}),
];
export const Canh22: React.FC = () => <CanhNhip dan={DAN_SOM} nhip={NHIP22} mo={[true, false]} />;

// ======================================================================== cảnh 23: ba người cùng lúc, mùi phở gần như khét
const DAN23: DanCanh = {
  nen: 'ld003-gian-ngoai-trua', gio: 'ngay', y: Y, s: 1.2,
  nguoi: {rau: {vai: RAU, x: 330, h: 1}, hang: {vai: HANG, x: 690, h: 1, cam: {P: <CuonVai />}, an: true}, om: {vai: OM, x: 690, h: 1, an: true}, thu: {vai: 'ld003-thu', x: 1400, h: -1}},
  vat: {thang: {...THANG, x: 1760}, lich: LICH_6(19)},
};
const DAN_HANG: DanCanh = {...CUOI, y: Y, s: 1.2, nguoi: {om: {vai: OM, x: 1600, lung: true}, hang: {vai: HANG, x: 1270, lung: true}, rau: {vai: RAU, x: 940, y: Y - 40, lung: true}}};

// @@canh 23
export const NHIP23: Nhip[] = [
  canVat({neo: 'Gần trưa thì nhà', ten: 'gần trưa, đồng hồ mười một giờ bốn mươi', ...NET, phong: [1.0, 1.06], vat: [{loai: 'node', node: <DongHoCan gio={[[0, 11.66]]} />}]}),
  dungNoi({neo: 'Bà bán rau ghé vào', ten: 'anh giao hàng vác cuộn vải, áo ướt mồ hôi', tam: [780, 620], phong: [1.08, 1.14], doiMat: false, doi: {hang: {an: false, x: 690}}, nguoi: {rau: {nhin: 1, bieu: 'vui', noi: [['Bà bán rau ghé vào', 0.2, -3.6]]}, thu: {nhin: -1}, hang: {hien: [2.4, 99], tayP: 62, bieu: 'met', nhin: 1}}}),
  dungNoi({neo: 'Chú xe ôm đầu ngõ', ten: 'tìm hộ bộ com lê của ông khách', tam: ['om', THU], phong: [1.15, 1.2], doiMat: false, doi: {hang: {an: true}, om: {an: false, x: 1030}}, nguoi: {rau: {nhin: 1}, om: {nhin: 1, bieu: 'thuong', tayP: 60, noi: [['Chú xe ôm đầu ngõ', 0.5, -0.5]]}, thu: {nhin: -1, bieu: 'thuong'}}}),
  dungNoi({neo: 'Ba người lớn đứng chật', ten: 'người than nắng, người xin nước, tôi lật từng túi đồ', tam: [860, 600], phong: [1.0, 1.06], doiMat: false, doi: {hang: {an: false, x: 680, cam: {P: undefined}}, thu: {cam: {P: <ComLe />}}},
    nguoi: {rau: {nhin: 0.7, bieu: 'met', tayP: 20, tayMat: {P: [[0.2, 0], [0.6, 1], [1.0, 0.8], [1.4, 1]]}, noi: [['Ba người lớn đứng', 0.2, -3.6]]}, hang: {nhin: 0.8, bieu: 'met', noi: [['Ba người lớn đứng', 2.0, -2.0]]}, om: {nhin: -0.6, noi: [['Ba người lớn đứng', 3.4, -0.4]]}, thu: {nhin: 0, nhinY: 0.8, tayP: 60}}}),
  canMat({neo: 'Đang ồn ào là thế', ten: 'gian nhà bỗng im bặt, tôi ngẩng lên', ai: THU, phong: [1.7, 1.8], nguoi: {thu: {nhin: -0.9, nhinY: [[0, 0.8], [2.2, 0.8], [2.6, 0]], bieu: [[0, 'thuong'], [2.5, 'lo']], tayP: 60, giat: [2.5]}}}),
  dungNoi({neo: 'Cả ba người đã thôi', ten: 'cùng quay mặt về phía cuối nhà, cánh mũi phập phồng', tam: [760, 600], phong: [1.08, 1.2], doiMat: false, cang: true, nguoi: {rau: {nhin: 1, bieu: 'thuong', ngui: [[1.6, 5]]}, hang: {nhin: 1, bieu: 'thuong', ngui: [[1.8, 5]]}, om: {nhin: 1, bieu: 'thuong', ngui: [[2.0, 5]]}, thu: {nhin: -1, bieu: 'lo', tayP: 60}}, them: MUI_NAU(1.4).slice(0, 1)}),
  dungNoi({neo: 'Mùi phở hôm ấy đậm', ten: 'mùi phở đậm đến mức gần như khét', tam: [560, 620], phong: [1.35, 1.5], doiMat: false, nguoi: {rau: DAI, hang: DAI, om: DAI, thu: {nhin: -1, bieu: 'lo', tayP: 60}}, them: MUI_NAU(0)}),
  doiDan(dungNoi({neo: 'Bà bán rau đi trước', ten: 'người nọ nối người kia, không ai nói câu nào', tam: [1000, 600], phong: [1.05, 1.15], nguoi: {rau: {di: {x: 690, tu: 0, den: 2.6}}, hang: {di: {x: 1010, tu: 0.5, den: 3.6}}, om: {di: {x: 1330, tu: 0.9, den: 4.4}}}, them: [...MUI(0, 0.6), ...MUI_NAU(0).slice(1)]}), DAN_HANG),
  canVat({neo: 'Tôi thấy bàn tay trái', ten: 'bàn tay trái của bà đặt lên nắm cửa kho', ...NET, phong: [1.05, 1.2], tam: [820, 560], vat: [{loai: 'node', node: <CanNamCua da={khachCua(RAU).da} mauTay={khachCua(RAU).tay} ngap={-30} nam={30} />}]}),
];
export const Canh23: React.FC = () => <CanhNhip dan={DAN23} nhip={NHIP23} />;

// ======================================================================== cảnh 24: quầy không có đầu bếp, ba bát đầy
const DAN24: DanCanh = quanA({bep: null, nen: 'ld003-quan-pho-im', trao: true, batDay: 3});
const DAN_KHE: DanCanh = {...CUOI, nen: 'ld003-cuoi-nha-mo', y: Y, s: 1.2, nguoi: {thu: {vai: 'ld003-thu', x: 960, h: -0.6}}, vat: {thang: THANG2}};
const AN3 = (nhip: number, day: [number, number][], hup?: (number | undefined)[]): Them => lop(() => <KhachAn ds={BA.map((v, i) => ({x: GHE_B[i], ...khachCua(v), nhip: nhip + i * 3, day, hup: hup?.[i]}))} />);
const AN_DAI3 = {k1: DAI_AN, k2: DAI_AN, k3: DAI_AN};
// Bưng bát húp: tay trái gốc ẩn đúng lúc hai tay vẽ riêng nhấc bát lên
const HUP = [-12, 4, 30], hupTay = (f: number): ChiTiet => ({...DAI, anTay: {P: true, T: f <= 0 ? true : f / 30}});
const HOI_DAY = lop(() => <><HoiNuoc x={500} y={480} cao={520} day={0.8} s={1.6} /><HoiNuoc x={720} y={600} cao={360} day={0.5} s={1} /></>);

// @@canh 24
export const NHIP24: Nhip[] = [
  doiDan(dungNoi({neo: 'Chưa bao giờ có ba', ten: 'rón rén đi theo, ghé mắt nhìn qua khe cửa', tam: [900, 600], phong: [1.1, 1.3], nguoi: {thu: {di: {x: 930, tu: 1.8, den: 4.4}, nhin: -1, bieu: 'lo'}}, them: MUI(0, 0.7)}), {...DAN_KHE, nguoi: {thu: {...DAN_KHE.nguoi.thu, x: 1330, h: -1}}}),
  dungNoi({neo: 'Bóng đèn tròn vẫn sáng', ten: 'bóng đèn tròn vẫn sáng', tam: [820, 230], phong: [1.8, 1.9], them: [{loai: 'den', x: 820, y: 160, r: 520, mau: 'rgba(255,190,70,0.95)', muc: 0.5, seed: 'bong-tron'}]}),
  dungNoi({neo: 'Nồi nước dùng vẫn sôi', ten: 'sôi sùng sục, bọt trào ra thành nồi', tam: [520, 580], phong: [1.7, 2.0], cang: true, them: [HOI_DAY]}),
  dungNoi({neo: 'Cái đài vỏ xanh', ten: 'cái đài nằm im trên kệ', tam: [1640, 420], phong: [1.9, 2.0]}),
  dungNoi({neo: 'Sau quầy không có ai', ten: 'sau quầy không có ai', tam: [860, 540], phong: [1.0, 1.1], them: [HOI_DAY]}),
  doiDan(canMat({neo: 'Mọi lần, tôi nhìn', ten: 'lần này tôi không quên gì hết', ai: THU, phong: [1.9, 2.15], nguoi: {thu: {nhin: -0.6, bieu: [[0, 'nghiNgo'], [3.2, 'lo']]}}, them: [VANG]}), DAN_KHE),
  dungNoi({neo: 'Tôi nhìn rõ từng viên', ten: 'từng viên gạch men, cái khăn vắt trên móc', tam: [1150, 440], tam1: [380, 430], phong: [1.9, 2.0]}),
  dungNoi({neo: 'Nhưng thứ duy nhất', ten: 'căn bếp thiếu mất đầu bếp', tam: [860, 540], phong: [1.05, 1.25], them: [HOI_DAY]}),
  dungNoi({neo: 'Nhưng thứ duy nhất', lech: 4.0, ten: 'vẫn sẵn ba bát phở đầy, khói nghi ngút', tam: [720, 620], phong: [1.7, 1.85], them: [lop(() => <>{[408, 718, 1028].map((x) => <HoiNuoc key={x} x={x} y={590} cao={300} day={0.6} s={0.7} />)}</>)]}),
  doiDan(dungNoi({neo: 'Ba người ngồi xuống', ten: 'ngồi xuống ba ghế đầu, cầm đũa lên', tam: [760, 620], phong: [1.1, 1.16]}), quanA({bep: null, nen: 'ld003-quan-pho-im', trao: true, batDay: 3, khach: BA})),
  doiDan(dungNoi({neo: 'Họ ăn vội vàng', ten: 'càng lúc càng nhanh, tiếng húp sì sụp', tam: [1100, 640], phong: [1.12, 1.3], cang: true, doiMat: false, giuNguoi: true, nguoi: {k1: {...DAI_AN, run: true}, k2: {...DAI_AN, run: true}, k3: {...DAI_AN, run: true}}, them: [AN3(14, [[0, 0.95], [115, 0.5]])]}), quanB({khach: BA})),
  canVat({neo: 'Tôi nhìn mấy cái bát', ten: 'còn nửa bát, vài gắp, rồi một miếng cuối cùng', ...NET, phong: [1.0, 1.15], vat: [{loai: 'node', node: <CanMiengCuoi da={khachCua(RAU).da} mauTay={khachCua(RAU).tay} day={[[0, 0.6], [50, 0.35], [92, 0.12], [104, 0.03]]} />}]}),
  canVat({neo: 'Bà bán rau gắp nốt', ten: 'gắp nốt miếng ấy, không có tay nào nhấc bát', ...NET, phong: [1.15, 1.22], vat: [{loai: 'node', node: <CanMiengCuoi da={khachCua(RAU).da} mauTay={khachCua(RAU).tay} gap={24} />}]}),
  doiDan(dungNoi({neo: 'Anh giao hàng húp', ten: 'cả ba cùng bưng bát húp cạn', tam: [1100, 620], phong: [1.12, 1.3], doiMat: false, giuNguoi: true, nguoi: {k1: hupTay(HUP[0]), k2: hupTay(HUP[1]), k3: hupTay(HUP[2])}, them: [AN3(60, [[0, 0.1]], HUP)]}), quanB({khach: BA})),
];
export const Canh24: React.FC = () => <CanhNhip dan={DAN24} nhip={NHIP24} />;

// ======================================================================== cảnh 25: năm cái bóng sau lưng
type Moc2 = [number, number][];
const bong = (i: number, o: {cui?: Moc2; quay?: Moc2; mo?: number} = {}): VatLon => ({C: () => <CaiBong seed={`b${i}`} {...o} />, x: GHE_B[i], y: 812});
const quanBong = (n: number, o: {cui?: Moc2; quay?: Record<number, Moc2>; mo?: number} = {}): DanCanh =>
  quanB({khach: BA, vat: Object.fromEntries(Array.from({length: n}, (_, i) => [`bong${i}`, bong(i, {cui: i < 3 ? o.cui : undefined, quay: o.quay?.[i], mo: o.mo})]))});
// Ba người vẫn bưng bát húp, tay giữ yên
const CAN3: Them = lop(() => <KhachAn ds={BA.map((v, i) => ({x: GHE_B[i], ...khachCua(v), dung: true, day: [[0, 0], [1, 0]] as Moc2}))} />);
const DAN_CHAN = (gio: 'ngay' | 'dem', x = 1060): DanCanh => ({nen: 'ld003-buong', gio, y: Y, s: 1.2, nguoi: {thu: {vai: 'ld003-thu', x, y: Y - 60, tu: 'bet', h: 0}}, vat: {chan: {C: ChanTrum, x, y: Y - 60, truoc: true}}});
const TRAN = (tu = 0): Them => lop(() => <NuocTran ds={BA.map((_, i) => [GHE_B[i], 500] as [number, number])} tu={tu} />);
const CUI_HET: Moc2 = [[0, 1], [1, 1]];

// @@canh 25
export const NHIP25: Nhip[] = [
  dungNoi({neo: 'Đúng lúc ấy, tôi nhìn', ten: 'những cái bóng mờ nhạt, âm u', tam: [1100, 560], phong: [1.0, 1.15], cang: true, doiMat: false, giuNguoi: true, nguoi: AN_DAI3, them: [CAN3]}),
  doiDan(dungNoi({neo: 'Chúng đứng sát sau lưng', ten: 'gầy như que củi, da xám ngoét như ngâm nước lâu ngày', tam: [1330, 420], tam1: [1060, 420], phong: [1.5, 1.5], doiMat: false, giuNguoi: true, nguoi: AN_DAI3, them: [CAN3]}), quanBong(3)),
  doiDan(canMat({neo: 'Có lẽ chúng vẫn đứng', ten: 'lạnh cả sống lưng', ai: THU, phong: [1.9, 2.2], cang: true, nguoi: {thu: {nhin: -0.6, bieu: 'kinhHai', run: true}}, them: [VANG]}), DAN_KHE),
  doiDan(dungNoi({neo: 'Tôi run rẩy lùi lại', ten: 'vấp bậc cầu thang, chạy một mạch lên gác', tam: [1200, 620], phong: [1.12, 1.2], rung: [1.7], cang: true, nguoi: {thu: {di: {x: 1620, tu: 0.3, den: 3.0, chay: true}, nhin: -0.8, bieu: 'kinhHai'}}}), DAN_KHE),
  doiDan(dungNoi({neo: 'Trong đầu tôi cứ quanh', ten: 'trùm chăn giữa trưa tháng Sáu', tam: [1060, 700], phong: [1.4, 1.5], nguoi: {thu: {nhin: 0, bieu: 'hoangSo', run: true}}}), DAN_CHAN('ngay')),
  canVat({neo: 'Tôi không nhìn ra mắt', ten: 'chỗ mắt chỉ là hai cái hõm tối', ...NET, phong: [1.0, 1.15], tam: [960, 480], vat: [{loai: 'node', node: <CanBong s={2.6} dy={1960} />}]}),
  canVat({neo: 'Nhưng tôi nhìn rõ', ten: 'miệng há ra không khép lại được, nước rỉ đục lờ', ...NET, phong: [1.1, 1.35], tam: [960, 680], vat: [{loai: 'node', node: <CanBong s={2.9} dy={2060} />}]}),
  doiDan(dungNoi({neo: 'Nhưng tôi nhìn rõ', lech: 4.6, ten: 'từng giọt rơi trên mái tóc người đang ngồi', tam: [1100, 480], phong: [1.5, 1.6], doiMat: false, giuNguoi: true, nguoi: AN_DAI3, them: [CAN3, LANH]}), quanBong(3)),
  hoiUc({kieu: 'khung', neo: 'Tôi từng thấy con chó', ten: 'con chó bị bỏ đói đứng nhìn người ta ăn cơm', nenKy: 'ngo-hem', tam: [960, 720], phong: [1.2, 1.5], canh: <Svg><g transform="translate(1040 1010) scale(1.35)"><ChoDoi /></g></Svg>}),
  doiDan(dungNoi({neo: 'Lúc ba cái bát vừa cạn', ten: 'ba cái bóng cùng cúi xuống', tam: [1100, 540], phong: [1.05, 1.15], doiMat: false, giuNguoi: true, nguoi: AN_DAI3, them: [CAN3, LANH]}), quanBong(3, {cui: [[20, 0], [90, 0.4]]})),
  doiDan(dungNoi({neo: 'Chúng cúi chậm rãi', ten: 'cằm tì hẳn lên đỉnh đầu người ngồi trước mặt', tam: [1100, 520], phong: [1.5, 1.75], doiMat: false, cang: true, giuNguoi: true, nguoi: AN_DAI3, them: [CAN3, LANH]}), quanBong(3, {cui: [[0, 0.4], [85, 1]]})),
  doiDan(dungNoi({neo: 'Nước từ những cái miệng', ten: 'nước tràn qua trán, qua má, nhỏ xuống lòng bát', tam: [1100, 560], tam1: [1100, 680], phong: [1.75, 1.8], doiMat: false, giuNguoi: true, nguoi: AN_DAI3, them: [CAN3, TRAN(), LANH]}), quanBong(3, {cui: CUI_HET})),
  doiDan(dungNoi({neo: 'Ba người vẫn ngồi thẳng', ten: 'không ai đưa tay lên lau', tam: [1100, 580], phong: [1.15, 1.2], doiMat: false, giuNguoi: true, nguoi: AN_DAI3, them: [CAN3, TRAN(-30), LANH]}), quanBong(3, {cui: CUI_HET})),
  doiDan(dungNoi({neo: 'Sau hai cái ghế còn trống', ten: 'hai ghế trống cũng có hai cái bóng đang đứng', tam: [900, 540], tam1: [420, 520], phong: [1.1, 1.4], doiMat: false, giuNguoi: true, nguoi: AN_DAI3, them: [CAN3, LANH]}), quanBong(5, {cui: CUI_HET})),
  doiDan(dungNoi({neo: 'Trước khi tôi bỏ chạy', ten: 'một cái bóng từ từ quay đầu về phía khe cửa', an: ['k1', 'k2', 'k3'], tam: [430, 420], phong: [1.5, 2.1], cang: true, them: [LANH]}), quanBong(5, {cui: CUI_HET, quay: {3: [[40, 0], [100, 1]]}})),
  canVat({neo: 'Trước khi tôi bỏ chạy', lech: 3.3, ten: 'ba cái bát được đặt xuống quầy', ...NET, phong: [1.0, 1.04], vat: [{loai: 'node', node: <BaBat moc={[12, 35, 58]} />}]}),
];
export const Canh25: React.FC = () => <CanhNhip dan={quanBong(3, {mo: 0.5})} nhip={NHIP25} />;

// ======================================================================== cảnh 26: mười hai tiếng chuông, ba mái tóc ướt
const DAN26: DanCanh = {
  nen: 'ld003-gian-ngoai-12', gio: 'ngay', y: Y, s: 1.2,
  nguoi: {rau: {vai: 'ld003-rau-uot', x: 330, h: 1}, hang: {vai: 'ld003-hang-uot', x: 680, h: 1}, om: {vai: 'ld003-om-uot', x: 1030, h: 1}, thu: {vai: 'ld003-thu', x: 1400, h: -1}},
  vat: {thang: {...THANG, x: 1760}, lich: LICH_6(19)},
};
const uot = (ai: string[]): Them => lop(() => <Svg>{([[330, RAU], [680, HANG], [1030, OM]] as [number, string][]).filter(([, v]) => ai.includes(v)).map(([x, v]) => <TocUot key={x} x={x} y={Y} seed={`u${x}`} toc={DOAN[v].toc} />)}</Svg>);

const UOT = uot(BA);

// @@canh 26
export const NHIP26: Nhip[] = [
  doiDan(canMat({neo: 'Dưới nhà có tiếng ba', ten: 'trùm chăn nghe tiếng bát dưới nhà', ai: THU, phong: [1.5, 1.6], nguoi: {thu: {nhin: 0, nhinY: 0.6, bieu: 'lo', giat: [0.3]}}}), DAN_CHAN('ngay')),
  canVat({neo: 'Ngay sau đó, chiếc đồng hồ', ten: 'đồng hồ thong thả điểm mười hai tiếng', ...NET, phong: [1.0, 1.12], vat: [{loai: 'node', node: <DongHoCan gio={[[0, 12]]} boong />}]}),
  dungNoi({neo: 'Thư ơi, đồ của chú', ten: 'tiếng chú xe ôm gọi với lên', an: [THU, 'rau'], tam: [1000, 620], phong: [1.25, 1.3], doiMat: false, nguoi: {om: {nhin: 0.9, nhinY: -0.6, noi: [['Thư ơi, đồ của chú', 0, -1.4]]}, hang: {nhin: -0.6}}, them: [uot([HANG, OM])]}),
  doiDan(dungNoi({neo: 'Tôi phải bám tay vịn', ten: 'bám tay vịn mới bước xuống nổi', tam: [1350, 560], phong: [1.3, 1.36], nguoi: {thu: {di: {x: 1400, tu: 0, den: 1.8}, nhin: -1, bieu: 'lo', run: true, tayP: 70}}}), {...DAN26, nguoi: {thu: {vai: 'ld003-thu', x: 1560, y: Y - 150, h: -1}}}),
  dungNoi({neo: 'Cả ba đang đứng ở', ten: 'nói tiếp chuyện nắng nôi như chưa hề có gì', tam: [860, 600], phong: [1.0, 1.06], doiMat: false, nguoi: {rau: {nhin: 0.8, bieu: 'vui', noi: [['Cả ba đang đứng ở', 0.6, -2.6]]}, hang: {nhin: -0.7, bieu: 'vui', noi: [['Cả ba đang đứng ở', 2.6, -0.6]]}, om: {nhin: -0.7, bieu: 'vui'}, thu: {nhin: -1, bieu: 'lo'}}, them: [UOT]}),
  canMat({neo: 'Anh giao hàng cười', ten: 'đưa tờ giấy để mẹ ký sau', ai: 'hang', giu: true, phong: [1.6, 1.66], nguoi: {hang: {nhin: 0.8, bieu: 'vui', tayP: 66}}, them: [UOT]}),
  canMat({neo: 'Bà bán rau đếm tiền', ten: 'dặn tôi đóng cửa kẻo nắng', ai: 'rau', giu: true, phong: [1.6, 1.66], nguoi: {rau: {nhin: 0.8, nhinY: [[0, 0.8], [1.7, 0.8], [2.0, 0]], bieu: 'vui', tayP: 40, noi: [['Bà bán rau đếm tiền', 1.9, 0]]}}, them: [UOT]}),
  dungNoi({neo: 'Sau lưng họ không có', ten: 'sau lưng họ không có gì cả, chỉ tóc họ ướt', an: [THU], tam: [680, 600], phong: [1.15, 1.3], doiMat: false, nguoi: {rau: {nhin: 0.5}, hang: {nhin: 0}, om: {nhin: -0.5}}, them: [UOT]}),
  dungNoi({neo: 'Cả ba mái tóc đều', ten: 'ba mái tóc bết vào trán như vừa qua cơn mưa', an: [THU], tam: [680, 640], phong: [1.34, 1.42], doiMat: false, nguoi: {rau: {nhin: 0.4}, hang: {nhin: 0}, om: {nhin: -0.4}}, them: [UOT]}),
  canMat({neo: 'Trời nóng quá, mồ hôi', ten: 'bà lấy vạt áo lau mặt', ai: 'rau', phong: [1.7, 1.8], nguoi: {rau: {nhin: 0.6, bieu: [[0, 'vui'], [2.9, 'nham']], tayP: 20, tayMat: {P: [[2.7, 0], [3.1, 1], [3.5, 0.82], [3.9, 1]]}, noi: [['Trời nóng quá, mồ hôi', 0, -1.7]]}}, them: [uot([RAU])]}),
  canMat({neo: 'Lưng tôi ướt đẫm', ten: 'môi run run định nói mà không biết nói gì', ai: THU, phong: [1.8, 1.95], nguoi: {thu: {nhin: -0.8, bieu: 'hoangSo', run: true}}}),
  hoiUc({kieu: 'bong', neo: 'Nói là sau lưng bà', ten: 'nói là cháu có một cái quán phở trong kho à', quanh: THU, dx: -500, dy: -250, r: 220, tam: [1180, 600], phong: [1.2, 1.25], an: ['rau', 'hang', 'om'], noi: <DoChoiBong />, tuBong: 1.5, nguoi: {thu: {nhin: -0.6, nhinY: [[0, 0.2], [1.5, -0.4]], bieu: 'buon'}}}),
  dungNoi({neo: 'Tôi đứng im, nhìn', ten: 'ba người đi ra ngõ dưới trời nắng chang chang', tam: [760, 600], phong: [1.08, 1.12], doiMat: false, nguoi: {rau: {di: {x: -700, tu: 0, den: 3.0, ra: true}, nhin: -1}, hang: {di: {x: -350, tu: 0, den: 3.0, ra: true}, nhin: -1}, om: {di: {x: 0, tu: 0, den: 3.0, ra: true}, nhin: -1}, thu: {nhin: -1, bieu: 'lo'}}}),
  doiDan(dungNoi({neo: 'Cho đến tận bây giờ', ten: 'ước gì hôm ấy mình đã gọi họ lại', tam: [760, 600], phong: [1.2, 1.0], nguoi: {thu: {nhin: -1, bieu: 'buon', tayT: 60}}}), {...DAN26, nguoi: {thu: {vai: 'ld003-thu', x: 760, h: -1}}}),
];
export const Canh26: React.FC = () => <CanhNhip dan={DAN26} nhip={NHIP26} />;

// ======================================================================== cảnh 27: mẹ về, đêm nghe tiếng kéo ghế
const DAN27: DanCanh = {
  nen: 'ld003-gian-ngoai-chieu', gio: 'chieu', y: Y, s: 1.2,
  nguoi: {me: {vai: 'ld003-me-ao-dai', x: 260, h: 1}, thu: {vai: 'ld003-thu', x: 1130, h: -1}},
  vat: {thang: THANG, lich: LICH_6(19), ghe: {C: GheTua, x: 560, y: Y}},
};
const TOI27 = {nen: 'ld003-gian-ngoai-toi', gio: 'dem' as const};

// @@canh 27
export const NHIP27: Nhip[] = [
  dungNoi({neo: 'Xế chiều mẹ về', ten: 'xế chiều mẹ về, cái túi vải không thấy đâu', tam: [700, 600], phong: [1.08, 1.14], doi: {ghe: {an: true}}, nguoi: {me: {di: {x: 560, tu: 0, den: 1.4}, bieu: 'buon', nhin: 0.3, nhinY: 0.5}, thu: {nhin: -1}}}),
  canMat({neo: 'Mắt mẹ đỏ hoe', ten: 'mắt mẹ đỏ hoe, áo ám mùi nhang', ai: ME, phong: [1.75, 1.9], doi: {me: {x: 560}}, nguoi: {me: {nhin: 0, nhinY: 0.3, bieu: 'buon'}}, them: [lop(() => <Svg mo={0.34}>{[518, 606].map((x) => <ellipse key={x} cx={x} cy={650} rx={27} ry={22} fill="#d0453c" style={{filter: 'blur(6px)'}} />)}</Svg>), {loai: 'mui', tu: 0, x0: 330, y0: 960, x1: 390, y1: 320, mau: 'rgba(220,220,225,0.7)', day: 7, so: 3, mo: 0.5}]}),
  dungNoi({neo: 'Tôi hỏi cỗ có vui', ten: 'mẹ bảo vui, rồi ngồi nhìn ra ngõ đến tối', tam: [ME, THU], phong: [1.15, 1.2], doiMat: false, doi: {ghe: {an: false}, me: {tu: 'ghe', y: GHE}}, nguoi: {me: {nhin: -0.9, bieu: 'buon', noi: [['Mẹ bảo vui', 0, -2.6]]}, thu: {nhin: -1, bieu: 'lo', noi: ['Tôi hỏi cỗ có vui']}}}),
  dungNoi({neo: 'Tôi đã định kể hết', ten: 'định kể hết, rồi chỉ dám rót cho mẹ cốc nước', ...TOI27, tam: [ME, THU], phong: [1.2, 1.28], doiMat: false, doi: {thu: {x: 940, cam: {T: 'coc'}}}, nguoi: {me: {nhin: -0.8, nhinY: 0.4, bieu: 'met'}, thu: {nhin: -1, tayT: 46, bieu: [[0, 'lo'], [2.4, 'buon']]}}, them: [SOM_DEN]}),
  doiDan(canMat({neo: 'Đêm ấy tôi không ngủ', ten: 'đêm ấy tôi không ngủ được', ai: THU, phong: [1.4, 1.46], nguoi: {thu: {nhin: 0.2, bieu: 'lo'}}}), DAN_CHAN('dem')),
  doiDan(dungNoi({neo: 'Cửa kho đã đóng chặt', ten: 'ghế nhựa chặn ngoài, mùi phở vẫn len lên cầu thang', tam: [760, 620], tam1: [1300, 560], phong: [1.25, 1.2], them: [{loai: 'mui', tu: 1.6, x0: 690, y0: 900, x1: 1860, y1: 330, mau: 'rgba(255,226,160,0.85)', day: 11, so: 4, mo: 0.75}]}), {...CUOI, gio: 'dem', y: Y, s: 1.2, nguoi: {}, vat: {thang: THANG2, chan: {C: () => <g transform="scale(1.25)"><GheNhua /></g>, x: 668, y: Y - 60}}}),
  doiDan(dungNoi({neo: 'Rồi từ dưới nhà vọng', ten: 'một tiếng kéo dài, ken két', tam: [1060, 680], phong: [1.25, 1.4], nguoi: {thu: {nhin: -0.4, nhinY: 0.7, bieu: 'lo', giat: [1.2]}}, them: [chu('ken két...', 1.3, 2.6, 520, 800, 76, -4)]}), DAN_CHAN('dem')),
  doiDan(canMat({neo: 'Đó là tiếng chân ghế', ten: 'tiếng chân ghế đẩu kéo trên nền gạch', ai: THU, phong: [1.5, 1.6], nguoi: {thu: {nhin: 0, nhinY: 0.7, bieu: 'hoangSo', run: true}}}), DAN_CHAN('dem')),
  doiDan(canMat({neo: 'Một cái.', ten: 'một cái, một cái nữa, rồi cái thứ ba', ai: THU, phong: [1.65, 2.1], cang: true, rung: [0.1, 1.3, 2.6], nguoi: {thu: {nhin: 0, nhinY: 0.5, bieu: 'kinhHai', run: true, giat: [0.1, 1.3, 2.6]}}, them: [chu('két', 0.1, 1.0, 400, 780, 90, -5), chu('két', 1.3, 2.2, 1500, 800, 104, 4), chu('két', 2.6, 3.8, 420, 420, 118, -4)]}), DAN_CHAN('dem')),
];
export const Canh27: React.FC = () => <CanhNhip dan={DAN27} nhip={NHIP27} />;

// ======================================================================== cảnh 28: hôm sau, hai người nhìn nước
const DAN28: DanCanh = {nen: 'ld003-gian-ngoai-dong', gio: 'ngay', y: Y, s: 1.2, nguoi: {thu: {vai: 'ld003-thu', x: 380, h: -1}}, vat: {thang: THANG, lich: LICH_6(20)}};
const DAN_SAP: DanCanh = {nen: 'ngo-hem', gio: 'ngay', y: Y, s: 1.2, nguoi: {rau: {vai: RAU, x: 900, h: 0}}, vat: {sap: {C: SapRau, x: 900, y: Y + 40, truoc: true}, xo: {C: () => <g transform="scale(1.3)"><XoNuoc /></g>, x: 1290, y: Y + 40, truoc: true}}};
const DAN_VOI: DanCanh = {nen: 'pho-tran', gio: 'ngay', y: Y, s: 1.2, nguoi: {om: {vai: OM, x: 800, tu: 'xom', h: 1}}, vat: {voi: {C: () => <g transform="scale(1.35)"><VoiCong /></g>, x: 1130, y: Y}}};

// @@canh 28
export const NHIP28: Nhip[] = [
  dungNoi({neo: 'Sáng hôm sau, việc', ten: 'đứng sau cánh cửa sắt nhìn sang đầu ngõ', tam: [560, 600], phong: [1.15, 1.25], nguoi: {thu: {nhin: -1, bieu: 'lo', tayT: 70}}, them: [chu('21 THÁNG SÁU', 0.4, 3.0, 1050, 700, 92, -3)]}),
  doiDan(dungNoi({neo: 'Bà bán rau vẫn ngồi', ten: 'bà bán rau vẫn ngồi ở chỗ cũ', tam: [960, 640], phong: [1.0, 1.08], nguoi: {rau: {nhin: -0.6, bieu: 'vui'}}}), DAN_SAP),
  doiDan(dungNoi({neo: 'Bà vẫn mời chào', ten: 'vẫn cân rau, chốc chốc lại vã nước lên mặt', tam: [1000, 640], phong: [1.2, 1.35], nguoi: {rau: {liec: [[0, -0.6], [2.2, 0.8]], nhinY: [[0, 0], [2.2, 0.6]], bieu: [[0, 'vui'], [2.4, 'dai']], tayP: [[0, 30], [0.6, 60], [1.2, 30]], tayT: 16, tayMat: {T: [[2.1, 0], [2.5, 1], [2.9, 0.7], [3.2, 1]], P: [[2.1, 0], [2.5, 1], [2.9, 0.7], [3.2, 1]]}, noi: [['Bà vẫn mời chào', 0, -4.2]]}}, them: [lop(() => <VaNuoc x={900} y={Y - 262} luc={[75, 96]} />)]}), DAN_SAP),
  canVat({neo: 'Bà vẫn mời chào', lech: 3.7, ten: 'cúi nhìn cái xô rất lâu', ...NET, phong: [1.0, 1.15], vat: [{loai: 'node', node: <MatNuoc mat={{da: DOAN[RAU].da, toc: DOAN[RAU].toc, mu: '#d6c086'}} />}]}),
  doiDan(dungNoi({neo: 'Bên kia đường, chú xe', ten: 'chú xe ôm ngồi xổm cạnh vòi nước công cộng', tam: [940, 680], phong: [1.0, 1.15], nguoi: {om: {...DAI, nhin: 0.6, nhinY: 0.6, tayP: 62}}}), DAN_VOI),
  doiDan(dungNoi({neo: 'Chú ngồi xổm cạnh', lech: 2.4, ten: 'mắt không rời vũng nước đang loang', tam: [930, 740], phong: [1.5, 1.75], nguoi: {om: {...DAI, nhin: 0.6, nhinY: 0.8, tayP: 62}}}), DAN_VOI),
  canMat({neo: 'Tôi tự nhủ chắc', ten: 'tự nhủ chắc trời nóng quá', ai: THU, phong: [1.6, 1.66], nguoi: {thu: {nhin: -0.8, bieu: 'cuoiGuong'}}}),
];
export const Canh28: React.FC = () => <CanhNhip dan={DAN28} nhip={NHIP28} />;

// ======================================================================== cảnh 29: trưa hôm ấy, hai người cùng gục
const DAN29: DanCanh = {
  nen: 'ld003-bep', gio: 'ngay', y: Y, s: 1.2,
  nguoi: {me: {vai: 'ld003-me', x: 560, h: -0.5}, thu: {vai: 'ld003-thu', x: 1120, h: -0.2}},
  vat: {ban: {C: BanCom, x: 1120, y: Y + 60, truoc: true}},
};
const DAM: Them = lop(() => <DamDong />);
const NGO = {nen: 'ngo-hem', gio: 'ngay' as const, s: 1.1};
const DAN_NGO: DanCanh = {...NGO, y: Y - 60, nguoi: {me: {vai: 'ld003-me', x: 760, h: 1}, thu: {vai: 'ld003-thu', x: 1080, h: 1}}};
const VO_OM = 'dv-nong-dan-vo';

// @@canh 29
export const NHIP29: Nhip[] = [
  dungNoi({neo: 'Trưa hôm ấy, tôi đang', ten: 'đang dọn bát đũa thì ngoài ngõ có tiếng hét', tam: [860, 640], phong: [1.08, 1.16], rung: [2.6], doiMat: false, nguoi: {thu: {liec: [[0, 0], [2.6, -1]], nhinY: [[0, 0.8], [2.6, 0]], bieu: [[0, 'thuong'], [2.6, 'lo']], giat: [2.6]}, me: {liec: [[0, -0.4], [2.7, 0.9]], nhinY: [[0, 0.6], [2.7, 0]], bieu: [[0, 'thuong'], [2.7, 'lo']], giat: [2.7]}}}),
  doiDan(dungNoi({neo: 'Rồi tiếng chân chạy', ten: 'tiếng chân chạy rầm rập, gọi nhau thất thanh', tam: [960, 620], phong: [1.0, 1.06], cang: true, nguoi: {a: {di: {x: 1500, tu: 0, den: 2.2, chay: true}, bieu: 'lo', nhin: 1}, b: {di: {x: 1100, tu: 0, den: 2.2, chay: true}, bieu: 'lo', nhin: 1, noi: [['Rồi tiếng chân chạy', 0.5, 0]]}}}), {...NGO, y: Y - 40, nguoi: {a: {vai: 'dv-dan-lang-nam', x: 600, h: 1}, b: {vai: 'dv-dan-lang-nu', x: 200, h: 1}}}),
  dungNoi({neo: 'Mẹ bỏ dở nồi canh', ten: 'mẹ bỏ dở nồi canh chạy ra, tôi bám theo', tam: [760, 620], phong: [1.1, 1.14], doiMat: false, nguoi: {me: {di: {x: 20, tu: 0.1, den: 1.5, chay: true, ra: true}, nhin: -1, bieu: 'lo'}, thu: {di: {x: 480, tu: 0.7, den: 2.6, chay: true}, nhin: -1, bieu: 'lo'}}}),
  canVat({neo: 'Người ta nói bà bán rau', ten: 'bà vào nhà vệ sinh lúc mười hai giờ, rồi không thấy ra', ...NET, phong: [1.0, 1.12], vat: [{loai: 'node', node: <CuaHe mo={0} />}]}),
  canVat({neo: 'Lúc phá được cửa', ten: 'cửa hé, đôi dép ngoài cửa, nước loang ra', ...NET, phong: [1.12, 1.3], tam: [960, 620], vat: [{loai: 'node', node: <CuaHe mo={0.3} />}]}),
  canVat({neo: 'Chỗ nước ấy nông lắm', ten: 'nước nông chưa ngập một bàn tay, mặt nước phẳng dần', ...NET, phong: [1.0, 1.15], vat: [{loai: 'node', node: <MatNuoc phang={110} nen="#dfe8e3" duc />}]}),
  doiDan(canMat({neo: 'Vậy mà bà không ngẩng', ten: 'vậy mà bà không ngẩng lên', ai: THU, phong: [1.7, 1.8], nguoi: {thu: {nhin: 0.2, nhinY: 0.4, bieu: 'lo'}}}), DAN_NGO),
  doiDan(dungNoi({neo: 'Chưa ai kịp hoàn hồn', ten: 'vợ chú xe ôm chạy tới, chân đất, vừa chạy vừa khóc', tam: [960, 600], phong: [1.08, 1.16], cang: true, nguoi: {vo: {di: {x: 960, tu: 0.6, den: 3.8, chay: true}, bieu: 'khoc', nhin: -1}}, them: [DAM]}), {...NGO, y: Y - 60, nguoi: {vo: {vai: VO_OM, x: 1560, h: -1}}}),
  doiDan(canMat({neo: 'Chú cũng đi rồi', ten: 'chú cũng đi rồi', ai: 'vo', phong: [1.8, 1.9], nguoi: {vo: {bieu: 'khoc', nhin: 0, noi: ['Chú cũng đi rồi']}}}), {...NGO, y: Y - 60, nguoi: {vo: {vai: VO_OM, x: 960, h: 0}}}),
  canVat({neo: 'Cũng trong nhà vệ sinh', ten: 'cũng trong nhà vệ sinh, y như thế', ...NET, phong: [1.1, 1.25], tam: [960, 620], vat: [{loai: 'node', node: <CuaHe mo={0.24} mau="#8a6a4a" tuong="#d8cdb4" dep="#2f2c33" />}]}),
  doiDan(dungNoi({neo: 'Đám đông trong ngõ', ten: 'đám đông đang xôn xao bỗng lặng hẳn', tam: [960, 580], phong: [1.0, 1.06], doiMat: false, nguoi: {me: {nhin: 0.6, bieu: 'lo'}, thu: {nhin: -0.8, bieu: 'lo'}}, them: [DAM]}), DAN_NGO),
  doiDan(dungNoi({neo: 'Có người lẩm bẩm', ten: 'người niệm Phật, người kéo con vào nhà đóng sập cửa', tam: [900, 620], phong: [1.15, 1.2], rung: [2.9], doiMat: false, nguoi: {cu: {nhin: 0, bieu: 'nham', tayT: 46, tayP: 46, noi: [['Có người lẩm bẩm', 0, 0]]}, m: {di: {x: 1600, tu: 1.2, den: 3.0}, nhin: 1, bieu: 'lo'}}}), {...NGO, y: Y - 40, s: 1.15, nguoi: {cu: {vai: 'dv-ba-cu', x: 700, h: 0}, m: {vai: 'dv-dan-lang-nu', x: 1150, h: 1}}}),
];
export const Canh29: React.FC = () => <CanhNhip dan={DAN29} nhip={NHIP29} />;

// ======================================================================== cảnh 30: cuộc gọi từ cửa hàng vải, vừa tròn một ngày một đêm
const DAN30: DanCanh = {
  nen: 'ld003-gian-ngoai-13', gio: 'ngay', y: Y, s: 1.2,
  nguoi: {me: {vai: 'ld003-me', x: 740, h: 0.4, cam: {P: <DtCam />}}, thu: {vai: 'ld003-thu', x: 1130, h: -1}},
  vat: {thang: THANG, lich: LICH_6(20)},
};

// @@canh 30
export const NHIP30: Nhip[] = [
  dungNoi({neo: 'Một lát sau, cửa hàng', ten: 'cửa hàng vải gọi điện, tôi đứng sát bên nghe được', tam: [ME, THU], phong: [1.15, 1.28], doiMat: false, nguoi: {me: {tayP: 112, nhin: 0, bieu: 'lo'}, thu: {nhin: -1, bieu: 'lo'}}}),
  canVat({neo: 'Anh giao hàng đang rửa', ten: 'chậu nước rửa mặt, mặt nước phẳng dần', ...NET, phong: [1.0, 1.12], vat: [{loai: 'node', node: <MatNuoc phang={80} nen="#b9a78c" />}]}),
  canMat({neo: 'Anh giao hàng đang rửa', lech: 2.5, ten: 'mẹ buông thõng tay', ai: ME, phong: [1.75, 1.9], nguoi: {me: {nhin: 0, nhinY: 0.3, bieu: [[0, 'lo'], [1.0, 'haHoc']], tayP: [[0, 112], [1.1, 112], [1.5, 8]]}}}),
  canVat({neo: 'Cái điện thoại rơi', ten: 'điện thoại rơi xuống nền gạch, bung nắp lưng', ...NET, phong: [1.0, 1.06], rung: [0.4], vat: [{loai: 'node', node: <DtRoi roi={12} />}]}),
  canMat({neo: 'Tôi quay đầu nhìn lên', ten: 'ngước nhìn đồng hồ treo tường', ai: THU, phong: [1.8, 1.95], nguoi: {thu: {liec: [[0, -0.8], [0.5, 0.5]], nhinY: [[0, 0], [0.6, -0.9]], bieu: 'lo'}}}),
  canVat({neo: 'Kim đã chỉ gần một giờ', ten: 'gần một giờ, nhưng bà vào nhà vệ sinh lúc mười hai giờ trưa', ...NET, phong: [1.0, 1.1], vat: [{loai: 'node', node: <DongHoCan gio={[[0, 12.92], [1.6, 12.92], [3.4, 12]]} />}]}),
  canVat({neo: 'Trong đầu tôi, ba tiếng', ten: 'ba tiếng bát đặt xuống quầy lại vang lên', ...NET, phong: [1.0, 1.1], vat: [{loai: 'node', node: <div style={{position: 'absolute', inset: 0, filter: 'saturate(0.5) brightness(0.8)'}}><BaBat moc={[16, 39, 62]} /></div>}]}),
  canVat({neo: 'Cũng đúng mười hai giờ', ten: 'mười hai giờ trưa hôm qua, vừa tròn một ngày một đêm', ...NET, phong: [1.0, 1.3], chuyen: {ra: 'den', dai: 0.8}, vat: [{loai: 'node', node: <DongHoCan gio={[[0, 12], [0.5, 12], [3.0, 36]]} />}]}),
];
export const Canh30: React.FC = () => <CanhNhip dan={DAN30} nhip={NHIP30} mo={[false, true]} />;
