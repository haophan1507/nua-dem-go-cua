// Chương 1 ld003 (Quà của bố), cảnh 1–7, dựng bằng bộ khuôn nhịp (src/hoat-hinh/phang/nhip.tsx, khuon.tsx).
// Quy ước cho script xem ảnh tĩnh: mỗi nhịp viết dạng `neo: '...', [lech: n,] ten: '...'`, và mỗi cảnh mở bằng dòng đánh dấu `// @@canh N`.
// Luật trái phải: cảnh mở cửa nhìn từ sau lưng, tay trái ở bên trái màn hình, cửa kho bên trái.
import React from 'react';
import type {BieuCam} from '../../../hoat-hinh/phang/bieu-cam';
import {DOAN} from '../../../hoat-hinh/phang/vai';
import {DoCodeC} from '../../../hoat-hinh/phang/do-code';
import {NguoiPhang} from '../../../hoat-hinh/phang/NguoiPhang';
import {TayTronCan} from '../../../hoat-hinh/phang/ban-tay';
import {CauThangGo} from '../../../hoat-hinh/phang/canh/khoi/noi-that-2';
import {XeKhach} from '../../../hoat-hinh/phang/canh/khoi/pho';
import {CanhNhip, type DanCanh, type Nhip, type Them} from '../../../hoat-hinh/phang/nhip';
import {canMat, canVat, dungNoi, hoiUc} from '../../../hoat-hinh/phang/khuon';
import './vai-ld003';
import {
  GheTua, AO_LOAN, BanLaQuanAo, CanNamCua, ChanGheCuoi, ChuDuaThu, DA_LOAN, DoChoiCan, Goi, GoiQua, GoiQuaCan, HoiNuoc, HopDoChoi, LichCan, LichTreo, ManhGiay, ManhTungTrenSan,
  ManhVaHuongDan, NocTu, QuanPhoDoChoi, Svg, TayBoCoVet, TayMeCamGiay, TuiBanhPia, TuiVay, VetSachBui,
} from './do-ld003';
import {LICH_X, LICH_Y, TU_X} from './nen-ld003';

const Y = 1010, GHE = Y - 96; // GHE: mặt ghế, dùng với tu: 'ghe'
const THU = 'thu', ME = 'me', KHAI = 'khai', LOAN = 'loan';
const NGOAI = {nen: 'ld003-gian-ngoai', gio: 'ngay' as const};
const NGOAI_DEM = {nen: 'ld003-gian-ngoai', gio: 'dem' as const};
const CUOI = {nen: 'ld003-cuoi-nha', gio: 'ngay' as const};
const chu = (c: string, tu: number, den: number, x = 960, y = 200, co = 72, xoay = -3): Them => ({loai: 'chu', chu: c, tu, den, x, y, co, xoay});
const DEN_AM: Them = {loai: 'den', x: 820, y: 620, r: 620, mau: 'rgba(255,190,100,0.85)', muc: 0.5, seed: 'den-may'};

const Thang: React.FC = () => <CauThangGo w={560} h={560} n={8} />;
const THANG = {C: Thang, x: 1640, y: Y - 60};
const LICH = {C: () => <LichTreo />, x: LICH_X, y: LICH_Y};
const MAY = {do: 'mayKhauDap', x: 700, y: Y + 36, cao: 285, truoc: true};
const GoiCam: React.FC = () => <g transform="translate(-58 -6) scale(0.42)"><GoiQua /></g>;
const XeDap = DoCodeC('xeDapCu', 640);

// Một nhịp dùng dàn cảnh khác với cảnh chứa nó (cắt sang chỗ khác rồi quay lại). Nhịp này không được có `doi`.
const doiDan = (n: Nhip, d: DanCanh): Nhip => { const C = n.C; return {...n, nguoi: undefined, C: (p) => <C {...p} dan={d} nhip={n} />}; };

// ======================================================================== cảnh 1: gói hàng, hộp đồ chơi, mảnh giấy
const DAN1: DanCanh = {
  ...NGOAI, y: Y, s: 1.2,
  nguoi: {
    thu: {vai: 'ld003-thu', x: 300, h: 1, an: true},
    me: {vai: 'ld003-me', x: 700, y: GHE, tu: 'ghe', h: 1},
    khai: {vai: 'ld003-khai', x: 1760, y: 610, h: -1, an: true, phu: true},
  },
  vat: {thang: THANG, lich: LICH, ghe: {C: () => <GheTua lung={false} />, x: 700, y: Y}, may: MAY},
};

