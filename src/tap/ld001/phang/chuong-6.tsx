// Chương 6 ld001 bản nét phẳng: cảnh 19–21, lẻn vào kho, đốt giấy nói chuyện với cha và bóng người trong kiệu.
// Mỗi cảnh là một dàn cảnh (DAN*) và một mảng nhịp (NHIP*). Thời điểm chỉ neo vào câu kể.
// Quy ước cho script xem ảnh tĩnh: mỗi nhịp viết dạng `neo: '...', [lech: n,] ten: '...'`, mỗi cảnh mở bằng `// @@canh N`.
import React from 'react';
import {AbsoluteFill, interpolate, random, useCurrentFrame} from 'remotion';
import {clamp, ease} from '../../../hoat-hinh/dong';
import {chuTay} from '../../../hoat-hinh/GiayViet';
import {Den, Lua, Tro, Vat} from '../../../hoat-hinh/hieu-ung';
import {NguoiPhang} from '../../../hoat-hinh/phang/NguoiPhang';
import {TayTronCan} from '../../../hoat-hinh/phang/ban-tay';
import {ChuoiHat, ChumChiaKhoa, DenDau, GheGo, QuangDenDau} from '../../../hoat-hinh/phang/dao-cu';
import {CanhNhip, ketThuc, useNhip, type DanCanh, type Nhip, type Them} from '../../../hoat-hinh/phang/nhip';
import {canMat, canVat, diQua, dungNoi, hoiUc, type VatCanh} from '../../../hoat-hinh/phang/khuon';
import {DOAN, type VaiPhang} from '../../../hoat-hinh/phang/vai';

const DONG = 'dong';
const LUONG = 'luong';
const KIEU = 'kieu';
const Y = 1010;
const NEN_KHO = 'kho/nen/nen-kho-dem.webp';
const NEN_TIEM_KY = 'kho/nen/nen-tiem-hang-ma-dem.webp';
const LOC = 'blur(1.4px) saturate(0.78) contrast(0.92)';
const KHO = {nen: NEN_KHO, gio: 'dem' as const, loc: LOC};
const CHAU_X = 1000;
const CHAU_Y = 1020;
const MIENG_X = 962;
const MIENG_Y = 892;
const DEN_TREN: Them = {loai: 'den', x: 960, y: 240, r: 730, mau: 'rgba(255,165,65,0.85)', muc: 0.48, seed: 'kho-tren-c6'};
const KIEU_DO: Them = {loai: 'den', x: 1270, y: 760, r: 520, mau: 'rgba(230,40,30,0.5)', muc: 0.32, seed: 'kho-do-c6'};
const DEN_CAM: Them = {loai: 'den', x: 700, y: 780, r: 360, mau: 'rgba(255,170,70,0.9)', muc: 0.42, seed: 'den-cam-c6'};

// Túi vải có quai đeo, gốc ở chỗ tay cầm hoặc đáy túi khi đặt xuống.
const TuiVai: React.FC<{mo?: boolean}> = ({mo = false}) => (
  <g stroke="#1b1414" strokeWidth={5} strokeLinejoin="round">
    <path d="M -30 8 Q -52 -94 0 -126 Q 52 -94 30 8" fill="none" stroke="#6b513b" strokeWidth={9} />
    <path d={mo ? 'M -48 -4 Q 0 -28 48 -4 L 40 82 Q 0 102 -40 82 Z' : 'M -42 -4 Q 0 10 42 -4 L 38 82 Q 0 98 -38 82 Z'} fill="#9a8261" />
    <path d="M -42 -4 Q 0 14 42 -4" fill="none" stroke="#d0b88d" />
    {mo ? <ellipse cx={0} cy={-5} rx={39} ry={12} fill="#3c2d23" /> : <path d="M -24 14 Q 0 26 24 14" fill="none" stroke="#6b513b" />}
  </g>
);
const TuiDat: React.FC = () => <g transform="translate(0 -82)"><TuiVai mo /></g>;

const DenSan: React.FC = () => (
  <g transform="translate(0 -124) scale(1.1)">
    <QuangDenDau r={250} seed="den-dat-c6" />
    <DenDau seed="den-dat-c6" />
  </g>
);

// Đèn đi từ tay Đồng xuống sàn trong đúng câu đặt đèn; từ nhịp sau nó nằm yên ở dàn cảnh.
const DenHaXuong: React.FC = () => {
  const f = useCurrentFrame();
  const {atCanh} = useNhip();
  const a = atCanh('Tôi đặt đèn xuống');
  const x = interpolate(f, [a, a + 34], [790, 430], {...clamp, easing: ease});
  const y = interpolate(f, [a, a + 34], [720, Y - 136], {...clamp, easing: ease});
  return <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}><g transform={`translate(${x} ${y}) scale(1.1)`}><QuangDenDau r={250} seed="den-ha-c6" /><DenDau seed="den-ha-c6" /></g></svg>;
};

