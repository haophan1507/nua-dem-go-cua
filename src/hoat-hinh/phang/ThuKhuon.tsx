// Bản thử bộ khuôn nhịp (2026-12-08): cảnh 6 và 7 của ld001, ông Tần đến tiệm cháy, kể chuyện cậu cả, nắm ngón út Đồng, Đồng đọc đơn.
// Cả hai cảnh dùng chung một dàn cảnh; cảnh 7 đi tiếp từ trạng thái cuối cảnh 6 (ketThuc).
import React from 'react';
import {AbsoluteFill, Sequence, staticFile, type CalculateMetadataFunction} from 'remotion';
import {Audio} from '@remotion/media';
import {FPS} from '../../footagePlan';
import {CanhCtx, timCau, type Cau} from '../cau';
import {Den} from '../hieu-ung';
import {NguoiPhang} from './NguoiPhang';
import {TayTronCan} from './ban-tay';
import {CanhNhip, ketThuc, type DanCanh, type Nhip} from './nhip';
import {GheGo, ChuoiHat, PhongBiNen, canMat, canVat, dungNoi, diQua, hoiUc, chuyenCanh} from './khuon';

const Y = 1030;
const NEN = 'kho/nen/nen-tiem-chay-dem.webp';
const LOC_NGAY = 'blur(1.4px) brightness(1.9) saturate(0.55) sepia(0.25) contrast(0.92)';
const XE_DUNG = 1700;

const Nang: React.FC = () => (
  <>
    <Den x={700} y={700} r={260} mau="rgba(255,250,235,0.8)" muc={0.35} seed="n1" />
    <Den x={1150} y={760} r={220} mau="rgba(255,250,235,0.8)" muc={0.3} seed="n2" />
    <Den x={1450} y={650} r={300} mau="rgba(255,250,235,0.7)" muc={0.25} seed="n3" />
  </>
);

const DAN: DanCanh = {
  nen: NEN, gio: 'ngay', loc: LOC_NGAY, y: Y, s: 1.2, sau: <Nang />, vienSang: 'rgba(255,255,255,0.3)',
  nguoi: {
    dong: {vai: 'dv-co-gai-tre', x: 560, lat: true, h: 1},
    tan: {vai: 'dv-dai-gia', x: XE_DUNG + 100, an: true},
    qg: {vai: 'dv-quan-gia', x: XE_DUNG + 60, an: true, phu: true},
  },
  vat: {
    xe: {src: 'kho/dc/bang-09-3.webp', x: 2800, y: 1008, cao: 340, bong: 900},
    ghe: {C: () => <GheGo lung="P" s={1.2} />, x: 1060, y: Y},
    pb: {C: PhongBiNen, x: 830, y: Y + 14, an: true}, // phong bì nằm trên nền gạch giữa hai người
  },
};

// Ký ức trong bong bóng và khung nâu
const CauBe: React.FC = () => (
  <NguoiPhang x={170} y={235} s={0.55} vai="dv-chang-trai-tre" tu="nam" seed="cau-be" bieu={[[0, 'nham']]} />
);
const Cha: React.FC = () => (
  <NguoiPhang x={190} y={500} s={0.95} vai="dv-dan-ong-gay" tu="ngoi" seed="cha" quay={-0.3} bieu={[[0, 'buon']]} nhinY={-0.3} />
);
const GiuongKy: React.FC = () => (
  <>
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      <g fill="#7a5638" stroke="#1b1414" strokeWidth={6} strokeLinejoin="round">
        <rect x={470} y={760} width={980} height={34} rx={6} />
        <rect x={500} y={794} width={30} height={170} rx={5} /><rect x={1390} y={794} width={30} height={170} rx={5} />
        <rect x={430} y={640} width={34} height={324} rx={6} />
      </g>
      <rect x={520} y={742} width={880} height={22} rx={8} fill="#cdbb94" stroke="#1b1414" strokeWidth={5} />
    </svg>
    <NguoiPhang x={930} y={742} s={1.15} vai="dv-chang-trai-tre" tu="nam" seed="cau-be-2" bieu={[[0, 'nham']]} />
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      <path d="M 880 742 L 1380 742 L 1380 700 Q 1130 668 880 700 Z" fill="#9a8c70" stroke="#1b1414" strokeWidth={5} strokeLinejoin="round" opacity={0.96} />
    </svg>
  </>
);