// @@canh 1
export const NHIP1: Nhip[] = [
  canVat({neo: 'Giữa tháng Tư năm tôi', ten: 'tay chú đưa thư chìa gói hàng, xe đạp', nen: 'ngo-hem', locNen: 'brightness(0.95)', phong: [1.0, 1.06], tam: [1000, 600],
    vat: [{loai: 'node', node: <Svg><g transform="translate(430 1120)"><XeDap /></g><ChuDuaThu /></Svg>},
      {loai: 'node', node: <TayTronCan x={735} y={720} s={0.74} xoay={50} da="#d9a77f" mauTay="#4f6b52" tuDuoi seed="dua-thu" />}],
    them: [chu('GIỮA THÁNG TƯ', 0.3, 2.6, 1400, 190, 76)]}),
  canMat({neo: 'Đó là lần đầu tiên', ten: 'lần đầu có bưu kiện ghi tên tôi', ai: THU, phong: [2.0, 2.12], doi: {thu: {an: false, cam: {P: <GoiCam />}}},
    nguoi: {thu: {bieu: 'haHoc', nhin: 0, nhinY: 0.3, tayP: 60, tayT: 8}}}),
  canVat({neo: 'Gói hàng bọc giấy báo', ten: 'giấy báo cũ, dây ni lông đỏ, góc sờn', nen: NGOAI.nen, phong: [1.0, 1.1],
    vat: [{loai: 'node', node: <GoiQuaCan />}]}),
  canVat({neo: 'Dòng địa chỉ bên ngoài', ten: 'dòng địa chỉ chữ nghiêng nghiêng', nen: NGOAI.nen, phong: [1.5, 1.66], tam: [1070, 690],
    vat: [{loai: 'node', node: <GoiQuaCan />}]}),
  dungNoi({neo: 'Tôi ôm gói hàng chạy', ten: 'ôm gói hàng chạy vào nhà', tam: [THU, ME], phong: [1.1, 1.16],
    doi: {thu: {x: 240}}, nguoi: {thu: {di: {x: 1080, tu: 0.1, den: 2.0, chay: true}, bieu: 'vui', tayP: 62, tayT: 8}, me: {nhin: 0, nhinY: 0.6}}}),
  dungNoi({neo: 'Mẹ tôi ngồi bên máy khâu', ten: 'mẹ bên máy khâu ngẩng lên', tam: [ME], phong: [1.42, 1.5],
    nguoi: {me: {nhin: 0.8, nhinY: [[0, 0.9], [1.9, 0.9], [2.3, 0]], giat: [2.1], tayP: 45, tayT: 45}}}),
  canMat({neo: 'Của ai gửi đấy con', ten: 'của ai gửi đấy con', ai: ME, phong: [2.0, 2.06],
    nguoi: {me: {nhin: 0.7, noi: [['Của ai gửi đấy con', 0, -0.4]]}}}),
  canMat({neo: 'Của bố ạ!', ten: 'của bố ạ', ai: THU, phong: [2.0, 2.2],
    nguoi: {thu: {bieu: 'vui', nhin: -0.6, noi: ['Của bố ạ!'], tayP: 62, tayT: 8}}}),
  dungNoi({neo: 'tôi đáp, giọng to', lech: 0.9, ten: 'anh Khải thò đầu xuống cầu thang', tam: [1250, 520], phong: [1.1, 1.15],
    doi: {khai: {an: false}}, nguoi: {khai: {bieu: 'nghiNgo', nhin: -1, nhinY: 0.6, hien: [0.15, 9], giat: [0.2]}}}),
  canVat({neo: 'Bên trong là một hộp', ten: 'hộp đồ chơi lắp ráp', nen: NGOAI.nen, phong: [1.0, 1.05],
    vat: [{loai: 'node', node: <HopDoChoi />}]}),
  canVat({neo: 'Trên nắp hộp in hình', ten: 'hình quán phở kiểu cũ trên nắp hộp', nen: NGOAI.nen, phong: [1.3, 1.4], tam: [800, 640], tam1: [1120, 700],
    vat: [{loai: 'node', node: <HopDoChoi />}]}),
  canVat({neo: 'Kẹp dưới nắp hộp', ten: 'nhấc nắp, mảnh giấy gấp tư', nen: NGOAI.nen, phong: [1.0, 1.08], tam: [960, 620],
    vat: [{loai: 'node', node: <HopDoChoi moTu={4} />}]}),
  canVat({neo: 'Quà cho Thư.', ten: 'quà cho Thư, bố sắp về', nen: NGOAI.nen, phong: [1.06, 1.14],
    vat: [{loai: 'node', node: <Svg><ManhGiay dong1={0} dong2={28} s={1.25} /></Svg>}]}),
  canVat({neo: 'Mẹ cầm mảnh giấy ấy', ten: 'mẹ cầm mảnh giấy rất lâu', nen: NGOAI.nen, phong: [1.0, 1.06],
    vat: [{loai: 'node', node: <TayMeCamGiay giat={58} />}]}),
  dungNoi({neo: 'Mẹ không mắng', ten: 'mẹ quay vào đạp máy khâu', tam: [ME, THU], phong: [1.2, 1.26],
    doi: {thu: {cam: {P: null}}, khai: {an: true}}, nguoi: {me: {nhin: 0, nhinY: 0.9, tayP: [[0, 40], [0.6, 52], [1.2, 40], [1.8, 52]], tayT: 46, bieu: 'buon'}, thu: {nhin: -1, bieu: 'thuong'}}}),
  dungNoi({neo: 'Mẹ không mắng', lech: 1.9, ten: 'máy khâu lạch cạch đến khuya', ...NGOAI_DEM, an: [THU], tam: [ME], phong: [1.34, 1.42],
    nguoi: {me: {nhin: 0, nhinY: 0.9, tayP: [[0, 40], [0.5, 52], [1, 40], [1.5, 52], [2, 40], [2.5, 52]], tayT: 46, bieu: 'buon'}}, them: [DEN_AM, chu('lạch cạch... lạch cạch...', 0.2, 2.6, 1500, 590, 54, 3)]}),
];
export const Canh1: React.FC = () => <CanhNhip dan={DAN1} nhip={NHIP1} mo={[true, false]} />;

