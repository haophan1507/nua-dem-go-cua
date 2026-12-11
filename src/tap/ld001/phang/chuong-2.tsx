// Chương 2 ld001 bản nét phẳng: cảnh 5–7, bác Lương, ông Tần, nắm ngón út và đọc đơn.
// Mỗi cảnh là một dàn cảnh (DAN*) và một mảng nhịp (NHIP*). Thời điểm chỉ neo vào câu kể.
// Quy ước cho script xem ảnh tĩnh: mỗi nhịp viết dạng `neo: '...', [lech: n,] ten: '...'`, mỗi cảnh mở bằng `// @@canh N`.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {TayTronCan, HaiTayNam} from '../../../hoat-hinh/phang/ban-tay';
import {ChuoiHat, DonDatHang, GiayGiayTheu, PhongBiNen, XoGo} from '../../../hoat-hinh/phang/dao-cu';
import {NguoiPhang as Nguoi, type BieuCam} from '../../../hoat-hinh/phang/NguoiPhang';
import {CanhNhip, ketThuc, useNhip, type DanCanh, type Di, type Khoang, type Nhip, type NhipChung, type Noi, type Tg, type Them} from '../../../hoat-hinh/phang/nhip';
import {canMat, canVat, diQua, dungNoi, hoiUc, type DongGiay, type ThamDungNoi} from '../../../hoat-hinh/phang/khuon';
import {DOAN, type VaiPhang} from '../../../hoat-hinh/phang/vai';
import type {TuThe} from '../../../hoat-hinh/phang/ao';
import {KieuHoa} from '../../../hoat-hinh/phang/canh/khoi/do-lon-2';
import {DAN_CUOI_CANH4, OToLat} from './chuong-1';

const DONG = 'dong';
const LUONG = 'luong';
const TAN = 'tan';
const QG = 'qg';
const Y = 1030;
const NEN_TIEM = 'tiem-chay';
const BuiNang: Them = {loai: 'tro', so: 25, mau: 'rgba(255,250,230,0.8)', seed: 'bui-nang-c2', vung: [500, 300, 1600, 1000]};

// Xô của bác Lương có một vết nứt dọc thân, giữ cùng nét vẽ với đạo cụ chung.
const XoNut: React.FC = () => (
  <g>
    <XoGo nuoc={false} />
    <path d="M 20 58 L 10 76 L 22 91 L 12 119" fill="none" stroke="#1b1414" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
  </g>
);
const XoDat: React.FC = () => <g transform="scale(1.2)"><XoNut /></g>;

// Hai bàn tay tròn khi bác Lương xem tay thợ; chỉ nét chai sạn được thêm, không vẽ ngón.
const TayTho: React.FC<{miet?: boolean}> = ({miet = false}) => {
  const f = useCurrentFrame();
  const d = miet ? Math.sin(f / 14) : 0;
  return (
    <>
      <TayTronCan x={900} y={660} s={1.25} tuDuoi da="#f5d5b8" mauTay="#2e3452" seed="tay-dong-tho" />
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
        <g transform="translate(900 660)" stroke="#1b1414" strokeWidth={3}>
          <ellipse cx={-78} cy={-30} rx={30} ry={15} transform="rotate(-25 -78 -30)" fill="#e3b58e" />
          <ellipse cx={48} cy={-92} rx={22} ry={12} transform="rotate(35 48 -92)" fill="#e3b58e" />
          <ellipse cx={95} cy={10} rx={16} ry={24} fill="#e3b58e" />
          <path d="M -30 25 L 40 70" stroke="#b0453a" strokeWidth={6} strokeLinecap="round" />
        </g>
      </svg>
      <TayTronCan x={1110 + d * 60} y={470 + d * 25} s={0.95} xoay={-40} da="#d9a77f" mauTay="#8d8d94" seed="tay-luong-tho" />
    </>
  );
};

// Ông Tần lấy nét tóc bạc, mắt và tuổi từ vai dv-dai-gia, nhưng đổi dáng gầy và áo dài than theo kịch bản.
// Vai gốc trong kho mặc vest và có dáng phục phịch nên chưa dùng trực tiếp được.
const VAI_TAN: VaiPhang = {
  ...DOAN['dv-dai-gia'],
  ten: 'Ông Tần, tóc muối tiêu chải ngược, áo dài than',
  toc: '#8a8a92', kieuToc: 'chaiDau',
  ao: {kieu: 'aoDai', mau: '#3b3b44', phu: '#8d8d94'},
  dang: {cao: 1.06, rong: 0.95},
};

type TanDang = {
  x?: number; y?: number; tu?: TuThe; noi?: Noi[]; di?: Di; bieu?: BieuCam;
  tayT?: number | [Tg, number][]; tayP?: number | [Tg, number][];
  cui?: number | [Tg, number][]; nhinY?: number; quay?: number; nhin?: number;
  camP?: React.ReactNode; camT?: React.ReactNode; run?: Khoang; giat?: Tg[];
};

const OngTan: React.FC<TanDang> = ({x = 1150, y = Y, tu = 'dung', noi = [], di, bieu = 'thuong', tayT = 8, tayP = 8, cui = 0, nhinY = 0, quay = -0.65, nhin = -1, camP, camT, run, giat = []}) => {
  const {at, dur, moc, noi: docNoi, khoang} = useNhip();
  const f0 = di?.tu === undefined ? 0 : at(di.tu);
  const f1 = Math.max(f0 + 1, di?.den === undefined ? dur : at(di.den));
  const xx = di ? [[0, x], [f0, x], [f1, di.x]] as [number, number][] : x;
  const hien = di?.vao ? [f0, dur + 1] as [number, number] : di?.ra ? [0, f1] as [number, number] : undefined;
  return (
    <Nguoi x={xx} y={y} s={1.2} vai={VAI_TAN} tu={tu} seed="ong-tan" quay={quay} nhin={nhin} nhinY={nhinY}
      bieu={[[0, bieu]]} noi={noi.map(docNoi)} tayT={moc(tayT, 8)} tayP={moc(tayP, 8)} cui={moc(cui, 0)}
      cam={{T: camT ?? <ChuoiHat />, P: camP}} run={khoang(run)} giat={giat.map(at)} hien={hien} />
  );
};

