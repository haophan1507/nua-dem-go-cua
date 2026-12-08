// Chương 1 ld001 bản nét phẳng (2026-12-08, gói B): cảnh 1–4, dựng bằng bộ khuôn nhịp (src/hoat-hinh/phang/nhip.tsx, khuon.tsx).
// Mỗi cảnh là một dàn cảnh (DAN*) và một mảng nhịp (NHIP*). Thời điểm trong nhịp ghi bằng neo câu, không ghi số khung.
// Quy ước cho script xem ảnh tĩnh: mỗi nhịp viết dạng `neo: '...', [lech: n,] ten: '...'`, và mỗi cảnh mở bằng dòng đánh dấu `// @@canh N`.
import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {clamp, ease} from '../../../hoat-hinh/dong';
import {Den, HoiTho, Lua, Tro} from '../../../hoat-hinh/hieu-ung';
import {NguoiPhang} from '../../../hoat-hinh/phang/NguoiPhang';
import {TayTronCan} from '../../../hoat-hinh/phang/ban-tay';
import {DAO_CU, ManhGiayChay, GheGo, Keo, ToCatHangMa, DienThoai} from '../../../hoat-hinh/phang/dao-cu';
import {CanhNhip, ketThuc, useNhip, type DanCanh, type Nhip, type Them, type ThemCtx} from '../../../hoat-hinh/phang/nhip';
import {canMat, canVat, dungNoi, diQua, hoiUc, type VatCanh} from '../../../hoat-hinh/phang/khuon';
import {KhoaCua, Than, Tua} from '../../../hoat-hinh/phang/hieu-ung-phang';

const DONG = 'dong';
const LOC = 'blur(1.4px) saturate(0.78) contrast(0.92)';
const KHO = {nen: 'kho/nen/nen-kho-dem.webp', gio: 'dem' as const, loc: LOC};
const Y = 1010;

// ---------------------------------------------------------------- hiệu ứng dùng riêng cho chương 1
const DEN_TREN: Them = {loai: 'den', x: 960, y: 240, r: 730, mau: 'rgba(255,165,65,0.85)', muc: 0.55, seed: 'kho-tren'};
const KIEU_DO: Them = {loai: 'den', x: 1300, y: 760, r: 520, mau: 'rgba(230,40,30,0.5)', muc: 0.35, seed: 'kho-do'};

// Tường lửa mở đầu: hai hàng lửa, quầng đỏ, tàn bay
const TuongLua: React.FC = () => (
  <>
    {[180, 560, 960, 1360, 1740].map((x, k) => <Lua key={x} x={x} y={800} rong={420} muc={1.3} seed={`chay-sau-${k}`} />)}
    {[360, 760, 1160, 1560].map((x, k) => <Lua key={x} x={x} y={1070} rong={360} muc={1.1} seed={`chay-truoc-${k}`} />)}
    <Den x={960} y={800} r={900} mau="rgba(255,120,40,0.8)" muc={0.6} seed="chay" />
    <Tro so={40} seed="tro-chay" mau="rgba(255,180,90,0.9)" />
  </>
);

// Lửa chập chờn hắt lên mặt (cận mặt Đồng nói "đốt cho hết")
const AnhLua: React.FC<{x: number; y: number; r?: number}> = ({x, y, r = 260}) => {
  const f = useCurrentFrame();
  return <Den x={x} y={y} r={r} mau="rgba(255,120,40,0.85)" muc={0.42 + 0.15 * Math.sin(f / 3)} seed="lua-mat" />;
};

// Than âm ỉ dưới sàn rồi lửa lóe trong mắt
const ThanLoe: React.FC<ThemCtx> = ({at}) => {
  const f = useCurrentFrame();
  const t = at('Đó là mùi');
  const loe = Math.max(0, Math.sin(f / 2.2)) * interpolate(f, [0, 8, t + 30, t + 60], [0, 0.8, 0.3, 0], clamp);
  return (
    <>
      <Than tu={t} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 60%, rgba(255,110,30,0.65), rgba(255,60,0,0) 70%)', opacity: loe, mixBlendMode: 'screen'}} />
    </>
  );
};
const ThemThan: Them = {loai: 'C', C: ThanLoe, lop: 'man'};

const TuaDo: Them = {loai: 'C', C: () => <Tua x={1150} y={452} so={6} cach={60} dai={170} />, lop: 'may'};

// Chỗ lõm trên màn kiệu: bóng tối mềm lớn dần như có ai vừa ngồi xuống
const ChoLom: React.FC<ThemCtx> = ({dur}) => {
  const f = useCurrentFrame();
  const k = interpolate(f, [0, dur], [0.35, 1], {...clamp, easing: ease});
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      <ellipse cx={1170} cy={650} rx={90 + 80 * k} ry={130 + 110 * k} fill="#0b0707" opacity={0.3 + 0.3 * k} style={{filter: 'blur(26px)'}} />
    </svg>
  );
};
const ThemLom: Them = {loai: 'C', C: ChoLom, lop: 'may'};

// Ngọn đèn dầu trên đống giấy bạc: quầng vàng cam run rẩy
const QuangDen: React.FC<ThemCtx> = () => {
  const f = useCurrentFrame();
  return <Den x={330} y={780} r={480} mau="rgba(255,170,70,0.9)" muc={0.55 + 0.12 * Math.sin(f / 2.3) * Math.sin(f / 5.1)} seed="den-giay" />;
};
const ThemQuangDen: Them = {loai: 'C', C: QuangDen, lop: 'may'};

const DongGiay: React.FC = () => (
  <g>
    {[0, 1, 2, 3, 4, 5].map((k) => (
      <rect key={k} x={-120 + (k % 2) * 10} y={-22 * (k + 1)} width={240} height={24} rx={3} fill={k % 2 ? '#d9d6cf' : '#c9c5bb'} stroke="#1b1414" strokeWidth={5}
        transform={`rotate(${(k % 3 - 1) * 2} 0 ${-22 * k})`} />
    ))}
  </g>
);

// Cửa kho khóa ngoài: ổ khóa to, chìa xoay hai vòng ở nhịp `tu`
const CuaKhoa: React.FC<{tu?: string}> = ({tu}) => {
  const {at} = useNhip();
  const a = tu ? at(tu) : -1;
  return <AbsoluteFill style={{left: -96, top: -54}}><KhoaCua xoayTu={a < 0 ? -1 : a} xoayDen={a < 0 ? -1 : a + 50} /></AbsoluteFill>;
};

// Ký ức: cha ngồi hút thuốc lào (bong bóng), bé gái nằm gối đầu trên đùi cha, cha dạy con đọc, đốt đồ
const Cha: React.FC = () => (
  <NguoiPhang x={200} y={510} s={0.95} vai="dv-dan-ong-gay" tu="ngoi" seed="cha" quay={-0.3} bieu={[[0, 'buon']]} nhinY={-0.3} />
);