// ======================================================================== cảnh 2: bố làm xa (thấy rõ mặt, người dùng chốt 2026-12-17), tờ lịch
const DAN2: DanCanh = {
  ...NGOAI, y: Y, s: 1.2,
  nguoi: {thu: {vai: 'ld003-thu', x: 1130, h: -1}, me: {vai: 'ld003-me', x: 620, y: GHE, tu: 'ghe', h: 1}},
  vat: {lich: LICH, thang: THANG, may: {...MAY, x: 620}},
};
export const Bo: React.FC<{x: number; y?: number; s?: number; di?: [number, number]; mu?: boolean; tayP?: number; cam?: React.ReactNode; quay?: number; nhinY?: number; bieu?: BieuCam; noi?: [number, number][]}> = ({x, y = Y, s = 1.2, di, mu, tayP = 8, cam, quay = 0, nhinY = 0, bieu = 'vui', noi}) => (
  <NguoiPhang x={di ? [[di[0], x], [di[0] + 100, di[1]]] : x} y={y} s={s} vai={mu ? {...DOAN['ld003-bo'], mu: 'baoHiem', mauMu: '#e0b03c'} : 'ld003-bo'} seed="bo" quay={quay} nhin={[[0, quay]]} nhinY={[[0, nhinY]]} bieu={[[0, bieu]]} noi={noi} tayP={tayP} cam={cam ? {P: cam} : undefined} vienSang="rgba(255,210,150,0.8)" />
);
const XeDem: React.FC = () => (
  <Svg><g transform="translate(1240 1010) scale(1.55)"><XeKhach mau="#7a5a3c" tuyen="NAM BẮC" den /></g></Svg>
);

// @@canh 2
export const NHIP2: Nhip[] = [
  hoiUc({kieu: 'khung', neo: 'Bố tôi làm công trình', ten: 'bố làm công trình trong Nam', nenKy: 'cong-truong-xay-dung', canh: <Bo x={960} mu quay={0.3} bieu="thuong" />, tam: [960, 640], phong: [1.0, 1.06]}),
  hoiUc({kieu: 'khung', neo: 'Một năm bố chỉ về', ten: 'một năm về một lần dịp Tết rồi lại đi', nenKy: 'ngo-hem', canh: <Bo x={820} di={[14, 1280]} quay={0.5} cam={<g transform="translate(0 150) scale(0.36)"><TuiBanhPia /></g>} />, tam: [960, 640], phong: [1.0, 1.06],
    them: [chu('TẾT', 0.4, 2.4, 1480, 240, 96, 4)]}),
  hoiUc({kieu: 'khung', neo: 'Với tôi, bố là', ten: 'xe khách đỗ đầu ngõ lúc nửa đêm', nenKy: 'pho-tran', canh: <><XeDem /><Bo x={520} quay={-0.4} /></>, tam: [900, 640], phong: [1.0, 1.06]}),
  hoiUc({kieu: 'khung', neo: 'Với tôi, bố là', lech: 2.4, ten: 'túi bánh pía', nenKy: 'ld003-gian-ngoai', canh: <Svg><ellipse cx={960} cy={964} rx={420} ry={26} fill="rgba(0,0,0,0.35)" /><g transform="translate(960 960) scale(1.9)"><TuiBanhPia /></g></Svg>, tam: [960, 600], phong: [1.0, 1.08]}),
  hoiUc({kieu: 'khung', neo: 'Bố còn là bàn tay', ten: 'bàn tay phải có vết bỏng xoa đầu', nenKy: 'ld003-gian-ngoai',
    canh: <><NguoiPhang x={960} y={1420} s={2.7} vai="ld003-thu" seed="thu-xoa" nhinY={-0.6} bieu={[[0, 'vui']]} /><TayBoCoVet x={985} y={395} /></>, tam: [960, 560], phong: [1.0, 1.06]}),
  hoiUc({kieu: 'khung', neo: 'Tết vừa rồi, lúc đứng', ten: 'đầu ngõ chờ xe khách, bố hứa hè về lâu hơn', nenKy: 'ngo-hem',
    canh: <><Bo x={1080} quay={-0.7} nhinY={0.6} noi={[[70, 118]]} /><NguoiPhang x={760} y={Y} s={1.2} vai="ld003-thu" seed="thu-ngo" quay={0.7} nhin={1} nhinY={-0.7} bieu={[[0, 'thuong']]} /></>, tam: [920, 640], phong: [1.12, 1.2]}),
  canVat({neo: 'Từ hôm ấy, tôi lấy bút', ten: 'bút đỏ gạch từng ngày trên tờ lịch', nen: NGOAI.nen, phong: [1.0, 1.06],
    vat: [{loai: 'node', node: <LichCan gach={5} net={7} tu={10} buoc={14} />}]}),
  canVat({neo: 'Có mảnh giấy này rồi', ten: 'gạch mạnh tay hơn hẳn', nen: NGOAI.nen, phong: [1.2, 1.3], tam: [1050, 640],
    vat: [{loai: 'node', node: <LichCan gach={14} net={1} tu={24} dam={17} />}]}),
];
export const Canh2: React.FC = () => <CanhNhip dan={DAN2} nhip={NHIP2} />;

