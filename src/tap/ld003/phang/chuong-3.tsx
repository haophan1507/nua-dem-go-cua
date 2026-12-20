// Chương 3 ld003 (Miếng cuối), cảnh 15–21. Quy ước nhịp như chuong-1.tsx; dàn quán phở ở chung.tsx.
import React from 'react';
import {CanhNhip, type DanCanh, type Nhip, type Them} from '../../../hoat-hinh/phang/nhip';
import {canMat, canVat, dungNoi, hoiUc} from '../../../hoat-hinh/phang/khuon';
import {DOAN} from '../../../hoat-hinh/phang/vai';
import {DAN_LA, KHOI_LA, MUI} from './chuong-1';
import {CanNamCua, DA_ME, GheTua, HoiNuoc, LichCan, QuanPhoDoChoi, ToLich} from './do-ld003';
import {CanMiengCuoi, ChauRua, ComLe, CuonVai, DauBep, DtCam, KhachAn, KhauAo, MoRau, SoMiKe, VoGach, VongDo} from './do-quan';
import {chu, CUOI, DAI, DAI_AN, doiDan, GHE, GHE_MAY, lichTreo, lop, MAY, quanA, quanB, Svg, THANG, THANG2, Y} from './chung';

const THU = 'thu', ME = 'me', KHAI = 'khai', K1 = 'k1';
const RAU = 'ld003-ba-ban-rau', HANG = 'ld003-giao-hang', OM = 'ld003-xe-om';
export const khachCua = (v: string) => ({da: DOAN[v].da, tay: DOAN[v].ao.mau, ngan: DOAN[v].ao.tayNgan});
const VANG: Them = {loai: 'den', x: 700, y: 520, r: 900, mau: 'rgba(255,200,90,0.9)', muc: 0.35, seed: 'vang'};
const HOI_QUAY = lop(() => <HoiNuoc x={500} y={500} cao={440} day={0.5} s={1.1} />);
const CUOI_DEM = {nen: 'ld003-cuoi-nha', gio: 'dem' as const};
const CUOI_MO = {nen: 'ld003-cuoi-nha-mo', gio: 'ngay' as const};
// Thư đứng ở ngưỡng cửa kho đang mở, nhìn vào quán
const DAN_NGUONG: DanCanh = {...CUOI_MO, y: Y, s: 1.2, nguoi: {thu: {vai: 'ld003-thu', x: 960, h: -0.6}}, vat: {thang: THANG2}};
export const DoChoiBong: React.FC = () => <svg viewBox="-360 -420 720 500" width="100%" height="100%"><rect x={-400} y={-460} width={800} height={600} fill="#f6e3b4" /><g transform="translate(0 20) scale(0.86)"><QuanPhoDoChoi /></g></svg>;

// ======================================================================== cảnh 15: nhờ anh Khải đứng canh, bức tường ngăn
const DAN15: DanCanh = {
  ...CUOI_DEM, y: Y, s: 1.2,
  nguoi: {thu: {vai: 'ld003-thu', x: 1000, h: 1}, khai: {vai: 'ld003-khai', x: 1370, h: -1, cam: {T: 'sachGiaoKhoa'}}}, vat: {thang: THANG2},
};