const TIEM_KY = 'kho/nen/nen-tiem-hang-ma-dem.webp';
const ChaNgu: React.FC = () => (
  <>
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      <g transform="translate(960 1030)"><GheGo lung="T" s={1.2} /></g>
    </svg>
    <NguoiPhang x={980} y={1010 - 56 * 1.2} s={1.2} vai="dv-dan-ong-gay" tu="ngoi" seed="cha-ky" quay={0.3} bieu={[[0, 'buon']]} nhinY={0.5} />
    <NguoiPhang x={1085} y={965} s={1.0} vai="dv-be-gai" tu="nam" seed="be-ngu" bieu={[[0, 'nham']]} />
  </>
);
const ChaLam: React.FC = () => (
  <NguoiPhang x={1150} y={Y} s={1.2} vai="dv-dan-ong-gay" seed="cha-lam" lat quay={0.7} nhin={1} nhinY={0.6} bieu={[[0, 'thuong']]} tayT={50} tayP={50}
    cam={{T: <ToCatHangMa />, P: <Keo />}} />
);
const ChaDay: React.FC = () => (
  <>
    <NguoiPhang x={700} y={Y} s={1.2} vai="dv-dan-ong-gay" seed="cha-day" lat quay={0.9} nhin={1} bieu={[[0, 'thuong']]} noi={[[0, 600]]} />
    <NguoiPhang x={1120} y={Y} s={1.0} vai="dv-be-gai" seed="be-doc" quay={-0.5} nhin={-1} bieu={[[0, 'dutKhoat']]} noi={[[10, 600]]} />
  </>
);

// ======================================================================== cảnh 1
const DAN1: DanCanh = {
  ...KHO, y: Y, s: 1.2,
  nguoi: {
    dong: {vai: 'dv-co-gai-tre', x: 700, lat: true, h: 1},
  },
  vat: {
    kieu: {src: 'ld001/kieu-hoa.webp', x: 1300, y: Y, cao: 640, bong: 820, loc: 'brightness(0.85) saturate(0.9)', an: true},
    xe: {src: 'kho/dc/bang-09-3.webp', x: -700, y: 1000, cao: 300, bong: 600, an: true},
    giayBac: {C: DongGiay, x: 330, y: Y, an: true},
    denBan: {src: 'kho/dc/bang-01-1.webp', x: 330, y: Y - 132, cao: 130, an: true},
  },
};
const PHO = {nen: 'kho/nen/nen-pho-tran-ngay.webp', gio: 'ngay' as const, loc: 'blur(1.4px) saturate(0.75) brightness(1.05)'};