// ======================================================================== cảnh 3: ba buổi tối lắp quán phở
const doSan = (hang: number, ghe: number, quay = false, nguoi = false): React.FC => () => <g transform="scale(0.62)"><QuanPhoDoChoi hang={hang} bien={hang > 4} quay={quay} doQuay={quay} ghe={ghe} nguoi={nguoi} /></g>;
const San1 = doSan(1, 0), San4 = doSan(4, 2, true), San5 = doSan(5, 5, true), SanDu = doSan(5, 5, true, true);
const TU = {do: 'tuQuanAoGo', x: TU_X, y: Y - 70, cao: 600};
const DAN3: DanCanh = {
  nen: 'ld003-buong', gio: 'dem', y: Y, s: 1.2,
  nguoi: {
    thu: {vai: 'ld003-thu', x: 1160, y: Y + 20, tu: 'bet', h: -1},
    khai: {vai: 'ld003-khai', x: 400, y: GHE, tu: 'ghe', h: 1, cam: {T: 'sachGiaoKhoa'}},
  },
  vat: {tu: TU, ghe: {C: GheTua, x: 400, y: Y}, manh: {C: () => <ManhTungTrenSan n={22} rong={620} />, x: 960, y: Y + 34}, quan: {C: San1, x: 830, y: Y + 34, truoc: true}},
};

// @@canh 3
export const NHIP3: Nhip[] = [
  dungNoi({neo: 'Tôi lắp quán phở', ten: 'lắp quán phở mất ba buổi tối', tam: [960, 660], phong: [1.0, 1.04],
    nguoi: {thu: {nhin: -0.8, nhinY: 0.8, tayT: 40, tayP: 30}, khai: {nhin: -0.3, nhinY: 0.6, tayT: 55}}, them: [chu('BA BUỔI TỐI', 0.2, 1.6, 960, 190, 76)]}),
  canVat({neo: 'Hàng trăm mảnh nhựa', ten: 'mảnh nhựa đổ ra nền, dò theo tờ hướng dẫn', phong: [1.0, 1.06], locNen: 'brightness(1)',
    vat: [{loai: 'node', node: <ManhVaHuongDan />}]}),
  dungNoi({neo: 'Anh Khải vừa làm bài', ten: 'anh Khải vừa làm bài vừa càu nhàu', tam: [KHAI, THU], phong: [1.12, 1.18],
    doi: {quan: {C: San4}}, nguoi: {khai: {nhin: 1, nhinY: 0.5, bieu: 'gian', tayT: 55, noi: [['Anh Khải vừa làm bài', 0.6, -0.6]]}, thu: {nhin: -0.8, nhinY: 0.7, tayT: 40, tayP: 30}}}),
  canMat({neo: 'Anh sắp thi đại học', ten: 'ôm quyển sách luyện thi, tai cắm tai nghe', ai: KHAI, phong: [1.75, 1.85], dich: [0, 60],
    nguoi: {khai: {nhin: -0.5, nhinY: 0.8, bieu: 'met', tayT: 80}}}),
  dungNoi({neo: 'Thế mà đến buổi tối', ten: 'anh bò vào gầm giường', tam: {mat: KHAI}, phong: [1.3, 1.38], an: [THU],
    doi: {khai: {x: 1080, y: Y - 70, tu: 'bo', cam: {T: null}}, ghe: {an: true}, quan: {an: true}, manh: {an: true}}, nguoi: {khai: {nhin: 0, bieu: 'dutKhoat', tayP: 20}}}),
  canVat({neo: 'Thế mà đến buổi tối', lech: 2.0, ten: 'cái chân ghế cuối cùng', phong: [1.0, 1.08],
    vat: [{loai: 'node', node: <ChanGheCuoi />}]}),
  dungNoi({neo: 'Thế mà đến buổi tối', lech: 3.7, ten: 'vui vẻ lắp cùng tôi một lúc', tam: [KHAI, THU], phong: [1.22, 1.28],
    doi: {khai: {x: 520, y: Y + 20, tu: 'bet'}, quan: {an: false, C: San5}, manh: {an: false}}, nguoi: {khai: {nhin: 0.9, nhinY: 0.6, bieu: 'vui', tayP: 45}, thu: {nhin: -0.9, nhinY: 0.6, bieu: 'vui', tayT: 45}}}),
  dungNoi({neo: 'Thời ấy nhà tôi nghèo lắm', ten: 'một món đồ chơi, hai anh em cùng chơi', tam: [KHAI, THU], phong: [1.05, 1.14],
    nguoi: {khai: {nhin: 0.8, nhinY: 0.4, bieu: 'thuong', tayP: [[0, 20], [1.4, 50]]}, thu: {nhin: -0.8, nhinY: 0.4, bieu: 'vui', tayT: [[0, 45], [1.6, 25]]}}}),
  canVat({neo: 'Quán hoàn thành', ten: 'quán hoàn thành đúng như hình', phong: [1.0, 1.03],
    vat: [{loai: 'node', node: <DoChoiCan />}]}),
  canVat({neo: 'Tường vàng, biển đỏ', ten: 'góc trên bên trái lệch, ghế cuối kênh chân', phong: [1.75, 1.75], tam: [520, 400], tam1: [1300, 860],
    vat: [{loai: 'node', node: <DoChoiCan />}]}),
  canVat({neo: 'Trên quầy có một nồi', ten: 'nồi nước dùng, chồng bát trắng, bó hành', phong: [2.0, 2.1], tam: [760, 600], tam1: [1180, 620],
    vat: [{loai: 'node', node: <DoChoiCan />}]}),
  canVat({neo: 'Mảnh cuối cùng', ten: 'người tí hon đeo tạp dề', phong: [1.25, 1.35], tam: [800, 560],
    vat: [{loai: 'node', node: <DoChoiCan dat={6} />}]}),
  canVat({neo: 'Tôi đặt người ấy', ten: 'đứng sau quầy, hai tay đặt lên nồi', phong: [1.5, 1.85], tam: [770, 590],
    vat: [{loai: 'node', node: <DoChoiCan nguoi />}]}),
  canMat({neo: 'Quán phải có người', ten: 'quán phải có người đứng bếp chứ', ai: THU, phong: [1.9, 2.0],
    doi: {quan: {C: SanDu}}, nguoi: {thu: {nhin: -0.8, bieu: 'vui', noi: [['Quán phải có người', 0, -0.9]]}}}),
  dungNoi({neo: 'Ừ, anh Khải đáp', ten: 'ừ, mắt vẫn dán vào quyển sách', tam: [KHAI, THU], phong: [1.14, 1.2],
    doi: {khai: {x: 400, y: GHE, tu: 'ghe', cam: {T: 'sachGiaoKhoa'}}, ghe: {an: false}}, nguoi: {khai: {nhin: -0.4, nhinY: 0.8, tayT: 70, noi: [['Ừ, anh Khải đáp', 0, -1.6]]}, thu: {nhin: -0.9, bieu: 'vui'}}}),
];
export const Canh3: React.FC = () => <CanhNhip dan={DAN3} nhip={NHIP3} />;