const TAN_CUA: TanDang = {x: 1250, y: Y, tu: 'dung'};
const TAN_DUNG: TanDang = {x: 1150, y: Y, tu: 'dung'};
const TAN_NGOI: TanDang = {x: 1150, y: Y - 56 * 1.2, tu: 'ngoi'};

// DungNoi vẫn giữ máy quay và trạng thái của bộ khung; người ông Tần được thay bằng vai áo dài ở trên.
const tanDung = (p: NhipChung & ThamDungNoi & {tan?: TanDang}): Nhip => {
  const {tan = TAN_DUNG, ...rest} = p;
  const nguoi = {...rest.nguoi};
  if (tan.di) nguoi[TAN] = {...nguoi[TAN], di: tan.di};
  return dungNoi({...rest, nguoi, an: [...(rest.an ?? []), TAN], giua: <>{rest.giua}<OngTan {...tan} /></>});
};

// Ghế đẩu gỗ cũ (không lưng): ghế có lưng ló thành một que ở mép khung khi cận Đồng.
const Ghe: React.FC = () => (
  <g transform="scale(1.2)" stroke="#1b1414" strokeWidth={6} strokeLinejoin="round">
    <rect x={-62} y={-60} width={124} height={16} rx={3} fill="#5a3a26" />
    <rect x={-54} y={-44} width={12} height={44} fill="#3e281b" />
    <rect x={42} y={-44} width={12} height={44} fill="#3e281b" />
  </g>
);
const BanGoAmKhoi: React.FC = () => (
  <g>
    <rect x={-190} y={-222} width={380} height={42} rx={5} fill="#3b271c" stroke="#1b1414" strokeWidth={7} />
    <rect x={-166} y={-180} width={30} height={180} fill="#2c1c15" stroke="#1b1414" strokeWidth={7} />
    <rect x={136} y={-180} width={30} height={180} fill="#2c1c15" stroke="#1b1414" strokeWidth={7} />
    <path d="M -178 -202 H 178" stroke="#6a4530" strokeWidth={5} opacity={0.45} />
  </g>
);
const MatBanCan: React.FC = () => (
  <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
    <rect x={0} y={640} width={1920} height={440} fill="#2b1c15" stroke="#1b1414" strokeWidth={10} />
    <path d="M 0 700 H 1920 M 0 910 H 1920" stroke="#65432e" strokeWidth={9} opacity={0.45} />
  </svg>
);

// Cận ông Tần miết ngón út: HaiTayNam giữ đúng hai lớp tay, chuyển động chậm mô phỏng đường miết.
const MietNgonUt: React.FC<{lan?: boolean}> = ({lan = false}) => {
  const f = useCurrentFrame();
  const d = Math.sin(f / (lan ? 12 : 20));
  return <HaiTayNam x={960 + d * 34} y={570 + d * 22} s={0.88} xoay={d * 1.5} khep={-100} mauTayTo="#3b3b44" mauTayNho="#2e3452" seed="miet-ngon-ut" />;
};

const CauCaNam: React.FC = () => (
  <>
    <svg width={460} height={460} style={{position: 'absolute', left: 0, top: 0}}>
      <rect x={40} y={300} width={380} height={40} rx={6} fill="#6a4a32" stroke="#1b1414" strokeWidth={7} />
      <rect x={50} y={340} width={16} height={70} fill="#4a3222" stroke="#1b1414" strokeWidth={6} />
      <rect x={394} y={340} width={16} height={70} fill="#4a3222" stroke="#1b1414" strokeWidth={6} />
      <rect x={60} y={270} width={90} height={34} rx={14} fill="#efe6d2" stroke="#1b1414" strokeWidth={6} />
    </svg>
    <Nguoi x={230} y={300} s={0.62} vai="dv-chang-trai-quyen-quy" tu="nam" seed="cau-ca" bieu={[[0, 'nham']]} />
  </>
);

// Kiệu mới trong lời ông Tần: kiệu hoa giấy còn nguyên vẹn, vẽ bằng code.
const KieuNguyen: React.FC = () => (
  <svg width={300} height={400} viewBox="-290 -650 580 660" style={{position: 'absolute', left: 95, top: 50, overflow: 'visible'}}>
    <KieuHoa chay={0} />
  </svg>
);

// ======================================================================== cảnh 5: bác Lương
const DAN5: DanCanh = {
  ...DAN_CUOI_CANH4,
  nguoi: {
    ...DAN_CUOI_CANH4.nguoi,
    luong: {vai: 'dv-ong-cu', x: 1950, h: -1, an: true, cam: {T: <XoNut />}},
  },
  vat: {
    ...DAN_CUOI_CANH4.vat,
    xo: {C: XoDat, x: 1320, y: Y - 156, an: true},
  },
};

