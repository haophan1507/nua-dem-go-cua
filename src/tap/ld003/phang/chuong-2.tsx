// Chương 2 ld003 (Tay trái), cảnh 8–14. Quy ước nhịp như chuong-1.tsx; dàn quán phở ở chung.tsx.
import React from 'react';
import {CanhNhip, type DanCanh, type Nhip, type Them} from '../../../hoat-hinh/phang/nhip';
import {canMat, canVat, dungNoi, hoiUc} from '../../../hoat-hinh/phang/khuon';
import {NguoiPhang} from '../../../hoat-hinh/phang/NguoiPhang';
import {Bo, DAN_LOAN, KHOI_LA, MUI} from './chuong-1';
import {AO_LOAN, AO_ME, AO_THU, CanNamCua, DA_LOAN, DA_ME, DA_THU, GheTua, HoiNuoc, QuanPhoDoChoi, TuiVay} from './do-ld003';
import {BanCom, BepTroi, CanMiengCuoi, ChiaDoi, DauBep, GapDau, GiaVi, KhachAn, MuoiGo, TayDatBat} from './do-quan';
import {chu, CUOI, DAI, DAI_AN, doiDan, GHE, lop, quanA, quanB, THANG2, Y} from './chung';
import {GHE_A} from './nen-quan';

const THU = 'thu', ME = 'me', KHAI = 'khai', LOAN = 'loan', K1 = 'k1';
const VANG: Them = {loai: 'den', x: 700, y: 520, r: 900, mau: 'rgba(255,200,90,0.9)', muc: 0.35, seed: 'vang'};
const HOI_QUAY = lop(() => <HoiNuoc x={500} y={500} cao={440} day={0.5} s={1.1} />);

// ======================================================================== cảnh 8: lần theo mùi phở ra cuối nhà
const DAN8: DanCanh = {
  ...CUOI, nen: 'ld003-cuoi-nha-mo', y: Y, s: 1.2,
  nguoi: {thu: {vai: 'ld003-thu', x: 1470, y: 826, tu: 'ghe', h: -1, bieu: 'khoc'}},
  vat: {thang: THANG2},
};
const DAN_BEP_NGAY: DanCanh = {
  nen: 'ld003-bep', gio: 'ngay', y: Y, s: 1.2,
  nguoi: {khai: {vai: 'ld003-khai', x: 560, y: GHE, tu: 'ghe', h: 1}, me: {vai: 'ld003-me', x: 960, y: GHE, tu: 'ghe', h: 0}, thu: {vai: 'ld003-thu', x: 1360, y: GHE - 40, tu: 'ghe', h: -1}},
  vat: {g1: {C: GheTua, x: 560, y: Y}, g2: {C: GheTua, x: 960, y: Y}, g3: {C: GheTua, x: 1360, y: Y}, ban: {C: BanCom, x: 960, y: Y + 60, truoc: true}},
};

// @@canh 8
export const NHIP8: Nhip[] = [
  dungNoi({neo: 'Mùi ấy tràn ra', ten: 'mùi phở tràn ra như nước vỡ bờ', tam: [1060, 620], phong: [1.0, 1.08], chuyen: {vao: 'den', dai: 0.7},
    nguoi: {thu: {nhin: -1, bieu: 'khoc', tayP: 20}}, them: [...MUI(0.1), {loai: 'mui', tu: 0.5, x0: 720, y0: 700, x1: 1560, y1: 720, mau: 'rgba(255,236,190,0.8)', day: 12, so: 3, mo: 0.8}]}),
  canVat({neo: 'Mùi hồi, mùi quế', ten: 'hồi, quế, gừng nướng, xương ninh', phong: [1.0, 1.06], locNen: 'brightness(1)', vat: [{loai: 'node', node: <GiaVi />}]}),
  canMat({neo: 'Nước mắt còn đọng', ten: 'nước mắt còn đọng, bụng đã kêu', ai: THU, phong: [2.0, 2.12],
    nguoi: {thu: {bieu: [[0, 'khoc'], [1.1, 'thuong']], nhin: -0.8, giat: [1.8]}}, them: [chu('ọt ọt...', 1.5, 2.7, 1430, 800, 78, 6)]}),
  doiDan(dungNoi({neo: 'Nhà tôi chưa bao giờ', ten: 'bữa nào cũng rau luộc với đậu rán', tam: [960, 700], phong: [1.12, 1.2], doiMat: false,
    nguoi: {me: {nhinY: 0.7, bieu: 'met'}, khai: {nhin: 0.4, nhinY: 0.7}, thu: {nhin: -0.4, nhinY: 0.8, bieu: 'buon'}}}), DAN_BEP_NGAY),
  dungNoi({neo: 'Tôi đứng dậy khỏi', ten: 'lần theo mùi ra cuối nhà, chân trần trên gạch hoa', theo: THU, phong: [1.2, 1.3],
    doi: {thu: {x: 1330, y: Y, tu: 'dung'}}, nguoi: {thu: {di: {x: 960, tu: 0.2, den: 4.4}, bieu: 'thuong', nhin: -1}}, them: MUI(0, 0.6)}),
  dungNoi({neo: 'Cánh cửa kho vẫn', ten: 'cửa kho vẫn mở toang, chị Loan không còn ở đó', an: [THU], tam: [680, 560], phong: [1.35, 1.6], them: MUI(0, 0.6)}),
  canMat({neo: 'Tôi đứng sững ở ngưỡng', ten: 'đứng sững ở ngưỡng cửa', ai: THU, phong: [2.0, 2.2], cang: true,
    nguoi: {thu: {bieu: [[0, 'thuong'], [0.3, 'kinhHai']], nhin: -0.8, giat: [0.3], tayT: 60}}, them: [VANG]}),
];
export const Canh8: React.FC = () => <CanhNhip dan={DAN8} nhip={NHIP8} mo={[true, false]} />;