// @@canh 15
export const NHIP15: Nhip[] = [
  dungNoi({neo: 'Ăn cơm xong, tôi không', ten: 'không dám đi vệ sinh một mình', tam: [1100, 620], phong: [1.12, 1.18], chuyen: {vao: 'den', dai: 0.7}, nguoi: {thu: {bieu: 'lo', nhin: 1, tayP: 64}, khai: {nhin: -0.5, nhinY: 0.6, tayT: 52}}}),
  canMat({neo: 'Tôi nằn nì mãi', ten: 'anh Khải đứng canh, lẩm bẩm công thức hóa', ai: KHAI, phong: [1.7, 1.78], nguoi: {khai: {nhin: -0.4, nhinY: 0.8, tayT: 56, noi: [['Tôi nằn nì mãi', 2.2, 0]]}}, them: [chu('Fe + 2HCl', 2.2, 3.8, 520, 300, 64, -6), chu('NaOH...', 3.5, 5.2, 1440, 250, 64, 5)]}),
  doiDan(dungNoi({neo: 'Tôi vào nhà vệ sinh', ten: 'cắt xuyên tường: mắt dán vào bức tường ngăn', tam: [1000, 600], phong: [1.0, 1.08], nguoi: {thu: {bieu: 'lo', nhin: -1}}}), {nen: 'ld003-cat-tuong', gio: 'ngay', y: Y, s: 1.2, nguoi: {thu: {vai: 'ld003-thu', x: 1420, h: -1}}}),
  doiDan(dungNoi({neo: 'Bên kia bức tường', ten: 'bên kia lặng như tờ', tam: [900, 580], tam1: [460, 560], phong: [1.2, 1.5], nguoi: {thu: {bieu: 'lo', nhin: -1}}}), {nen: 'ld003-cat-tuong', gio: 'ngay', y: Y, s: 1.2, nguoi: {thu: {vai: 'ld003-thu', x: 1420, h: -1}}}),
  dungNoi({neo: 'Anh ơi, anh có thấy', ten: 'anh có thấy cái kho nhà mình bé không', tam: [THU, KHAI], phong: [1.25, 1.3], nguoi: {thu: {bieu: 'thuong', nhin: 1, noi: [['Anh ơi, anh có thấy', 0, -1.2]]}, khai: {nhin: -0.4, nhinY: 0.8, tayT: 56}}}),
  canMat({neo: 'Bé thì sao', ten: 'mắt không rời quyển sách', ai: KHAI, phong: [1.9, 1.96], nguoi: {khai: {bieu: 'nghiNgo', nhin: -0.2, nhinY: 0.9, tayT: 60, noi: [['Bé thì sao', 0, -2.2]]}}}),
  doiDan(dungNoi({neo: 'Tôi không trả lời được', ten: 'kho bé tí, người lớn chỉ vừa quay người', tam: [960, 560], phong: [1.15, 1.3], nguoi: {thu: {bieu: 'nghiNgo', liec: [[0, -0.9], [1.6, 0.9], [3.0, -0.7]]}}}), {nen: 'ld003-kho', gio: 'ngay', y: Y, s: 1.2, nguoi: {thu: {vai: 'ld003-thu', x: 960, h: 0}}}),
  doiDan(dungNoi({neo: 'Tôi chỉ biết là nó bé', lech: 3.3, ten: 'vậy mà sáng nay là cái quán dài gấp đôi nhà', tam: [560, 590], tam1: [1300, 590], phong: [1.3, 1.3], them: [HOI_QUAY]}), quanA({bep: null})),
];
export const Canh15: React.FC = () => <CanhNhip dan={DAN15} nhip={NHIP15} mo={[true, false]} />;

// ======================================================================== cảnh 16: canh cửa kho
const DAN16: DanCanh = {...CUOI, y: Y, s: 1.2, nguoi: {thu: {vai: 'ld003-thu', x: 1480, h: -1}}, vat: {thang: THANG2}};
const DAN_NGOAI: DanCanh = {
  nen: 'ld003-gian-ngoai', gio: 'ngay', y: Y, s: 1.2,
  nguoi: {me: {vai: 'ld003-me', x: 700, y: GHE, tu: 'ghe', h: 0}, thu: {vai: 'ld003-thu', x: 1300, h: 1}},
  vat: {thang: THANG, lich: lichTreo('THÁNG NĂM', 31, 11), ghe: GHE_MAY, may: MAY},
};
const DAN_DI: DanCanh = {...DAN_NGOAI, nguoi: {me: {vai: 'ld003-me', x: 720, h: -1, cam: {P: 'tuiXach'}}}, vat: {thang: THANG, lich: lichTreo('THÁNG NĂM', 31, 5)}};