// @@canh 5
export const NHIP5: Nhip[] = [
  diQua({neo: 'Khi tôi còn đang ngồi xổm', ten: 'bác Lương lê bước tới', tam: [DONG, LUONG], phong: [1.0, 1.06],
    nguoi: {luong: {di: {x: 1320, tu: 0.2, den: 4.7, vao: true}, nhin: -1}, dong: {nhin: 1, nhinY: 0.4}}, them: [BuiNang]}),
  dungNoi({neo: 'Tôi quay lại', ten: 'Đồng quay lại', tam: [DONG, LUONG], phong: [1.18, 1.24],
    nguoi: {dong: {giat: [0], bieu: 'lo', nhin: 1}, luong: {nhin: -1}}, them: [BuiNang]}),
  dungNoi({neo: 'Một ông già', lech: 0.2, ten: 'lưng còng, xách xô nứt', tam: [DONG, LUONG], phong: [1.08, 1.14],
    nguoi: {dong: {nhin: 1}, luong: {nhin: -1}}, them: [BuiNang]}),
  canMat({neo: 'Ông mặc bộ áo vải', ten: 'áo vải thô bạc màu', ai: LUONG, phong: [1.55, 1.65],
    nguoi: {luong: {bieu: 'buon', nhin: -0.5}}, them: [BuiNang]}),
  canMat({neo: 'Tôi nhận ra ông ngay', ten: 'Đồng nhận ra bác', ai: DONG, phong: [2.0, 2.12],
    nguoi: {dong: {bieu: 'buon', nhin: 1}}, them: [BuiNang]}),
  dungNoi({neo: 'Bác Lương, sư bá', ten: 'sư bá của cha', tam: [DONG, LUONG], phong: [1.15, 1.23],
    nguoi: {dong: {nhin: 1, bieu: 'buon'}, luong: {nhin: -1, bieu: 'buon'}}, them: [BuiNang]}),
  canMat({neo: 'Bác nhìn tôi', ten: 'bác nhìn Đồng', ai: LUONG, phong: [2.0, 2.12],
    nguoi: {luong: {bieu: 'buon', nhin: -0.6}}, them: [BuiNang]}),
  canMat({neo: 'Đôi mắt đục', ten: 'mắt đỏ hoe sau khói', ai: LUONG, phong: [2.15, 2.25],
    nguoi: {luong: {bieu: 'buon', nhin: -0.4}}, them: [BuiNang]}),
  canMat({neo: 'Môi bác mấp máy', ten: 'môi run, không thành tiếng', ai: LUONG, phong: [2.15, 2.25],
    nguoi: {luong: {bieu: 'buon', nhin: -0.4}}, them: [BuiNang]}),
  canMat({neo: 'Tôi nhớ, sau đám cháy', ten: 'bác đã câm từ đám cháy', ai: DONG, phong: [1.95, 2.08],
    nguoi: {dong: {bieu: 'buon', nhin: 1}}, them: [BuiNang]}),
  dungNoi({neo: 'Bác Lương, tôi nói', ten: 'con là Đồng đây', tam: [DONG, LUONG], phong: [1.2, 1.3],
    nguoi: {dong: {noi: ['Bác Lương, tôi nói', 'Con là Đồng đây'], bieu: 'buon', nhin: 1}, luong: {nhin: -1, bieu: 'buon'}}, them: [BuiNang]}),
  dungNoi({neo: 'Bác đặt xô xuống', ten: 'đặt xô, bước tới nắm tay', tam: [DONG, LUONG], phong: [1.05, 1.12],
    doi: {dong: {tu: 'dung', x: 820}, luong: {cam: {T: null}}, xo: {an: false}},
    nguoi: {luong: {di: {x: 1120, tu: 0.1, den: 1.5}, tayP: [[1.2, 8], [2.0, 65]]}, dong: {nhin: 1, tayP: [[1.2, 8], [2.0, 55]]}}, them: [BuiNang]}),
  dungNoi({neo: 'Bác không nắm', ten: 'không phải cách chào người trẻ', tam: [DONG, LUONG], phong: [1.35, 1.45],
    nguoi: {luong: {toi: {P: {giua: [DONG, LUONG], dy: 10}}}, dong: {toi: {P: {giua: [DONG, LUONG], dy: 10}}, bieu: 'lo'}}, them: [BuiNang]}),
  canVat({neo: 'Bác lật bàn tay tôi lên', ten: 'miết các vết chai trên tay thợ', nen: NEN_TIEM, phong: [1.0, 1.06],
    vat: [{loai: 'node', node: <TayTho miet />}], them: [BuiNang]}),
  canMat({neo: 'Bác lật bàn tay tôi lên', lech: 2.6, ten: 'bác cúi xem vết chai', ai: LUONG, phong: [1.9, 2.0],
    nguoi: {luong: {nhinY: 0.8, nhin: -0.6, bieu: 'buon'}}, them: [BuiNang]}),
  canVat({neo: 'Bác lật bàn tay tôi lên', lech: 4.9, ten: 'vết keo chai đầu ngón', nen: NEN_TIEM, phong: [1.06, 1.12],
    vat: [{loai: 'node', node: <TayTho miet />}], them: [BuiNang]}),
  dungNoi({neo: 'Thợ hàng mã nhìn tay nhau', ten: 'nhìn tay như bắt mạch', tam: [DONG, LUONG], phong: [1.3, 1.38],
    nguoi: {luong: {toi: {P: {giua: [DONG, LUONG], dy: 10}}, nhinY: 0.7, nhin: -1}, dong: {toi: {P: {giua: [DONG, LUONG], dy: 10}}, nhinY: 0.5, nhin: 1}}, them: [BuiNang]}),
  dungNoi({neo: 'Bác gật đầu', ten: 'bác gật rất nhẹ một lần', tam: [DONG, LUONG], phong: [1.22, 1.3],
    nguoi: {luong: {cui: [[0.2, 0], [0.6, 0.32], [1.2, 0]], bieu: 'buon'}, dong: {nhin: 1, bieu: 'buon'}}, them: [BuiNang]}),
  dungNoi({neo: 'Rồi bác cúi xuống', ten: 'cúi nhặt đôi giày giấy', tam: [DONG, LUONG], phong: [1.08, 1.16],
    doi: {luong: {tu: 'xom', x: 1120, cam: {T: null, P: null}}},
    nguoi: {luong: {tayT: [[0.2, 8], [1.2, 65]], tayP: [[0.2, 8], [1.2, 65]], nhinY: 0.8}, dong: {nhin: 1, nhinY: 0.6, bieu: 'lo'}}, them: [BuiNang]}),
  dungNoi({neo: 'Rồi bác cúi xuống', lech: 4.5, ten: 'nâng giày giấu vào vạt áo', tam: [DONG, LUONG], phong: [1.2, 1.3],
    doi: {luong: {tu: 'dung', x: 1120, cam: {T: 'giayGiayDoi'}}, giay: {an: true}},
    nguoi: {luong: {tayT: 22, tayP: 22, bieu: 'buon'}, dong: {nhin: 1, bieu: 'lo'}}, them: [BuiNang]}),
  canVat({neo: 'Tay bác run', ten: 'tay bác run quanh đôi giày', nen: NEN_TIEM, phong: [1.0, 1.05],
    vat: [{loai: 'node', node: <TayTronCan x={960} y={700} s={0.9} run tuDuoi da="#d9a77f" mauTay="#8d8d94" seed="tay-luong-giay"><g transform="translate(0 -14) scale(0.55)"><GiayGiayTheu doi /></g></TayTronCan>}], them: [BuiNang]}),
  diQua({neo: 'Tôi chưa kịp hỏi', lech: 0.2, ten: 'bác xách xô đi vào hẻm', tam: [DONG, LUONG], phong: [1.0, 1.06],
    doi: {luong: {x: 1120, cam: {T: <XoNut />, P: null}}, xo: {an: true}},
    nguoi: {luong: {di: {x: 2050, tu: 0.1, den: 4.4, ra: true}, nhin: 1}, dong: {nhin: 1, bieu: 'lo'}}, them: [BuiNang]}),
  canMat({neo: 'Bác vừa làm gì', ten: 'Đồng đứng im tự hỏi', ai: DONG, phong: [1.95, 2.08],
    nguoi: {dong: {bieu: 'lo', nhin: 1}}, them: [BuiNang]}),
  canMat({neo: 'Tại sao bác lại lấy', lech: 0.5, ten: 'vì sao lấy đôi giày đi', ai: DONG, phong: [2.05, 2.18], cang: true,
    nguoi: {dong: {bieu: 'so', nhin: 1}}, them: [BuiNang]}),
];
export const Canh5: React.FC = () => <CanhNhip dan={DAN5} nhip={NHIP5} mo={[false, false]} />;
const DAN_CUOI_CANH5 = ketThuc(DAN5, NHIP5);