// @@canh 1
export const NHIP1: Nhip[] = [
  dungNoi({neo: 'Cha tôi mất', ten: 'tường lửa', nen: 'kho/nen/nen-tiem-chay-dem.webp', gio: 'dem', loc: LOC, an: [DONG], tam: [960, 560], phong: [1.0, 1.1],
    them: [{loai: 'C', C: TuongLua, lop: 'may'}, {loai: 'chu', chu: 'MƯỜI NĂM TRƯỚC', tu: 0.2, den: 2.9, x: 960, y: 180, co: 84, xoay: -3}]}),
  dungNoi({neo: 'Mười năm sau', ten: 'xe đen tới đón', ...PHO, tam: [1000, 700], tam1: [1150, 700], phong: [1.0, 1.08],
    doi: {dong: {x: 1420}},
    nguoi: {xe: {di: {x: 760, tu: 0.3, den: 2.4, vao: true}}, dong: {nhin: -1, bieu: 'thuong', tayP: [[1.0, 8], [1.6, 30]]}},
    them: [{loai: 'chu', chu: 'MƯỜI NĂM SAU', tu: 0.3, den: 2.6, x: 960, y: 170, co: 84, xoay: -3}]}),
  dungNoi({neo: 'Mười năm sau', lech: 3.6, ten: 'nhờ làm lễ cưới', ...PHO, tam: [DONG, 'xe'], phong: [1.12, 1.2],
    nguoi: {dong: {nhin: -1, bieu: [[0.2, 'lo']], moHoi: [[0.6, 3]]}}}),
  dungNoi({neo: 'Đêm thứ ba', ten: 'khóa trong kho', ...KHO, tam: [DONG], phong: [1.1, 1.14], cang: true,
    doi: {dong: {x: 700}, xe: {an: true}, kieu: {an: false}}, rung: [['Đêm thứ ba', 1.0]],
    nguoi: {dong: {nhin: -1, giat: [['Đêm thứ ba', 1.0]], bieu: [[['Đêm thứ ba', 1.0], 'so']]}, kieu: {sang: 0.26}},
    them: [DEN_TREN, {loai: 'chu', chu: 'CẠCH!', tu: ['Đêm thứ ba', 1.0], x: 260, y: 420, co: 110, xoay: -10}]}),
  dungNoi({neo: 'Giữa kho là', ten: 'kiệu lộ ra', ...KHO, tam: [1150, 640], phong: [1.05, 1.14],
    nguoi: {dong: {nhin: 1, bieu: 'lo'}, kieu: {sang: [[0, 0.26], [1.3, 1]]}}, them: [DEN_TREN, KIEU_DO]}),
  dungNoi({neo: 'Nó tự rung lên', ten: 'kiệu tự rung, có tiếng ho', ...KHO, tam: [1150, 640], phong: [1.05, 1.16], cang: true,
    rung: [0.1, ['Bên trong có người ho', 0.1]],
    nguoi: {kieu: {rung: [[0.1, 60, 1.4], [['Bên trong có người ho', 0.1], 20, 0.5]]},
      dong: {nhin: 1, giat: [0.1, ['Bên trong có người ho', 0.1]], bieu: [[0.1, 'so']], run: [[0.1, 1.6]], tayT: [[1.7, 8], [2.0, 40]], tayP: [[1.7, 8], [2.0, 40]]}},
    them: [DEN_TREN, KIEU_DO,
      {loai: 'chu', chu: 'RUNG... RUNG...', tu: 0.2, den: 'Bên trong có người ho', x: 1300, y: 300, co: 80, xoay: 4},
      {loai: 'chu', chu: 'khụ... khụ...', tu: ['Bên trong có người ho', 0.2], x: 1320, y: 330, co: 70, xoay: -4, mau: '#cfd8e6'}]}),
  hoiUc({kieu: 'bong', neo: 'Tiếng ho ấy tôi nhớ', ten: 'hồi ức cha hút thuốc lào', ...KHO, quanh: DONG, tam: [DONG, 'kieu'], phong: [1.12, 1.18], dx: 250, dy: -330, r: 195,
    noi: <Cha />, tuBong: 0.4,
    nguoi: {dong: {nhin: 0.4, nhinY: [[0, 0], [0.7, -0.8]], bieu: [[0.5, 'buon']], tayT: 40, tayP: 12}}, them: [DEN_TREN, KIEU_DO]}),
  dungNoi({neo: 'Tôi áp tay lên', ten: 'áp tay lên màn kiệu', ...KHO, tam: [DONG, 'kieu'], phong: [1.08, 1.18],
    nguoi: {dong: {di: {x: 1010, tu: 0.2, den: 1.8}, tayP: [[1.6, 8], [2.6, 85]], noi: [['Tôi áp tay lên', 3.2, 0]], bieu: 'buon'}}, them: [DEN_TREN, KIEU_DO]}),
  canMat({neo: 'Lần này', ten: 'sẽ đốt cho hết', ai: DONG, phong: [2.1, 2.25],
    nguoi: {dong: {bieu: 'dutKhoat', noi: [['Lần này', 0, 0]]}}, them: [DEN_TREN, {loai: 'C', C: () => <AnhLua x={1110} y={640} />, lop: 'may'}]}),
  dungNoi({neo: 'Cạch', ten: 'kiệu nghiêng', ...KHO, tam: [DONG, 'kieu'], phong: [1.0, 1.07], rung: [0],
    nguoi: {dong: {bieu: 'so', giat: [0.05], tayT: [[0, 10], [0.3, 60]], tayP: [[0, 80], [0.3, 60]], run: [[0.3, 2.5]]},
      kieu: {xoay: [[0, 0], [0.25, -2.2], [{e: 'Chiếc kiệu nghiêng', lech: -1.2}, -2.2], [{e: 'Chiếc kiệu nghiêng', lech: -0.4}, 0]]}},
    them: [DEN_TREN, KIEU_DO, {loai: 'chu', chu: 'CẠCH.', tu: 0, den: 'Chiếc kiệu nghiêng', x: 1320, y: 300, co: 130}]}),
  dungNoi({neo: 'Mấy sợi tua đỏ', ten: 'tua đỏ đung đưa', ...KHO, an: [DONG], tam: [1300, 520], phong: [2.0, 2.2],
    them: [DEN_TREN, KIEU_DO, TuaDo]}),
  canMat({neo: 'Tôi đứng im', ten: 'đứng im', ai: DONG, phong: [1.9, 2.0],
    nguoi: {dong: {bieu: 'so', run: true, moHoi: true, nhin: 0.4}}, them: [DEN_TREN]}),
  canVat({neo: 'Cửa kho khóa', ten: 'ổ khóa to', nen: KHO.nen, phong: [1.0, 1.04], vat: [{loai: 'node', node: <CuaKhoa />}]}),
  canVat({neo: 'Lúc nãy', ten: 'chìa xoay hai vòng', nen: KHO.nen, phong: [1.0, 1.06], vat: [{loai: 'node', node: <CuaKhoa tu="Lúc nãy" />}],
    them: [{loai: 'chu', chu: 'cạch... cạch...', tu: ['Lúc nãy', 1.9], den: ['Lúc nãy', 3.6], x: 1350, y: 360, co: 64, mau: '#d7cdb8'}]}),
  dungNoi({neo: 'Lúc nãy', lech: 3.6, ten: 'tiếng giày đi xa', ...KHO, tam: [DONG], phong: [1.2, 1.26],
    nguoi: {dong: {nhin: -1, nhinY: 0.2, bieu: 'lo', run: true}},
    them: [DEN_TREN,
      {loai: 'chu', chu: 'cộp', tu: 0, den: 0.9, x: 640, y: 880, co: 56, mau: '#a9a091', xoay: 2},
      {loai: 'chu', chu: 'cộp', tu: 0.9, den: 1.8, x: 520, y: 850, co: 46, mau: '#8f877a', xoay: -3},
      {loai: 'chu', chu: 'cộp', tu: 1.8, den: 2.7, x: 410, y: 820, co: 36, mau: '#6f685e', xoay: 2}]}),
  dungNoi({neo: 'Trong kho chỉ còn', ten: 'đèn dầu trên đống giấy', ...KHO, tam: [760, 800], phong: [1.2, 1.28],
    doi: {dong: {x: 1120, h: -1}, giayBac: {an: false}, denBan: {an: false}},
    nguoi: {dong: {nhin: -1, nhinY: 0.6, bieu: 'lo'}}, them: [ThemQuangDen]}),
  dungNoi({neo: 'Mùi giấy ẩm', ten: 'mùi giấy ẩm, keo hồ', ...KHO, tam: [DONG], phong: [1.35, 1.45],
    nguoi: {dong: {nhin: -1, nhinY: -0.4, ngui: [[0, 1.2], ['Mùi keo hồ', 1.6]]}},
    them: [DEN_TREN,
      {loai: 'mui', tu: 0, den: 'Mùi keo hồ', x0: 330, y0: 1000, x1: 955, y1: 690, mau: '#9fb39c', day: 4, so: 2, bien: 16, mo: 0.7, giua: 22},
      {loai: 'mui', tu: 'Mùi keo hồ', den: {e: 'Mùi keo hồ', lech: 1}, x0: 1600, y0: 780, x1: 1285, y1: 690, mau: '#e3c56a', day: 4, so: 2, bien: 16, mo: 0.7, giua: 22}]}),
  dungNoi({neo: 'Và dưới hai mùi', ten: 'mùi khét', ...KHO, tam: [DONG], phong: [1.45, 1.6],
    nguoi: {dong: {nhin: -1, nhinY: -0.3, bieu: [[0.5, 'ngui']], ngui: [[0, 2.4]]}},
    them: [DEN_TREN, {loai: 'mui', tu: 0.2, x0: 1650, y0: 1080, x1: 1290, y1: 700, mau: 'rgba(60,50,48,0.8)', day: 7, so: 3, bien: 18, mo: 0.7, giua: 26}]}),
  canMat({neo: 'Mười năm rồi mà', ten: 'nhận ra ngay', ai: DONG, phong: [2.0, 2.15],
    nguoi: {dong: {bieu: 'buon', nhin: -0.3}}, them: [DEN_TREN]}),
  dungNoi({neo: 'Đó là mùi', ten: 'than âm ỉ dưới sàn', ...KHO, tam: [DONG], phong: [1.35, 1.05],
    doi: {dong: {x: 760, h: 1}},
    nguoi: {dong: {nhin: 1, bieu: [[0.3, 'buon']]}}, them: [DEN_TREN, KIEU_DO, ThemThan]}),
  dungNoi({neo: 'Khụ', ten: 'hai tiếng ho', ...KHO, tam: [DONG, 'kieu'], phong: [1.2, 1.28], cang: true,
    nguoi: {dong: {nhin: 1, bieu: 'so', giat: [0.1, ['Khụ#2', 0.1]]}, kieu: {rung: [[0.1, 14, 0.5], [['Khụ#2', 0.1], 16, 0.6]]}},
    them: [DEN_TREN, KIEU_DO,
      {loai: 'chu', chu: 'khụ', tu: 0.1, den: ['Khụ', 1.0], x: 1320, y: 340, co: 80, mau: '#cfd8e6', xoay: -5},
      {loai: 'chu', chu: 'khụ', tu: ['Khụ#2', 0.1], den: ['Khụ#2', 1.1], x: 1450, y: 400, co: 70, mau: '#cfd8e6', xoay: 4}]}),
  dungNoi({neo: 'Tiếng ho thứ hai', ten: 'khói bốc ra từ kiệu', ...KHO, an: [DONG], tam: [1150, 640], phong: [1.7, 1.85],
    them: [DEN_TREN, KIEU_DO, {loai: 'mui', tu: 0.3, x0: 1170, y0: 760, x1: 1100, y1: 380, mau: 'rgba(190,190,200,0.55)', day: 16, so: 3}]}),
  dungNoi({neo: 'Rồi tấm màn kiệu', ten: 'màn kiệu động đậy', ...KHO, an: [DONG], tam: [1150, 640], phong: [2.0, 2.1],
    nguoi: {kieu: {rung: [[0.2, 30, 0.6]]}}, them: [DEN_TREN, KIEU_DO, ThemLom]}),
  dungNoi({neo: 'Không phải một cái hất lên', ten: 'không phải hất lên, mà lõm xuống', ...KHO, an: [DONG], tam: [1150, 640], phong: [2.0, 2.2],
    them: [DEN_TREN, KIEU_DO, ThemLom, {loai: 'mach', nhip: 30}]}),
  dungNoi({neo: 'Không phải một cái hất lên', lech: 3.0, ten: 'như có ai ngồi xuống', ...KHO, tam: [DONG, 'kieu'], phong: [1.15, 1.22], cang: true,
    doi: {dong: {x: 700}},
    nguoi: {dong: {nhin: 1, bieu: 'so', run: true, moHoi: true, di: {x: 650, tu: 0.3, den: 1.4}}, kieu: {xoay: [[0, 0], [1.0, -1.6]]}},
    them: [DEN_TREN, KIEU_DO, ThemLom]}),
  canMat({neo: 'Tôi ngửi thấy mùi thuốc lào', ten: 'ngửi thấy mùi thuốc lào', ai: DONG, phong: [2.0, 2.15],
    nguoi: {dong: {bieu: 'ngui', ngui: [[0, 4]], nhin: 0.8}},
    them: [DEN_TREN, {loai: 'mui', tu: 0.2, x0: 1150, y0: 760, x1: 870, y1: 690, mau: 'rgba(205,180,130,0.6)', day: 4, so: 2, bien: 14, mo: 0.7, giua: 22}]}),
  dungNoi({neo: 'Đó là mùi thuốc lào', ten: 'mùi ngấm vào gỗ', ...KHO, tam: [DONG, 'kieu'], phong: [1.3, 1.4],
    nguoi: {dong: {nhin: 1, nhinY: -0.2, bieu: 'buon', ngui: [[0.5, 3.5]]}},
    them: [DEN_TREN, KIEU_DO, {loai: 'mui', tu: 0.3, x0: 1300, y0: 800, x1: 870, y1: 695, mau: 'rgba(205,180,130,0.6)', day: 4, so: 2, bien: 14, mo: 0.7, giua: 22}]}),
  hoiUc({kieu: 'khung', neo: 'Tôi từng ngửi nó', ten: 'ngủ gục trên đùi cha', nenKy: TIEM_KY, canh: <ChaNgu />, tam: [960, 700], phong: [1.0, 1.1]}),
  hoiUc({kieu: 'khung', neo: 'Tôi từng ngửi nó', lech: 3.3, ten: 'ngựa giấy chưa dán tai', nenKy: TIEM_KY, canh: <ChaNgu />, tam: [1250, 450], phong: [1.1, 1.22]}),
  diQua({neo: 'Tôi bước thêm một bước', ten: 'bước thêm một bước', ...KHO, tam: [DONG, 'kieu'], phong: [1.08, 1.14],
    nguoi: {dong: {di: {x: 860, tu: 0.1, den: 1.2}, nhin: 1}}, them: [DEN_TREN, KIEU_DO]}),
  dungNoi({neo: 'Gạch dưới chân', ten: 'gạch lạnh như đá mộ', ...KHO, tam: [860, 960], phong: [1.7, 1.8],
    nguoi: {dong: {nhin: 1}},
    them: [{loai: 'den', x: 860, y: 1010, r: 330, mau: 'rgba(120,170,255,0.5)', muc: 0.35, seed: 'lanh'}]}),
  canMat({neo: 'Nhiệt độ trong kho', ten: 'hơi thở thành khói', ai: DONG, phong: [2.1, 2.25],
    nguoi: {dong: {bieu: 'so', nhin: 1}},
    them: [DEN_TREN, {loai: 'C', C: ({at}) => <HoiTho x={895} y={720} tu={at('Nhiệt độ trong kho') + 10} chuKy={2.2} />, lop: 'may'}]}),
  hoiUc({kieu: 'khung', neo: 'Nhà tôi làm hàng mã', ten: 'bốn đời làm hàng mã', nenKy: TIEM_KY, canh: <ChaLam />, tam: [800, 650], phong: [1.0, 1.1]}),
  hoiUc({kieu: 'khung', neo: 'Cha dạy tôi nhiều điều', ten: 'cha dạy đọc', nenKy: TIEM_KY, canh: <ChaDay />, tam: [960, 650], phong: [1.0, 1.1]}),
  hoiUc({kieu: 'khung', neo: 'Cha dạy tôi nhiều điều', lech: 3.4, ten: 'đọc mỗi lần đốt đồ', nenKy: TIEM_KY, canh: <ChaDay />, tam: [960, 650], phong: [1.1, 1.2]}),
  canMat({neo: 'Đốt hàng mã phải', ten: 'đốt cho hết', ai: DONG, phong: [2.0, 2.2],
    nguoi: {dong: {bieu: 'dutKhoat', noi: [['Đốt hàng mã phải', 0, 0]], nhin: 1}}, them: [DEN_TREN]}),
  canVat({neo: 'Chừa lại một mảnh', ten: 'mảnh giấy còn sót', nen: KHO.nen, phong: [1.0, 1.1], tam: [960, 560],
    vat: [{loai: 'node', node: <TayTronCan x={960} y={430} s={0.8} xoay={4} da="#f5d5b8" mauTay="#2e3452" seed="tay-dong"><g transform="translate(0 12) rotate(180)"><ManhGiayChay lua /></g></TayTronCan>}]}),
  dungNoi({neo: 'Hồi nhỏ tôi tưởng', ten: 'tưởng chỉ là lời dặn', ...KHO, tam: [DONG, 'kieu'], phong: [1.1, 1.18],
    nguoi: {dong: {nhin: 0.5, nhinY: 0.7, bieu: 'buon'}}, them: [DEN_TREN, KIEU_DO]}),
  dungNoi({neo: 'Mãi đến lúc này', ten: 'trước nửa chiếc kiệu', ...KHO, tam: [DONG, 'kieu'], phong: [1.2, 1.32],
    nguoi: {dong: {nhin: 1, bieu: 'lo'}}, them: [DEN_TREN, KIEU_DO]}),
  canMat({neo: 'Mãi đến lúc này', lech: 2.6, ten: 'cha chưa bao giờ nói đùa', ai: DONG, phong: [2.0, 2.2], cang: true,
    nguoi: {dong: {bieu: 'dutKhoat', nhin: 1}}, them: [DEN_TREN, {loai: 'C', C: () => <AnhLua x={1050} y={640} r={220} />, lop: 'may'}]}),
  dungNoi({neo: 'Muốn hiểu vì sao', ten: 'lùi lại ba ngày', ...KHO, tam: [DONG, 'kieu'], phong: [1.2, 1.0], chuyen: {ra: 'den', dai: 1.2},
    nguoi: {dong: {nhin: 1, bieu: 'thuong'}}, them: [DEN_TREN, KIEU_DO]}),
];