// @@canh 16
export const NHIP16: Nhip[] = [
  doiDan(dungNoi({neo: 'Hôm sau mẹ đi lấy', ten: 'mẹ xách túi đi lấy vải xa', tam: [640, 600], phong: [1.08, 1.12], nguoi: {me: {di: {x: 130, tu: 0.1, den: 2.2, ra: true}, tayP: 16, nhin: -1}}}), DAN_DI),
  doiDan(dungNoi({neo: 'Hôm sau mẹ đi lấy', lech: 2.1, ten: 'cửa hàng đóng im ỉm gần một tuần', tam: [760, 580], phong: [1.0, 1.06], them: [chu('GẦN MỘT TUẦN', 0.1, 1.6, 1180, 640, 84, -3)]}), {...DAN_DI, nen: 'ld003-gian-ngoai-dong', nguoi: {}, vat: {thang: THANG, lich: lichTreo('THÁNG NĂM', 31, 11)}}),
  doiDan(dungNoi({neo: 'Đến khi mẹ mở hàng', ten: 'mẹ mở hàng trở lại, tôi bắt đầu canh cửa kho', tam: [1000, 620], phong: [1.12, 1.18], doiMat: false, nguoi: {me: {nhin: 0, nhinY: 0.9, tayT: 45, tayP: 45}, thu: {nhin: 1, bieu: 'thuong', liec: [[0, 1], [1.4, -0.8], [2.2, 1]]}}}), DAN_NGOAI),
  dungNoi({neo: 'Sáng nào đi học về', ten: 'chạy thẳng ra cuối nhà, áp tai vào cửa', tam: [980, 600], phong: [1.15, 1.35], nguoi: {thu: {di: {x: 830, tu: 0, den: 1.7, chay: true}, liec: [[0, -1], [1.9, 0.2]], bieu: [[0, 'thuong'], [2.0, 'nghiNgo']], tayT: [[1.7, 10], [2.0, 70]]}}}),
  dungNoi({neo: 'Chủ nhật thì tôi ngồi', ten: 'giả vờ đọc truyện tranh, mắt liếc hai cánh cửa', tam: [1150, 620], phong: [1.12, 1.22], doi: {thu: {x: 1470, y: 826, tu: 'ghe', cam: {P: 'voOLy'}}}, nguoi: {thu: {tayP: 58, nhinY: 0.5, bieu: 'thuong', liec: [[0, 0.2], [1.8, -1], [3.0, 0.2], [3.7, -1]]}}}),
  canMat({neo: 'Tôi muốn biết cái quán', ten: 'muốn biết quán ấy còn ở đó không', ai: THU, phong: [1.9, 2.05], nguoi: {thu: {tayP: 58, nhin: -0.9, bieu: 'nghiNgo'}}}),
  doiDan(dungNoi({neo: 'Và nó còn ở đó', ten: 'và nó còn ở đó', tam: [960, 560], phong: [1.0, 1.06], chuyen: {vao: 'loe', dai: 0.5}, them: [HOI_QUAY]}), quanA()),
  doiDan(dungNoi({neo: 'Cứ vài ngày, có khi', ten: 'lại có người lạc vào', tam: [840, 600], phong: [1.12, 1.18], nguoi: {khach: {di: {x: 680, tu: 0, den: 2.0}}}, them: MUI(0, 0.5)}), {...CUOI_MO, y: Y, s: 1.2, nguoi: {khach: {vai: 'dv-dan-lang-nu', x: 1100, y: Y - 50, lung: true}}, vat: {thang: THANG2}}),
];
export const Canh16: React.FC = () => <CanhNhip dan={DAN16} nhip={NHIP16} />;

// ======================================================================== cảnh 17: ba người quen, vở gạch bút chì
const DAN17: DanCanh = {
  ...DAN_LA, vat: {...DAN_LA.vat, lich: lichTreo('THÁNG NĂM', 31, 15)},
  nguoi: {
    me: {vai: 'ld003-me', x: 760, h: 0},
    rau: {vai: RAU, x: 330, h: 1, an: true}, hang: {vai: HANG, x: 330, h: 1, an: true}, om: {vai: OM, x: 330, h: 1, an: true},
    thu: {vai: 'ld003-thu', x: 1300, h: -1, an: true},
  },
};
const ME_LA = {tayP: 48, tayT: 40};
const vaoKho = (v: string): DanCanh => ({...CUOI, y: Y, s: 1.2, nguoi: {khach: {vai: v, x: 1240, y: Y - 40, lung: true}}, vat: {thang: THANG2}});