const TAN = 'tan', DONG = 'dong', QG = 'qg';

// ======================================================================== cảnh 6
export const NHIP6: Nhip[] = [
  dungNoi({neo: 'Tiếng phanh xe', ten: 'phanh', an: [TAN, QG], tam: DONG, phong: [1.05, 1.13], cang: true,
    nguoi: {dong: {giat: ['Tiếng phanh xe'], bieu: 'so', nhin: 1}},
    them: [{loai: 'chu', chu: 'KÉÉÉT!', tu: 0.15, x: 1450, y: 330, co: 130, xoay: -8}]}),
  diQua({neo: 'Chiếc xe đen chạy chậm vào', ten: 'xe tới', an: [TAN, QG], tam: [1200, 700], tam1: [1450, 700], phong: [1.02, 1.1],
    nguoi: {xe: {di: {x: XE_DUNG, tu: 0, den: {e: 'Chiếc xe đen chạy chậm vào', lech: -0.3}}}, dong: {bieu: 'lo', nhin: 1, giat: [{e: 'Chiếc xe đen chạy chậm vào', lech: -0.2}]}}}),
  dungNoi({neo: 'Người quản gia mở cửa sau', ten: 'quản gia mở cửa', tam: [1500, 760], phong: [1.12, 1.2],
    doi: {qg: {an: false, x: XE_DUNG + 40}},
    nguoi: {qg: {di: {x: XE_DUNG - 20, tu: 0.5, den: 1.3}, cui: [[0.6, 0], [1.0, 0.9], [1.6, 0]]}, dong: {nhin: 1}},
    them: [{loai: 'chu', chu: 'cạch', tu: 0.2, x: 1420, y: 760, co: 62, mau: '#d7cdb8', xoay: 4}]}),
  diQua({neo: 'Một người đàn ông bước xuống', ten: 'ông Tần bước xuống', theo: TAN, phong: [1.05, 1.14],
    doi: {tan: {an: false, x: XE_DUNG + 100, h: -1, cam: {P: <ChuoiHat />}}},
    nguoi: {tan: {di: {x: 1350, tu: 0.9, den: {e: 'Một người đàn ông bước xuống', lech: -0.2}}}, dong: {bieu: 'lo'}}}),
  dungNoi({neo: 'Ông chừng sáu mươi', ten: 'toàn thân ông Tần', tam: TAN, phong: [1.5, 1.6], an: [QG],
    nguoi: {tan: {nhin: -1}}}),
  canMat({neo: 'Tóc ông bạc đều', ten: 'tóc ông Tần', ai: TAN, phong: [2.0, 2.15]}),
  canVat({neo: 'Tay trái ông cầm', ten: 'chuỗi hạt', phong: [1.0, 1.1], tam: [960, 560],
    vat: [{loai: 'node', node: <TayTronCan x={960} y={400} s={0.8} xoay={4} da="#d9a77f" mauTay="#1d1c24" nhan="#3f8a6d" seed="tay-tan"><ChuoiHat /></TayTronCan>}]}),
  dungNoi({neo: 'Mùi xạ hương', ten: 'mùi xạ hương', tam: [DONG, TAN], phong: [1.15, 1.25], an: [QG],
    nguoi: {dong: {ngui: [[0.2, 2.6]], bieu: [[0.3, 'ngui']]}},
    them: [{loai: 'mui', tu: 0, x0: 1280, y0: 800, x1: 650, y1: 700, mau: 'rgba(232,205,120,0.75)', day: 14, so: 3}]}),
  canMat({neo: 'Ông cười, nụ cười', ten: 'nụ cười lịch sự', ai: TAN, phong: [2.0, 2.3], cang: true}),
  dungNoi({neo: 'Cô Mạc Đồng, ông nói', ten: 'gọi tên', tam: [DONG, TAN], phong: [1.3, 1.4], an: [QG],
    nguoi: {tan: {noi: [['Cô Mạc Đồng, ông nói', 0, -0.6]]}}}),
  canMat({neo: 'Tôi là Tần Trọng Sơn', ten: 'tự giới thiệu', ai: TAN, phong: [2.0, 2.2],
    nguoi: {tan: {noi: ['Tôi là Tần Trọng Sơn', 'Tôi chờ cô mười năm nay']}}}),
  dungNoi({neo: 'Tôi cúi chào', ten: 'cúi chào', phong: [1.02, 1.09], an: [],
    nguoi: {dong: {cui: [[0, 0], [0.4, 1], [1.6, 1], [2.3, 0]], bieu: [[0.8, 'lo']]}, qg: {cui: [[0, 0], [0.4, 0.8], [1.6, 0.8], [2.3, 0]]}}}),
  canMat({neo: 'Chờ tôi mười năm', lech: 2.2, ten: 'sống lưng lạnh', ai: DONG, cang: true,
    nguoi: {dong: {bieu: 'so', run: true, moHoi: true}}}),
  diQua({neo: 'Ông bước vào tiệm', ten: 'ông vào tiệm', theo: TAN, phong: [1.1, 1.18],
    nguoi: {tan: {di: {x: 940, tu: 0.3, den: {e: 'Ông bước vào tiệm', lech: -0.3}}}, dong: {bieu: 'lo'}}}),
  dungNoi({neo: 'Ông nhìn cái mái sập', ten: 'nhìn mái sập', tam: [900, 540], phong: [1.4, 1.5],
    nguoi: {tan: {nhin: -0.3, nhinY: -1}, dong: {nhin: 0.5, nhinY: -0.9}}}),
  dungNoi({neo: 'Ông nói: tiếc quá', ten: 'tiếc quá', tam: [DONG, TAN], phong: [1.25, 1.33],
    nguoi: {tan: {noi: [['Ông nói: tiếc quá', 0.5, 0], 'Cha cô là bậc thầy'], bieu: 'buon'}, dong: {bieu: 'buon'}}}),
  canMat({neo: 'Cả trấn này không ai', ten: 'Đồng nghe', ai: DONG, phong: [2.1, 2.25],
    nguoi: {dong: {bieu: 'buon'}}}),
  dungNoi({neo: 'Ông ngồi xuống', ten: 'ông ngồi xuống', tam: [DONG, TAN], phong: [1.3, 1.4],
    doi: {tan: {tu: 'ngoi', x: 1060, h: -1}}, nguoi: {dong: {bieu: 'thuong'}}}),
  hoiUc({kieu: 'bong', neo: 'Con trai cả của ông', ten: 'cậu cả nằm liệt', quanh: TAN, tam: TAN, phong: [1.25, 1.35], an: [QG], dx: -40, dy: -300, r: 170,
    noi: <CauBe />, tuBong: 0.4,
    nguoi: {tan: {noi: ['Con trai cả của ông'], bieu: 'buon'}}}),
  hoiUc({kieu: 'khung', neo: 'Mười năm không mở mắt', ten: 'ký ức giường bệnh', nenKy: 'kho/nen/nen-phong-ngu-dem.webp', canh: <GiuongKy />, tam: [960, 650], phong: [1.0, 1.12]}),
  canMat({neo: 'Thầy thuốc nói', ten: 'ông Tần buồn', ai: TAN, phong: [1.9, 2.05],
    nguoi: {tan: {bieu: 'buon'}}}),
  dungNoi({neo: 'Tôi là người cha', ten: 'người cha', tam: TAN, phong: [1.4, 1.5], an: [QG],
    nguoi: {tan: {noi: [['Tôi là người cha', 0, -1.2]]}}}),
  canMat({neo: 'Tôi không chịu nổi', ten: 'không chịu nổi', ai: TAN, phong: [2.05, 2.25],
    nguoi: {tan: {noi: ['Tôi không chịu nổi'], bieu: 'buon'}}}),
  canMat({neo: 'Tôi muốn gả nó', ten: 'Đồng nghe gả nó', ai: DONG, phong: [2.0, 2.15],
    nguoi: {dong: {bieu: 'lo'}}}),
  hoiUc({kieu: 'bong', neo: 'Một lễ cưới âm', ten: 'lễ cưới âm', quanh: TAN, tam: TAN, phong: [1.25, 1.35], an: [QG], dx: -60, dy: -300, r: 175,
    anh: 'ld001/kieu-hoa.webp', tuBong: 0.3,
    nguoi: {tan: {noi: ['Một lễ cưới âm']}}}),
  canMat({neo: 'Một lễ cưới âm', lech: 3.0, ten: 'cô dâu cho ai', ai: DONG, phong: [2.2, 2.4], cang: true,
    nguoi: {dong: {bieu: 'lo', run: true}}}),
  dungNoi({neo: 'Cả trấn này, tôi chỉ', ten: 'chỉ tin nhà họ Mạc', tam: [DONG, TAN], phong: [1.2, 1.3],
    nguoi: {tan: {noi: ['Cả trấn này, tôi chỉ']}}}),
  dungNoi({neo: 'Tôi hỏi tại sao', ten: 'Đồng hỏi', tam: DONG, phong: [1.5, 1.6],
    nguoi: {dong: {noi: ['Tôi hỏi tại sao'], bieu: 'thuong'}}}),
  canMat({neo: 'Ông nhìn tôi, nụ cười', ten: 'cười không đổi', ai: TAN, phong: [2.1, 2.45], cang: true}),
  dungNoi({neo: 'Hàng mã làm cho người đã khuất', ten: 'người hiểu người khuất', tam: [DONG, TAN], phong: [1.2, 1.3],
    nguoi: {tan: {noi: ['Hàng mã làm cho người đã khuất']}}}),
  dungNoi({neo: 'Cô là con gái ông Mạc', ten: 'cô hiểu', tam: TAN, phong: [1.65, 1.75],
    nguoi: {tan: {noi: ['Cô là con gái ông Mạc', 'Cô hiểu']}, dong: {bieu: 'lo'}}}),
  dungNoi({neo: 'Ông không nói thêm gì', ten: 'rút phong bì', tam: [DONG, TAN], phong: [1.12, 1.2],
    doi: {tan: {cam: {P: 'phongBi'}}},
    nguoi: {tan: {tayP: [[0, 8], [1.6, 62]], tayT: 10}, dong: {bieu: 'lo'}}}),
  canVat({neo: 'Ông chìa ra một phong bì', lech: 0, ten: 'tay đặt phong bì', phong: [1.0, 1.08], tam: [1000, 560],
    vat: [{loai: 'tay', x: [[0, 1000], [60, 1000]], y: [[0, 300], [75, 580]], s: 1.5, xoay: 180, dang: 'cam', da: '#d9a77f', mauTay: '#1d1c24', nhan: '#3f8a6d', dao: 'phongBi', daoX: 0, daoY: -105, daoS: 2.0, daoXoay: 180, seed: 'chia'}]}),
  canVat({neo: 'Ba mươi triệu tiền cọc', ten: 'phong bì trên gạch', phong: [1.1, 1.22], tam: [960, 620],
    doi: {tan: {cam: {P: <ChuoiHat />}}, pb: {an: false}},
    vat: [{loai: 'dao', ten: 'phongBi', x: 960, y: 690, s: 5.2, xoay: -4, bong: true}]}),
  canMat({neo: 'Tôi nhìn phong bì', ten: 'nhìn phong bì', ai: DONG, phong: [2.0, 2.2],
    nguoi: {dong: {bieu: 'lo', nhinY: 0.9, nhin: 0.4}}}),
  hoiUc({kieu: 'bong', neo: 'Tôi nhớ lời cha dạy', ten: 'lời cha dạy', quanh: DONG, tam: DONG, phong: [1.4, 1.5], an: [QG], dx: 250, dy: -270, r: 175,
    noi: <Cha />, tuBong: 0.3, nguoi: {dong: {bieu: 'lo'}}}),
  dungNoi({neo: 'Tôi không nhận tiền', ten: 'xem đơn trước', tam: DONG, phong: [1.5, 1.6], an: [QG],
    nguoi: {dong: {noi: [['Tôi không nhận tiền', 1.6, 0]], bieu: 'dutKhoat'}}}),
  canMat({neo: 'Ông cười, lần đầu', ten: 'cười thật', ai: TAN, phong: [2.2, 2.55], cang: true}),
  dungNoi({neo: 'Ông cười, lần đầu', lech: 3.4, ten: 'ông hài lòng', phong: [1.0, 1.08],
    nguoi: {dong: {bieu: 'lo', run: true}}}),
  dungNoi({neo: 'Đúng là con gái ông Mạc', ten: 'đúng là con gái', tam: TAN, phong: [1.6, 1.7],
    nguoi: {tan: {noi: [['Đúng là con gái ông Mạc', 0, -0.4]]}}}),
];