// Cửa sắt và ổ khóa trong cảnh cận; chìa nhỏ so với ổ khóa và xoay hai vòng.
const CuaSat: React.FC = () => {
  const f = useCurrentFrame();
  const goc = interpolate(f, [0, 44], [0, 720], {...clamp, easing: ease});
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg, #20262c, #10151a)'}}>
      <svg width={1920} height={1080}>
        {[0, 1, 2, 3, 4, 5].map((k) => (
          <g key={k}>
            <rect x={k * 330 - 20} y={-20} width={322} height={1120} fill={k % 2 ? '#293139' : '#242c33'} stroke="#111418" strokeWidth={8} />
            {[90, 350, 720, 980].map((y) => <circle key={y} cx={k * 330 + 35} cy={y} r={10} fill="#59616a" stroke="#111418" strokeWidth={5} />)}
          </g>
        ))}
        <rect x={-20} y={430} width={1960} height={64} fill="#343d45" stroke="#111418" strokeWidth={8} />
        <path d="M 870 610 L 870 480 Q 870 395 960 395 Q 1050 395 1050 480 L 1050 610" fill="none" stroke="#111418" strokeWidth={42} />
        <path d="M 870 610 L 870 480 Q 870 395 960 395 Q 1050 395 1050 480 L 1050 610" fill="none" stroke="#818990" strokeWidth={25} />
        <rect x={820} y={570} width={280} height={230} rx={28} fill="#8b713c" stroke="#1b1414" strokeWidth={9} />
        <circle cx={960} cy={670} r={20} fill="#1b1414" />
        <rect x={951} y={670} width={18} height={56} fill="#1b1414" />
        <g transform={`translate(960 690) rotate(${goc})`}>
          <rect x={-7} y={-8} width={14} height={116} fill="#b9b5ad" stroke="#1b1414" strokeWidth={5} />
          <circle cx={0} cy={133} r={31} fill="#b9b5ad" stroke="#1b1414" strokeWidth={6} />
          <circle cx={0} cy={133} r={12} fill="#20262c" stroke="#1b1414" strokeWidth={4} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

const CuaHe: React.FC = () => {
  const f = useCurrentFrame();
  const {atCanh} = useNhip();
  const a = atCanh('Cánh cửa sắt');
  const o = interpolate(f, [a - 8, a + 22], [0, 1], {...clamp, easing: ease});
  return <AbsoluteFill style={{opacity: o, background: 'linear-gradient(100deg, rgba(255,200,130,0.48) 0%, rgba(255,200,130,0.13) 19%, rgba(255,200,130,0) 35%)', mixBlendMode: 'screen'}} />;
};
const ThemCuaHe: Them = {loai: 'C', C: CuaHe, lop: 'may'};

const ChauSanh: React.FC = () => <Vat src="kho/dc/bang-10-1.webp" x={CHAU_X} y={CHAU_Y} cao={170} bong={210} loc="brightness(0.88) saturate(0.82)" />;
const VAT_CHAU: VatCanh = {loai: 'node', node: <ChauSanh />};

// Lửa, khói thẳng và quầng sáng của chậu; mọi mốc tìm từ đầu cảnh nên không đổi khi sang nhịp khác.
const HieuUngChau: React.FC = () => {
  const f = useCurrentFrame();
  const {atCanh} = useNhip();
  const chay = atCanh('Tôi châm lửa');
  if (f < chay) return null;
  const xanh = atCanh('Lửa bốc lên') + 42;
  const tan = atCanh('Tro tan');
  const muc = interpolate(f, [chay, chay + 10, tan, tan + 42], [0, 1, 1, 0.32], clamp);
  const khoi = atCanh('Khói bay lên');
  const ok = interpolate(f, [khoi, khoi + 30, tan, tan + 36], [0, 0.78, 0.78, 0.18], clamp);
  return (
    <>
      <Den x={MIENG_X} y={MIENG_Y} r={400} mau={f < xanh ? 'rgba(255,150,50,0.9)' : 'rgba(110,170,255,0.85)'} muc={0.5 * muc} seed="lua-chau-c6" />
      <Lua x={MIENG_X} y={MIENG_Y} rong={94} mau={f < xanh ? 'cam' : 'xanh'} muc={muc} seed="chau-sanh-c6" />
      {ok > 0 ? <div style={{position: 'absolute', left: MIENG_X - 34, top: 90, width: 68, height: MIENG_Y - 90, background: 'linear-gradient(0deg, rgba(205,211,220,0.52), rgba(205,211,220,0))', filter: 'blur(13px)', opacity: ok}} /> : null}
    </>
  );
};
const THEM_CHAU: Them = {loai: 'C', C: HieuUngChau, lop: 'may'};

const HieuUngChauCuoi: React.FC = () => {
  const f = useCurrentFrame();
  const {atCanh} = useNhip();
  const a = atCanh('Cho đến khi tờ giấy');
  const muc = interpolate(f, [a, a + 16, a + 58], [0.34, 1, 0.42], clamp);
  return (
    <>
      <Den x={MIENG_X} y={MIENG_Y} r={360} mau="rgba(110,170,255,0.85)" muc={0.34 * muc} seed="lua-chau-cuoi-c6" />
      <Lua x={MIENG_X} y={MIENG_Y} rong={78} mau="xanh" muc={muc} seed="chau-cuoi-c6" />
    </>
  );
};
const THEM_CHAU_CUOI: Them = {loai: 'C', C: HieuUngChauCuoi, lop: 'may'};

// Một tờ giấy vàng rởi tay, xoay nhẹ rồi tan vào lửa.
const GiayVangRoi: React.FC<{neo: string}> = ({neo}) => {
  const f = useCurrentFrame();
  const {atCanh} = useNhip();
  const a = atCanh(neo);
  if (f < a || f > a + 44) return null;
  const x = interpolate(f, [a, a + 34], [930, MIENG_X], {...clamp, easing: ease});
  const y = interpolate(f, [a, a + 34], [760, MIENG_Y - 18], {...clamp, easing: ease});
  const r = interpolate(f, [a, a + 34], [-18, 205], {...clamp, easing: ease});
  const o = interpolate(f, [a + 31, a + 43], [1, 0], clamp);
  return <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: o}}><g transform={`translate(${x} ${y}) rotate(${r})`}><rect x={-28} y={-38} width={56} height={76} fill="#e6c34a" stroke="#1b1414" strokeWidth={5} /><rect x={-15} y={-20} width={30} height={26} fill="#f2ecd6" stroke="#1b1414" strokeWidth={3} /></g></svg>;
};

// Tro xoay lơ lửng trên miệng chậu, chưa ghép thành chữ.
const TroXoay: React.FC<{neo: string; run?: boolean; so?: number}> = ({neo, run = false, so = 22}) => {
  const f = useCurrentFrame();
  const {atCanh} = useNhip();
  const t = f - atCanh(neo);
  if (t < 0) return null;
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
      {Array.from({length: so}, (_, k) => {
        const r = (s: string) => random(`xoay-${neo}-${k}-${s}`);
        const vong = r('a') * Math.PI * 2 + t / (run ? 4.5 : 11) * (0.7 + r('v'));
        const rr = 38 + r('r') * 145;
        const jit = run ? Math.sin(f * 2.1 + k) * 8 : 0;
        const x = MIENG_X + Math.cos(vong) * rr + jit;
        const y = MIENG_Y - 145 + Math.sin(vong) * rr * 0.5 - (k % 5) * 34;
        return <rect key={k} x={x} y={y} width={5 + r('w') * 10} height={3 + r('h') * 7} rx={1.5} fill={k % 3 ? '#b8ad98' : '#71685d'} opacity={0.35 + r('o') * 0.55} transform={`rotate(${vong * 57.3 + k * 17} ${x} ${y})`} />;
      })}
    </svg>
  );
};

type DongTro = {neo: string; chu: string};
type TuyTro = {tan?: string; run?: boolean; nhanh?: boolean; co?: number; cach?: number; x?: number; y?: number};

// Chữ do những mảnh tro ghép lại. Chữ hiện đúng câu, run khi cha viết vội và vỡ rởi xuống chậu khi tan.
const TroChu: React.FC<{dong: DongTro[]; seed: string} & TuyTro> = ({dong, seed, tan, run = false, nhanh = false, co = 60, cach = 76, x = 960, y = 170}) => {
  const f = useCurrentFrame();
  const {atCanh} = useNhip();
  const at = tan ? atCanh(tan) : 0;
  const vo = tan ? interpolate(f, [at, at + 38], [0, 1], {...clamp, easing: ease}) : 0;
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', pointerEvents: 'none'}}>
      <defs>{dong.map((d, k) => <clipPath key={k} id={`${seed}-cat-${k}`}><rect x={x - 760} y={y + k * cach - co} width={1520 * interpolate(f, [atCanh(d.neo), atCanh(d.neo) + (nhanh ? 10 : 25)], [0, 1], {...clamp, easing: ease})} height={co * 1.45} /></clipPath>)}</defs>
      {dong.map((d, k) => {
        const a = atCanh(d.neo);
        const p = interpolate(f, [a, a + (nhanh ? 10 : 25)], [0, 1], {...clamp, easing: ease});
        if (p <= 0 || vo >= 1) return null;
        const jx = run ? Math.sin(f * 1.8 + k * 2.3) * 3.5 : 0;
        const jy = run ? Math.cos(f * 1.35 + k) * 2.2 : 0;
        return (
          <g key={k} clipPath={`url(#${seed}-cat-${k})`} opacity={p * (1 - vo)}>
            <text textAnchor="middle" x={x + jx} y={y + k * cach + jy} fontFamily={chuTay} fontSize={co} fontWeight={600} fill="#d8cfba" stroke="#4b423a" strokeWidth={1.7} paintOrder="stroke" style={{filter: 'drop-shadow(0 0 8px rgba(210,195,165,0.28))'}}>{d.chu}</text>
          </g>
        );
      })}
      {dong.flatMap((d, k) => Array.from({length: 5}, (_, j) => {
        const a = atCanh(d.neo);
        const q = interpolate(f, [a, a + (nhanh ? 10 : 25)], [0, 1], {...clamp, easing: ease});
        if (q <= 0 || q >= 1 || vo > 0) return null;
        const r = (s: string) => random(`${seed}-${k}-${j}-${s}`);
        const tx = x - 380 + r('x') * 760;
        const ty = y + k * cach - co * 0.45;
        const px = interpolate(q, [0, 1], [MIENG_X + (r('sx') - 0.5) * 160, tx]);
        const py = interpolate(q, [0, 1], [MIENG_Y - 20 - r('sy') * 100, ty]);
        return <rect key={`${k}-${j}`} x={px} y={py} width={5 + r('w') * 9} height={4 + r('h') * 7} fill="#b9ae9a" opacity={Math.sin(Math.PI * q) * 0.85} transform={`rotate(${q * 240 + r('r') * 90} ${px} ${py})`} />;
      }))}
      {tan && vo > 0 && vo < 1 ? dong.flatMap((d, k) => Array.from({length: 4}, (_, j) => {
        const r = (s: string) => random(`${seed}-tan-${k}-${j}-${s}`);
        const px = x - 360 + r('x') * 720 + Math.sin(vo * 8 + j) * 20;
        const py = y + k * cach - co * 0.5 + vo * (MIENG_Y - y - k * cach + 100 + r('dy') * 120);
        return <rect key={`tan-${k}-${j}`} x={px} y={py} width={5 + r('w') * 10} height={4 + r('h') * 8} fill="#9f9585" opacity={(1 - vo) * 0.9} transform={`rotate(${vo * 330 + r('r') * 80} ${px} ${py})`} />;
      })) : null}
    </svg>
  );
};
const themTro = (dong: DongTro[], seed: string, tuy: TuyTro = {}): Them => ({loai: 'C', C: () => <TroChu dong={dong} seed={seed} {...tuy} />, lop: 'man'});