// @@canh 17
export const NHIP17: Nhip[] = [
  dungNoi({neo: 'Nhà tôi vốn không thiếu', ten: 'anh giao hàng mang cuộn vải mới tới', tam: ['hang', ME], phong: [1.12, 1.18], doi: {hang: {an: false, x: 60, cam: {P: <CuonVai />}}}, nguoi: {hang: {di: {x: 330, tu: 0.8, den: 2.6}, tayP: 62, bieu: 'vui'}, me: {...ME_LA, nhin: -0.5}}, them: [KHOI_LA]}),
  dungNoi({neo: 'Bà bán rau đầu ngõ', ten: 'bà bán rau nón lá đưa mớ rau, ngồi tán chuyện', tam: ['rau', ME], phong: [1.15, 1.2], doi: {hang: {an: true}, rau: {an: false, cam: {P: <MoRau />}}}, nguoi: {rau: {tayP: 60, bieu: 'vui', noi: [['Bà bán rau đầu ngõ', 1.2, 0]]}, me: {...ME_LA, nhin: -0.6, bieu: 'vui'}}, them: [KHOI_LA]}),
  dungNoi({neo: 'Chú xe ôm đầu ngõ', ten: 'chú xe ôm lấy đồ hộ khách', tam: ['om', ME], phong: [1.15, 1.2], doi: {rau: {an: true}, om: {an: false, cam: {P: <ComLe />}}}, nguoi: {om: {tayP: 60, bieu: 'thuong', noi: [['Chú xe ôm đầu ngõ', 0.8, -0.8]]}, me: {...ME_LA, nhin: -0.6}}, them: [KHOI_LA]}),
  dungNoi({neo: 'Nhưng cứ gần trưa', ten: 'đang nói chuyện thì hít hít mũi', tam: [520, 600], phong: [1.25, 1.35], doi: {om: {an: true}, rau: {an: false, cam: {P: <MoRau />}}}, nguoi: {rau: {tayP: [[0, 60], [2.2, 14]], bieu: [[0, 'vui'], [1.9, 'thuong'], [2.6, 'nghiNgo']], nhin: 1, ngui: [[2.1, 4]], noi: [['Nhưng cứ gần trưa', 0.5, -4.4]]}, me: {...ME_LA, nhin: -0.4, nhinY: 0.6}}, them: [{loai: 'mui', tu: 1.6, x0: 1500, y0: 700, x1: 480, y1: 620, mau: 'rgba(255,236,190,0.85)', day: 11, so: 3, mo: 0.8}]}),
  doiDan(dungNoi({neo: 'Nhưng cứ gần trưa', lech: 4.0, ten: 'đi thẳng về cuối nhà', tam: [900, 600], phong: [1.12, 1.2], nguoi: {khach: {di: {x: 800, tu: 0, den: 2.2}}}, them: MUI(0, 0.5)}), vaoKho(RAU)),
  canVat({neo: 'Không phải ai cũng', ten: 'cầm đồ tay phải, đưa tay trái ra trước', locNen: 'brightness(1)', phong: [1.0, 1.12], tam: [800, 560], vat: [{loai: 'node', node: <CanNamCua da={khachCua(RAU).da} mauTay={khachCua(RAU).tay} ngap={50} nam={120} />}], them: [chu('TAY TRÁI', 2.6, 5.2, 1440, 230, 96, 3)]}),
  doiDan(dungNoi({neo: 'Hôm ít thì một', ten: 'hôm nhiều thì ba người', tam: [1080, 620], phong: [1.0, 1.06], doiMat: false, nguoi: {k1: DAI, k2: DAI, k3: DAI}}), quanB({khach: ['dv-dan-lang-nu', HANG, OM]})),
  canVat({neo: 'Tôi lấy bút chì', ten: 'sau vở tập viết, mỗi người một gạch', locNen: 'brightness(1)', phong: [1.0, 1.08], vat: [{loai: 'node', node: <VoGach co={4} them={10} buoc={8} />}]}),
  doiDan(canMat({neo: 'Người nào bước vào', ten: 'mắt dại đi, giống chị Loan', ai: K1, phong: [1.8, 2.0], nguoi: {k1: DAI}}), quanB({khach: [RAU]})),
  doiDan(dungNoi({neo: 'Mắt dại đi, ngồi xuống', lech: 1.2, ten: 'ăn hết bát phở đặt trước mặt', tam: [1100, 640], phong: [1.12, 1.2], doiMat: false, giuNguoi: true, nguoi: {k1: DAI_AN, k2: DAI_AN, k3: DAI_AN},
    them: [lop(() => <KhachAn ds={[[1420, RAU], [1100, HANG], [780, OM]].map(([x, v], i) => ({x: x as number, ...khachCua(v as string), nhip: 34 + i * 5, day: [[0, 0.9], [110, 0.2]] as [number, number][]}))} />)]}), quanB({khach: [RAU, HANG, OM]})),
  dungNoi({neo: 'Không ai nhớ gì', ten: 'bà vừa lau khóe miệng vừa phàn nàn no lưng lửng', tam: ['rau', ME], phong: [1.18, 1.26], doi: {rau: {an: false, cam: {P: undefined}}}, nguoi: {rau: {tayP: 20, tayMat: {P: [[0.5, 0], [0.9, 1], [1.4, 0.82], [1.8, 1], [2.3, 1], [2.8, 0]]}, bieu: 'nheNhom', noi: [['Bà bán rau còn', 1.5, -0.2]]}, me: {...ME_LA, nhin: -0.3, nhinY: 0.6}}, them: [KHOI_LA]}),
  canMat({neo: 'Tôi sợ, nhưng phấn khích', ten: 'sợ, nhưng phấn khích còn nhiều hơn', ai: THU, phong: [1.9, 2.0], doi: {rau: {an: true}, thu: {an: false}}, nguoi: {thu: {nhin: -0.3, bieu: [[0, 'lo'], [1.1, 'vui']]}}}),
  doiDan(dungNoi({neo: 'Thử nghĩ mà xem', ten: 'cả thị xã không ai biết', tam: [960, 500], phong: [1.0, 1.1], them: [chu('BÍ MẬT', 2.0, 3.8, 960, 220, 110, -3)]}), {nen: 'pho-tran', gio: 'ngay', nguoi: {}}),
  hoiUc({kieu: 'bong', neo: 'Thử nghĩ mà xem', lech: 3.9, ten: 'bí mật do chính tay mình lắp ra', quanh: THU, dx: -480, dy: -230, r: 240, tam: [1000, 600], phong: [1.15, 1.2], an: [ME], doi: {ban: {an: true}}, noi: <DoChoiBong />, nguoi: {thu: {nhin: -0.7, nhinY: -0.6, bieu: 'vui'}}}),
  doiDan(canMat({neo: 'Tôi không kể với ai', ten: 'nhiều đêm cũng sợ mình bị ảo giác', ai: THU, phong: [1.6, 1.8], nguoi: {thu: {nhin: 0, nhinY: [[0, 0.2], [3, 0.6]], bieu: [[0, 'thuong'], [2.4, 'lo']]}}}), {nen: 'ld003-buong', gio: 'dem', y: Y, s: 1.2, nguoi: {thu: {vai: 'ld003-thu', x: 1000, y: Y + 10, tu: 'bet', h: 0}}}),
];
export const Canh17: React.FC = () => <CanhNhip dan={DAN17} nhip={NHIP17} />;