// ======================================================================== cảnh 9: quán phở sau cánh cửa
const DAN9 = quanA({thu: true, bep: null}); // người đứng bếp chỉ hiện từ cảnh 10, đúng lúc lời kể nhắc tới

// @@canh 9
export const NHIP9: Nhip[] = [
  doiDan(dungNoi({neo: 'Sau cánh cửa không có', ten: 'không có tường gạch, ván kệ, đồ cũ phủ bụi', an: [THU], tam: [960, 500], phong: [1.0, 1.2], chuyen: {ra: 'loe', dai: 1.2}}), {nen: 'ld003-kho', gio: 'ngay', nguoi: {}}),
  dungNoi({neo: 'Sau cánh cửa là cái quán', ten: 'quán phở to bằng thật', tam: [1000, 560], phong: [1.0, 1.08], chuyen: {vao: 'loe', dai: 1.0}, them: [HOI_QUAY]}),
  dungNoi({neo: 'Nó to bằng một cái quán', ten: 'quán dài gấp đôi gian nhà ngoài', tam: [420, 600], tam1: [1420, 600], phong: [1.5, 1.5], an: [THU], them: [HOI_QUAY]}),
  dungNoi({neo: 'Tôi nhận ra nó ngay', ten: 'góc trên bên trái lệch một mảnh', tam: [900, 500], tam1: [260, 220], phong: [1.1, 2.0], an: [THU]}),
  dungNoi({neo: 'Tấm biển đỏ', ten: 'tấm biển đỏ treo trên quầy', tam: [1210, 260], phong: [1.9, 2.0], an: [THU]}),
  dungNoi({neo: 'Năm cái ghế đẩu', ten: 'năm ghế đẩu, ghế cuối kênh một chân', tam: [420, 900], tam1: [1560, 900], phong: [1.7, 2.0], an: [THU]}),
  dungNoi({neo: 'Một bóng đèn tròn', ten: 'bóng đèn tròn vàng đục', tam: [820, 220], phong: [2.0, 2.2], an: [THU], them: [{loai: 'den', x: 820, y: 160, r: 520, mau: 'rgba(255,190,70,0.95)', muc: 0.6, seed: 'bong-tron'}]}),
  dungNoi({neo: 'Trên quầy, nồi nước', ten: 'nồi nước dùng to bằng cái thúng', tam: [520, 580], phong: [2.0, 2.15], an: [THU], them: [HOI_QUAY]}),
  dungNoi({neo: 'Hơi nước bốc lên', ten: 'hơi nước quẩn quanh chồng bát, bó hành', tam: [1180, 580], tam1: [1330, 580], phong: [1.8, 1.9], an: [THU], them: [lop(() => <HoiNuoc x={1080} y={680} cao={420} day={0.45} s={1.3} />)]}),
  dungNoi({neo: 'Trên cái kệ nhỏ', ten: 'đài bán dẫn vỏ xanh rè rè bài hát cũ', tam: [1640, 420], phong: [1.9, 2.1], an: [THU]}),
];
export const Canh9: React.FC = () => <CanhNhip dan={DAN9} nhip={NHIP9} />;