// ======================================================================== cảnh 4 và 5: trên nóc tủ
const BUONG_SANG = {nen: 'ld003-buong', gio: 'ngay' as const};
const QuanTrenTay: React.FC = () => <g transform="translate(96 -6) scale(0.4)"><QuanPhoDoChoi /></g>;
const QuanTrenTu: React.FC = () => <g transform="scale(0.5)"><QuanPhoDoChoi /></g>;
const NOC = Y - 70 - 600; // mặt nóc tủ trong khung rộng
const DAN4: DanCanh = {
  ...BUONG_SANG, y: Y, s: 1.2,
  nguoi: {thu: {vai: 'ld003-thu', x: 1230, y: Y - 176, h: 1}},
  vat: {tu: TU, ghe: {do: 'gheDau', cao: 190, x: 1230, y: Y + 10}, quan: {C: QuanTrenTu, x: TU_X, y: NOC + 2, an: true}},
};
// Khung TRÊN NÓC TỦ: Thư kiễng chân phía sau tủ, đầu nhô lên khỏi mép. Góc này dùng lại ở 10.2.
const DAN_NOC: DanCanh = {...BUONG_SANG, y: 1150, s: 2.6, nguoi: {thu: {vai: 'ld003-thu', x: 1420, h: -0.7}}};
const noc = ({quan = true, vet, ...r}: Parameters<typeof dungNoi>[0] & {quan?: boolean; vet?: boolean}): Nhip =>
  doiDan(dungNoi({...r, loc: 'brightness(0.92)', giua: <NocTu quan={quan} vet={vet} />}), DAN_NOC);