// Hai bên đường: sạp hạ cửa (tấm chắn trượt xuống), người bán đứng nền cúi đầu, không ai ngẩng lên.
const DamDongCui: React.FC = () => {
  const f = useCurrentFrame();
  const ha = (t0: number, cao: number) => Math.min(1, Math.max(0, (f - t0) / 22)) * cao;
  return (
    <>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
        {[[110, 20], [1480, 60], [1690, 95]].map(([x, t], k) => (
          <g key={k}>
            <rect x={x} y={520} width={170} height={18} fill="#4b3526" stroke="#1b1414" strokeWidth={5} />
            <rect x={x + 6} y={538} width={158} height={ha(t, 250)} fill="#6b4a33" stroke="#1b1414" strokeWidth={5} />
          </g>
        ))}
      </svg>
      {[[330, 0, 'dv-dan-lang-nu'], [520, 18, 'dv-dan-lang-nam'], [1380, 40, 'dv-dan-lang-nam']].map(([x, t, vai], k) => (
        <Nguoi key={k} x={x as number} y={800} s={0.62} vai={vai as string} seed={`ban-cui-${k}`} quay={0.2} nhin={0} bieu={[[0, 'buon']]}
          cui={[[0, 0], [(t as number) + 6, 0], [(t as number) + 26, 1]]} tayT={25} tayP={25} />
      ))}
    </>
  );
};

// ======================================================================== cảnh 6: ông Tần tới tiệm
const DAN6: DanCanh = {
  ...DAN_CUOI_CANH5,
  nguoi: {
    ...DAN_CUOI_CANH5.nguoi,
    tan: {vai: 'dv-dai-gia', x: 1550, h: -1, an: true},
    qg: {vai: 'dv-quan-gia', x: 1700, h: -1, an: true, phu: true},
  },
  vat: {
    ...DAN_CUOI_CANH5.vat,
    xe: {C: OToLat(440), x: 2900, y: Y + 5, an: true},
    ghe: {C: Ghe, x: 1150, y: Y, an: true},
    ban: {C: BanGoAmKhoi, x: 930, y: Y - 40},
    phongBi: {C: PhongBiNen, x: 930, y: Y - 258, an: true},
  },
};