export const Canh1: React.FC = () => <CanhNhip dan={DAN1} nhip={NHIP1} mo={[true, false]} />;

// @@canh 2
// ======================================================================== cảnh 2: gọi điện ở thành phố
const TIEM_TP = {nen: 'kho/nen/nen-tiem-hang-ma-dem.webp', gio: 'dem' as const, loc: LOC};
const TIEM_CHAY = 'kho/nen/nen-tiem-chay-dem.webp';

const DAN2: DanCanh = {
  ...TIEM_TP, y: Y, s: 1.2,
  nguoi: {dong: {vai: 'dv-co-gai-tre', x: 1100, lat: true, h: 1, cam: {T: 'toCatHangMa', P: 'keo'}}},
  vat: {dt: {C: () => <g transform="rotate(84) scale(0.8)"><DienThoai /></g>, x: 1330, y: 858}},
};

// Ký ức: cô Hà dắt Đồng bé đi khỏi tiệm cháy, rồi lên thành phố
const CoHaDiBo: React.FC<{trai?: boolean}> = ({trai}) => {
  const d = trai ? -1 : 1, a = trai ? 1500 : 640;
  return (
    <>
      <NguoiPhang x={[[0, a], [150, a + d * 860]]} y={Y} s={1.2} vai="dv-phu-nu-trung-nien" seed="co-ha" bieu={[[0, 'buon']]} nhin={d} quay={0.4 * d} tayP={50} tayT={50} />
      <NguoiPhang x={[[0, a + d * 160], [150, a + d * 1020]]} y={Y} s={1.0} vai="dv-be-gai" seed="be-di" bieu={[[0, 'buon']]} nhin={d} quay={0.4 * d} tayT={50} tayP={50} />
    </>
  );
};
const CoHaDan: React.FC = () => (
  <>
    <NguoiPhang x={760} y={Y} s={1.2} vai="dv-phu-nu-trung-nien" seed="co-ha-2" lat={false} bieu={[[0, 'dutKhoat']]} nhin={1} quay={0.6} noi={[[0, 80]]} tayP={[[0, 20], [20, 85], [50, 60]]} />
    <NguoiPhang x={1120} y={Y} s={1.0} vai="dv-be-gai" seed="be-nghe" bieu={[[0, 'buon']]} nhin={-1} quay={-0.5} nhinY={0.3} />
  </>
);
const CoHaBong: React.FC = () => (
  <NguoiPhang x={190} y={520} s={0.95} vai="dv-phu-nu-trung-nien" seed="co-ha-bong" quay={0.3} bieu={[[0, 'buon']]} noi={[[10, 200]]} />
);