// ======================================================================== cảnh 10: người đứng bếp không nhớ nổi mặt
const DAN10 = quanA({thu: true});
const DAN_NHIN: DanCanh = {...DAN8, nguoi: {thu: {vai: 'ld003-thu', x: 960, h: -0.6}}};

// @@canh 10
export const NHIP10: Nhip[] = [
  dungNoi({neo: 'Sau quầy có người', ten: 'sau quầy có người đứng bếp', tam: [840, 560], phong: [1.3, 1.7], an: [THU], them: [HOI_QUAY]}),
  doiDan(canMat({neo: 'Tôi chắc chắn mình đã', ten: 'mắt dừng lại ở đó', ai: THU, phong: [2.0, 2.3], nguoi: {thu: {bieu: 'lo', nhin: -0.1, nhinY: -0.3}}, them: [VANG]}), DAN_NHIN),
  doiDan(dungNoi({neo: 'Nhưng chỉ một giây sau', ten: 'cao hay thấp, già hay trẻ, đội mũ hay đầu trần', tam: [800, 500], phong: [1.9, 2.1]}), quanA({bep: <DauBep doi={1} />})),
  doiDan(dungNoi({neo: 'Cái hình ảnh ấy trôi', ten: 'hình ảnh trôi tuột như nước qua kẽ tay', tam: [800, 520], phong: [2.1, 2.1]}), quanA({bep: <BepTroi />})),
  dungNoi({neo: 'Tôi chỉ biết là có', ten: 'quán thì phải có người đứng bếp', tam: [1000, 580], phong: [1.0, 1.1], them: [HOI_QUAY]}),
];
export const Canh10: React.FC = () => <CanhNhip dan={DAN10} nhip={NHIP10} />;

// ======================================================================== cảnh 11: chị Loan ăn phở
const TUI_DAT = {C: TuiVay, x: GHE_A[0] - 110, y: Y - 148};
const DAN11 = quanB({khach: ['ld003-loan'], thu: true});
const LOAN_AN = {x: 1420, da: DA_LOAN, tay: AO_LOAN};
const DAN_RA: DanCanh = {
  ...CUOI, nen: 'ld003-cuoi-nha-mo', y: Y, s: 1.2,
  nguoi: {loan: {vai: 'ld003-loan', x: 690, h: 1, bieu: 'dai', cam: {P: <TuiVay />}}, thu: {vai: 'ld003-thu', x: 1280, h: -1, bieu: 'lo'}}, vat: {thang: THANG2},
};