// Các dòng trên tờ đơn, dùng chung cho mọi nhịp cận đơn để dòng cũ vẫn còn khi sang nhịp sau
const DONG_DON = [
  {neo: 'Kiệu hoa tám người khiêng', chu: 'Kiệu hoa tám người khiêng, màn đỏ lụa giấy: một chiếc', y: 270, co: 48},
  {neo: 'Đồng nam đồng nữ', chu: 'Đồng nam đồng nữ: một đôi, cao một thước hai', y: 390, co: 48},
  {neo: 'Vàng bạc, núi tiền', chu: 'Vàng bạc, núi tiền: hai cặp', y: 510, co: 48},
  {neo: 'Cô dâu giấy', chu: 'Cô dâu giấy: một người, cao một mét sáu hai, vai gầy, ngón út bên trái cong', y: 690, co: 56, nhanNeo: 'Tôi đọc dòng ấy'},
];

// ======================================================================== cảnh 7
export const NHIP7: Nhip[] = [
  dungNoi({neo: 'Ông đứng dậy, rút trong túi áo', ten: 'đứng dậy', phong: [1.05, 1.13],
    doi: {tan: {tu: 'dung', x: 1060, h: -1}},
    nguoi: {dong: {di: {x: 720, tu: 0.4, den: {e: 'Ông đứng dậy, rút trong túi áo', lech: -1.0}}, bieu: 'lo'}}}),
  dungNoi({neo: 'Ông đứng dậy, rút trong túi áo', lech: 2.2, ten: 'đưa tờ giấy', tam: [DONG, TAN], phong: [1.45, 1.55],
    doi: {tan: {cam: {P: 'donDatHang'}}},
    nguoi: {tan: {toi: {T: {giua: [DONG, TAN], dy: -30}, P: {giua: [DONG, TAN], dy: -30}}, noi: []}, dong: {tayP: [[0, 8], [1.6, 40]]}}}),
  canVat({neo: 'Tôi đưa tay nhận', ten: 'cầm hai đầu tờ giấy', phong: [1.0, 1.1], tam: [960, 540],
    doi: {tan: {cam: {P: null}}},
    vat: [
      {loai: 'tay', x: 640, y: 570, s: 1.0, xoay: 90, dang: 'cham', da: '#d9a77f', mauTay: '#1d1c24', nhan: '#3f8a6d', dao: 'donDatHang', daoX: 0, daoY: -255, daoS: 2.0, daoXoay: -90, seed: 'nhan-1'},
      {loai: 'tay', x: 1290, y: 600, s: 0.95, xoay: -90, dang: [[0, 'xoe'], [40, 'cham']], seed: 'nhan-2'},
    ]}),
  canVat({neo: 'Ông giữ tay tôi', ten: 'hai tay bọc lấy', phong: [1.0, 1.1], tam: [960, 560],
    vat: [
      {loai: 'tay', x: 1180, y: 560, s: 0.9, xoay: -88, dang: 'xoe', seed: 'bocs-1'},
      {loai: 'tay', x: 640, y: 640, s: 1.05, xoay: 96, dang: 'cham', da: '#d9a77f', mauTay: '#1d1c24', seed: 'boc-2', run: true},
      {loai: 'tay', x: 800, y: 330, s: 1.0, xoay: 135, dang: 'cham', da: '#d9a77f', mauTay: '#1d1c24', nhan: '#3f8a6d', seed: 'boc-3', run: true},
    ]}),
  canVat({neo: 'Ngón cái ông chầm chậm', ten: 'nắm ngón út', phong: [1.0, 1.12], tam: [1000, 560], cang: true,
    vat: [{loai: 'hai', x: 1250, y: 540, s: 1.0, nhan: '#3f8a6d', run: true}]}),
  canVat({neo: 'Ngón cái ông chầm chậm', lech: 3.3, ten: 'ngón út cong', phong: [1.0, 1.1], tam: [960, 560],
    vat: [{loai: 'tay', x: 960, y: 650, s: 1.3, xoay: -6, dang: 'ut', ngonUtCong: true, run: true, seed: 'ut'}]}),
  canVat({neo: 'Ông miết lên đó', ten: 'miết lên đầu ngón', phong: [1.15, 1.4], tam: [1000, 520], cang: true,
    vat: [{loai: 'hai', x: 1250, y: 540, s: 1.0, nhan: '#3f8a6d', run: true}]}),
  canMat({neo: 'Một lần', ten: 'đếm ba lần', ai: TAN, phong: [1.9, 2.1],
    doi: {dong: {x: 720}}, nguoi: {tan: {nhinY: 1, nhin: -0.3, bieu: 'thuong'}},
    them: [
      {loai: 'chu', chu: 'MỘT', tu: 'Một lần', den: 'Hai lần', x: 1450, y: 330, co: 120, xoay: -6},
      {loai: 'chu', chu: 'HAI', tu: 'Hai lần', den: 'Ba lần', x: 1450, y: 330, co: 120, xoay: 4},
      {loai: 'chu', chu: 'BA', tu: 'Ba lần', den: {e: 'Ba lần', lech: 0.5}, x: 1450, y: 330, co: 140, xoay: -3},
    ]}),
  canMat({neo: 'Quá lâu', ten: 'nhịp mạch', ai: DONG, phong: [2.0, 2.35], cang: true,
    nguoi: {dong: {bieu: 'so', run: true, moHoi: true}}, them: [{loai: 'mach', nhip: 24}]}),
  dungNoi({neo: 'Tay thợ giỏi', ten: 'hai tay chạm nhau', tam: [DONG, TAN], phong: [1.6, 1.7], an: [QG],
    nguoi: {
      tan: {noi: [['Tay thợ giỏi, ông nói', 0, -0.8]], toi: {T: {giua: [DONG, TAN], dy: -20}, P: {giua: [DONG, TAN], dy: -20}}, nhinY: 0.8},
      dong: {toi: {P: {giua: [DONG, TAN], dy: -20}}, bieu: 'lo', run: true},
    }}),
  dungNoi({neo: 'Cô trời phú', ten: 'đôi tay giỏi', phong: [1.02, 1.1],
    nguoi: {tan: {noi: ['Cô trời phú một đôi tay giỏi'], toi: {T: {giua: [DONG, TAN], dy: -20}, P: {giua: [DONG, TAN], dy: -20}}}, dong: {toi: {P: {giua: [DONG, TAN], dy: -20}}, run: true}}}),
  dungNoi({neo: 'Tôi rút tay ra', ten: 'rút tay', tam: [DONG, TAN], phong: [1.3, 1.4],
    doi: {dong: {cam: {T: 'donDatHang'}}},
    nguoi: {dong: {di: {x: 640, tu: 0.2, den: 0.8}, tayT: 60, bieu: 'lo', run: true}, tan: {tayT: 40, tayP: 40}}}),
  diQua({neo: 'Ông mỉm cười rồi lên xe', ten: 'ông lên xe', theo: TAN, phong: [1.0, 1.1],
    nguoi: {
      tan: {di: {x: XE_DUNG + 90, tu: 0.2, den: 1.7, ra: true}},
      qg: {di: {x: XE_DUNG + 90, tu: 'Quản gia đóng cửa', den: ['Quản gia đóng cửa', 0.5], ra: true}},
      dong: {tayT: 60},
    },
    them: [{loai: 'chu', chu: 'RẦM', tu: 'Quản gia đóng cửa', den: ['Quản gia đóng cửa', 1.0], x: 1560, y: 560, co: 90, xoay: 6}]}),
  diQua({neo: 'Chiếc xe đen quay đầu', ten: 'xe đi xa', theo: 'xe', phong: [1.0, 1.1], tam: [1300, 720], tam1: [1100, 720],
    doi: {xe: {lat: true}},
    nguoi: {xe: {di: {x: 3100, tu: 0.4, den: {e: 'Chiếc xe đen quay đầu', lech: 0.5}}}, dong: {nhin: 1, tayT: 60}},
    them: [{loai: 'tro', so: 18, mau: 'rgba(240,215,150,0.6)', vung: [900, 400, 1900, 1000]}]}),
  dungNoi({neo: 'Tôi đứng im rất lâu', ten: 'mở tờ giấy', tam: DONG, phong: [1.35, 1.45],
    nguoi: {dong: {tayT: [[0, 60], [2.0, 82]], nhin: 0.4, nhinY: 0.8, bieu: 'lo'}}}),
  canVat({neo: 'Một bản đơn đặt hàng', ten: 'tờ đơn', nen: NEN,
    vat: [{loai: 'giay', tieuDe: 'Đơn đặt hàng', dong: []}]}),
  canVat({neo: 'Kiệu hoa tám người khiêng', ten: 'dòng kiệu', 
    vat: [{loai: 'giay', tieuDe: 'Đơn đặt hàng', dong: DONG_DON}]}),
  canVat({neo: 'Đồng nam đồng nữ', ten: 'dòng đồng nam', 
    vat: [{loai: 'giay', tieuDe: 'Đơn đặt hàng', dong: DONG_DON}]}),
  canVat({neo: 'Vàng bạc, núi tiền', ten: 'dòng vàng bạc', 
    vat: [{loai: 'giay', tieuDe: 'Đơn đặt hàng', dong: DONG_DON}]}),
  canVat({neo: 'Cô dâu giấy', ten: 'dòng cô dâu', 
    vat: [{loai: 'giay', tieuDe: 'Đơn đặt hàng', dong: DONG_DON}]}),
  canVat({neo: 'Tôi đọc dòng ấy', ten: 'đọc ba lần', 
    vat: [{loai: 'giay', tieuDe: 'Đơn đặt hàng', dong: DONG_DON}], them: [{loai: 'mach', nhip: 30}]}),
  chuyenCanh({neo: 'Tôi cao đúng', ten: 'một mét sáu hai', phong: [1.9, 2.1], tam: {mat: DONG}, an: [QG],
    chuyen: {ra: 'den', dai: 1.0},
    nguoi: {dong: {bieu: 'so', run: true, moHoi: true, nhin: 0}}}),
];