const TRO1: DongTro[] = [
  {neo: 'Mạc Đồng', chu: 'Mạc Đồng.'},
  {neo: 'Con gái ngoan', chu: 'Con gái ngoan.'},
];
const TRO2: DongTro[] = [
  {neo: 'Cô Hà bán ngày sinh con', chu: 'Cô Hà bán ngày sinh con.'},
  {neo: 'Cha biết', chu: 'Cha biết.'},
  {neo: 'Cha không giận', chu: 'Cha không giận.'},
  {neo: 'Nó yếu, nó sợ', chu: 'Nó yếu, nó sợ.'},
];
const TRO3: DongTro[] = [
  {neo: 'Họ cần con làm cô dâu sống', chu: 'Họ cần con làm cô dâu sống'},
  {neo: 'Họ cần con làm cô dâu sống', chu: 'để xung hỷ cho thằng bé.'},
  {neo: 'Cha đến xin họ', chu: 'Cha đến xin họ.'},
  {neo: 'Cha nói: lấy mạng ta', chu: 'Cha nói: lấy mạng ta,'},
  {neo: 'Cha nói: lấy mạng ta', chu: 'đừng lấy con ta.'},
  {neo: 'Một mạng đổi một canh thiếp', chu: 'Một mạng đổi một canh thiếp.'},
  {neo: 'Họ đồng ý', chu: 'Họ đồng ý.'},
  {neo: 'Họ đặt hạn là mười năm', chu: 'Họ đặt hạn là mười năm.'},
];
const TRO4: DongTro[] = [
  {neo: 'Đêm hàn y, cha tự đốt tiệm', chu: 'Đêm hàn y, cha tự đốt tiệm.'},
  {neo: 'Lửa là nhân chứng', chu: 'Lửa là nhân chứng.'},
  {neo: 'Người bỏ mình trong lửa', chu: 'Người bỏ mình trong lửa là đồ mã,'},
  {neo: 'Người bỏ mình trong lửa', chu: 'thế mạng đúng lễ.'},
  {neo: 'Họ không ra tay với cha', chu: 'Họ không ra tay với cha.'},
  {neo: 'Họ chỉ nhìn', chu: 'Họ chỉ nhìn.'},
];
const TRO5: DongTro[] = [
  {neo: 'Nhưng cha không đốt hết', chu: 'Nhưng cha không đốt hết.'},
  {neo: 'Cha chừa lại nửa chiếc kiệu', chu: 'Cha chừa lại nửa chiếc kiệu.'},
  {neo: 'Đốt cho hết', chu: 'Đốt cho hết.'},
  {neo: 'Chừa một mảnh', chu: 'Chừa một mảnh.'},
  {neo: 'Con còn nhớ không', chu: 'Con còn nhớ không?'},
];
const TRO_CUOI: DongTro[] = [
  {neo: 'Hạn mười năm tính đến hạ nguyên', chu: 'Hạn mười năm tính đến hạ nguyên.'},
  {neo: 'Đêm ấy họ sẽ cần', chu: 'Đêm ấy họ sẽ cần một cô dâu sống.'},
];

// Nửa xấp giấy rởi khỏi tay Đồng, rồi nằm lại trên sàn ở các nhịp sau.
const RoiXapGiay: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      {Array.from({length: 6}, (_, k) => {
        const a = k * 3;
        const p = interpolate(f, [a, a + 42], [0, 1], {...clamp, easing: ease});
        const x = 820 + (k - 2.5) * 28 + Math.sin(p * 5 + k) * 32;
        const y = interpolate(p, [0, 1], [710, 1000 - k * 3]);
        return <rect key={k} x={x} y={y} width={54} height={72} fill={k % 2 ? '#d6b13e' : '#e6c34a'} stroke="#1b1414" strokeWidth={4} opacity={p > 0 ? 1 : 0} transform={`rotate(${-25 + k * 19 + p * 130} ${x} ${y})`} />;
      })}
    </svg>
  );
};
const GiayRoiDat: React.FC = () => (
  <g transform="scale(0.7)">{[0, 1, 2, 3, 4].map((k) => <rect key={k} x={-70 + k * 25} y={-42 - k * 3} width={62} height={44} fill={k % 2 ? '#d6b13e' : '#e6c34a'} stroke="#1b1414" strokeWidth={4} transform={`rotate(${-18 + k * 11} ${-40 + k * 25} ${-20 - k * 3})`} />)}</g>
);

// Cận tay tròn thắp cây nhang đang cắm ở khe gạch.
const TayThapNhang: React.FC = () => (
  <>
    <TayTronCan x={760} y={830} s={0.4} xoay={-65} da="#f5d5b8" mauTay="#2e3452" seed="thap-nhang" />
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      <path d="M 790 812 L 1027 858" stroke="#6f4a2d" strokeWidth={9} strokeLinecap="round" />
      <path d="M 790 812 L 1027 858" stroke="#c9a46a" strokeWidth={4} strokeLinecap="round" />
      <circle cx={1028} cy={858} r={12} fill="#ff9c32" /><circle cx={1028} cy={858} r={5} fill="#fff1a8" />
    </svg>
  </>
);

// Bàn tay tròn che miệng và nước mắt ở cận mặt; khung người chưa có tư thế bịt miệng hay khóc cười.
const TayBitMieng: React.FC = () => {
  const f = useCurrentFrame();
  const len = interpolate(f, [0, 8], [140, 0], {...clamp, easing: ease});
  return <TayTronCan x={985 + len * 0.6} y={640 + len} s={0.34} xoay={-38} run tuDuoi da="#f5d5b8" mauTay="#2e3452" seed="bit-mieng-c6" />;
};
const ThemBitMieng: Them = {loai: 'C', C: TayBitMieng, lop: 'man'};