// @@canh 11
export const NHIP11: Nhip[] = [
  doiDan(dungNoi({neo: 'Chị Loan ngồi ở cái', ten: 'chị Loan ngồi ghế đầu, túi váy dưới chân', tam: [480, 700], phong: [1.25, 1.45], doiMat: false, them: [HOI_QUAY]}), quanA({khach: ['ld003-loan'], vat: {tui: TUI_DAT}})),
  dungNoi({neo: 'Chị Loan ngồi ở cái', lech: 4.0, ten: 'ngồi thẳng lưng như học sinh chờ cô giáo', tam: [1400, 620], phong: [1.2, 1.3], doiMat: false, nguoi: {k1: DAI, thu: {nhin: -0.6, bieu: 'lo'}}}),
  canMat({neo: 'Mắt chị mở to', ten: 'mắt mở to mà dại, không chớp', ai: K1, phong: [2.0, 2.4], nguoi: {k1: DAI}}),
  hoiUc({kieu: 'khung', neo: 'Tôi đã thấy ánh mắt', ten: 'bà cụ hàng xóm mắc bệnh lẫn', nenKy: 'ngo-hem', tam: [960, 640], phong: [1.1, 1.25],
    canh: <><div style={{position: 'absolute', left: 960, top: Y}}><svg width={1} height={1} style={{overflow: 'visible', position: 'absolute'}}><GheTua /></svg></div><NguoiPhang x={960} y={GHE} s={1.2} vai="dv-ba-cu" tu="ghe" seed="ba-lan" bieu={[[0, 'dai']]} /></>}),
  dungNoi({neo: 'Chị Loan ơi, tôi gọi', ten: 'gọi khẽ, chị không quay lại', tam: [1560, 600], phong: [1.5, 1.56], doiMat: false, nguoi: {k1: DAI, thu: {nhin: -0.9, bieu: 'lo', noi: [['Chị Loan ơi, tôi gọi', 0, -0.4]]}}}),
  dungNoi({neo: 'Một bát phở được đặt', ten: 'bát phở được đặt xuống, cạch một tiếng', tam: [1420, 720], phong: [1.3, 1.45], doiMat: false, nguoi: {k1: DAI, thu: {nhin: -0.7, bieu: [[0, 'lo'], [1.9, 'hoangSo']], giat: [1.9]}},
    them: [lop(() => <TayDatBat x={1420} dat={56} rut={84} />), chu('cạch', 1.85, 3.2, 1130, 880, 86, -6)]}),
  canVat({neo: 'Bát phở bốc khói', ten: 'bánh phở trắng, thịt bò hồng, hành lá', phong: [1.0, 1.14], tam: [960, 620], locNen: 'brightness(1)', vat: [{loai: 'node', node: <CanMiengCuoi day={[[0, 1]]} khoi dua={false} />}]}),
  dungNoi({neo: 'Chị Loan cầm đũa', ten: 'ăn chậm rãi từng gắp một', tam: [1440, 650], phong: [1.3, 1.36], doiMat: false, nguoi: {k1: {...DAI_AN, nhinY: 0.5}, thu: {nhin: -0.7, bieu: 'lo'}},
    them: [lop(() => <KhachAn ds={[{...LOAN_AN, nhip: 56, day: [[0, 1], [120, 0.8]]}]} />)]}),
  dungNoi({neo: 'Rồi chị ăn nhanh dần', ten: 'ăn nhanh như nhịn đói mấy ngày', tam: [1420, 650], phong: [1.5, 1.9], cang: true, an: [THU], doiMat: false, nguoi: {k1: {...DAI_AN, run: true}},
    them: [lop(() => <KhachAn ds={[{...LOAN_AN, nhip: 13, day: [[0, 0.8], [130, 0.25]]}]} />)]}),
  doiDan(canMat({neo: 'Tôi không dám bước vào', ten: 'không dám bước vào, không có đồng nào', ai: THU, phong: [1.9, 2.05], nguoi: {thu: {bieu: 'lo', nhin: -0.5, nhinY: 0.2, ngui: [[3.0, 6]]}}, them: [VANG, chu('ực...', 4.6, 6.0, 1400, 820, 80, 5)]}), DAN_NHIN),
  dungNoi({neo: 'Không biết bao lâu sau', ten: 'đặt đũa, đứng dậy, cầm túi váy quay ra', tam: [1380, 560], phong: [1.12, 1.18], an: [THU], doiMat: false,
    doi: {k1: {tu: 'dung', y: Y - 70, cam: {P: <TuiVay />}}}, nguoi: {k1: {...DAI, di: {x: 1700, tu: 1.8, den: 4.4}, tayP: 46, nhin: 0.4}}}),
  doiDan(dungNoi({neo: 'Tôi lùi sát vào tường', ten: 'chị đi ngang qua sát bên', tam: [1000, 620], phong: [1.12, 1.25], nguoi: {loan: {...DAI, di: {x: 1000, tu: 1.0, den: 4.6}, tayP: 14}, thu: {di: {x: 1390, tu: 0, den: 0.6}, nhin: -1, bieu: 'lo', ngui: [[3.2, 5]]}}}), DAN_RA),
  doiDan(canMat({neo: 'Chị bước qua ngưỡng cửa', ten: 'chớp mắt mấy cái như vừa tỉnh ngủ', ai: LOAN, phong: [2.0, 2.1],
    nguoi: {loan: {bieu: [[0, 'dai'], [1.0, 'nham'], [1.25, 'thuong'], [1.5, 'nham'], [1.75, 'thuong'], [2.0, 'nham'], [2.25, 'thuong']], nhin: 0, liec: [[2.3, 0], [2.6, -0.9], [3.1, -0.9], [3.4, 0.9]]}}}), DAN_RA),
  doiDan(dungNoi({neo: 'Ơ, nhà vệ sinh đâu', ten: 'ơ, nhà vệ sinh đâu em nhỉ', tam: [LOAN, THU], phong: [1.25, 1.3], nguoi: {loan: {bieu: 'thuong', nhin: 1, tayP: 14, noi: [['Ơ, nhà vệ sinh đâu', 0, -0.9]]}, thu: {nhin: -1, bieu: 'lo'}}}), {...DAN_RA, nen: CUOI.nen, nguoi: {loan: {...DAN_RA.nguoi.loan, x: 760, bieu: 'thuong'}, thu: DAN_RA.nguoi.thu}}),
  doiDan(dungNoi({neo: 'Tôi chỉ tay sang cánh', ten: 'ngón tay run chỉ lệch cả đi', tam: [1120, 600], phong: [1.3, 1.36], nguoi: {loan: {bieu: 'thuong', nhin: 1, tayP: 14}, thu: {nhin: -1, bieu: 'lo', tayT: [[0, 20], [0.5, 96]], run: true}}}), {...DAN_RA, nen: CUOI.nen, nguoi: {loan: {...DAN_RA.nguoi.loan, x: 690, bieu: 'thuong'}, thu: DAN_RA.nguoi.thu}}),
  doiDan(dungNoi({neo: 'Chị cảm ơn, rồi vào', ten: 'chị vào nhà vệ sinh đóng cửa lại', tam: [1080, 600], phong: [1.12, 1.2], nguoi: {loan: {di: {x: 944, tu: 0.7, den: 2.3, ra: true}, nhin: 0, tayP: 14}, thu: {nhin: -1, bieu: 'lo'}}}), {...DAN_RA, nen: CUOI.nen, nguoi: {loan: {...DAN_RA.nguoi.loan, lung: true, x: 740, y: Y - 70, s: 1.12}, thu: DAN_RA.nguoi.thu}}),
  doiDan(dungNoi({neo: 'Lúc chị đi ra gian', ten: 'sao lâu thế em', tam: [LOAN, ME], phong: [1.16, 1.22], nguoi: {loan: {nhin: 1, tayP: 14}, me: {nhin: -0.6, nhinY: 0.3, tayP: 48, tayT: 40, noi: [['Lúc chị đi ra gian', 1.2, 0]]}}, them: [KHOI_LA]}), DAN_LOAN),
  doiDan(canMat({neo: 'Chị Loan cười, bảo', ten: 'dạ, chắc em đau bụng tí ạ', ai: LOAN, phong: [1.9, 2.0], nguoi: {loan: {bieu: 'cuoiGuong', nhin: 0.7, noi: [['Chị Loan cười, bảo', 0.7, 0]]}}}), DAN_LOAN),
  doiDan(dungNoi({neo: 'Rồi chị trả tiền', ten: 'chị dắt xe ra ngõ, mẹ vẫn cúi xuống bàn là', tam: [620, 620], phong: [1.12, 1.18], nguoi: {loan: {di: {x: 40, tu: 0.5, den: 2.6, ra: true}, nhin: -1, tayP: 14}, me: {nhin: 0, nhinY: 0.9, tayP: 48, tayT: 40}}, them: [KHOI_LA]}), DAN_LOAN),
  doiDan(dungNoi({neo: 'Từ gian ngoài ra đến', ten: 'cầu thang chắn ngang, mẹ không nhìn thấy gì', tam: [760, 640], tam1: [1500, 560], phong: [1.3, 1.3], nguoi: {me: {nhin: 0, nhinY: 0.9, tayP: 48, tayT: 40}}, them: [KHOI_LA]}), {...DAN_LOAN, nguoi: {me: DAN_LOAN.nguoi.me}}),
];
export const Canh11: React.FC = () => <CanhNhip dan={DAN11} nhip={NHIP11} />;