// Tiếng thở nặng của cô Hà qua điện thoại: vòng sóng loang ra quanh máy
const SongTho: React.FC<ThemCtx> = () => {
  const f = useCurrentFrame();
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      {[0, 1, 2].map((k) => {
        const t = ((f / 60 + k / 3) % 1);
        return <circle key={k} cx={960} cy={560} r={260 + t * 380} fill="none" stroke="rgba(235,225,200,0.8)" strokeWidth={6} opacity={(1 - t) * 0.5} />;
      })}
    </svg>
  );
};

// Điện thoại hiện cuộc gọi từ số lạ. Gốc tại lòng bàn tay: tay nắm phần dưới máy, màn hình lộ phía trên.
const MayCuocGoi: React.FC = () => (
  <g transform="translate(0 -20) scale(1.1)">
    <DienThoai sang />
    <rect x={-20} y={-62} width={40} height={66} rx={4} fill="#16222e" />
    <circle cx={0} cy={-48} r={6.5} fill="#2b3b4c" />
    <circle cx={0} cy={-50} r={2.2} fill="#7c8da0" />
    <path d="M -5 -42 Q 0 -39 5 -42 L 5 -43 Q 0 -47 -5 -43 Z" fill="#7c8da0" />
    <text x={0} y={-32} textAnchor="middle" fontSize={6.6} fontWeight={700} fill="#f0f4f8" style={{fontFamily: 'sans-serif'}}>Số lạ</text>
    <text x={0} y={-22} textAnchor="middle" fontSize={4.4} fill="#b8c6d6" style={{fontFamily: 'sans-serif'}}>09•• ••• •••</text>
    <circle cx={-10} cy={-6} r={4.6} fill="#d8453b" />
    <circle cx={10} cy={-6} r={4.6} fill="#3fb86a" />
  </g>
);

export const NHIP2: Nhip[] = [
  dungNoi({neo: 'Ba ngày trước', ten: 'cắt giấy hàng mã', tam: [DONG, 'dt'], phong: [1.1, 1.18],
    nguoi: {dong: {nhin: 1, nhinY: 0.5, bieu: 'thuong', tayT: -32, tayP: [[0, 12], [0.5, 2], [1.0, 12], [1.5, 2], [2.0, 12], [2.5, 2], [3.0, 12]]}},
    them: [{loai: 'den', x: 1250, y: 480, r: 520, mau: 'rgba(255,170,80,0.9)', muc: 0.5, seed: 'tp-den'}]}),
  dungNoi({neo: 'Ba ngày trước', lech: 3.6, ten: 'điện thoại rung', tam: [DONG, 'dt'], phong: [1.25, 1.35], cang: true,
    nguoi: {dt: {rung: [[0.3, 20, 3], [0.9, 20, 3], [1.5, 20, 3], [2.1, 20, 3]]}, dong: {nhin: 1, nhinY: 0.7, bieu: 'lo', giat: [0.3], tayT: -32, tayP: 8}},
    them: [{loai: 'den', x: 1250, y: 480, r: 520, mau: 'rgba(255,170,80,0.9)', muc: 0.5, seed: 'tp-den'},
      {loai: 'chu', chu: 'rrrr... rrrr...', tu: 0.3, den: 'Số lạ', x: 1420, y: 700, co: 64, mau: '#d7cdb8', xoay: -5}]}),
  canVat({neo: 'Số lạ', ten: 'số lạ gọi tới', nen: TIEM_TP.nen, phong: [1.0, 1.1], tam: [960, 560],
    vat: [{loai: 'node', node: <TayTronCan x={960} y={800} s={0.72} run tuDuoi seed="tay-dt"><MayCuocGoi /></TayTronCan>}]}),
  dungNoi({neo: 'Đầu dây bên kia', lech: 2.0, ten: 'đưa máy lên tai', ...TIEM_TP, tam: [DONG], phong: [1.4, 1.5],
    doi: {dong: {cam: {T: 'dienThoai', P: null}}, dt: {an: true}},
    nguoi: {dong: {nhin: 1, nhinY: 0.2, bieu: 'so', tayT: [[0, 40], [0.5, 150]], tayP: 10}}}),
  canMat({neo: 'Đồng à', ten: 'giọng đàn bà gọi tên', ai: DONG, phong: [2.0, 2.15], cang: true,
    nguoi: {dong: {bieu: [[0, 'so'], [1.4, 'lo']], tayT: 150, nhin: 0.5}}}),
  hoiUc({kieu: 'bong', neo: 'Mười năm rồi tôi không nghe', ten: 'giọng cô Hà', ...TIEM_TP, quanh: DONG, tam: [DONG], phong: [1.3, 1.38], dx: 330, dy: -320, r: 190,
    noi: <CoHaBong />, tuBong: 2.2,
    nguoi: {dong: {bieu: 'buon', tayT: 150, nhin: 0.5}}}),
  hoiUc({kieu: 'khung', neo: 'Cô đã đón tôi', ten: 'cô Hà dắt đi khỏi trấn', nenKy: TIEM_CHAY, canh: <CoHaDiBo />, tam: [1000, 700], phong: [1.0, 1.08]}),
  hoiUc({kieu: 'khung', neo: 'Cô đưa tôi lên', ten: 'lên thành phố', nenKy: 'kho/nen/nen-pho-tran-dem.webp', canh: <CoHaDiBo trai />, tam: [1000, 700], phong: [1.0, 1.08]}),
  hoiUc({kieu: 'khung', neo: 'Cô đưa tôi lên', lech: 2.5, ten: 'dặn đừng quay lại', nenKy: 'kho/nen/nen-pho-tran-dem.webp', canh: <CoHaDan />, tam: [940, 700], phong: [1.15, 1.25]}),
  dungNoi({neo: 'Về đi con', ten: 'về đi con', ...TIEM_TP, tam: [DONG], phong: [1.3, 1.4],
    nguoi: {dong: {nhin: 0.5, bieu: 'buon', tayT: 150}}}),
  canMat({neo: 'Cô đã nhờ người dọn', ten: 'nhờ người dọn lại tiệm', ai: DONG, phong: [2.0, 2.15],
    nguoi: {dong: {bieu: 'lo', tayT: 150, nhin: 0.4}}}),
  dungNoi({neo: 'Sao bây giờ cô mới gọi', ten: 'hỏi sao bây giờ cô mới gọi', ...TIEM_TP, tam: [DONG], phong: [1.5, 1.58],
    nguoi: {dong: {noi: [['Sao bây giờ cô mới gọi', 0, 0]], bieu: [[0, 'thuong'], [{e: 'Sao bây giờ cô mới gọi', lech: 0.2}, 'lo']], tayT: 150, nhin: 0.5}}}),
  canVat({neo: 'Tôi nghe tiếng thở', ten: 'tiếng thở qua điện thoại', nen: TIEM_TP.nen, phong: [1.0, 1.12], tam: [960, 560],
    vat: [{loai: 'node', node: <TayTronCan x={960} y={800} s={0.72} run tuDuoi seed="tay-dt2"><MayCuocGoi /></TayTronCan>}],
    them: [{loai: 'C', C: SongTho, lop: 'may'}]}),
  canMat({neo: 'Tôi nghe tiếng thở', lech: 2.8, ten: 'như đứng trước bậc thang tối', ai: DONG, phong: [2.1, 2.3], cang: true,
    nguoi: {dong: {bieu: 'so', moHoi: true, run: true, tayT: 150, nhin: 0.4}}, them: [{loai: 'mach', nhip: 30}]}),
  dungNoi({neo: 'Đến đầu trấn, có xe', ten: 'cúp máy', ...TIEM_TP, tam: [DONG], phong: [1.2, 1.3], chuyen: {ra: 'den', dai: 1.2},
    nguoi: {dong: {nhin: 0.3, nhinY: 0.7, bieu: [[0, 'lo'], [2.6, 'buon']], tayT: [[0, 150], [2.4, 150], [3.0, 25]]}}}),
];
export const Canh2: React.FC = () => <CanhNhip dan={DAN2} nhip={NHIP2} mo={[true, false]} />;