// @@canh 4
export const NHIP4: Nhip[] = [
  dungNoi({neo: 'Tôi đặt quán phở lên', ten: 'trèo ghế đặt quán lên nóc tủ', tam: [1340, 560], phong: [1.12, 1.2],
    nguoi: {thu: {nhin: 0.8, nhinY: -0.8, bieu: 'vui', tayP: [[0, 100], [1.6, 140]], tayT: 20, cam: {P: <QuanTrenTay />}}}}),
  dungNoi({neo: 'Tôi đặt quán phở lên', lech: 2.3, ten: 'chỗ cao nhất trong nhà', tam: [1380, 540], phong: [1.2, 1.26],
    doi: {quan: {an: false}, thu: {cam: {P: null}}}, nguoi: {thu: {nhin: 0.8, nhinY: -0.6, bieu: 'vui', tayP: 30}}}),
  noc({neo: 'Sáng nào thức dậy', ten: 'kiễng chân lên ngắm', tam: [1000, 560], phong: [1.0, 1.05],
    nguoi: {thu: {nhin: -0.9, nhinY: 0.4, bieu: 'vui'}}}),
  noc({neo: 'Có hôm tôi còn thì thầm', ten: 'thì thầm với người tí hon', tam: [1080, 560], phong: [1.12, 1.2],
    nguoi: {thu: {nhin: -0.9, nhinY: 0.5, bieu: 'thuong', noi: [['Có hôm tôi còn thì thầm', 0.6, -0.3]]}}}),
  noc({neo: 'Sau này nghĩ lại', ten: 'đã nói câu ấy bao nhiêu lần', tam: [660, 720], phong: [1.5, 1.6],
    nguoi: {thu: {nhin: -0.9, nhinY: 0.5}}}),
  noc({neo: 'Chỉ nhớ là ngày nào', ten: 'ngày nào cũng nói', tam: [640, 730], phong: [1.9, 2.0],
    nguoi: {thu: {nhin: -0.9, nhinY: 0.5}}}),
];
export const Canh4: React.FC = () => <CanhNhip dan={DAN4} nhip={NHIP4} />;

const DAN5: DanCanh = {
  ...BUONG_SANG, y: Y, s: 1.2,
  nguoi: {
    thu: {vai: 'ld003-thu', x: 1270, h: 1},
    khai: {vai: 'ld003-khai', x: 860, y: GHE, tu: 'ghe', h: 1, an: true},
  },
  vat: {tu: TU, ghe: {C: GheTua, x: 860, y: Y, an: true}, goi1: {C: Goi, x: 560, y: 1000, an: true, xoay: 14}, goi2: {C: Goi, x: 1400, y: 1040, an: true, xoay: -22}},
};
export const DAN_LA: DanCanh = {
  ...NGOAI, y: Y, s: 1.2,
  nguoi: {me: {vai: 'ld003-me', x: 760, h: 0}, thu: {vai: 'ld003-thu', x: 1250, h: -1}, loan: {vai: 'ld003-loan', x: 310, h: 1, an: true, cam: {P: <TuiVay />}}},
  vat: {lich: {...LICH, C: () => <LichTreo thang="THÁNG NĂM" soNgay={31} gach={4} />}, thang: THANG, ban: {C: BanLaQuanAo, x: 760, y: Y + 60, truoc: true}},
};
// Chị Loan đứng nói chuyện với mẹ, Thư đã lên cầu thang
export const DAN_LOAN: DanCanh = {...DAN_LA, nguoi: {...DAN_LA.nguoi, thu: {...DAN_LA.nguoi.thu, an: true}, loan: {...DAN_LA.nguoi.loan, an: false}}};
export const KHOI_LA: Them = {loai: 'C', lop: 'may', C: () => <HoiNuoc x={900} y={790} cao={420} day={0.34} s={0.8} />};
const KHOI_CHE: Them = {loai: 'C', lop: 'may', C: () => <HoiNuoc x={840} y={850} cao={400} day={0.78} s={0.85} tu={16} />};

// @@canh 5
export const NHIP5: Nhip[] = [
  noc({neo: 'Rồi một sáng đầu tháng', ten: 'nóc tủ trống trơn', quan: false, vet: true, tam: [1000, 560], phong: [1.0, 1.06],
    nguoi: {thu: {nhin: -0.9, nhinY: 0.4, bieu: [[0, 'vui'], [1.7, 'lo']], giat: [2.4]}}}),
  canMat({neo: 'Tôi đứng sững', ten: 'đứng sững một lúc lâu', ai: THU, phong: [2.0, 2.1], nguoi: {thu: {bieu: 'lo', nhin: 0.4, nhinY: -0.7}}}),
  canVat({neo: 'Trên nóc tủ chỉ còn', ten: 'khoảng chữ nhật sạch bong giữa lớp bụi', phong: [1.0, 1.12], locNen: 'brightness(1)', vat: [{loai: 'node', node: <VetSachBui />}]}),
  canVat({neo: 'Không có mảnh nhựa', ten: 'không mảnh nhựa, không vết kéo, không dấu tay', phong: [1.5, 1.5], tam: [620, 480], tam1: [1280, 640], locNen: 'brightness(1)', vat: [{loai: 'node', node: <VetSachBui />}]}),
  canMat({neo: 'Như thể cái quán', ten: 'như thể quán tự nhấc mình đi mất', ai: THU, phong: [2.1, 2.25], nguoi: {thu: {bieu: 'buon', nhin: 0.4, nhinY: -0.5}}}),
  dungNoi({neo: 'Tôi lục tung cả buồng', ten: 'lật cả gối lẫn chiếu', tam: [900, 640], phong: [1.0, 1.05],
    doi: {thu: {x: 620}, goi1: {an: false}, goi2: {an: false}}, nguoi: {thu: {di: {x: 1220, tu: 0, den: 2.0, chay: true}, bieu: 'lo'}, goi1: {xoay: [[0, -60], [0.5, 14]]}, goi2: {xoay: [[0.7, 40], [1.2, -22]]}}}),
  dungNoi({neo: 'Anh Khải bị tôi', ten: 'ai thèm lấy đồ chơi của mày', tam: [KHAI, THU], phong: [1.3, 1.36],
    doi: {khai: {an: false}, ghe: {an: false}, thu: {x: 1250}}, nguoi: {khai: {nhin: 1, bieu: 'gian', noi: [['Anh Khải bị tôi', 1.1, -0.2]], tayP: [[1.0, 10], [1.4, 60], [2.2, 10]]}, thu: {nhin: -1, bieu: 'buon'}}}),
  doiDan(dungNoi({neo: 'Mẹ đang là quần áo', ten: 'mẹ là quần áo, bảo chắc chuột tha', tam: [ME, THU], phong: [1.18, 1.26],
    nguoi: {me: {nhin: 0.3, nhinY: [[0, 0.8], [1.6, 0], [3.3, 0.9]], tayP: 48, tayT: 40, noi: [['Mẹ đang là quần áo', 2.0, -1.2]]}, thu: {nhin: -1, bieu: 'khoc'}}, them: [KHOI_LA]}), DAN_LA),
  doiDan(canMat({neo: 'Chuột nào tha nổi', ten: 'chuột nào tha nổi cả cái quán', ai: THU, phong: [2.0, 2.1],
    nguoi: {thu: {bieu: 'khoc', nhin: -0.8, noi: [['Chuột nào tha nổi', 0, -0.5]]}}}), DAN_LA),
  doiDan(canMat({neo: 'Mẹ không trả lời', ten: 'mẹ không trả lời, hơi nước che nửa mặt', ai: ME, phong: [1.9, 2.1],
    nguoi: {me: {bieu: 'buon', nhin: 0, nhinY: 0.9}}, them: [KHOI_CHE]}), DAN_LA),
];
export const Canh5: React.FC = () => <CanhNhip dan={DAN5} nhip={NHIP5} />;