// ======================================================================== cảnh 12: luật cánh cửa, tay trái ra quán, tay phải ra kho
const DAN12: DanCanh = {
  ...CUOI, y: Y, s: 1.2,
  nguoi: {thu: {vai: 'ld003-thu', x: 880, h: -1}}, vat: {thang: THANG2},
};
const NHIN_KHO = {lung: true, x: 800, y: Y - 30} as const;
const CUA = {nen: CUOI.nen, locNen: 'brightness(1)'};
const GAY: Them[] = [{loai: 'mui', tu: 0, x0: 700, y0: 600, x1: 1300, y1: 420, mau: 'rgba(255,236,190,0.7)', day: 9, so: 2, mo: 0.4}];

// @@canh 12
export const NHIP12: Nhip[] = [
  dungNoi({neo: 'Tôi đóng cửa kho lại', ten: 'đóng cửa kho, mùi phở còn lờ mờ', tam: [800, 600], phong: [1.25, 1.35], doi: {thu: NHIN_KHO}, nguoi: {thu: {tayT: [[0, 70], [0.9, 10]]}}, them: GAY}),
  canMat({neo: 'Tôi tự véo vào', ten: 'tự véo tay, đau thật', ai: THU, phong: [1.7, 1.8], dich: [0, 70], doi: {thu: {lung: false, x: 900, y: Y}}, nguoi: {thu: {nhin: 0.5, nhinY: 0.6, bieu: [[0, 'dutKhoat'], [1.4, 'coNen']], giat: [1.4], tayP: 40, tayT: 58}}}),
  canMat({neo: 'Tôi dụi mắt', ten: 'dụi mắt, hít một hơi thật sâu', ai: THU, phong: [1.9, 2.1], nguoi: {thu: {nhin: 0, bieu: [[0, 'nham'], [1.9, 'ngui'], [2.9, 'dutKhoat']], ngui: [[2.0, 3.0]]}}}),
  canVat({neo: 'Tôi thuận tay trái', ten: 'tay trái tự đưa ra trước', ...CUA, phong: [1.0, 1.12], tam: [760, 560], vat: [{loai: 'node', node: <CanNamCua da={DA_THU} mauTay={AO_THU} ngap={26} nam={64} />}], them: [chu('TAY TRÁI', 0.5, 2.7, 1440, 230, 96, 3)]}),
  doiDan(dungNoi({neo: 'Cánh cửa mở ra', ten: 'cửa mở, hơi nước', tam: [960, 600], phong: [1.0, 1.15], chuyen: {vao: 'loe', dai: 0.8}, them: [HOI_QUAY, lop(() => <HoiNuoc x={960} y={1080} cao={800} day={0.6} s={2.4} />)]}), quanA()),
  doiDan(dungNoi({neo: 'Bóng đèn vàng', ten: 'bóng đèn vàng', tam: [820, 220], phong: [2.1, 2.2], them: [{loai: 'den', x: 820, y: 160, r: 520, mau: 'rgba(255,190,70,0.95)', muc: 0.6, seed: 'bong-tron'}]}), quanA()),
  doiDan(dungNoi({neo: 'Năm cái ghế đẩu', ten: 'năm cái ghế đẩu', tam: [960, 900], phong: [1.3, 1.36]}), quanA()),
  doiDan(dungNoi({neo: 'Cái đài vỏ xanh', ten: 'cái đài vẫn đang hát', tam: [1640, 420], phong: [2.0, 2.1]}), quanA()),
  dungNoi({neo: 'Tôi đóng sầm cửa', ten: 'đóng sầm cửa, tim đập thình thịch', tam: [800, 640], phong: [1.4, 1.5], cang: true, rung: [0.15, 0.3], doi: {thu: {x: 760, lung: false, y: Y - 30}}, nguoi: {thu: {nhin: 0, bieu: 'kinhHai', tayT: 40, tayP: 40, run: true}}, them: [chu('SẦM', 0.1, 1.2, 1290, 300, 130, 6), {loai: 'mach', nhip: 18}]}),
  canMat({neo: 'Tôi đứng thở một lúc', ten: 'đứng thở cho tim đập chậm lại', ai: THU, phong: [1.9, 1.96], nguoi: {thu: {nhin: 0, bieu: [[0, 'ngui'], [1.2, 'nheNhom']], ngui: true}}}),
  dungNoi({neo: 'Rồi chẳng hiểu sao', ten: 'giấu tay trái ra sau lưng', tam: [800, 640], phong: [1.45, 1.55], doi: {thu: NHIN_KHO}, nguoi: {thu: {tayT: [[0, 12], [0.8, -34]], tayP: 14}}}),
  canVat({neo: 'Rồi chẳng hiểu sao', lech: 1.9, ten: 'đưa tay phải ra mở cửa', ...CUA, phong: [1.0, 1.12], tam: [900, 560], vat: [{loai: 'node', node: <CanNamCua tay="P" da={DA_THU} mauTay={AO_THU} ngap={16} nam={46} />}], them: [chu('TAY PHẢI', 0.3, 2.1, 1420, 230, 96, 3)]}),
  dungNoi({neo: 'Lần này là bức tường', ten: 'lần này là bức tường gạch', nen: 'ld003-cuoi-nha-kho', tam: [740, 600], phong: [1.3, 1.5], doi: {thu: {x: 930}}, nguoi: {thu: {tayP: 12}}}),
  doiDan(dungNoi({neo: 'Cái quạt hỏng', ten: 'quạt hỏng, báo cũ, hộp đinh rỉ', tam: [1240, 320], tam1: [700, 520], phong: [1.6, 1.6]}), {nen: 'ld003-kho', gio: 'ngay', nguoi: {}}),
  dungNoi({neo: 'Không có hơi nước', ten: 'chỉ là cái kho như nó vẫn là', nen: 'ld003-cuoi-nha-kho', tam: [900, 620], phong: [1.2, 1.3], doi: {thu: {lung: false, x: 1040, y: Y}}, nguoi: {thu: {nhin: -1, bieu: 'nghiNgo'}}}),
  canVat({neo: 'Tôi đóng lại.', ten: 'trái là quán phở, phải là tường gạch, nhanh dần', ...CUA, phong: [1.0, 1.0],
    vat: [{loai: 'node', node: <ChiaDoi moc={[[0, null], ['Tay trái mở: quán phở', 'T'], ['Đóng lại', null], ['Tay phải mở: bức', 'P'], ['Đóng lại#2', null], ['Tay trái: quán phở', 'T']]} />}]}),
  dungNoi({neo: 'Tôi thử đến lần thứ bảy', ten: 'lần thứ bảy, ngồi bệt xuống nền', tam: [900, 720], phong: [1.2, 1.28], doi: {thu: {tu: 'bet', x: 900, y: Y + 10}}, nguoi: {thu: {nhin: -0.4, bieu: 'met', nhinY: 0.2}}, them: [chu('LẦN THỨ BẢY', 0.1, 1.7, 1300, 240, 80, 3)]}),
  canVat({neo: 'Tay trái thì ra quán', ten: 'tay trái ra quán, tay phải ra kho, không lần nào sai', ...CUA, phong: [1.0, 1.04],
    vat: [{loai: 'node', node: <ChiaDoi moc={[[0, null], [0.1, 'T'], [1.3, 'P']]} />}]}),
  canMat({neo: 'Đầu óc tôi trống rỗng', ten: 'đầu óc trống rỗng, một ý nghĩ quay đi quay lại', ai: THU, phong: [1.8, 1.95], nguoi: {thu: {nhin: 0, bieu: 'haHoc'}}}),
  hoiUc({kieu: 'bong', neo: 'Đầu óc tôi trống rỗng', lech: 2.9, ten: 'cái quán của tôi chỉ chuyển nhà xuống đây', quanh: THU, dx: 480, dy: -240, r: 250, tam: [1100, 620], phong: [1.12, 1.2],
    noi: <svg viewBox="-360 -420 720 500" width="100%" height="100%"><rect x={-400} y={-460} width={800} height={600} fill="#f6e3b4" /><g transform="translate(0 20) scale(0.86)"><QuanPhoDoChoi /></g></svg>, nguoi: {thu: {nhin: 0.8, nhinY: -0.6, bieu: [[0, 'thuong'], [2.6, 'vui']]}}}),
];
export const Canh12: React.FC = () => <CanhNhip dan={DAN12} nhip={NHIP12} />;