const GiotNuocMat: React.FC<{x?: number; y?: number; k?: number}> = ({x = 960, y = 540, k = 1}) => {
  const f = useCurrentFrame();
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none'}}>
      <g transform={`translate(${x - 960} ${y - 540}) scale(${k})`}>
        {[0, 1].map((j) => {
          const yy = 540 + ((f * 1.7 + j * 55) % 130);
          const o = Math.sin(Math.PI * ((f * 1.7 + j * 55) % 130) / 130);
          return <path key={j} d={`M ${915 + j * 90} ${yy - 25} Q ${905 + j * 90} ${yy - 5} ${915 + j * 90} ${yy + 8} Q ${925 + j * 90} ${yy - 5} ${915 + j * 90} ${yy - 25} Z`} fill="#b9d9e8" opacity={o * 0.72} />;
        })}
      </g>
    </svg>
  );
};
const ThemNuocMat: Them = {loai: 'C', C: () => <GiotNuocMat />, lop: 'man'};

// Ký ức cha dạy nói chuyện với người đã khuất và cha ngồi đỡ Đồng ngủ gục.
const ChaDay: React.FC = () => (
  <>
    <NguoiPhang x={140} y={460} s={0.55} vai="dv-dan-ong-gay" seed="cha-day-c6" quay={0.6} nhin={1} bieu={[[0, 'thuong']]} tayP={60} />
    <NguoiPhang x={305} y={460} s={0.42} vai="dv-be-gai" seed="be-day-c6" quay={-0.5} nhin={-1} bieu={[[0, 'thuong']]} />
    <svg width={460} height={460} style={{position: 'absolute', left: 0, top: 0}}><ellipse cx={235} cy={385} rx={38} ry={14} fill="#8a5a34" stroke="#1b1414" strokeWidth={6} /><path d="M 197 385 Q 203 427 235 430 Q 267 427 273 385" fill="#8a5a34" stroke="#1b1414" strokeWidth={6} /></svg>
  </>
);
const ChaNgu: React.FC = () => (
  <>
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}><g transform="translate(960 1030)"><GheGo lung="T" s={1.2} /></g></svg>
    <NguoiPhang x={980} y={Y - 56 * 1.2} s={1.2} vai="dv-dan-ong-gay" tu="ngoi" seed="cha-ngu-c6" quay={0.3} bieu={[[0, 'buon']]} nhinY={0.5} />
    <NguoiPhang x={1085} y={965} s={1.0} vai="dv-be-gai" tu="nam" seed="be-ngu-c6" bieu={[[0, 'nham']]} />
  </>
);

// Ông Tần trong hồi ức: giữ đúng tóc bạc, áo dài đen cài kín và chuỗi trầm như các chương trước.
const VAI_TAN: VaiPhang = {
  ...DOAN['dv-dai-gia'],
  ten: 'Ông Tần, tóc muối tiêu chải ngược, áo dài than',
  toc: '#8a8a92', kieuToc: 'chaiDau',
  ao: {kieu: 'aoDai', mau: '#3b3b44', phu: '#8d8d94'},
  dang: {cao: 1.06, rong: 0.95},
};
const DemChay: React.FC = () => (
  <>
    <Lua x={610} y={790} rong={290} seed="chay-c6-1" />
    <Lua x={1000} y={730} rong={350} seed="chay-c6-2" />
    <Lua x={1370} y={800} rong={250} seed="chay-c6-3" />
    <Tro so={54} seed="tan-chay-c6" vung={[350, 100, 1600, 820]} mau="rgba(255,170,80,0.95)" />
    <NguoiPhang x={160} y={1040} s={0.68} vai="dv-dan-lang-nam" seed="dan-chay-c6-1" bieu={[[0, 'so']]} nhin={1} />
    <NguoiPhang x={460} y={1040} s={0.68} vai="dv-dan-lang-nu" seed="dan-chay-c6-2" bieu={[[0, 'so']]} nhin={1} />
    <NguoiPhang x={740} y={1040} s={0.68} vai="dv-dan-lang-nam" seed="dan-chay-c6-3" bieu={[[0, 'so']]} nhin={1} />
    <NguoiPhang x={1030} y={1045} s={0.86} vai="dv-be-gai-2" seed="dong-muoi-bon-c6" bieu={[[0, 'so']]} nhin={1} run={[[0, 500]]} />
    <NguoiPhang x={1540} y={990} s={0.82} vai={VAI_TAN} seed="tan-dem-chay-c6" quay={-0.45} nhin={-1} bieu={[[0, 'dutKhoat']]} cam={{T: <ChuoiHat />}} />
    <NguoiPhang x={1840} y={1040} s={0.66} vai="dv-dan-lang-nu" seed="dan-chay-c6-4" bieu={[[0, 'so']]} nhin={-1} />
  </>
);

// Bóng cha chỉ là hình dáng mờ trong nếp màn, không hiện rõ mặt.
const BongCha: React.FC = () => {
  const f = useCurrentFrame();
  const {atCanh} = useNhip();
  const a = atCanh('Trong nếp màn');
  const o = interpolate(f, [a, a + 48], [0, 0.82], {...clamp, easing: ease});
  return (
    <AbsoluteFill style={{opacity: o, filter: 'grayscale(1) brightness(0.55) blur(2px) drop-shadow(0 0 10px rgba(150,180,200,0.45))', clipPath: 'inset(480px 540px 100px 1040px)'}}>
      <NguoiPhang x={1200} y={920} s={0.8} vai="dv-dan-ong-gay" tu="ngoi" ma={0.78} seed="bong-cha-c6" quay={-0.4} nhin={-1} bieu={[[0, 'buon']]} />
    </AbsoluteFill>
  );
};

// ======================================================================== cảnh 19: lẻn vào kho đêm
const DAN19: DanCanh = {
  ...KHO, y: Y, s: 1.2,
  nguoi: {
    luong: {vai: 'dv-ong-cu', x: 160, h: 1, bieu: 'buon', cam: {P: <ChumChiaKhoa lac={4} />}},
    dong: {vai: 'dv-co-gai-tre', x: 500, lat: true, h: 1, cam: {T: <TuiVai />, P: <DenDau seed="den-tay-c19" />}},
  },
  vat: {
    kieu: {src: 'ld001/kieu-hoa.webp', x: 1270, y: Y, cao: 640, bong: 820, loc: 'brightness(0.82) saturate(0.9)'},
  },
};