// @@canh 3
// ======================================================================== cảnh 3: tàu, đường đất, đầu trấn, xe đen
const XE = 'kho/dc/bang-09-3.webp';
const KHUNG_TAU: React.FC = () => (
  <svg width={1920} height={1080} style={{position: 'absolute', left: -480, top: -270}} viewBox="-480 -270 2880 1620">
    <path fillRule="evenodd" fill="#2a1f18" stroke="#1b1414" strokeWidth={10}
      d="M -480 -270 H 2400 V 1350 H -480 Z M 320 100 H 1600 Q 1640 100 1640 140 V 780 Q 1640 820 1600 820 H 320 Q 280 820 280 780 V 140 Q 280 100 320 100 Z" />
    <rect x={280} y={800} width={1360} height={60} rx={10} fill="#5a3f2a" stroke="#1b1414" strokeWidth={8} />
    <rect x={-480} y={860} width={2880} height={500} fill="#33271e" />
  </svg>
);
const CanXe: React.FC = () => {
  const {at, dur} = useNhip();
  const f = useCurrentFrame();
  const t = at(['Ở góc dưới', 3.0]);
  const o = interpolate(f, [t, t + 14], [0, 1], clamp);
  void dur;
  return (
    <AbsoluteFill style={{backgroundColor: '#20232a'}}>
      <Img src={staticFile('kho/nen/nen-pho-tran-ngay.webp')} style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'blur(14px) brightness(0.8)'}} />
      <div style={{position: 'absolute', left: -700, top: 30, height: 1350}}>
        <Img src={staticFile(XE)} style={{height: 1350, display: 'block'}} />
        <div style={{position: 'absolute', left: 1880, top: 372, padding: '8px 18px', background: '#0d0d0f', border: '2px solid #6b5426', borderRadius: 4, transform: 'skewX(-8deg)', opacity: o}}>
          <div style={{fontFamily: 'Georgia, serif', fontWeight: 800, color: '#e2b65a', letterSpacing: 2, fontSize: 34}}>TẦN THỊ</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const DAN3: DanCanh = {
  ...PHO, y: 1030, s: 1.2,
  nguoi: {
    dong: {vai: 'dv-co-gai-tre', x: 960, lat: true, h: 1},
    qg: {vai: 'dv-quan-gia', x: 1400, an: true},
  },
  vat: {
    xe: {src: XE, x: 1560, y: 1030, cao: 470, bong: 1300, an: true},
    tau: {C: KHUNG_TAU, x: 0, y: 0, truoc: true, an: true},
  },
};
const RUONG = {nen: 'kho/nen/nen-ruong-lua-ngay.webp', gio: 'ngay' as const, loc: 'blur(1.4px) saturate(0.8) brightness(1.0)'};
const DUONG = {nen: 'kho/nen/nen-duong-lang-ngay.webp', gio: 'ngay' as const, loc: 'blur(1.4px) saturate(0.8) brightness(1.0)'};

export const NHIP3: Nhip[] = [
  dungNoi({neo: 'Hôm sau tôi lên chuyến tàu', ten: 'trên tàu', ...RUONG, tam: [700, 560], tam1: [1300, 560], phong: [1.2, 1.2],
    doi: {dong: {x: 960, y: 890, h: 1}, tau: {an: false}},
    nguoi: {dong: {nhin: 1, nhinY: 0.1, bieu: 'thuong'}}}),
  diQua({neo: 'Đến ga huyện', ten: 'đi bộ trên đường đất', ...DUONG, tam: [520, 760], tam1: [1450, 760], phong: [1.0, 1.05], chuyen: {ra: 'den', dai: 1.0},
    doi: {tau: {an: true}, dong: {x: 150, y: 1030, s: 1.2, tu: 'dung', h: 1}},
    nguoi: {dong: {di: {x: 1450, tu: 0.1, den: 3.6}, nhin: 1}},
    them: [{loai: 'tro', so: 20, mau: 'rgba(210,190,150,0.55)', vung: [0, 700, 1920, 1050]}]}),
  diQua({neo: 'Ở đầu trấn Lạc Hà', ten: 'đi bộ vào đầu trấn', ...PHO, tam: [400, 700], tam1: [650, 700], phong: [1.05, 1.1],
    doi: {dong: {x: 120, y: 1030, s: 1.2, tu: 'dung', h: 1}},
    nguoi: {dong: {di: {x: 470, tu: 0.1, den: 3.2}}}}),
  dungNoi({neo: 'Ở đầu trấn Lạc Hà', lech: 3.5, ten: 'xe đen đậu sẵn', ...PHO, tam: [DONG, 'xe'], phong: [1.05, 1.12],
    doi: {xe: {an: false}},
    nguoi: {xe: {mo: [[0, 0], [0.9, 1]]}, dong: {nhin: 1, bieu: 'lo'}}}),
  diQua({neo: 'Người đàn ông lái xe', ten: 'quản gia bước xuống', ...PHO, tam: [DONG, 'xe'], phong: [1.1, 1.16],
    doi: {qg: {x: 1400, h: -1}},
    nguoi: {qg: {di: {x: 1240, tu: 0.3, den: 1.8, vao: true}}, dong: {nhin: 1, bieu: 'lo'}}}),
  dungNoi({neo: 'Người đàn ông lái xe', lech: 2.6, ten: 'cúi chào rất khéo', ...PHO, tam: [DONG, 'qg'], phong: [1.25, 1.32],
    nguoi: {qg: {cui: [[0, 0], [0.5, 0.9], [1.9, 0.9], [2.4, 0]]}, dong: {bieu: 'lo'}}}),
  dungNoi({neo: 'Cô Mạc, ông nói', ten: 'mời lên xe', ...PHO, tam: [DONG, 'qg'], phong: [1.3, 1.38],
    nguoi: {qg: {noi: ['Cô Mạc, ông nói', 'Xin mời lên xe']}, dong: {bieu: 'lo'}}}),
  canMat({neo: 'Tôi liếc lên kính', ten: 'liếc lên kính chắn gió', ai: DONG, phong: [2.0, 2.1],
    nguoi: {dong: {bieu: 'lo', nhinY: -1, nhin: 0.6}}}),
  canVat({neo: 'Ở góc dưới bên phải', ten: 'nhãn Tần Thị', nen: PHO.nen, phong: [1.0, 1.1], locNen: 'blur(14px)',
    vat: [{loai: 'node', node: <CanXe />}]}),
  canMat({neo: 'Cả trấn Lạc Hà chỉ có', ten: 'chỉ có một nhà họ Tần', ai: DONG, phong: [2.0, 2.2], cang: true,
    nguoi: {dong: {bieu: 'so', nhin: 0.7, moHoi: true}}, them: [{loai: 'mach', nhip: 34}]}),
  canMat({neo: 'Người đàn ông ấy, sau này', ten: 'tài xế là quản gia', ai: 'qg', phong: [1.9, 2.0],
    nguoi: {qg: {bieu: 'thuong', nhin: -0.6}}}),
  dungNoi({neo: 'Tôi không hỏi gì', ten: 'không hỏi gì', ...PHO, tam: [DONG, 'qg'], phong: [1.15, 1.22],
    nguoi: {dong: {nhin: 1, bieu: 'thuong'}}}),
  canMat({neo: 'Người ta dạy tôi từ bé', lech: 2.6, ten: 'nghe trước, hỏi sau', ai: DONG, phong: [1.9, 2.0],
    nguoi: {dong: {bieu: 'dutKhoat', nhin: 0.7}}}),
  dungNoi({neo: 'Tôi chỉ nói', ten: 'ghé tiệm cũ trước', ...PHO, tam: [DONG, 'qg'], phong: [1.2, 1.28],
    nguoi: {dong: {noi: [['Tôi chỉ nói', 1.0, 0]], bieu: 'dutKhoat', nhin: 1}, qg: {bieu: 'thuong'}}}),
  dungNoi({neo: 'Người đàn ông gật đầu', ten: 'gật đầu không do dự', ...PHO, tam: [DONG, 'qg'], phong: [1.25, 1.32],
    nguoi: {qg: {cui: [[0.3, 0], [0.7, 0.35], [1.2, 0]]}, dong: {bieu: 'lo'}}}),
  canMat({neo: 'Người đàn ông gật đầu', lech: 2.6, ten: 'câu trả lời đã dặn trước', ai: 'qg', phong: [2.0, 2.2], chuyen: {ra: 'den', dai: 1.2},
    nguoi: {qg: {bieu: 'thuong'}}}),
];
export const Canh3: React.FC = () => <CanhNhip dan={DAN3} nhip={NHIP3} mo={[true, false]} />;