// ======================================================================== ghép thành composition
const CANH: {neo: string; dan: DanCanh; nhip: Nhip[]; mo: [boolean, boolean]}[] = [
  {neo: 'Tiếng phanh xe', dan: DAN, nhip: NHIP6, mo: [true, false]},
  {neo: 'Ông đứng dậy, rút trong túi áo', dan: ketThuc(DAN, NHIP6), nhip: NHIP7, mo: [false, true]},
];
const HET = 'Còn lúc này, tôi vẫn đứng';

const chia = (cau: Cau[]) => {
  let tu = 0;
  const mo = CANH.map((c) => (tu = timCau(cau, c.neo, tu)));
  const het = Math.round(cau[timCau(cau, HET, tu)].start * FPS);
  return CANH.map((c, k) => ({...c, i0: mo[k], tu: Math.round(cau[mo[k]].start * FPS), den: k + 1 < CANH.length ? Math.round(cau[mo[k + 1]].start * FPS) : het}));
};

export type ThuKhuonProps = {cau: Cau[]};
export const tinhThuKhuon: CalculateMetadataFunction<ThuKhuonProps> = async ({props}) => {
  const cau: Cau[] = await (await fetch(staticFile('ld001/cau.json'))).json();
  const ds = chia(cau);
  return {props: {...props, cau}, durationInFrames: ds[ds.length - 1].den - ds[0].tu};
};

export const ThuKhuon: React.FC<ThuKhuonProps> = ({cau}) => {
  const ds = chia(cau);
  const goc = ds[0].tu;
  return (
    <AbsoluteFill style={{backgroundColor: '#000'}}>
      {ds.map((k) => (
        <Sequence key={k.neo} from={k.tu - goc} durationInFrames={k.den - k.tu} name={k.neo}>
          <CanhCtx.Provider value={{cau, i0: k.i0, tu: k.tu, dur: k.den - k.tu, fps: FPS}}>
            <CanhNhip dan={k.dan} nhip={k.nhip} mo={k.mo} />
          </CanhCtx.Provider>
          <Audio src={staticFile('ld001/giong-tam.wav')} trimBefore={k.tu} trimAfter={k.den} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