// ======================================================================== cảnh 6: bậc cầu thang, chị Loan, hai cánh cửa
const GoiOm: React.FC = () => <g transform="translate(-52 6) scale(0.9)"><Goi /></g>;
const DAN6: DanCanh = {
  ...CUOI, y: Y, s: 1.2,
  nguoi: {
    thu: {vai: 'ld003-thu', x: 1470, y: 826, tu: 'ghe', h: -1, cam: {P: <GoiOm />}},
    loan: {vai: 'ld003-loan', x: 1180, lung: true, an: true, phu: true, cam: {P: <TuiVay />}},
  },
  vat: {thang: {...THANG, x: 1680}},
};

// @@canh 6
export const NHIP6: Nhip[] = [
  dungNoi({neo: 'Tôi ngồi xuống bậc', ten: 'ngồi bậc cầu thang ôm gối khóc', tam: {mat: THU}, phong: [1.3, 1.38],
    nguoi: {thu: {bieu: 'khoc', nhin: 0, nhinY: 0.8, tayP: 58, tayT: 8}}}),
  doiDan(dungNoi({neo: 'Đúng lúc ấy, dưới nhà', ten: 'chị Loan đến lấy váy cưới', tam: [LOAN, ME], phong: [1.12, 1.2],
    nguoi: {loan: {nhin: 1, tayP: 14, noi: [['Đúng lúc ấy, dưới nhà', 1.2, -0.8]]}, me: {nhin: -0.5, nhinY: 0.4, tayP: 48, tayT: 40}}, them: [KHOI_LA]}), DAN_LOAN),
  doiDan(canMat({neo: 'Chị đứng nói chuyện', ten: 'cười ngượng nghịu', ai: LOAN, phong: [1.9, 2.0], nguoi: {loan: {bieu: 'cuoiGuong', nhin: 0.7}}}), DAN_LOAN),
  doiDan(canMat({neo: 'Chị cho em đi nhờ', ten: 'cho em đi nhờ nhà vệ sinh', ai: LOAN, phong: [2.05, 2.12], nguoi: {loan: {bieu: 'cuoiGuong', nhin: 0.7, noi: ['Chị cho em đi nhờ']}}}), DAN_LOAN),
  doiDan(dungNoi({neo: 'Cuối nhà, cửa bên phải', ten: 'mẹ đáp mà không ngẩng lên', tam: [ME], phong: [1.42, 1.5],
    nguoi: {me: {nhin: 0, nhinY: 0.9, tayP: 48, tayT: 40, noi: [['Cuối nhà, cửa bên phải', 0, -1.1]]}}, them: [KHOI_LA]}), DAN_LOAN),
  dungNoi({neo: 'Nhà tôi là nhà ống', ten: 'nhà ống dài và hẹp, nhìn về cuối nhà', tam: [960, 620], phong: [1.0, 1.04],
    nguoi: {thu: {bieu: 'buon', nhin: -0.8, tayP: 58, tayT: 8}}}),
  dungNoi({neo: 'Cuối nhà có hai cánh cửa', ten: 'hai cánh cửa gỗ xanh rêu giống hệt nhau', an: [THU], tam: [790, 560], phong: [1.3, 1.5]}),
  dungNoi({neo: 'Cánh bên phải', ten: 'cánh phải là nhà vệ sinh', an: [THU], tam: [952, 560], phong: [1.75, 1.8], them: [chu('NHÀ VỆ SINH', 0.1, 1.3, 1400, 250, 76, 3)]}),
  dungNoi({neo: 'Cánh bên trái', ten: 'cánh trái là cái kho', an: [THU], tam: [720, 560], phong: [1.75, 1.8], them: [chu('CÁI KHO', 0.1, 1.5, 420, 250, 84, -3)]}),
  dungNoi({neo: 'Cánh bên trái', lech: 1.7, ten: 'ván đóng lên tường gạch làm kệ, chất đồ linh tinh', nen: 'ld003-kho', an: [THU], tam: [960, 520], phong: [1.0, 1.12],
    doi: {thang: {an: true}}}),
  dungNoi({neo: 'Từ bậc cầu thang', ten: 'chị Loan đi về phía cuối nhà', tam: [1060, 620], phong: [1.0, 1.05],
    doi: {thang: {an: false}, loan: {an: false, x: 1100}}, nguoi: {loan: {di: {x: 790, tu: 0.1, den: 2.9}, nhin: 0}, thu: {bieu: 'buon', nhin: -1, tayP: 58, tayT: 8}}}),
  dungNoi({neo: 'Chị cầm túi váy', ten: 'cầm túi váy bằng tay phải', an: [THU], tam: [850, 780], phong: [1.5, 1.56], nguoi: {loan: {nhin: 0, tayP: 14}}}),
  canVat({neo: 'Đến trước hai cánh cửa', ten: 'ngập ngừng rồi đưa tay trái nắm cửa gần nhất', nen: CUOI.nen, phong: [1.0, 1.1], tam: [840, 540], locNen: 'brightness(1)',
    vat: [{loai: 'node', node: <CanNamCua da={DA_LOAN} mauTay={AO_LOAN} ngap={44} nam={96} />}]}),
  canVat({neo: 'Đó là cửa kho', ten: 'đó là cửa kho', nen: CUOI.nen, phong: [1.42, 1.48], tam: [820, 530], locNen: 'brightness(1)',
    vat: [{loai: 'node', node: <CanNamCua da={DA_LOAN} mauTay={AO_LOAN} ngap={-30} nam={-5} />}], them: [chu('CỬA KHO', 0.05, 1.0, 1400, 240, 92, 3)]}),
];
export const Canh6: React.FC = () => <CanhNhip dan={DAN6} nhip={NHIP6} />;