// @@canh 4
// ======================================================================== cảnh 4: tiệm cháy, đôi giày giấy
const NEN4 = {nen: TIEM_CHAY, gio: 'ngay' as const, loc: 'blur(1.4px) brightness(1.9) saturate(0.55) sepia(0.25) contrast(0.92)'};
const Nang: React.FC = () => (
  <>
    <Den x={700} y={700} r={260} mau="rgba(255,250,235,0.8)" muc={0.35} seed="n1" />
    <Den x={1150} y={760} r={220} mau="rgba(255,250,235,0.8)" muc={0.3} seed="n2" />
    <Den x={1450} y={650} r={300} mau="rgba(255,250,235,0.7)" muc={0.25} seed="n3" />
  </>
);
const Giay: React.FC = () => <g transform="translate(0 -36) scale(1.8)"><DAO_CU.giayGiayDoi /></g>;
const BuiNang: Them = {loai: 'tro', so: 25, mau: 'rgba(255,250,230,0.8)', seed: 'bui-nang', vung: [500, 300, 1600, 1000]};

// Ký ức: hai người khiêng chiếu cuộn đen thui
const ChieuCuon: React.FC<{x?: number}> = ({x = 0}) => (
  <g transform={`translate(${x} 0)`}>
    <rect x={-200} y={-12} width={400} height={44} rx={22} fill="#1f1a18" stroke="#1b1414" strokeWidth={6} />
    <ellipse cx={-200} cy={10} rx={14} ry={22} fill="#3a302b" stroke="#1b1414" strokeWidth={5} />
  </g>
);
const KhiengChieu: React.FC<{khung?: boolean}> = ({khung}) => {
  const f = useCurrentFrame();
  const x = khung ? interpolate(f, [0, 130], [560, 1300], clamp) : 0;
  const nx = (d: number) => x + d;
  return (
    <>
      <NguoiPhang x={khung ? nx(-190) : 120} y={khung ? Y : 330} s={khung ? 1.2 : 0.55} vai="dv-dan-lang-nam" seed="kh1" bieu={[[0, 'buon']]} quay={0.5} nhin={1} tayT={30} tayP={30} />
      <NguoiPhang x={khung ? nx(190) : 270} y={khung ? Y : 330} s={khung ? 1.2 : 0.55} vai="dv-dan-lang-nam" seed="kh2" bieu={[[0, 'buon']]} quay={0.5} nhin={1} tayT={30} tayP={30} />
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        <g transform={khung ? `translate(${x} ${Y - 150})` : 'translate(200 230) scale(0.45)'}><ChieuCuon /></g>
      </svg>
    </>
  );
};

// Giọt bóng ướt trên đôi giày (keo hồ chưa khô)
const BongUot: React.FC<ThemCtx> = () => {
  const f = useCurrentFrame();
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      {[[-260, -40, 70, 18], [-80, -110, 60, 14], [130, -70, 90, 20], [260, -20, 50, 12]].map(([dx, dy, rx, ry], k) => (
        <ellipse key={k} cx={960 + dx} cy={620 + dy} rx={rx} ry={ry} fill="#fff" opacity={0.18 + 0.22 * Math.max(0, Math.sin(f / 9 + k * 1.7))} transform={`rotate(-18 ${960 + dx} ${620 + dy})`} />
      ))}
    </svg>
  );
};

const DAN4: DanCanh = {
  ...NEN4, y: 1030, s: 1.2, sau: <Nang />, vienSang: 'rgba(255,255,255,0.3)',
  nguoi: {
    dong: {vai: 'dv-co-gai-tre', x: -150, lat: true, h: 1, an: true},
    hanh: {vai: 'dv-co-gai-lang', x: 1130, h: -1, ma: 0.9, an: true, phu: true},
    dl: {vai: 'dv-dan-lang-nu', x: 1950, y: 1055, an: true, phu: true},
  },
  vat: {
    giay: {C: Giay, x: 980, y: 1045, an: true},
  },
};
const COCUOI = [NEN4];
void COCUOI;
const vatGiay = (x: number, y: number, s: number, xoay = 0): VatCanh => ({loai: 'dao', ten: 'giayGiayDoi', x, y, s, xoay, bong: true});