// ======================================================================== cảnh 18: miếng cuối cùng, bàn tay đỡ bát
const CAN = {locNen: 'brightness(1)'};
const TAY_OM = {da: khachCua(OM).da, mauTay: khachCua(OM).tay};

// @@canh 18
export const NHIP18: Nhip[] = [
  dungNoi({neo: 'Tôi vẫn không dám bước', ten: 'chỉ đứng ở ngưỡng cửa mà nhìn', tam: [880, 600], phong: [1.15, 1.25], nguoi: {thu: {nhin: -1, bieu: 'thuong'}}, them: MUI(0, 0.6)}),
  canMat({neo: 'Nhìn mãi, tôi để ý', ten: 'để ý thấy một chuyện lạ', ai: THU, phong: [1.9, 2.1], nguoi: {thu: {nhin: -0.8, bieu: [[0, 'thuong'], [0.9, 'nghiNgo']]}}, them: [VANG]}),
  doiDan(dungNoi({neo: 'Ai vào quán cũng ăn', ten: 'ăn nhanh như sợ người khác giành mất', tam: [1260, 640], phong: [1.2, 1.4], doiMat: false, giuNguoi: true, nguoi: {k1: DAI_AN, k2: DAI_AN},
    them: [lop(() => <KhachAn ds={[[1420, OM], [1100, 'dv-dan-lang-nu']].map(([x, v], i) => ({x: x as number, ...khachCua(v as string), nhip: 15 + i * 4, day: [[0, 0.8], [110, 0.15]] as [number, number][]}))} />)]}), quanB({khach: [OM, 'dv-dan-lang-nu']})),
  canVat({neo: 'Vậy mà không ai ăn hết', ten: 'luôn sót lại một miếng cuối cùng', ...CAN, phong: [1.0, 1.25], tam: [960, 620], vat: [{loai: 'node', node: <CanMiengCuoi dua={false} />}], them: [chu('MIẾNG CUỐI', 1.5, 4.2, 960, 105, 88, -2)]}),
  dungNoi({neo: 'Lúc đầu tôi nghĩ', ten: 'không phải họ tự để lại', tam: [920, 620], phong: [1.3, 1.45], nguoi: {thu: {nhin: -0.9, bieu: [[0, 'thuong'], [2.0, 'nghiNgo']]}}, them: [VANG]}),
  canVat({neo: 'Cứ đúng lúc đôi đũa', ten: 'đũa sắp gắp miếng cuối thì bát bị nhấc đi', ...CAN, phong: [1.0, 1.06], vat: [{loai: 'node', node: <CanMiengCuoi {...TAY_OM} nhac={54} />}]}),
  canMat({neo: 'Có một hôm, tôi cố', ten: 'mắt mở trừng trừng đến cay xè', ai: THU, phong: [2.0, 2.3], nguoi: {thu: {nhin: -0.1, nhinY: -0.2, bieu: 'lo', run: true}}, them: [VANG]}),
  doiDan(dungNoi({neo: 'Có một hôm, tôi cố', lech: 2.5, ten: 'vẫn không giữ được gì cả', tam: [800, 510], phong: [1.8, 2.0]}), quanA({bep: <DauBep doi={1} />})),
  canVat({neo: 'Chỉ còn lại trong đầu', ten: 'bàn tay to và thô, trên mu có mảng da sáng màu', ...CAN, phong: [1.05, 1.2], tam: [1000, 600], tam1: [1180, 600], vat: [{loai: 'node', node: <CanMiengCuoi dua={false} dat={18} nhac={138} vet />}]}),
  canVat({neo: 'Rồi cái bát được thả', ten: 'bát thả vào chậu nước rửa', ...CAN, phong: [1.0, 1.08], vat: [{loai: 'node', node: <ChauRua />}]}),
];
export const Canh18: React.FC = () => <CanhNhip dan={DAN_NGUONG} nhip={NHIP18} />;