// ======================================================================== cảnh 7: cửa mở, mùi phở, câu tên kênh
const DAN7: DanCanh = {
  ...DAN6, nguoi: {
    thu: {...DAN6.nguoi.thu, bieu: 'buon'},
    loan: {...DAN6.nguoi.loan, x: 790, an: false},
  },
};
export const MUI = (tu: number, mo = 0.8): Them[] => [
  {loai: 'mui', tu, x0: 700, y0: 620, x1: 1500, y1: 470, mau: 'rgba(255,226,150,0.85)', day: 13, so: 3, mo},
  {loai: 'mui', tu: tu + 0.3, x0: 690, y0: 480, x1: 1300, y1: 250, mau: 'rgba(255,240,205,0.75)', day: 10, so: 2, mo},
];

// @@canh 7
export const NHIP7: Nhip[] = [
  canMat({neo: 'Tôi định gọi chị', ten: 'định gọi chị là nhầm rồi', ai: THU, phong: [2.0, 2.12],
    nguoi: {thu: {bieu: 'haHoc', nhin: -1, tayP: 58, tayT: 40}}}),
  dungNoi({neo: 'Nhưng tôi chưa kịp', ten: 'cửa mở, cả nhà ngập trong mùi phở', nen: 'ld003-cuoi-nha-mo-dan', tam: [1010, 620], phong: [1.0, 1.08],
    nguoi: {loan: {nhin: 0, tayT: [[0, 70], [1.0, 70], [2.0, 12]], tayP: 14}, thu: {nhin: -1, bieu: [[0, 'buon'], [1.6, 'lo']], giat: [1.7], tayP: 58, tayT: 8}}, them: MUI(1.7)}),
  dungNoi({neo: 'Đây là Nửa Đêm Gõ Cửa', ten: 'tên kênh hiện trên khe sáng', nen: 'ld003-cuoi-nha-mo', an: [THU], tam: [740, 560], phong: [1.3, 1.36], gio: 'chieu',
    doi: {loan: {an: true}, thang: {an: true}}, them: [...MUI(0, 0.5), chu('NỬA ĐÊM GÕ CỬA', 0.1, 6, 960, 260, 110, 0)]}),
  dungNoi({neo: 'Câu chuyện về cánh cửa', ten: 'câu chuyện chỉ mới bắt đầu', nen: 'ld003-cuoi-nha-mo', an: [THU], tam: [720, 560], phong: [1.36, 1.6], gio: 'chieu',
    them: [...MUI(0, 0.5), chu('NỬA ĐÊM GÕ CỬA', -1, 2.0, 960, 260, 110, 0)], chuyen: {ra: 'den', dai: 0.8}}),
];
export const Canh7: React.FC = () => <CanhNhip dan={DAN7} nhip={NHIP7} mo={[false, true]} />;