// @@canh 19
export const NHIP19: Nhip[] = [
  diQua({neo: 'Đêm đó, đúng canh ba', ten: 'hai người lẻn vào kho', tam: [760, 660], tam1: [860, 660], phong: [1.0, 1.06],
    nguoi: {luong: {di: {x: 260, tu: 0.1, den: 2.1}, nhin: 1}, dong: {di: {x: 650, tu: 0.2, den: 2.15}, nhin: 1, tayP: 82}},
    them: [DEN_TREN, KIEU_DO]}),
  canVat({neo: 'Bác Lương mở khóa kho', ten: 'chìa xoay trong ổ khóa', nen: NEN_KHO, phong: [1.0, 1.04],
    vat: [{loai: 'node', node: <CuaSat />}], them: [{loai: 'chu', chu: 'cạch... cạch...', tu: 0.2, den: 2.0, x: 1370, y: 300, co: 58, mau: '#d7cdb8'}]}),
  dungNoi({neo: 'Cánh cửa sắt kêu rít', ten: 'cửa sắt mở hé', tam: [760, 650], phong: [1.03, 1.1], rung: [0.1],
    nguoi: {luong: {nhin: 1, tayP: 40}, dong: {nhin: -1, bieu: 'lo', tayP: 82}},
    them: [DEN_TREN, KIEU_DO, ThemCuaHe, {loai: 'chu', chu: 'rít...', tu: 0.1, den: 1.4, x: 360, y: 310, co: 64, mau: '#c8d0d8', xoay: -5}]}),
  dungNoi({neo: 'Bác đứng ngoài canh', ten: 'bác canh ngoài cửa', tam: [DONG, LUONG], phong: [1.12, 1.2],
    nguoi: {luong: {bieu: 'buon', nhin: 1, tayP: 18}, dong: {nhin: -1, bieu: 'buon', tayP: 82}}, them: [DEN_TREN, KIEU_DO, ThemCuaHe]}),
  diQua({neo: 'Tôi bước vào một mình', ten: 'Đồng cầm đèn bước vào', tam: [DONG, LUONG], phong: [1.04, 1.1],
    nguoi: {dong: {di: {x: 760, tu: 0.15, den: 2.9}, nhin: 1, tayP: 88}, luong: {nhin: 1, bieu: 'buon'}}, them: [DEN_TREN, KIEU_DO, DEN_CAM]}),
  canMat({neo: 'Mùi khét, mùi thuốc lào', ten: 'mùi trong kho', ai: DONG, phong: [1.9, 2.05],
    nguoi: {dong: {bieu: 'ngui', ngui: [[0, 2.2]], nhin: 1}},
    them: [DEN_TREN, {loai: 'mui', tu: 0.1, x0: 1240, y0: 740, x1: 850, y1: 690, mau: 'rgba(205,180,130,0.55)', day: 5, so: 3, bien: 16, mo: 0.6, giua: 25}]}),
  dungNoi({neo: 'Chiếc kiệu cháy dở đứng', ten: 'kiệu đứng giữa cuộc đợi', tam: [DONG, KIEU], tam1: [1180, 610], phong: [1.04, 1.16],
    nguoi: {dong: {nhin: 1, bieu: 'buon', tayP: 88}}, them: [DEN_TREN, KIEU_DO, DEN_CAM]}),
];
export const Canh19: React.FC = () => <CanhNhip dan={DAN19} nhip={NHIP19} mo={[true, false]} />;
const DAN_CUOI_CANH19 = ketThuc(DAN19, NHIP19);

// ======================================================================== cảnh 20: đốt giấy vàng, tro xếp chữ
const DAN20: DanCanh = {
  ...DAN_CUOI_CANH19,
  nguoi: {...DAN_CUOI_CANH19.nguoi, luong: {...DAN_CUOI_CANH19.nguoi.luong, an: true}},
  vat: {
    ...DAN_CUOI_CANH19.vat,
    chau: {src: 'kho/dc/bang-10-1.webp', x: CHAU_X, y: CHAU_Y, cao: 170, bong: 210, loc: 'brightness(0.88) saturate(0.82)', an: true},
    denDat: {C: DenSan, x: 430, y: Y, an: true},
    tui: {C: TuiDat, x: 600, y: Y, an: true},
    giayRoi: {C: GiayRoiDat, x: 850, y: Y, an: true},
  },
};