// ======================================================================== cảnh 19: nhà vẫn y như mọi ngày, chiếc sơ mi kẻ ô xanh
const AoTrenMay: React.FC = () => <g transform="rotate(-5) scale(0.72)"><SoMiKe id="smk-may" /></g>;
const DAN19: DanCanh = {
  nen: 'ld003-gian-ngoai-toi', gio: 'dem', y: Y, s: 1.2,
  nguoi: {me: {vai: 'ld003-me', x: 700, y: GHE, tu: 'ghe', h: 1}, thu: {vai: 'ld003-thu', x: 1110, h: -1, an: true}},
  vat: {thang: THANG, lich: lichTreo('THÁNG NĂM', 31, 24), ghe: GHE_MAY, may: MAY},
};
const DAN_GOI: DanCanh = {...DAN19, nen: 'ld003-gian-ngoai', gio: 'ngay', vat: {thang: THANG, lich: lichTreo('THÁNG NĂM', 31, 22)}, nguoi: {me: {vai: 'ld003-me', x: 820, h: 0, lung: true, cam: {P: <DtCam />}}}};
const DEN_MAY: Them = {loai: 'den', x: 820, y: 620, r: 620, mau: 'rgba(255,190,100,0.85)', muc: 0.5, seed: 'den-may'};

// @@canh 19
export const NHIP19: Nhip[] = [
  doiDan(dungNoi({neo: 'Nhà tôi thì vẫn y', ten: 'anh Khải ôm quyển sách luyện thi đến khuya', tam: [640, 620], phong: [1.15, 1.25], nguoi: {khai: {nhin: 0.3, nhinY: 0.8, bieu: 'met', tayT: 56}}}), {nen: 'ld003-buong', gio: 'dem', y: Y, s: 1.2, nguoi: {khai: {vai: 'ld003-khai', x: 560, y: GHE, tu: 'ghe', h: 1, cam: {T: 'sachGiaoKhoa'}}}, vat: {ghe: {C: GheTua, x: 560, y: Y}}}),
  canMat({neo: 'Kỳ thi đại học', ten: 'cả nhà phải nhường cho anh yên tĩnh', ai: ME, phong: [1.75, 1.82], nguoi: {me: {nhin: 0.6, bieu: 'thuong', noi: [['Kỳ thi đại học', 1.3, 0]]}}, them: [DEN_MAY]}),
  doiDan(dungNoi({neo: 'Bố vẫn gọi về', ten: 'mẹ nghe điện thoại, quay lưng lại', tam: [820, 600], phong: [1.15, 1.22], nguoi: {me: {tayP: 112}}}), DAN_GOI),
  doiDan(dungNoi({neo: 'Mẹ nghe máy rồi', ten: 'mẹ nói lại với tôi, lần nào cũng một câu', tam: [ME, THU], phong: [1.2, 1.28], nguoi: {me: {tayP: 20, nhin: 0.5, nhinY: 0.5, bieu: 'cuoiGuong', noi: [['Bố bảo con ngoan', 0, -0.2]]}, thu: {nhin: -1, bieu: [[0, 'vui'], [3.6, 'buon']]}}}), {...DAN_GOI, nguoi: {me: {...DAN_GOI.nguoi.me, lung: false, h: 1}, thu: {vai: 'ld003-thu', x: 1190, h: -1}}}),
  dungNoi({neo: 'Có lần tôi đòi', ten: 'đòi mẹ gọi lại cho bố', tam: [ME, THU], phong: [1.25, 1.3], doi: {thu: {an: false}}, nguoi: {thu: {nhin: -1, bieu: 'buon', noi: ['Có lần tôi đòi']}, me: {nhin: 0.3, nhinY: 0.8, tayT: 45, tayP: 45}}, them: [DEN_MAY]}),
  canMat({neo: 'Mẹ bảo bố ở công trình', ten: 'sóng chập chờn lắm, gọi không được đâu con', ai: ME, phong: [1.8, 1.9], nguoi: {me: {liec: [[0, 0.5], [2.0, -0.6]], nhinY: 0.4, bieu: 'cuoiGuong', noi: ['Mẹ bảo bố ở công trình']}}, them: [DEN_MAY]}),
  dungNoi({neo: 'Mẹ dạo ấy ít nói', ten: 'khâu đi khâu lại chiếc sơ mi kẻ ô xanh', tam: [760, 660], phong: [1.3, 1.5], an: [THU], nguoi: {me: {nhin: 0.1, nhinY: 0.95, bieu: 'buon', tayT: 45, tayP: 45}}, them: [DEN_MAY, lop(() => <Svg><g transform="translate(770 762)"><AoTrenMay /></g></Svg>)]}),
  canVat({neo: 'Khâu xong mẹ lại tháo', ten: 'khâu xong lại tháo chỉ ra, rồi lại khâu', ...CAN, phong: [1.0, 1.06], vat: [{loai: 'node', node: <KhauAo da={DA_ME} mauTay="#6f8288" />}]}),
  dungNoi({neo: 'Tôi hỏi áo của khách', ten: 'áo của khách à mẹ, ừ, khách khó tính', tam: [ME, THU], phong: [1.22, 1.28], doiMat: false, doi: {thu: {x: 1240}}, nguoi: {thu: {nhin: -1, bieu: 'nghiNgo', noi: ['Tôi hỏi áo của khách']}, me: {nhin: 0.1, nhinY: 0.95, bieu: 'buon', tayT: 45, tayP: 45, noi: ['Mẹ bảo ừ, khách']}}, them: [DEN_MAY, lop(() => <Svg><g transform="translate(770 762)"><AoTrenMay /></g></Svg>)]}),
  canMat({neo: 'Tôi cũng có lần hỏi', ten: 'mẹ chỉ lắc đầu, có ngửi thấy gì đâu', ai: ME, phong: [1.8, 1.92], nguoi: {me: {liec: [[0, 0.4], [2.4, -0.4], [3.0, 0.3], [3.6, -0.2]], nhinY: 0.7, bieu: 'buon', noi: ['Mẹ vẫn chỉ lắc đầu']}}, them: [DEN_MAY]}),
];
export const Canh19: React.FC = () => <CanhNhip dan={DAN19} nhip={NHIP19} />;