// @@canh 6
export const NHIP6: Nhip[] = [
  dungNoi({neo: 'Tiếng phanh xe', ten: 'tiếng phanh ngoài chợ', tam: [DONG], phong: [1.2, 1.3], cang: true, rung: [0],
    nguoi: {dong: {giat: [0], bieu: 'lo', nhin: 1}}, them: [BuiNang]}),
  diQua({neo: 'Chiếc xe đen chạy chậm', ten: 'xe đen dừng trước tiệm', tam: [DONG, 'xe'], phong: [1.0, 1.05],
    nguoi: {xe: {di: {x: 1830, tu: 0.1, den: 1.4, vao: true}}, dong: {nhin: 1}}, them: [BuiNang]}),
  dungNoi({neo: 'Hai bên đường', ten: 'sạp hàng hạ cửa, người bán cúi đầu', tam: [DONG], phong: [1.0, 1.08], giua: <DamDongCui />,
    nguoi: {dong: {nhin: 1, nhinY: 0.3, bieu: 'lo'}}, them: [BuiNang]}),
  dungNoi({neo: 'Chiếc xe dừng ngay trước tiệm', ten: 'xe dừng ngay trước tiệm', tam: [DONG, 'xe'], phong: [1.12, 1.2],
    nguoi: {dong: {nhin: 1, bieu: 'lo', giat: [0.1]}}, them: [BuiNang]}),
  dungNoi({neo: 'Người quản gia mở cửa', ten: 'quản gia mở cửa sau', tam: [DONG, QG], phong: [1.08, 1.14],
    nguoi: {qg: {di: {x: 1700, tu: 0.1, den: 1.0, vao: true}, tayT: 45}, dong: {nhin: 1}}, them: [BuiNang]}),
  tanDung({neo: 'Một người đàn ông bước xuống', ten: 'ông Tần bước xuống xe', tam: [DONG, TAN], phong: [1.05, 1.12],
    tan: {...TAN_CUA, x: 1550, di: {x: 1250, tu: 0.2, den: 2.2, vao: true}}, nguoi: {dong: {nhin: 1, bieu: 'lo'}}, them: [BuiNang]}),
  tanDung({neo: 'Ông chừng sáu mươi', ten: 'áo dài than cài kín cổ', tam: [DONG, TAN], phong: [1.12, 1.2],
    tan: TAN_CUA, nguoi: {dong: {nhin: 1}}, them: [BuiNang]}),
  tanDung({neo: 'Tóc ông bạc đều', ten: 'tóc bạc chải ngược', tam: TAN, phong: [1.75, 1.85], an: [DONG, QG],
    tan: {...TAN_CUA, quay: -0.35, nhin: -0.5}, them: [BuiNang]}),
  canVat({neo: 'Tay trái ông cầm', ten: 'chuỗi trầm trong tay trái', nen: NEN_TIEM, phong: [1.0, 1.06],
    vat: [{loai: 'node', node: <TayTronCan x={960} y={500} s={0.95} da="#f5d5b8" mauTay="#3b3b44" seed="tay-tan-chuoi"><g transform="scale(0.65)"><ChuoiHat /></g></TayTronCan>}], them: [BuiNang]}),
  tanDung({neo: 'Mùi xạ hương', ten: 'xạ hương bay trước ba bước', tam: [DONG, TAN], phong: [1.2, 1.3],
    tan: TAN_CUA, nguoi: {dong: {nhin: 1, ngui: [[0, 2.5]]}},
    them: [BuiNang, {loai: 'mui', tu: 0.1, x0: 1220, y0: 650, x1: 760, y1: 690, mau: 'rgba(210,190,150,0.65)', day: 5, so: 3, bien: 26, mo: 0.65, giua: 40}]}),
  tanDung({neo: 'Ông cười, nụ cười', ten: 'nụ cười quen đứng trước người', tam: [DONG, TAN], phong: [1.35, 1.45],
    tan: TAN_CUA, nguoi: {dong: {nhin: 1, bieu: 'lo'}}, them: [BuiNang]}),
  tanDung({neo: 'Cô Mạc Đồng, ông nói', ten: 'ông Tần gọi tên Đồng', tam: [DONG, TAN], phong: [1.25, 1.34],
    tan: {...TAN_CUA, noi: ['Cô Mạc Đồng, ông nói']}, nguoi: {dong: {nhin: 1}}, them: [BuiNang]}),
  tanDung({neo: 'Giọng ông trầm', ten: 'từng chữ như một con cờ', tam: TAN, phong: [1.7, 1.8], an: [DONG, QG],
    tan: TAN_CUA, them: [BuiNang]}),
  tanDung({neo: 'Tôi là Tần Trọng Sơn', ten: 'tôi chờ cô mười năm', tam: [DONG, TAN], phong: [1.25, 1.35],
    tan: {...TAN_CUA, noi: ['Tôi là Tần Trọng Sơn', 'Tôi chờ cô mười năm']}, nguoi: {dong: {nhin: 1, bieu: 'lo'}}, them: [BuiNang]}),
  tanDung({neo: 'Tôi cúi chào', ten: 'Đồng cúi chào', tam: [DONG, TAN], phong: [1.12, 1.2],
    tan: TAN_CUA, nguoi: {dong: {cui: [[0.1, 0], [0.45, 0.8], [0.9, 0]], nhin: 1}}, them: [BuiNang]}),
  canMat({neo: 'Chờ tôi mười năm', lech: 0.3, ten: 'sống lưng lạnh đi', ai: DONG, phong: [2.05, 2.2], cang: true,
    nguoi: {dong: {bieu: 'so', nhin: 1, moHoi: true}}, them: [BuiNang]}),
  tanDung({neo: 'Ông bước vào tiệm', ten: 'ông Tần bước vào tiệm', tam: [DONG, TAN], phong: [1.02, 1.08],
    doi: {qg: {an: true}}, tan: {...TAN_CUA, di: {x: 1150, tu: 0.1, den: 2.0}}, nguoi: {dong: {nhin: 1}}, them: [BuiNang]}),
  tanDung({neo: 'Ông bước vào tiệm', lech: 1.4, ten: 'nhìn quanh mái sập vách đen, tiếc nuối', tam: [1100, 650], tam1: [1100, 390], phong: [1.08, 1.18],
    tan: {...TAN_DUNG, nhinY: -1, bieu: 'buon'}, nguoi: {dong: {nhinY: -0.8}}, them: [BuiNang]}),
  tanDung({neo: 'Cha cô là bậc thầy', ten: 'cha cô là bậc thầy', tam: [DONG, TAN], phong: [1.3, 1.38],
    tan: {...TAN_DUNG, bieu: 'buon', noi: ['Cha cô là bậc thầy']}, nguoi: {dong: {nhin: 1, bieu: 'buon'}}, them: [BuiNang]}),
  tanDung({neo: 'Cả trấn này không ai', ten: 'không ai đẹp bằng cha', tam: [DONG, TAN], phong: [1.25, 1.34],
    tan: {...TAN_DUNG, noi: ['Cả trấn này không ai']}, nguoi: {dong: {nhin: 1}}, them: [BuiNang]}),
  tanDung({neo: 'Ông ngồi xuống chiếc ghế', ten: 'Đồng phủi bụi kéo ghế', tam: [DONG, TAN], phong: [1.02, 1.08],
    doi: {ghe: {an: false, x: 1450}}, tan: TAN_DUNG,
    nguoi: {dong: {di: {x: 640, tu: 0.1, den: 0.8}, tayT: [[0.4, 8], [0.8, 55], [1.2, 25], [1.6, 55]], tayP: 45, nhin: 1}, ghe: {di: {x: 1150, tu: 0.5, den: 1.6}}},
    them: [BuiNang, {loai: 'tro', so: 16, seed: 'bui-ghe', mau: 'rgba(230,220,195,0.75)', vung: [980, 650, 1260, 980]}]}),
  tanDung({neo: 'Ông ngồi xuống chiếc ghế', lech: 2.0, ten: 'ông Tần ngồi ghế gỗ cũ', tam: [DONG, TAN], phong: [1.12, 1.2],
    doi: {tan: {tu: 'ngoi', x: 1150, y: Y - 56 * 1.2}, dong: {x: 640}, ghe: {x: 1150}}, tan: TAN_NGOI, nguoi: {dong: {nhin: 1}}, them: [BuiNang]}),
  tanDung({neo: 'Con trai cả của ông', ten: 'cậu cả liệt giường', tam: [DONG, TAN], phong: [1.2, 1.3],
    tan: {...TAN_NGOI, bieu: 'buon', noi: ['Con trai cả của ông']}, nguoi: {dong: {nhin: 1, bieu: 'buon'}}, them: [BuiNang]}),
  hoiUc({neo: 'Mười năm không mở mắt', ten: 'hồi ức: cậu cả nằm liệt', kieu: 'bong', quanh: DONG, dx: 330, dy: -250, r: 220, tam: [DONG, TAN], phong: [1.12, 1.18],
    an: [TAN], giua: <OngTan {...TAN_NGOI} bieu="buon" noi={['Mười năm không mở mắt']} />, noi: <CauCaNam />, nguoi: {dong: {nhin: 1, bieu: 'buon'}}, them: [BuiNang]}),
  canMat({neo: 'Thầy thuốc nói còn thở', ten: 'Đồng lặng nghe', ai: DONG, phong: [1.95, 2.05],
    nguoi: {dong: {bieu: 'buon', nhin: 1}}, them: [BuiNang]}),
  tanDung({neo: 'Người trong trấn đã coi', ten: 'trấn coi như cậu mất', tam: [DONG, TAN], phong: [1.25, 1.34],
    tan: {...TAN_NGOI, bieu: 'buon', noi: ['Người trong trấn đã coi']}, nguoi: {dong: {nhin: 1}}, them: [BuiNang]}),
  tanDung({neo: 'Tôi là người cha', ten: 'cận ông Tần: tôi là người cha', tam: TAN, phong: [1.75, 1.85], an: [DONG, QG],
    tan: {...TAN_NGOI, bieu: 'buon', quay: -0.35, nhin: -0.5, noi: ['Tôi là người cha']}, them: [BuiNang]}),
  tanDung({neo: 'Tôi không chịu nổi', ten: 'không nỡ con đi không ai đón', tam: [DONG, TAN], phong: [1.25, 1.35],
    tan: {...TAN_NGOI, bieu: 'buon', noi: ['Tôi không chịu nổi']}, nguoi: {dong: {nhin: 1}}, them: [BuiNang]}),
  tanDung({neo: 'Thầy bói xem cho thằng bé', ten: 'thầy bói bảo làm lễ xung hỷ', tam: [DONG, TAN], phong: [1.22, 1.32],
    tan: {...TAN_NGOI, noi: [['Thầy bói xem cho thằng bé', 0, -2.7]]}, nguoi: {dong: {nhin: 1}}, them: [BuiNang]}),
  canMat({neo: 'Thầy bói xem cho thằng bé', lech: 2.7, ten: 'cưới vợ đẩy bệnh, cưới âm luôn', ai: DONG, phong: [2.0, 2.15],
    nguoi: {dong: {bieu: 'lo', nhin: 1}}, them: [BuiNang]}),
  hoiUc({neo: 'Đủ kiệu, đủ cô dâu', ten: 'đủ kiệu đủ cô dâu', kieu: 'bong', quanh: DONG, dx: 330, dy: -250, r: 220, noi: <KieuNguyen />, tam: [DONG, TAN], phong: [1.12, 1.18],
    an: [TAN], giua: <OngTan {...TAN_NGOI} noi={[['Đủ kiệu, đủ cô dâu', 0, -1.6]]} />, nguoi: {dong: {nhin: 1, bieu: 'lo'}}, them: [BuiNang]}),
  tanDung({neo: 'Đủ kiệu, đủ cô dâu', lech: 2.4, ten: 'đúng hạ nguyên, mười lăm tháng mười', tam: [DONG, TAN], phong: [1.2, 1.3],
    tan: {...TAN_NGOI, noi: [['Đủ kiệu, đủ cô dâu', 2.4, 0]]}, nguoi: {dong: {nhin: 1}}, them: [BuiNang]}),
  tanDung({neo: 'Cả trấn này, tôi chỉ tin', ten: 'cận ông Tần: chỉ tin họ Mạc', tam: TAN, phong: [1.75, 1.85], an: [DONG, QG],
    tan: {...TAN_NGOI, quay: -0.35, nhin: -0.5, noi: ['Cả trấn này, tôi chỉ tin']}, them: [BuiNang]}),
  canMat({neo: 'Cưới âm, người ta còn gọi', ten: 'lời kể về minh hôn', ai: DONG, phong: [1.95, 2.05],
    nguoi: {dong: {bieu: 'lo', nhin: 1}}, them: [BuiNang]}),
  canMat({neo: 'Nghề tôi gặp vài lần', ten: 'nghề từng gặp minh hôn', ai: DONG, phong: [2.0, 2.1],
    nguoi: {dong: {bieu: 'buon', nhin: 1}}, them: [BuiNang]}),
  canMat({neo: 'Chưa ai đặt lễ cưới âm', ten: 'chưa ai đặt cho người còn thở', ai: DONG, phong: [2.05, 2.18], cang: true,
    nguoi: {dong: {bieu: 'so', nhin: 1}}, them: [BuiNang]}),
  tanDung({neo: 'Sao ông không tìm thợ', ten: 'sao không tìm thợ thành phố', tam: [DONG, TAN], phong: [1.2, 1.3],
    tan: TAN_NGOI, nguoi: {dong: {noi: ['Sao ông không tìm thợ'], nhin: 1, bieu: 'lo'}}, them: [BuiNang]}),
  tanDung({neo: 'Ông nhìn tôi, nụ cười', ten: 'nụ cười không đổi', tam: [DONG, TAN], phong: [1.3, 1.4],
    tan: TAN_NGOI, nguoi: {dong: {nhin: 1}}, them: [BuiNang]}),
  tanDung({neo: 'Hàng mã làm cho người', ten: 'người hiểu người đã khuất', tam: [DONG, TAN], phong: [1.22, 1.32],
    tan: {...TAN_NGOI, noi: ['Hàng mã làm cho người']}, nguoi: {dong: {nhin: 1}}, them: [BuiNang]}),
  tanDung({neo: 'Cô là con gái ông Mạc', ten: 'cô là con gái ông Mạc', tam: [DONG, TAN], phong: [1.25, 1.35],
    tan: {...TAN_NGOI, noi: ['Cô là con gái ông Mạc', 'Cô hiểu']}, nguoi: {dong: {nhin: 1, bieu: 'lo'}}, them: [BuiNang]}),
  tanDung({neo: 'Ông không nói thêm gì', ten: 'ông im lặng', tam: [DONG, TAN], phong: [1.3, 1.38],
    tan: TAN_NGOI, nguoi: {dong: {nhin: 1}}, them: [BuiNang]}),
  tanDung({neo: 'Ông chìa ra một phong bì', ten: 'phong bì trên bàn gỗ ám khói', tam: [DONG, TAN], phong: [1.05, 1.12],
    doi: {phongBi: {an: false}}, tan: {...TAN_NGOI, tayT: [[0, 8], [0.8, 58], [2.0, 25]]},
    nguoi: {phongBi: {mo: [[0.4, 0], [1.2, 1]]}, dong: {nhin: 1, nhinY: 0.6}}, them: [BuiNang]}),
  canVat({neo: 'Ba mươi triệu tiền cọc', ten: 'ba mươi triệu tiền cọc', nen: NEN_TIEM, phong: [1.0, 1.05],
    vat: [{loai: 'node', node: <MatBanCan />}, {loai: 'dao', ten: <PhongBiNen />, x: 960, y: 660, s: 4}], them: [BuiNang]}),
  canVat({neo: 'Xong việc, bảy mươi triệu', ten: 'xong việc bảy mươi triệu nữa', nen: NEN_TIEM, phong: [1.03, 1.08],
    vat: [{loai: 'node', node: <MatBanCan />}, {loai: 'dao', ten: <PhongBiNen />, x: 960, y: 660, s: 4}], them: [BuiNang]}),
  canMat({neo: 'Tôi nhìn phong bì', ten: 'Đồng nhìn phong bì', ai: DONG, phong: [1.95, 2.05],
    nguoi: {dong: {bieu: 'lo', nhin: 1, nhinY: 0.6}}, them: [BuiNang]}),
  canVat({neo: 'Ba mươi triệu, gần bằng', ten: 'gần nửa năm lương', nen: NEN_TIEM, phong: [1.0, 1.06],
    vat: [{loai: 'node', node: <MatBanCan />}, {loai: 'dao', ten: <PhongBiNen />, x: 960, y: 660, s: 4}], them: [BuiNang]}),
  canMat({neo: 'Tôi nhớ lời cha dạy', ten: 'nhiều tiền lạ phải đọc kỹ', ai: DONG, phong: [2.0, 2.12],
    nguoi: {dong: {bieu: 'dutKhoat', nhin: 1}}, them: [BuiNang]}),
  tanDung({neo: 'Tôi không nhận tiền', ten: 'cho cháu xem đơn trước', tam: [DONG, TAN], phong: [1.18, 1.28],
    tan: TAN_NGOI, nguoi: {dong: {noi: ['Tôi không nhận tiền'], bieu: 'dutKhoat', nhin: 1}}, them: [BuiNang]}),
  tanDung({neo: 'Ông cười, lần đầu tiên', ten: 'nụ cười nở thật', tam: [DONG, TAN], phong: [1.35, 1.48],
    tan: TAN_NGOI, nguoi: {dong: {nhin: 1, bieu: 'lo'}}, them: [BuiNang]}),
  tanDung({neo: 'Đúng là con gái ông Mạc', ten: 'đúng là con gái ông Mạc', tam: [DONG, TAN], phong: [1.22, 1.32],
    tan: {...TAN_NGOI, noi: ['Đúng là con gái ông Mạc']}, nguoi: {dong: {nhin: 1}}, them: [BuiNang]}),
];
export const Canh6: React.FC = () => <CanhNhip dan={DAN6} nhip={NHIP6} mo={[false, false]} />;
const DAN_CUOI_CANH6 = ketThuc(DAN6, NHIP6);