// @@canh 20
export const NHIP20: Nhip[] = [
  dungNoi({neo: 'Tôi đặt đèn xuống, mở túi', ten: 'đặt đèn và mở túi vải', tam: [DONG], phong: [1.15, 1.24],
    doi: {dong: {tu: 'xom', x: 700, cam: {T: <TuiVai mo />, P: <g />}}},
    nguoi: {dong: {nhin: 1, nhinY: 0.8, tayT: 45, tayP: 55, bieu: 'buon'}}, giua: <DenHaXuong />, them: [DEN_TREN, KIEU_DO]}),
  canVat({neo: 'Tôi có ba thứ', ten: 'giấy vàng chậu sành và nhang', nen: NEN_KHO, phong: [1.35, 1.45], tam: [960, 760],
    doi: {chau: {an: false}, denDat: {an: false}, tui: {an: false}, dong: {cam: {T: <g />}}},
    vat: [VAT_CHAU], them: [DEN_TREN]}),
  canVat({neo: 'Tôi thắp nhang, cắm vào khe gạch', ten: 'thắp nhang cắm trước kiệu', nen: NEN_KHO, phong: [1.25, 1.35], tam: [930, 760],
    doi: {dong: {tu: 'xom', x: 850}}, vat: [VAT_CHAU, {loai: 'node', node: <TayThapNhang />}],
    them: [{loai: 'den', x: 1028, y: 858, r: 220, mau: 'rgba(255,170,70,0.9)', muc: 0.48, seed: 'nhang-c6'}]}),
  hoiUc({kieu: 'bong', neo: 'Việc tôi sắp làm', ten: 'cha dạy nói chuyện với người khuất', quanh: DONG, dx: 280, dy: -310, r: 220, tuBong: 0.3,
    noi: <ChaDay />, tam: [DONG, KIEU], phong: [1.08, 1.16], nguoi: {dong: {nhin: 1, bieu: 'buon'}}, them: [DEN_TREN, KIEU_DO]}),
  dungNoi({neo: 'Cha, tôi nói', ten: 'con sẽ đốt cho cha một tờ', tam: [DONG, KIEU], phong: [1.15, 1.24],
    doi: {dong: {tu: 'quy', x: 850}}, nguoi: {dong: {noi: ['Cha, tôi nói', 'Con sẽ đốt cho cha một tờ'], nhin: 1, bieu: 'buon'}}, them: [DEN_TREN, KIEU_DO, THEM_CHAU]}),
  dungNoi({neo: 'Cha nói cho con nghe với', ten: 'thả tờ giấy vàng đầu tiên', tam: [DONG, 'chau'], phong: [1.12, 1.22],
    nguoi: {dong: {noi: ['Cha nói cho con nghe với'], nhin: 1, nhinY: 0.6, tayP: [[0, 20], ['Tôi châm lửa', 65], [{e: 'Tôi châm lửa'}, 30]]}},
    giua: <GiayVangRoi neo="Tôi châm lửa" />, them: [DEN_TREN, KIEU_DO, THEM_CHAU]}),
  canVat({neo: 'Lửa bốc lên, màu cam', ten: 'lửa cam ngả sang xanh', nen: NEN_KHO, phong: [1.45, 1.6], tam: [960, 760],
    vat: [VAT_CHAU], them: [THEM_CHAU]}),
  dungNoi({neo: 'Hơi nóng táp vào mặt tôi', ten: 'hơi nóng và cột khói thẳng', tam: [DONG, 'chau'], phong: [1.1, 1.2],
    nguoi: {dong: {giat: [0], bieu: [[0, 'so'], ['Khói bay lên', 'lo']], nhin: 1, nhinY: 0.5}}, them: [DEN_TREN, KIEU_DO, THEM_CHAU]}),
  canVat({neo: 'Tờ giấy cháy thành tro', ten: 'tro không chịu rởi xuống', nen: NEN_KHO, phong: [1.35, 1.45], tam: [960, 680],
    vat: [VAT_CHAU, {loai: 'node', node: <TroXoay neo="Tờ giấy cháy thành tro" />}], them: [THEM_CHAU]}),
  canVat({neo: 'Nó lơ lửng trên chậu', ten: 'những mảnh tro xoay lơ lửng', nen: NEN_KHO, phong: [1.3, 1.4], tam: [960, 650],
    vat: [VAT_CHAU, {loai: 'node', node: <TroXoay neo="Nó lơ lửng trên chậu" />}], them: [THEM_CHAU]}),
  canVat({neo: 'Nó lơ lửng trên chậu', lech: 3.1, ten: 'tro xếp thành hàng thành nét', nen: NEN_KHO, phong: [1.3, 1.4], tam: [960, 620],
    vat: [VAT_CHAU, {loai: 'node', node: <TroXoay neo="Nó lơ lửng trên chậu" so={30} />}], them: [THEM_CHAU]}),
  canVat({neo: 'Mạc Đồng', ten: 'Mạc Đồng con gái ngoan', nen: NEN_KHO, cang: true,
    vat: [VAT_CHAU], them: [THEM_CHAU, themTro(TRO1, 'tro-mot-c6')]}),
  canMat({neo: 'Tôi đưa tay bịt miệng', ten: 'Đồng bịt miệng', ai: DONG, phong: [2.0, 2.16], cang: true,
    nguoi: {dong: {bieu: 'so', giat: [0], nhin: 1}}, them: [ThemBitMieng, ThemNuocMat]}),
  canVat({neo: 'Đó là chữ của cha', ten: 'nhận ra chữ của cha', nen: NEN_KHO, phong: [1.04, 1.12],
    vat: [VAT_CHAU], them: [THEM_CHAU, themTro(TRO1, 'tro-mot-c6'), {loai: 'mach', nhip: 36}]}),
  canVat({neo: 'Từng nét cháy tan thành tro', ten: 'nét cuối kéo dài của cha', nen: NEN_KHO, phong: [1.04, 1.14], tam: [930, 470], tam1: [1030, 500],
    vat: [VAT_CHAU], them: [THEM_CHAU, themTro(TRO1, 'tro-mot-c6')]}),
  canVat({neo: 'Tờ giấy vàng thứ hai', ten: 'thả tờ giấy vàng thứ hai', nen: NEN_KHO, phong: [1.3, 1.4], tam: [960, 700],
    vat: [VAT_CHAU, {loai: 'node', node: <GiayVangRoi neo="Tôi thả vào" />}], them: [THEM_CHAU]}),
  canVat({neo: 'Cô Hà bán ngày sinh con', ten: 'Cô Hà bán ngày sinh con', nen: NEN_KHO,
    vat: [VAT_CHAU], them: [THEM_CHAU, themTro(TRO2, 'tro-hai-c6', {cach: 70, y: 180})]}),
  dungNoi({neo: 'Cha biết', ten: 'cha biết cha không giận', tam: [1000, 570], phong: [1.08, 1.16],
    nguoi: {dong: {bieu: 'buon', nhin: 1}}, them: [DEN_TREN, THEM_CHAU, themTro(TRO2, 'tro-hai-c6', {cach: 70, y: 180})]}),
  canVat({neo: 'Nó yếu, nó sợ', ten: 'nó yếu nó sợ', nen: NEN_KHO, phong: [1.1, 1.2], tam: [960, 480],
    vat: [VAT_CHAU], them: [THEM_CHAU, themTro(TRO2, 'tro-hai-c6', {cach: 70, y: 180})]}),
  canVat({neo: 'Tờ thứ ba', ten: 'tờ thứ ba chữ tro run rẩy', nen: NEN_KHO, phong: [1.3, 1.4], tam: [960, 660],
    vat: [VAT_CHAU, {loai: 'node', node: <GiayVangRoi neo="Tờ thứ ba" />}, {loai: 'node', node: <TroXoay neo="Chữ tro run rẩy" run />}], them: [THEM_CHAU]}),
  canVat({neo: 'Họ cần con làm cô dâu sống', ten: 'cần cô dâu sống để xung hỷ', nen: NEN_KHO,
    vat: [VAT_CHAU], them: [THEM_CHAU, themTro(TRO3, 'tro-ba-c6', {run: true, co: 48, cach: 58, y: 120})]}),
  dungNoi({neo: 'Cha đến xin họ', ten: 'lấy mạng ta đừng lấy con ta', tam: [1000, 560], phong: [1.06, 1.15],
    nguoi: {dong: {bieu: 'so', nhin: 1, run: true}}, them: [DEN_TREN, THEM_CHAU, themTro(TRO3, 'tro-ba-c6', {run: true, co: 48, cach: 58, y: 120})]}),
  canVat({neo: 'Một mạng đổi một canh thiếp', ten: 'một mạng đổi một canh thiếp', nen: NEN_KHO, phong: [1.06, 1.14],
    vat: [VAT_CHAU], them: [THEM_CHAU, themTro(TRO3, 'tro-ba-c6', {run: true, co: 48, cach: 58, y: 120})]}),
  canVat({neo: 'Họ đồng ý', ten: 'họ đặt hạn mười năm', nen: NEN_KHO, phong: [1.14, 1.24], tam: [960, 460], cang: true,
    vat: [VAT_CHAU], them: [THEM_CHAU, themTro(TRO3, 'tro-ba-c6', {run: true, co: 48, cach: 58, y: 120}), {loai: 'mach', nhip: 34}]}),
  dungNoi({neo: 'Tôi nghẹn', ten: 'tay run làm rởi nửa xấp giấy', tam: [DONG, 'chau'], phong: [1.06, 1.16],
    nguoi: {dong: {bieu: 'so', run: true, moHoi: true, nhin: 1, tayP: [[0, 55], ['Tay tôi run', 35]]}, giayRoi: {mo: [[0, 0], [0.1, 1]]}},
    giua: <RoiXapGiay />, them: [DEN_TREN, THEM_CHAU, themTro(TRO3, 'tro-ba-c6', {run: true, co: 48, cach: 58, y: 120})]}),
  canMat({neo: 'Con hiểu rồi, tôi thì thầm', ten: 'con hiểu rồi', ai: DONG, phong: [2.0, 2.16],
    doi: {giayRoi: {an: false}}, nguoi: {dong: {noi: ['Con hiểu rồi, tôi thì thầm'], bieu: 'buon', run: true, nhin: 1}}, them: [ThemNuocMat]}),
  dungNoi({neo: 'Cha tự đổi', ten: 'cha tự đổi mạng cho con', tam: [DONG, KIEU], phong: [1.16, 1.25],
    nguoi: {dong: {noi: ['Cha tự đổi', 'Cha tự đổi mạng cho con'], bieu: 'buon', run: true, nhin: 1}}, them: [DEN_TREN, KIEU_DO]}),
  canVat({neo: 'Tờ thứ tư', ten: 'tờ thứ tư tro xoay xoay', nen: NEN_KHO, phong: [1.3, 1.4], tam: [960, 670],
    vat: [VAT_CHAU, {loai: 'node', node: <GiayVangRoi neo="Tờ thứ tư" />}, {loai: 'node', node: <TroXoay neo="Tro xoay xoay" />}], them: [THEM_CHAU]}),
  canVat({neo: 'Chữ hiện ra chậm hơn', ten: 'chữ hiện chậm hơn', nen: NEN_KHO, phong: [1.25, 1.35], tam: [960, 620],
    vat: [VAT_CHAU, {loai: 'node', node: <TroXoay neo="Chữ hiện ra chậm hơn" so={28} />}], them: [THEM_CHAU]}),
  canVat({neo: 'Đêm hàn y, cha tự đốt tiệm', ten: 'đêm hàn y cha tự đốt tiệm', nen: NEN_KHO,
    vat: [VAT_CHAU], them: [THEM_CHAU, themTro(TRO4, 'tro-bon-c6', {co: 53, cach: 66, y: 155})]}),
  dungNoi({neo: 'Người bỏ mình trong lửa', ten: 'người bỏ mình là đồ mã thế mạng', tam: [1000, 550], phong: [1.08, 1.17],
    nguoi: {dong: {bieu: 'buon', nhin: 1}}, them: [DEN_TREN, THEM_CHAU, themTro(TRO4, 'tro-bon-c6', {co: 53, cach: 66, y: 155})]}),
  canVat({neo: 'Họ không ra tay với cha', ten: 'họ không ra tay họ chỉ nhìn', nen: NEN_KHO, phong: [1.08, 1.18],
    vat: [VAT_CHAU], them: [THEM_CHAU, themTro(TRO4, 'tro-bon-c6', {co: 53, cach: 66, y: 155}), {loai: 'mach', nhip: 38}]}),
  canMat({neo: 'Họ nhìn, tôi nhắc lại', ten: 'Đồng nhắc lại họ nhìn', ai: DONG, phong: [2.0, 2.16], cang: true,
    nguoi: {dong: {noi: ['Họ nhìn, tôi nhắc lại'], bieu: 'so', nhin: 1}}, them: [ThemNuocMat]}),
  hoiUc({kieu: 'khung', neo: 'Tôi nhớ mình mười bốn tuổi', ten: 'lửa cao ngang mái', nenKy: 'kho/nen/nen-tiem-chay-dem.webp', canh: <DemChay />, tam: [960, 630], phong: [1.0, 1.08]}),
  hoiUc({kieu: 'khung', neo: 'Tôi nhớ mình mười bốn tuổi', lech: 3.7, ten: 'đám đông đứng xa không ai xông vào', nenKy: 'kho/nen/nen-tiem-chay-dem.webp', canh: <DemChay />, tam: [610, 690], phong: [1.28, 1.4]}),
  hoiUc({kieu: 'khung', neo: 'Và tôi nhớ thấy ông Tần', ten: 'ông Tần ở cuối đám đông', nenKy: 'kho/nen/nen-tiem-chay-dem.webp', canh: <DemChay />, tam: [1450, 660], phong: [1.1, 1.2]}),
  hoiUc({kieu: 'khung', neo: 'Và tôi nhớ thấy ông Tần', lech: 3.3, ten: 'chuỗi trầm và đôi mắt không chớp', nenKy: 'kho/nen/nen-tiem-chay-dem.webp', canh: <DemChay />, tam: [1530, 690], phong: [1.65, 1.8]}),
  hoiUc({kieu: 'khung', neo: 'Ông không cứu, vì ông biết', ten: 'ông biết cha tự đốt', nenKy: 'kho/nen/nen-tiem-chay-dem.webp', canh: <DemChay />, tam: [1530, 690], phong: [1.55, 1.68]}),
  canMat({neo: 'Ông không cứu, vì ông đã trả giá', ten: 'Đồng nghĩ về đám đông', ai: DONG, phong: [1.95, 2.1],
    nguoi: {dong: {bieu: 'buon', nhin: 1}}, them: [ThemNuocMat]}),
  hoiUc({kieu: 'khung', neo: 'Người ta không cần cầm đuốc', ten: 'đứng nhìn cũng là một cách', nenKy: 'kho/nen/nen-tiem-chay-dem.webp', canh: <DemChay />, tam: [960, 650], tam1: [720, 680], phong: [1.02, 1.14]}),
  dungNoi({neo: 'Tờ thứ năm', ten: 'tờ thứ năm gần như không còn thở', tam: [DONG, 'chau'], phong: [1.08, 1.18], cang: true,
    nguoi: {dong: {bieu: 'so', run: true, moHoi: true, nhin: 1}}, giua: <GiayVangRoi neo="Tờ thứ năm" />, them: [DEN_TREN, THEM_CHAU]}),
  canVat({neo: 'Tro lơ lửng, chữ hiện ra rất lâu', ten: 'tro ghép chữ từng mảnh một', nen: NEN_KHO, phong: [1.25, 1.35], tam: [960, 620],
    vat: [VAT_CHAU, {loai: 'node', node: <TroXoay neo="Tro lơ lửng, chữ hiện ra rất lâu" so={30} />}], them: [THEM_CHAU]}),
  canVat({neo: 'Nhưng cha không đốt hết', ten: 'cha chừa lại nửa chiếc kiệu', nen: NEN_KHO,
    vat: [VAT_CHAU], them: [THEM_CHAU, themTro(TRO5, 'tro-nam-c6', {co: 57, cach: 72, y: 170})]}),
  dungNoi({neo: 'Đốt cho hết', ten: 'đốt cho hết chừa một mảnh', tam: [1000, 540], phong: [1.08, 1.17],
    nguoi: {dong: {bieu: 'buon', nhin: 1}}, them: [DEN_TREN, THEM_CHAU, themTro(TRO5, 'tro-nam-c6', {co: 57, cach: 72, y: 170})]}),
  dungNoi({neo: 'Con còn nhớ không', ten: 'Đồng đọc to lời cha dạy', tam: [DONG, 'chau'], phong: [1.12, 1.22],
    nguoi: {dong: {noi: ['Đốt hàng mã phải đốt cho hết'], bieu: 'dutKhoat', run: true, nhin: 1}}, them: [DEN_TREN, THEM_CHAU, themTro(TRO5, 'tro-nam-c6', {co: 57, cach: 72, y: 170})]}),
  canMat({neo: 'Chừa lại một mảnh là chừa lại một đường về', ten: 'chừa một mảnh là chừa đường về', ai: DONG, phong: [2.0, 2.16],
    nguoi: {dong: {noi: ['Chừa lại một mảnh là chừa lại một đường về'], bieu: 'buon', run: true, nhin: 1}}, them: [ThemNuocMat]}),
  canVat({neo: 'Tro tan', ten: 'chữ cuối vỡ thành từng mảnh', nen: NEN_KHO, phong: [1.04, 1.14], tam: [960, 530],
    vat: [VAT_CHAU], them: [THEM_CHAU, themTro(TRO5, 'tro-nam-c6', {co: 57, cach: 72, y: 170, tan: 'Tro tan'})]}),
  canVat({neo: 'Nhưng không phải cháy hẳn', ten: 'tro rởi xuống nhưng chưa cháy hẳn', nen: NEN_KHO, phong: [1.12, 1.2], tam: [960, 700],
    vat: [VAT_CHAU], them: [THEM_CHAU, themTro(TRO5, 'tro-nam-c6', {co: 57, cach: 72, y: 170, tan: 'Tro tan'})]}),
  dungNoi({neo: 'Chiếc kiệu phía sau tôi khẽ rung', ten: 'kiệu rung sau lưng Đồng', tam: [DONG, KIEU], phong: [1.08, 1.18], cang: true, rung: [0.1],
    nguoi: {kieu: {rung: [[0.1, 28, 0.7]]}, dong: {giat: [0.1], bieu: 'so', nhin: 1}},
    them: [DEN_TREN, KIEU_DO, THEM_CHAU, {loai: 'mui', tu: ['Chiếc kiệu phía sau tôi khẽ rung', 1.8], den: {e: 'Chiếc kiệu phía sau tôi khẽ rung'}, x0: 1190, y0: 710, x1: 1010, y1: 710, mau: 'rgba(190,200,210,0.45)', day: 8, so: 3, bien: 14, mo: 0.45, giua: 32}]}),
  dungNoi({neo: 'Chiếc kiệu phía sau tôi khẽ rung', lech: 4.0, ten: 'một tiếng thở dài thô ráp', tam: [DONG, KIEU], tam1: [1180, 610], phong: [1.16, 1.26], cang: true,
    nguoi: {kieu: {rung: [[0.1, 45, 0.35]]}, dong: {bieu: 'so', run: true, moHoi: true, nhin: 1}},
    them: [DEN_TREN, KIEU_DO, THEM_CHAU, {loai: 'mach', nhip: 32}, {loai: 'mui', tu: ['Chiếc kiệu phía sau tôi khẽ rung', 1.8], den: {e: 'Chiếc kiệu phía sau tôi khẽ rung'}, x0: 1190, y0: 710, x1: 1010, y1: 710, mau: 'rgba(190,200,210,0.45)', day: 8, so: 3, bien: 14, mo: 0.45, giua: 32}]}),
];
export const Canh20: React.FC = () => <CanhNhip dan={DAN20} nhip={NHIP20} mo={[false, false]} />;
const DAN_CUOI_CANH20 = ketThuc(DAN20, NHIP20);