// ======================================================================== cảnh 20: đêm, mẹ đứng trước cửa kho
const DAN20: DanCanh = {
  ...CUOI_DEM, y: Y, s: 1.2,
  nguoi: {me: {vai: 'ld003-me-dem', x: 700, y: Y - 30, lung: true}, thu: {vai: 'ld003-thu', x: 1500, y: Y - 70, h: -1, an: true, phu: true}},
  vat: {thang: {...THANG2, truoc: true}},
};
const KHUYA: DanCanh = {nen: 'ld003-gian-ngoai-khuya', gio: 'dem', y: Y, s: 1.2, nguoi: {thu: {vai: 'ld003-thu', x: 1360, h: -1}}, vat: {thang: THANG, lich: lichTreo('THÁNG NĂM', 31, 30), ghe: GHE_MAY, may: MAY}};
const KHE_SANG = lop(() => <Svg mo={0.5}><path d="M 250 300 L 262 300 L 1060 1080 H 700 Z" fill="#ffd58a" opacity={0.45} /><path d="M 248 180 H 262 V 860 H 248 Z" fill="#ffe6ae" /></Svg>);

// @@canh 20
export const NHIP20: Nhip[] = [
  doiDan(dungNoi({neo: 'Một đêm cuối tháng Năm', ten: 'khát nước, mò xuống nhà dưới', tam: [1200, 620], phong: [1.12, 1.18], nguoi: {thu: {di: {x: 1180, tu: 0.2, den: 2.6}, bieu: 'met'}}, them: [KHE_SANG]}), KHUYA),
  doiDan(dungNoi({neo: 'Đèn gian ngoài đã tắt', ten: 'chỉ còn ánh đèn đường hắt qua khe cửa sắt', tam: [420, 580], phong: [1.25, 1.4], an: [THU], them: [KHE_SANG]}), KHUYA),
  canMat({neo: 'Tôi đi đến chân cầu thang', ten: 'đứng khựng lại', ai: THU, phong: [1.8, 1.95], doi: {thu: {an: false, x: 1200, y: Y}}, nguoi: {thu: {nhin: -1, bieu: [[0, 'met'], [1.0, 'lo']], giat: [1.0]}}}),
  dungNoi({neo: 'Mẹ đang đứng ở cuối nhà', ten: 'mẹ đứng ngay trước cánh cửa kho', an: [THU], tam: [860, 600], phong: [1.0, 1.1], nguoi: {me: {tayT: 60}}}),
  dungNoi({neo: 'Mẹ mặc bộ đồ ngủ', ten: 'đồ ngủ, tóc xõa, đứng im như tượng', an: [THU], tam: [710, 600], phong: [1.4, 1.6], nguoi: {me: {tayT: 60}}}),
  canVat({neo: 'Mẹ mặc bộ đồ ngủ', lech: 2.1, ten: 'tay trái mẹ đặt lên nắm cửa', locNen: 'brightness(1)', phong: [1.2, 1.3], tam: [820, 560], vat: [{loai: 'node', node: <div style={{position: 'absolute', inset: 0, filter: 'brightness(0.66) saturate(0.85)'}}><CanNamCua da={DA_ME} mauTay="#b9b3a6" ngap={-30} nam={22} /></div>}]}),
  dungNoi({neo: 'Tôi nín thở, núp sau', ten: 'nín thở núp sau thành cầu thang', tam: [1340, 620], phong: [1.4, 1.5], an: [ME], doi: {thu: {x: 1480, y: Y - 90}}, nguoi: {thu: {nhin: -1, bieu: 'hoangSo'}}}),
  dungNoi({neo: 'Mẹ đứng như thế rất', ten: 'đứng rất lâu, chân tôi tê dại', tam: [1040, 600], phong: [1.0, 1.08], nguoi: {thu: {nhin: -1, bieu: 'lo'}, me: {tayT: 60}}}),
  dungNoi({neo: 'Rồi mẹ rụt tay lại', ten: 'mẹ quay người đi ngang qua, không hề nhìn sang', tam: [960, 600], tam1: [1180, 600], phong: [1.15, 1.2], doiMat: false, doi: {me: {lung: false, h: 1, y: Y + 20}}, nguoi: {me: {di: {x: 1250, tu: 0.5, den: 4.3}, bieu: 'buon', nhin: 0.9}, thu: {nhin: -0.8, bieu: 'lo'}}}),
  canMat({neo: 'Tôi không dám hỏi', ten: 'mẹ chưa bao giờ hỏi một câu nào về cái kho', ai: THU, phong: [1.7, 1.85], doi: {thu: {x: 1200, y: Y}}, nguoi: {thu: {nhin: -0.8, bieu: [[0, 'lo'], [1.6, 'nghiNgo']]}}}),
];
export const Canh20: React.FC = () => <CanhNhip dan={DAN20} nhip={NHIP20} />;