export const NHIP4: Nhip[] = [
  diQua({neo: 'Tiệm hàng mã nhà tôi', ten: 'tới rìa chợ', tam: [800, 640], tam1: [900, 640], phong: [1.0, 1.06],
    nguoi: {dong: {di: {x: 620, tu: 0.2, den: 3.0, vao: true}}}, them: [BuiNang]}),
  dungNoi({neo: 'Mái đã sập một nửa', ten: 'mái sập, tường đen', tam: [900, 640], tam1: [900, 360], phong: [1.3, 1.45],
    nguoi: {dong: {nhin: 0.6, nhinY: -1}}, them: [BuiNang]}),
  dungNoi({neo: 'Bên trong cỏ mọc', ten: 'cỏ cao đến đầu gối', tam: [1000, 900], phong: [1.5, 1.6], an: [DONG], them: [BuiNang]}),
  dungNoi({neo: 'Ánh mặt trời xuyên', ten: 'nắng qua lỗ thủng mái', tam: [DONG], phong: [1.0, 1.1],
    nguoi: {dong: {nhin: 0.4, nhinY: -1, bieu: 'lo'}}, them: [BuiNang, {loai: 'tro', so: 30, seed: 'nang2', mau: 'rgba(255,255,255,0.9)', vung: [600, 300, 1500, 1000]}]}),
  dungNoi({neo: 'Tôi đứng ở ngưỡng cửa', ten: 'đứng ở ngưỡng cửa', tam: [DONG], phong: [1.3, 1.4],
    nguoi: {dong: {nhin: 1, nhinY: 0, bieu: 'buon'}}, them: [BuiNang]}),
  hoiUc({kieu: 'bong', neo: 'Mười năm trước', ten: 'mười năm trước, chính chỗ này', ...NEN4, quanh: DONG, tam: [DONG], phong: [1.25, 1.32], dx: 260, dy: -300, r: 190,
    noi: <KhiengChieu />, tuBong: 0.5, nguoi: {dong: {nhin: 1, bieu: 'buon'}}}),
  hoiUc({kieu: 'khung', neo: 'Mười năm trước', lech: 3.4, ten: 'khiêng chiếu cuộn đen thui', nenKy: TIEM_CHAY, canh: <KhiengChieu khung />, tam: [960, 640], phong: [1.0, 1.08]}),
  dungNoi({neo: 'Rồi tôi cúi xuống', ten: 'cúi xuống', tam: [DONG], phong: [1.15, 1.2],
    doi: {dong: {tu: 'xom', x: 700}},
    nguoi: {dong: {cui: [[0, 0], [0.8, 1]], nhin: 1, nhinY: 0.9}}, them: [BuiNang]}),
  dungNoi({neo: 'Trên bậc cửa cháy xém', ten: 'đôi giày trên bậc cửa', tam: [DONG, 'giay'], phong: [1.2, 1.35],
    doi: {dong: {tu: 'xom', x: 700}, giay: {an: false}},
    nguoi: {dong: {nhin: 1, nhinY: 0.7, bieu: 'lo'}, giay: {mo: [[0, 0], [0.7, 1]]}}, them: [BuiNang]}),
  canVat({neo: 'Giày giấy', ten: 'giày giấy cận', ...{nen: TIEM_CHAY}, phong: [1.0, 1.08], tam: [960, 560],
    vat: [vatGiay(960, 700, 6)], them: [BuiNang]}),
  canVat({neo: 'Bé xíu', ten: 'bé xíu, đỏ tươi', nen: TIEM_CHAY, phong: [1.1, 1.25], tam: [1000, 560],
    vat: [vatGiay(900, 740, 8, -6)], them: [BuiNang]}),
  canVat({neo: 'Keo hồ còn chưa khô', ten: 'bóng ướt của keo hồ', nen: TIEM_CHAY, phong: [1.0, 1.1], tam: [960, 560],
    vat: [vatGiay(960, 700, 7.5, 4)], them: [BuiNang, {loai: 'C', C: BongUot, lop: 'may'}]}),
  dungNoi({neo: 'Có người vừa làm xong', ten: 'ai vừa đặt xuống', tam: [DONG, 'giay'], phong: [1.15, 1.25],
    nguoi: {dong: {liec: [[0, 0.9], [1.0, -0.9], [2.0, 0.9]], nhinY: 0.2, bieu: 'lo'}}, them: [BuiNang]}),
  canMat({neo: 'Dân làm hàng mã đều biết', ten: 'dân làm hàng mã đều biết', ai: DONG, phong: [2.0, 2.15],
    nguoi: {dong: {bieu: 'lo', nhin: 1, nhinY: 0.3}}}),
  canVat({neo: 'Giày giấy cỡ này', ten: 'chỉ đốt cho người con gái đã khuất', nen: TIEM_CHAY, phong: [1.0, 1.12], tam: [960, 560],
    vat: [vatGiay(960, 700, 6.5)], them: [{loai: 'den', x: 960, y: 640, r: 560, mau: 'rgba(120,170,255,0.55)', muc: 0.4, seed: 'giay-lanh'}, {loai: 'mach', nhip: 40}]}),
  dungNoi({neo: 'Và nó được đặt đúng chỗ', ten: 'đúng chỗ, đúng hướng', tam: [DONG, 'giay'], phong: [1.2, 1.35], them: [BuiNang],
    nguoi: {dong: {nhin: 1, nhinY: 0.6}}}),
  dungNoi({neo: 'Và nó được đặt đúng chỗ', lech: 3.2, ten: 'mũi giày quay vào tiệm', tam: [900, 960], tam1: [1100, 860], phong: [1.5, 1.5], an: [DONG], them: [BuiNang]}),
  dungNoi({neo: 'Và nó được đặt đúng chỗ', lech: 5.4, ten: 'như cô gái đứng ngoài cửa', tam: [DONG, 'giay'], phong: [1.15, 1.22],
    doi: {hanh: {an: false}},
    nguoi: {hanh: {nhin: -1, bieu: 'buon'}, dong: {nhin: 1, nhinY: 0.6}}, them: [BuiNang]}),
  dungNoi({neo: 'Tôi nhìn quanh chợ', ten: 'nhìn quanh chợ vắng', tam: [DONG], phong: [1.1, 1.2],
    doi: {hanh: {an: true}, dong: {tu: 'dung', x: 700}},
    nguoi: {dong: {liec: [[0, 1.0], [0.9, -1.0], [1.8, 0.8]], bieu: 'lo'}}, them: [BuiNang]}),
  dungNoi({neo: 'Cả dãy hàng nước', ten: 'dãy hàng nước đóng cửa', nen: 'kho/nen/nen-cho-ngay.webp', gio: 'ngay', loc: 'blur(1.4px) saturate(0.8)', tam: [DONG], phong: [1.0, 1.06],
    nguoi: {dong: {nhin: 1, bieu: 'lo'}}}),
  dungNoi({neo: 'Mười năm nay', ten: 'kiêng nhắc đến cái tiệm', tam: [DONG], phong: [1.2, 1.28],
    nguoi: {dong: {nhin: 1, nhinY: 0, bieu: 'buon'}}, them: [BuiNang]}),
  diQua({neo: 'Mười năm nay', lech: 2.7, ten: 'người trấn đi ngang, không nhìn', tam: [DONG, 'giay'], phong: [1.0, 1.06],
    doi: {dl: {an: false, x: 1950}},
    nguoi: {dl: {di: {x: -250, tu: 0.1, den: 2.7}, nhinY: 0.5}, dong: {nhin: 1, nhinY: 0.5}}, them: [BuiNang]}),
  canMat({neo: 'Không ai dám đặt', ten: 'không ai dám đặt gì ở đây', ai: DONG, phong: [2.0, 2.15],
    nguoi: {dong: {bieu: 'so', nhin: 1, nhinY: 0.4}}}),
  canVat({neo: 'Thế mà đôi giày mới', ten: 'như đã nằm từ lâu', nen: TIEM_CHAY, phong: [1.0, 1.2], tam: [960, 560],
    vat: [vatGiay(960, 700, 6.8)], them: [BuiNang, {loai: 'mach', nhip: 36}]}),
  dungNoi({neo: 'Thế mà đôi giày mới', lech: 1.8, ten: 'trước đôi giày', tam: [DONG, 'giay'], phong: [1.05, 1.1],
    doi: {dong: {tu: 'xom', x: 700}}, nguoi: {dong: {nhin: 1, nhinY: 0.6, bieu: 'lo'}}, them: [BuiNang]}),
];
export const Canh4: React.FC = () => <CanhNhip dan={DAN4} nhip={NHIP4} mo={[false, false]} />;
// Trạng thái cuối cảnh 4: Đồng ngồi xổm trước đôi giày (cảnh 5 đi tiếp từ đây)
export const DAN_CUOI_CANH4 = ketThuc(DAN4, NHIP4);
void hoiUc; void clamp; void ease; void diQua;