// ======================================================================== cảnh 21: bóng cha, gió ấm và dòng cảnh báo cuối
const DAN21: DanCanh = {...DAN_CUOI_CANH20};

// @@canh 21
export const NHIP21: Nhip[] = [
  dungNoi({neo: 'Tôi quay lại.', ten: 'quay lại thấy bóng trong màn', tam: [DONG, KIEU], phong: [1.08, 1.18], cang: true,
    nguoi: {dong: {giat: [0], bieu: 'so', nhin: 1}}, giua: <BongCha />, them: [DEN_TREN, KIEU_DO, THEM_CHAU_CUOI]}),
  dungNoi({neo: 'Không rõ nét.', ten: 'hình dáng lưng còng hai tay trên gối', an: [DONG], tam: [1210, 670], phong: [1.48, 1.62],
    giua: <BongCha />, them: [DEN_TREN, KIEU_DO, THEM_CHAU_CUOI, {loai: 'mach', nhip: 38}]}),
  hoiUc({kieu: 'khung', neo: 'Hình dáng ấy tôi biết', ten: 'cha bên bàn làm việc đỡ con ngủ', nenKy: NEN_TIEM_KY, canh: <ChaNgu />, tam: [960, 650], phong: [1.0, 1.1]}),
  dungNoi({neo: 'Tôi không dám lại gần', ten: 'không dám lại gần hay nhìn lâu', tam: [DONG, KIEU], phong: [1.06, 1.15],
    doi: {dong: {tu: 'dung', x: 760, y: Y, cam: {P: 'denDau'}}, denDat: {an: true}},
    nguoi: {dong: {di: {x: 700, tu: 0.1, den: 1.2}, bieu: 'so', run: true, nhin: 1, liec: [[0, 1], ['Tôi không dám nhìn lâu', -0.5]], tayP: 92}}, giua: <BongCha />, them: [DEN_TREN, KIEU_DO, DEN_CAM, THEM_CHAU_CUOI]}),
  canMat({neo: 'Tôi chỉ đứng đó, đèn dầu run rẩy', ten: 'đứng đó cầm đèn run và khóc', ai: DONG, phong: [2.0, 2.16],
    nguoi: {dong: {noi: ['Cha, tôi nói'], bieu: 'buon', run: true, nhin: 1, tayP: 94}}, them: [DEN_CAM, ThemNuocMat]}),
  canMat({neo: 'Con xin lỗi', ten: 'con xin lỗi con về trễ', ai: DONG, phong: [2.02, 2.18],
    nguoi: {dong: {noi: ['Con xin lỗi', 'Con về trễ'], bieu: 'buon', run: true, nhin: 1, tayP: 94}}, them: [DEN_CAM, ThemNuocMat]}),
  dungNoi({neo: 'Tấm màn đỏ khẽ lay', ten: 'gió ấm mùi thuốc lào xoa đầu', tam: [DONG, KIEU], phong: [1.08, 1.18],
    nguoi: {kieu: {rung: [[0, 50, 0.35]]}, dong: {bieu: 'buon', nhin: 1, run: true, tayP: 94}}, giua: <BongCha />,
    them: [DEN_TREN, KIEU_DO, DEN_CAM, THEM_CHAU_CUOI,
      {loai: 'mui', tu: 'Một làn gió ấm', x0: 1190, y0: 610, x1: 840, y1: 500, mau: 'rgba(225,195,140,0.62)', day: 5, so: 3, bien: 20, mo: 0.48, giua: 30},
      {loai: 'tro', so: 34, seed: 'gio-am-c6', mau: 'rgba(255,190,120,0.8)', vung: [650, 300, 1400, 950]}]}),
  dungNoi({neo: 'Tôi ngồi xuống sàn', ten: 'ngồi xuống sàn vừa khóc vừa cưới', tam: [DONG, KIEU], phong: [1.06, 1.15],
    doi: {dong: {tu: 'xom', x: 700, y: Y + 35, cam: {P: <g />}}, denDat: {an: false}},
    nguoi: {dong: {cui: [[0, 0], [0.6, 0.35], [2.2, 0.12]], bieu: 'buon', run: [[0, 2.2]], nhin: 1}}, giua: <BongCha />, them: [DEN_TREN, KIEU_DO, THEM_CHAU_CUOI]}),
  canMat({neo: 'Có một lúc, tôi quên hết mọi thứ', ten: 'quên hết mọi thứ còn cha ở đây', ai: DONG, phong: [1.95, 2.1],
    nguoi: {dong: {bieu: 'buon', nhin: 1}}, them: [ThemNuocMat]}),
  dungNoi({neo: 'Tôi chỉ nhớ rằng cha tôi đang ở đây', ten: 'cha cách con ba bước chân', tam: [DONG, KIEU], phong: [1.08, 1.17],
    nguoi: {dong: {bieu: 'buon', nhin: 1}}, giua: <BongCha />, them: [DEN_TREN, KIEU_DO, THEM_CHAU_CUOI]}),
  dungNoi({neo: 'Tôi chỉ nhớ rằng cha tôi đang ở đây', lech: 3.4, ten: 'còn cơ hội nói những lời chưa kịp', tam: [1000, 640], tam1: [1170, 610], phong: [1.14, 1.25],
    nguoi: {dong: {bieu: 'buon', nhin: 1}}, giua: <BongCha />, them: [DEN_TREN, KIEU_DO, THEM_CHAU_CUOI]}),
  canVat({neo: 'Cho đến khi tờ giấy vàng cuối cùng', ten: 'tờ giấy vàng cuối cùng cháy hết', nen: NEN_KHO, phong: [1.35, 1.45], tam: [960, 700],
    vat: [VAT_CHAU, {loai: 'node', node: <GiayVangRoi neo="Cho đến khi tờ giấy vàng cuối cùng" />}], them: [THEM_CHAU_CUOI]}),
  canVat({neo: 'Cho đến khi tờ giấy vàng cuối cùng', lech: 3.1, ten: 'một dòng khác hiện nhanh và vội', nen: NEN_KHO, phong: [1.1, 1.2], tam: [960, 520], cang: true,
    vat: [VAT_CHAU], them: [THEM_CHAU_CUOI, themTro(TRO_CUOI, 'tro-cuoi-c6', {run: true, nhanh: true, co: 64, cach: 104, y: 300})]}),
  dungNoi({neo: 'Hạn mười năm tính đến hạ nguyên', ten: 'hạn mười năm tính đến hạ nguyên', tam: [1000, 560], phong: [1.08, 1.18], cang: true,
    nguoi: {dong: {giat: [0], bieu: 'so', run: true, moHoi: true, nhin: 1}},
    them: [DEN_TREN, THEM_CHAU_CUOI, themTro(TRO_CUOI, 'tro-cuoi-c6', {run: true, nhanh: true, co: 64, cach: 104, y: 300}), {loai: 'mach', nhip: 30}]}),
  canVat({neo: 'Đêm ấy họ sẽ cần', ten: 'đêm ấy họ cần một cô dâu sống', nen: NEN_KHO, phong: [1.12, 1.24], tam: [960, 450], cang: true, chuyen: {ra: 'den', dai: 0.8},
    vat: [VAT_CHAU], them: [THEM_CHAU_CUOI, themTro(TRO_CUOI, 'tro-cuoi-c6', {run: true, nhanh: true, co: 64, cach: 104, y: 300}), {loai: 'mach', nhip: 30}]}),
];
export const Canh21: React.FC = () => <CanhNhip dan={DAN21} nhip={NHIP21} mo={[false, true]} />;