// ======================================================================== cảnh 21: vòng tròn đỏ quanh ngày hai mươi
// Tờ lịch tháng Sáu phóng to trên tường gian ngoài, vòng tròn đỏ quanh ngày 20
export const LichVong: React.FC<{gach?: number; s?: number}> = ({gach = 0, s = 1.45}) => (
  <Svg><rect width={1920} height={1080} fill="#d9cfb4" /><path d="M 240 0 q 30 200 -20 420 t 30 400" stroke="#a99d80" strokeWidth={5} fill="none" opacity={0.6} />
    <g transform={`translate(960 560) scale(${s})`}><ToLich gach={gach} thang="THÁNG SÁU" soNgay={30} /><VongDo /></g></Svg>
);
const DAN21: DanCanh = {
  nen: 'ld003-gian-ngoai-toi', gio: 'dem', y: Y, s: 1.2,
  nguoi: {thu: {vai: 'ld003-thu', x: 1010, h: -0.5}}, vat: {thang: THANG, lich: lichTreo('THÁNG NĂM', 31, 29), ghe: GHE_MAY, may: MAY},
};
const toi = (n: React.ReactNode) => <div style={{position: 'absolute', inset: 0, filter: 'brightness(0.86) sepia(0.12)'}}>{n}</div>;

// @@canh 21
export const NHIP21: Nhip[] = [
  dungNoi({neo: 'Từ hôm bố hứa', ten: 'tối nào cũng tới bên tờ lịch', tam: [960, 560], phong: [1.12, 1.2], nguoi: {thu: {nhin: -0.6, nhinY: -0.8, bieu: 'vui', tayT: 110}}}),
  canVat({neo: 'Từ hôm bố hứa', lech: 2.9, ten: 'bút đỏ gạch một ngày', ...CAN, phong: [1.0, 1.1], vat: [{loai: 'node', node: toi(<LichCan thang="THÁNG NĂM" soNgay={31} gach={28} net={1} tu={22} />)}]}),
  canMat({neo: 'Tối hôm sau, tôi cầm', ten: 'cầm bút lên thì dừng tay', ai: THU, phong: [1.75, 1.85], doi: {lich: lichTreo('THÁNG SÁU', 30, 0, true)}, nguoi: {thu: {nhin: -0.5, nhinY: -0.6, bieu: [[0, 'thuong'], [1.6, 'nghiNgo']], giat: [1.6]}}}),
  canVat({neo: 'Trên tờ lịch, cách', ten: 'một vòng tròn đỏ không phải của tôi', ...CAN, phong: [1.0, 1.35], tam: [960, 560], vat: [{loai: 'node', node: toi(<LichVong gach={0} />)}]}),
  canVat({neo: 'Nét bút run run', ten: 'nét bút run run, khoanh đúng ngày hai mươi', ...CAN, phong: [1.9, 2.1], tam: [1330, 640], vat: [{loai: 'node', node: toi(<LichVong gach={0} />)}]}),
  dungNoi({neo: 'Tôi đoán là hạn trả', ten: 'đoán là hạn trả đồ, gạch ngày của mình rồi đi ngủ', tam: [960, 580], phong: [1.18, 1.14], nguoi: {thu: {nhin: -0.5, nhinY: -0.7, bieu: [[0, 'nghiNgo'], [1.6, 'thuong']], tayT: [[0, 20], [1.9, 110], [3.2, 20]]}}}),
  canVat({neo: 'Hồi ấy tôi đâu biết', ten: 'nhớ ngày hai mươi tháng Sáu suốt cả đời', ...CAN, phong: [1.3, 2.3], tam: [1330, 640], chuyen: {ra: 'den', dai: 1.0}, vat: [{loai: 'node', node: toi(<LichVong gach={1} />)}]}),
];
export const Canh21: React.FC = () => <CanhNhip dan={DAN21} nhip={NHIP21} mo={[false, true]} />;