// ======================================================================== cảnh 13: ba tiếng gõ muôi
const DAN13: DanCanh = {...DAN12, nguoi: {thu: {vai: 'ld003-thu', x: 900, y: Y + 10, tu: 'bet', h: -0.6}}};

// @@canh 13
export const NHIP13: Nhip[] = [
  canMat({neo: 'Tôi không thấy sợ', ten: 'không sợ như lẽ ra phải sợ', ai: THU, phong: [1.8, 1.9], nguoi: {thu: {nhin: -0.5, bieu: 'thuong'}}}),
  hoiUc({kieu: 'khung', neo: 'Sau này nghĩ lại', lech: 1.8, ten: 'ấm và rộn ràng như sáng mùng một Tết', nenKy: 'ngo-hem', tam: [920, 620], phong: [1.12, 1.22], chuyen: {vao: 'loe', dai: 0.8},
    canh: <><Bo x={1090} quay={-0.6} nhinY={0.5} /><NguoiPhang x={770} y={Y} s={1.2} vai={'ld003-thu'} seed="thu-tet" quay={0.6} nhin={1} nhinY={-0.6} bieu={[[0, 'vui']]} tayP={70} /></>, them: [chu('MÙNG MỘT TẾT', 0.6, 3.6, 960, 190, 84, -3), {loai: 'tro', so: 26, mau: 'rgba(255,150,170,0.9)', seed: 'hoa-dao'}]}),
  dungNoi({neo: 'Tôi đứng dậy, đóng', ten: 'đóng cửa kho lần cuối', tam: [800, 620], phong: [1.3, 1.36], doi: {thu: {tu: 'dung', ...NHIN_KHO}}, nguoi: {thu: {tayT: [[0, 20], [0.9, 72]]}}}),
  canVat({neo: 'Đúng lúc tay tôi', ten: 'tay vừa rời khỏi nắm cửa', ...CUA, phong: [1.1, 1.2], tam: [820, 560], vat: [{loai: 'node', node: <CanNamCua da={DA_THU} mauTay={AO_THU} ngap={-30} nam={-5} rut={44} />}]}),
  dungNoi({neo: 'Đúng lúc tay tôi', lech: 3.5, ten: 'ba tiếng gõ từ phía bên kia cửa', an: [THU], tam: [660, 540], phong: [1.5, 2.1], rung: [0.1, 1.15, 2.2], cang: true, them: [chu('keng', 0.1, 1.0, 1210, 330, 100, -6), chu('keng', 1.15, 2.05, 1320, 520, 112, 4), chu('keng', 2.2, 3.3, 1240, 720, 124, -4)]}),
  canVat({neo: 'Là tiếng muôi gõ', ten: 'muôi gõ vào thành nồi, chậm và đều', phong: [1.0, 1.1], locNen: 'brightness(0.4)', vat: [{loai: 'node', node: <MuoiGo nhip={42} />}]}),
  canMat({neo: 'Tôi đứng yên, tóc gáy', ten: 'tóc gáy dựng lên', ai: THU, phong: [2.0, 2.15], doi: {thu: {lung: false, x: 860, y: Y}}, nguoi: {thu: {nhin: -0.9, bieu: 'hoangSo', run: true}}}),
  doiDan(dungNoi({neo: 'Tiếng gõ ấy nghe quen', ten: 'quen như tiếng mưa trên mái tôn nhà mình', tam: [960, 420], phong: [1.0, 1.1]}), {nen: 'pho-tran', gio: 'dem', thoiTiet: 'mua', nguoi: {}}),
  dungNoi({neo: 'Mà tôi nghĩ mãi', ten: 'nghĩ mãi không ra đã nghe ở đâu', tam: [800, 600], phong: [1.2, 1.3], nguoi: {thu: {nhin: -0.8, bieu: 'nghiNgo', nhinY: -0.2}}}),
];
export const Canh13: React.FC = () => <CanhNhip dan={DAN13} nhip={NHIP13} />;