// ======================================================================== cảnh 7: nắm ngón út, đọc đơn
const DON_DONG: DongGiay[] = [
  {neo: 'Kiệu hoa tám người khiêng', chu: 'Kiệu hoa tám người khiêng, màn đỏ lụa giấy: một chiếc.', y: 250, co: 48},
  {neo: 'Đồng nam đồng nữ', chu: 'Đồng nam đồng nữ: một đôi, cao một thước hai.', y: 380, co: 48},
  {neo: 'Vàng bạc, núi tiền', chu: 'Vàng bạc, núi tiền: hai cặp.', y: 500, co: 48},
  {neo: 'Cô dâu giấy', chu: 'Cô dâu giấy: một người, cao một mét sáu hai, vai gầy, ngón út bên trái cong.', y: 630, co: 50, nhanNeo: 'Tôi đọc dòng ấy'},
];

const DAN7: DanCanh = {...DAN_CUOI_CANH6};

// @@canh 7
export const NHIP7: Nhip[] = [
  tanDung({neo: 'Ông đứng dậy, rút trong túi áo', ten: 'rút đơn đưa bằng hai tay', tam: [DONG, TAN], phong: [1.08, 1.16],
    doi: {tan: {tu: 'dung', x: 1150, y: Y}}, tan: {...TAN_DUNG, tayT: 60, tayP: 45, camT: <DonDatHang />, camP: <ChuoiHat />},
    nguoi: {dong: {nhin: 1, tayP: [[1.8, 8], [3.0, 58]]}}, them: [BuiNang]}),
  tanDung({neo: 'Tôi đưa tay nhận', ten: 'Đồng đưa tay nhận đơn', tam: [DONG, TAN], phong: [1.25, 1.35],
    doi: {dong: {cam: {P: 'donDatHang'}}}, tan: {...TAN_DUNG, tayT: 58, tayP: 30, camT: <g />, camP: <ChuoiHat />},
    nguoi: {dong: {nhin: 1, tayP: 58}}, them: [BuiNang]}),
  canVat({neo: 'Và ông không buông', ten: 'ông không buông tay', nen: NEN_TIEM, phong: [1.0, 1.05],
    vat: [{loai: 'node', node: <HaiTayNam x={960} y={570} s={0.88} khep={0} mauTayTo="#3b3b44" mauTayNho="#2e3452" />}], them: [BuiNang]}),
  canVat({neo: 'Ông giữ tay tôi', ten: 'hai bàn tay bọc lấy nhau', nen: NEN_TIEM, phong: [1.02, 1.08],
    vat: [{loai: 'node', node: <HaiTayNam x={960} y={570} s={0.88} khep={-100} mauTayTo="#3b3b44" mauTayNho="#2e3452" />}], them: [BuiNang]}),
  canVat({neo: 'Ngón cái ông chầm chậm', ten: 'miết ngón út cong', nen: NEN_TIEM, phong: [1.0, 1.04],
    vat: [{loai: 'node', node: <MietNgonUt />}], them: [BuiNang, {loai: 'mach', nhip: 34}]}),
  canMat({neo: 'Ngón cái ông chầm chậm', lech: 3.0, ten: 'Đồng nhìn xuống, nín thở', ai: DONG, phong: [2.0, 2.15], cang: true,
    nguoi: {dong: {bieu: 'so', nhin: 1, nhinY: 0.7}}, them: [BuiNang]}),
  tanDung({neo: 'Ông miết lên đó', ten: 'cận ông Tần cúi nhìn ngón út', tam: TAN, phong: [1.75, 1.85], an: [DONG, QG],
    tan: {...TAN_DUNG, quay: -0.35, nhin: -0.5, nhinY: 0.9, tayT: 50}, them: [BuiNang]}),
  canVat({neo: 'Một lần', ten: 'một hai ba lần', nen: NEN_TIEM, phong: [1.0, 1.04],
    vat: [{loai: 'node', node: <MietNgonUt lan />}], them: [BuiNang]}),
  canMat({neo: 'Quá lâu', ten: 'đếm được nhịp mạch cổ tay', ai: DONG, phong: [2.05, 2.2], cang: true,
    nguoi: {dong: {bieu: 'so', run: true, moHoi: true, nhin: 1, nhinY: 0.7}}, them: [BuiNang, {loai: 'mach', nhip: 30}]}),
  tanDung({neo: 'Tay thợ giỏi', ten: 'mắt không rời ngón út', tam: [DONG, TAN], phong: [1.25, 1.36],
    tan: {...TAN_DUNG, nhinY: 0.9, noi: ['Tay thợ giỏi', 'Cô trời phú một đôi tay giỏi']},
    nguoi: {dong: {bieu: 'so', nhin: 1, nhinY: 0.7}}, them: [BuiNang]}),
  tanDung({neo: 'Tôi rút tay ra', ten: 'Đồng rút tay ra', tam: [DONG, TAN], phong: [1.22, 1.3],
    tan: TAN_DUNG, nguoi: {dong: {tayP: [[0, 58], [0.8, 12]], bieu: 'lo', nhin: 1}}, them: [BuiNang]}),
  tanDung({neo: 'Ông mỉm cười rồi lên xe', ten: 'ông Tần lên xe', tam: [DONG, TAN], phong: [1.0, 1.06],
    doi: {qg: {an: false, x: 1720}}, tan: {...TAN_DUNG, di: {x: 1420, tu: 0.2, den: 1.3}}, nguoi: {dong: {nhin: 1}}, them: [BuiNang]}),
  dungNoi({neo: 'Quản gia đóng cửa', ten: 'quản gia đóng cửa xe', tam: [DONG, QG], phong: [1.1, 1.18],
    doi: {tan: {an: true}}, nguoi: {qg: {tayT: [[0, 8], [0.5, 48], [1.0, 8]]}, dong: {nhin: 1}}, them: [BuiNang]}),
  diQua({neo: 'Chiếc xe đen quay đầu', ten: 'xe rồi đi, xạ hương loãng dần', tam: [DONG, 'xe'], phong: [1.0, 1.06],
    doi: {xe: {lat: true}, qg: {an: true}},
    nguoi: {xe: {di: {x: 3000, tu: 0.2, den: 3.8, ra: true}}, dong: {nhin: 1}},
    them: [BuiNang, {loai: 'mui', tu: 0.2, den: 3.8, x0: 1500, y0: 650, x1: 760, y1: 690, mau: 'rgba(210,190,150,0.4)', day: 4, so: 2, bien: 26, mo: 0.5, giua: 40}]}),
  dungNoi({neo: 'Tôi đứng im một lúc lâu', ten: 'Đồng mở tờ giấy', tam: [DONG], phong: [1.25, 1.35],
    nguoi: {dong: {tayP: [[0, 12], [0.8, 70]], nhinY: [[0.4, 0], [1.0, 0.8]], bieu: 'lo'}}, them: [BuiNang]}),
  canVat({neo: 'Một bản đơn đặt hàng', ten: 'đơn viết tay mực đen', nen: NEN_TIEM,
    vat: [{loai: 'giay', dong: DON_DONG, tieuDe: 'Đơn đặt hàng'}]}),
  canVat({neo: 'Kiệu hoa tám người khiêng', ten: 'kiệu hoa một chiếc', nen: NEN_TIEM,
    vat: [{loai: 'giay', dong: DON_DONG, tieuDe: 'Đơn đặt hàng'}]}),
  canVat({neo: 'Đồng nam đồng nữ', ten: 'đồng nam đồng nữ một đôi', nen: NEN_TIEM,
    vat: [{loai: 'giay', dong: DON_DONG, tieuDe: 'Đơn đặt hàng'}]}),
  canVat({neo: 'Vàng bạc, núi tiền', ten: 'vàng bạc núi tiền hai cặp', nen: NEN_TIEM,
    vat: [{loai: 'giay', dong: DON_DONG, tieuDe: 'Đơn đặt hàng'}]}),
  canVat({neo: 'Đến cuối chỉ có một dòng', ten: 'đến cuối đơn', nen: NEN_TIEM,
    vat: [{loai: 'giay', dong: DON_DONG, tieuDe: 'Đơn đặt hàng'}]}),
  canVat({neo: 'Cô dâu giấy', ten: 'ngón út bên trái cong', nen: NEN_TIEM, cang: true,
    vat: [{loai: 'giay', dong: DON_DONG, tieuDe: 'Đơn đặt hàng'}]}),
  canVat({neo: 'Tôi đọc dòng ấy', ten: 'đọc lại ba lần', nen: NEN_TIEM, cang: true,
    vat: [{loai: 'giay', dong: DON_DONG, tieuDe: 'Đơn đặt hàng'}], them: [{loai: 'mach', nhip: 32}]}),
  canMat({neo: 'Tôi cao đúng một mét sáu hai', ten: 'cao đúng một mét sáu hai', ai: DONG, phong: [2.1, 2.28], cang: true,
    nguoi: {dong: {bieu: 'so', run: true, moHoi: true, nhinY: 0.6}}, them: [BuiNang, {loai: 'mach', nhip: 30}]}),
];
export const Canh7: React.FC = () => <CanhNhip dan={DAN7} nhip={NHIP7} mo={[false, true]} />;