// ======================================================================== cảnh 14: bữa cơm tối, không ai nhớ gì
const DAN14: DanCanh = {...DAN_BEP_NGAY, gio: 'dem'};

// @@canh 14
export const NHIP14: Nhip[] = [
  dungNoi({neo: 'Tối hôm ấy, trong bữa', ten: 'lén hỏi có ngửi thấy mùi gì lạ không', tam: [1000, 640], phong: [1.1, 1.18], doiMat: false, nguoi: {thu: {nhin: -0.8, bieu: 'lo', noi: [['Tối hôm ấy, trong bữa', 1.8, 0]]}, me: {nhin: 0.2, nhinY: 0.8}, khai: {nhin: 0.8, nhinY: 0.4}}}),
  canMat({neo: 'Anh Khải lắc đầu', ten: 'đói quá nên mơ ngủ', ai: KHAI, giu: true, phong: [1.8, 1.88], nguoi: {khai: {bieu: 'nghiNgo', nhin: 0.7, noi: [['Anh Khải lắc đầu', 0.8, 0]]}}}),
  canMat({neo: 'Mẹ cũng lắc đầu', ten: 'mẹ lắc đầu, mắt không nhìn lên', ai: ME, giu: true, phong: [1.8, 1.86], nguoi: {me: {nhin: 0, nhinY: 0.95, bieu: 'buon'}}}),
  canVat({neo: 'Mẹ cũng lắc đầu', lech: 1.1, ten: 'gắp cho tôi một miếng đậu', phong: [1.0, 1.06], locNen: 'brightness(1)', vat: [{loai: 'node', node: <GapDau da={DA_ME} mauTay={AO_ME} />}]}),
  dungNoi({neo: 'Cũng như chị Loan lúc', ten: 'không ai ngửi thấy gì, không ai nhớ gì', tam: [960, 640], phong: [1.0, 1.08], doiMat: false, nguoi: {me: {nhin: 0, nhinY: 0.95, bieu: 'buon'}, khai: {nhin: 0.2, nhinY: 0.7}, thu: {nhin: -0.6, bieu: 'lo', liec: [[0, -0.9], [1.8, -0.3], [2.4, -0.9]]}}}),
  canMat({neo: 'Dường như chỉ có mỗi', ten: 'chỉ mỗi tôi còn nhớ mùi phở ấy', ai: THU, giu: true, phong: [1.8, 2.1], nguoi: {thu: {nhin: 0, bieu: 'buon'}}, chuyen: {ra: 'den', dai: 0.9}}),
];
export const Canh14: React.FC = () => <CanhNhip dan={DAN14} nhip={NHIP14} mo={[false, true]} />;
