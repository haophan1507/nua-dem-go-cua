// Chương 6 ld001 bản nét phẳng (dựng lại 2026-12-12 theo kịch bản mới): cảnh 19–21.
//   19: mẩu giấy bạc, màn lụa thành khung cửa, hồi ức phủ Tần: cha đổi mạng lấy mười năm.
//   20: đêm hàn y: cha tự đốt tiệm, người trong trấn đứng nhìn.
//   21: trở lại kho, chữ tro: đốt hàng mã phải đốt cho hết, dòng viết cho thầy Thạch, hạn mười năm.
// Mỗi cảnh là một dàn cảnh (DAN*) và một mảng nhịp (NHIP*). Thời điểm chỉ neo vào câu kể.
// Quy ước cho script xem ảnh tĩnh: mỗi nhịp viết dạng `neo: '...', [lech: n,] ten: '...'`, mỗi cảnh mở bằng `// @@canh N`.
import React from 'react';
import {AbsoluteFill, interpolate, random, useCurrentFrame} from 'remotion';
import {clamp, ease} from '../../../hoat-hinh/dong';
import {chuTay} from '../../../hoat-hinh/GiayViet';
import {Den, Lua, Tro} from '../../../hoat-hinh/hieu-ung';
import {NguoiPhang} from '../../../hoat-hinh/phang/NguoiPhang';
import {BanTayCan} from '../../../hoat-hinh/phang/ban-tay';
import {ChuoiHat, DAO_CU, DenDau, GheGo, QuangDenDau} from '../../../hoat-hinh/phang/dao-cu';
import {CanhNhip, ketThuc, useNhip, type DanCanh, type Nhip, type Them} from '../../../hoat-hinh/phang/nhip';
import {canMat, canVat, dungNoi, hoiUc} from '../../../hoat-hinh/phang/khuon';
import {DoCode} from '../../../hoat-hinh/phang/do-code';
import {KieuHoa} from '../../../hoat-hinh/phang/canh/khoi/do-lon-2';
import {DOAN, type VaiPhang} from '../../../hoat-hinh/phang/vai';

// Tay cận cảnh có ngón (thay bàn tay tròn): cùng tham số với TayTronCan để đổi chỗ dùng; có đồ cầm thì tay nắm, không thì xòe khép nhẹ.
const TayCan: React.FC<{x: number; y: number; s?: number; xoay?: number; da?: string; mauTay?: string; run?: boolean; seed?: string; tuDuoi?: boolean; dang?: 'xoe' | 'cham' | 'nam' | 'cam' | 'chi' | 'ut'; children?: React.ReactNode}> = ({s = 1, xoay = 0, tuDuoi, dang, children, ...r}) => (
  <BanTayCan {...r} s={s * 0.8} xoay={tuDuoi ? xoay : xoay + 180} dang={dang ?? (children ? 'cam' : 'cham')}>{children}</BanTayCan>
);

const DONG = 'dong';
const CHA = 'cha';
const TAN = 'tan';
const THACH = 'thach';
const BE = 'be';
const HA = 'ha';
const LUONG = 'luong';
const KIEU = 'kieu';
const Y = 1010;
const VIEN = '#1b1414';
const NEN_KHO = 'kho';
const NEN_HIEN = 'hien-phu-tan';
const NEN_TIEM = 'mat-tien-tiem';
const KHO = {nen: NEN_KHO, gio: 'dem' as const};
const CHAU_X = 1000;
const CHAU_Y = 1020;
const MIENG_X = 962;
const MIENG_Y = 892;
const DEN_TREN: Them = {loai: 'den', x: 960, y: 240, r: 730, mau: 'rgba(255,165,65,0.85)', muc: 0.48, seed: 'kho-tren-c6'};
const KIEU_DO: Them = {loai: 'den', x: 1270, y: 760, r: 520, mau: 'rgba(230,40,30,0.5)', muc: 0.32, seed: 'kho-do-c6'};
const DEN_CAM: Them = {loai: 'den', x: 700, y: 780, r: 360, mau: 'rgba(255,170,70,0.9)', muc: 0.42, seed: 'den-cam-c6'};
const DEN_BAN: Them = {loai: 'den', x: 960, y: 760, r: 520, mau: 'rgba(255,190,100,0.85)', muc: 0.5, seed: 'den-ban-c6'};
const SEPIA = 'sepia(0.85) saturate(0.85) contrast(0.95) brightness(0.8)';
// Ký ức dựng bằng đổi nền, bộ lọc nâu cũ và lớp nhuộm chung (khuôn dungNoi cho phép đổi nền theo nhịp).
const NhuomKy: React.FC = () => <AbsoluteFill style={{background: 'rgba(120,80,40,0.2)', mixBlendMode: 'multiply'}} />;
const THEM_KY: Them = {loai: 'C', C: NhuomKy, lop: 'man'};
const KY_HIEN = {nen: NEN_HIEN, gio: 'dem' as const, loc: SEPIA};
const KY_TIEM = {nen: NEN_TIEM, gio: 'dem' as const, loc: 'sepia(0.4) saturate(0.9) brightness(0.72)'};

// ---------------------------------------------------------------- đồ cầm, đồ đặt
// Túi vải có quai đeo, gốc ở chỗ tay cầm hoặc đáy túi khi đặt xuống.
const TuiVai: React.FC<{mo?: boolean}> = ({mo = false}) => (
  <g stroke={VIEN} strokeWidth={5} strokeLinejoin="round">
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
// Đĩa đèn dầu đặt giữa bàn ở hàng hiên phủ Tần.
const DenBanHien: React.FC = () => (
  <g transform="translate(0 -196) scale(0.9)">
    <QuangDenDau r={220} seed="den-ban-c6" />
    <DenDau seed="den-ban-c6" />
  </g>
);
// Nắm tóc đen bó chỉ đỏ trong tay thầy Thạch.
const NamToc: React.FC = () => (
  <g>
    {/* một lọn tóc đen buộc chỉ đỏ: các sợi thon dần ở hai đầu, chỉ đỏ quấn ba vòng ở giữa */}
    <path d="M -16 -44 Q -30 0 -14 46 Q -8 0 -16 -44 Z M -2 -48 Q -14 0 0 50 Q 10 0 -2 -48 Z M 12 -44 Q 2 0 18 46 Q 24 0 12 -44 Z" fill="#0e0e14" stroke="#0e0e14" strokeWidth={3} strokeLinejoin="round" />
    <path d="M -20 -14 Q 0 -8 22 -14 M -20 -6 Q 0 0 22 -6 M -20 2 Q 0 8 22 2" fill="none" stroke={VIEN} strokeWidth={9} strokeLinecap="round" />
    <path d="M -20 -14 Q 0 -8 22 -14 M -20 -6 Q 0 0 22 -6 M -20 2 Q 0 8 22 2" fill="none" stroke="#c51f1f" strokeWidth={5} strokeLinecap="round" />
    <path d="M 22 2 Q 32 14 26 26 M 22 -2 Q 36 6 34 20" fill="none" stroke="#c51f1f" strokeWidth={3.5} strokeLinecap="round" />
  </g>
);
// Mẩu giấy bạc gấp dở, thứ vàng mã trẻ con vẫn nghịch.
const MauGiayBac: React.FC = () => (
  <g stroke={VIEN} strokeWidth={3} strokeLinejoin="round">
    <path d="M -26 -16 L 14 -26 L 30 6 L -10 24 Z" fill="#cfd3da" />
    <path d="M -26 -16 L 4 4 L 30 6 M 4 4 L -10 24" fill="none" stroke="#8c919b" strokeWidth={2.5} />
    <path d="M 14 -26 L 4 4" fill="none" stroke="#f1f3f6" strokeWidth={2} />
  </g>
);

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
        <rect x={820} y={570} width={280} height={230} rx={28} fill="#8b713c" stroke={VIEN} strokeWidth={9} />
        <circle cx={960} cy={670} r={20} fill={VIEN} />
        <rect x={951} y={670} width={18} height={56} fill={VIEN} />
        <g transform={`translate(960 690) rotate(${goc})`}>
          <rect x={-7} y={-8} width={14} height={116} fill="#b9b5ad" stroke={VIEN} strokeWidth={5} />
          <circle cx={0} cy={133} r={31} fill="#b9b5ad" stroke={VIEN} strokeWidth={6} />
          <circle cx={0} cy={133} r={12} fill="#20262c" stroke={VIEN} strokeWidth={4} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

const ChauSanh: React.FC = () => <DoCode ten="huSanh" x={CHAU_X} y={CHAU_Y} cao={170} bong={210} />;
const VAT_CHAU = {loai: 'node', node: <ChauSanh />} as const;

// ---------------------------------------------------------------- lửa trong chậu
// kieu 'bat': châm vào mẩu giấy bạc rồi ngả xanh; 'luon': xanh suốt cảnh; 'tat': tắt phụt đầu cảnh, chỉ còn than.
const HieuUngChau: React.FC<{kieu: 'bat' | 'luon' | 'tat'}> = ({kieu}) => {
  const f = useCurrentFrame();
  const {atCanh} = useNhip();
  let muc = 1, xanh = true;
  if (kieu === 'bat') {
    const chay = atCanh('Tôi châm lửa');
    if (f < chay) return null;
    const tangMuc = atCanh('Ngọn lửa trong chậu không tắt');
    const cao = atCanh('Nó cao lên');
    xanh = f > cao + 24;
    muc = interpolate(f, [chay, chay + 8, tangMuc, tangMuc + 20, cao + 40], [0, 0.45, 0.45, 0.7, 1], clamp);
  } else if (kieu === 'tat') {
    muc = interpolate(f, [4, 10], [1, 0], clamp);
    if (muc <= 0) return <Den x={MIENG_X} y={MIENG_Y} r={200} mau="rgba(255,120,40,0.7)" muc={0.1} seed="than-chau-c6" />;
  }
  return (
    <>
      <Den x={MIENG_X} y={MIENG_Y} r={400} mau={xanh ? 'rgba(110,170,255,0.85)' : 'rgba(255,150,50,0.9)'} muc={0.5 * muc} seed="lua-chau-c6" />
      <Lua x={MIENG_X} y={MIENG_Y} rong={94} mau={xanh ? 'xanh' : 'cam'} muc={muc} seed="chau-sanh-c6" />
    </>
  );
};
const THEM_CHAU_BAT: Them = {loai: 'C', C: () => <HieuUngChau kieu="bat" />, lop: 'may'};
const THEM_CHAU: Them = {loai: 'C', C: () => <HieuUngChau kieu="luon" />, lop: 'may'};
const THEM_CHAU_TAT: Them = {loai: 'C', C: () => <HieuUngChau kieu="tat" />, lop: 'may'};

// Tấm màn lụa sau chậu sáng như khung cửa sổ mở ra một căn phòng khác, nhòe đi rồi sáng lại khi đổi ký ức.
const KhungCuaLua: React.FC<{tu: string; lech?: number; nhoe?: string}> = ({tu, lech = 0, nhoe}) => {
  const f = useCurrentFrame();
  const {atCanh} = useNhip();
  const a = atCanh([tu, lech]);
  const o = interpolate(f, [a, a + 40], [0, 0.85], {...clamp, easing: ease});
  const n = nhoe ? atCanh(nhoe) : 1e9;
  const nhap = interpolate(f, [n, n + 12, n + 24], [1, 0.25, 1], clamp);
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none', mixBlendMode: 'screen', opacity: o * nhap}}>
      <defs><radialGradient id="khung-lua-c6" cx="50%" cy="50%" r="60%"><stop offset="0" stopColor="#bfe0ff" stopOpacity="0.95" /><stop offset="1" stopColor="#4a7ad8" stopOpacity="0.45" /></radialGradient></defs>
      <rect x={1130} y={430} width={280} height={330} rx={14} fill="url(#khung-lua-c6)" />
      <path d="M 1270 430 L 1270 760 M 1130 595 L 1410 595" stroke="#17306a" strokeWidth={8} opacity={0.6} />
    </svg>
  );
};

// ---------------------------------------------------------------- tro xoay, chữ tro
// Chữ do những mảnh tro ghép lại. Chữ hiện đúng câu (neo, lech), run khi cha viết vội và vỡ rơi xuống chậu khi tan.
type DongTro = {neo: string; lech?: number; chu: string};
type TuyTro = {tan?: string; run?: boolean; nhanh?: boolean; co?: number; cach?: number; x?: number; y?: number; nhan?: string};

const TroChu: React.FC<{dong: DongTro[]; seed: string} & TuyTro> = ({dong, seed, tan, run = false, nhanh = false, co = 60, cach = 76, x = 960, y = 170, nhan}) => {
  const f = useCurrentFrame();
  const {atCanh} = useNhip();
  const at = tan ? atCanh(tan) : 0;
  const vo = tan ? interpolate(f, [at, at + 38], [0, 1], {...clamp, easing: ease}) : 0;
  const mo = (d: DongTro) => atCanh(d.lech ? [d.neo, d.lech] : d.neo);
  const dai = nhanh ? 10 : 25;
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', pointerEvents: 'none'}}>
      <defs>{dong.map((d, k) => <clipPath key={k} id={`${seed}-cat-${k}`}><rect x={x - 760} y={y + k * cach - co} width={1520 * interpolate(f, [mo(d), mo(d) + dai], [0, 1], {...clamp, easing: ease})} height={co * 1.45} /></clipPath>)}</defs>
      {nhan ? <text textAnchor="middle" x={x} y={y - cach * 0.9} fontFamily={chuTay} fontSize={co * 0.62} fill="#9f9585" opacity={(1 - vo) * 0.9}>{nhan}</text> : null}
      {dong.map((d, k) => {
        const a = mo(d);
        const p = interpolate(f, [a, a + dai], [0, 1], {...clamp, easing: ease});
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
        const a = mo(d);
        const q = interpolate(f, [a, a + dai], [0, 1], {...clamp, easing: ease});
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

// ---------------------------------------------------------------- cận cảnh
// Cận mẩu giấy bạc trong tay Đồng, lửa bén dần từ mép.
const BacChayCan: React.FC<{chay?: boolean}> = ({chay = false}) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [4, 26], [0, 1], clamp);
  return (
    <>
      <TayCan x={940} y={880} s={0.62} xoay={-10} tuDuoi da="#f5d5b8" mauTay="#2e3452" seed="bac-c6"><g transform="translate(0 -3) scale(0.42)"><MauGiayBac /></g></TayCan>
      {chay ? (
        <>
          <Den x={920} y={650} r={300} mau="rgba(255,170,70,0.9)" muc={0.5 * o} seed="bac-lua-c6" />
          <Lua x={900} y={640} rong={70} muc={o} seed="bac-chay-c6" />
        </>
      ) : null}
    </>
  );
};

// Cận bàn tay ông Tần xoay chuỗi hạt gỗ trầm; `ngung` thì chuỗi đứng yên.
const TayChuoi: React.FC<{ngung?: boolean}> = ({ngung = false}) => {
  const f = useCurrentFrame();
  const xoay = ngung ? 8 : 8 + Math.sin(f / 7) * 12;
  return (
    <TayCan x={960} y={870} s={0.62} xoay={xoay} tuDuoi da="#e8c9a8" mauTay="#3b3b44" seed="chuoi-c6"><g transform="translate(0 -10) scale(1.25)"><ChuoiHat /></g></TayCan>
  );
};
// Cận canh thiếp mở, chỗ chữ ký của Đồng để trống.
const CanhThiepTrong: React.FC = () => {
  const C = DAO_CU.canhThiepMo;
  return (
    <TayCan x={960} y={880} s={0.66} xoay={-4} tuDuoi da="#e8c9a8" mauTay="#3b3b44" seed="canh-thiep-c6"><g transform="translate(0 -8) scale(1.1)"><C /></g></TayCan>
  );
};
// Hai bàn tay cha run, rồi giấu vào tay áo.
const TayChaRun: React.FC = () => {
  const f = useCurrentFrame();
  const {dur} = useNhip();
  const g = interpolate(f, [dur * 0.5, dur * 0.85], [0, 1], {...clamp, easing: ease});
  return (
    <>
      <TayCan x={850 + g * 70} y={800 + g * 240} s={0.5} xoay={14 + g * 20} run={g < 0.9} tuDuoi da="#d9b894" mauTay="#6b4a2e" seed="tay-cha-1-c6" />
      <TayCan x={1070 - g * 70} y={800 + g * 240} s={0.5} xoay={-14 - g * 20} run={g < 0.9} tuDuoi da="#d9b894" mauTay="#6b4a2e" seed="tay-cha-2-c6" />
    </>
  );
};
// Bàn tay che mắt từ phía sau (cô Hà) ở cận mặt Đồng mười bốn tuổi: hiện, run, rồi bị gạt ra.
const TayCheMat: React.FC = () => {
  const f = useCurrentFrame();
  const {atCanh} = useNhip();
  const gat = atCanh('Tôi gạt nó ra');
  const vao = interpolate(f, [0, 10], [140, 0], {...clamp, easing: ease});
  const ra = interpolate(f, [gat - 6, gat + 6], [0, 1], {...clamp, easing: ease});
  const S = 0.62, X = 962 - ra * 400, Y = 655 + vao + ra * 90, R = -4 - ra * 52;
  // Bàn tay có ngón: ngón tay xòe che hai mắt là chi tiết của cảnh. Cánh tay đi lên từ phía dưới (cô Hà đứng sau lưng): tay áo kéo dài xuống hết khung.
  return (
    <>
      <div style={{position: 'absolute', left: X, top: Y, width: 0, height: 0}}>
        <svg width={800} height={2000} viewBox="-400 -400 800 2000" style={{position: 'absolute', left: -400 * S, top: -400 * S, width: 800 * S, height: 2000 * S, overflow: 'visible'}}>
          <g transform={`rotate(${R})`}>
            <path d="M -108 360 L 108 360 L 150 1500 L -150 1500 Z" fill="#cfc6a8" stroke={VIEN} strokeWidth={10} strokeLinejoin="round" />
            <path d="M -40 420 L -52 1400 M 46 420 L 58 1400" stroke="#000" strokeWidth={6} opacity={0.1} strokeLinecap="round" />
          </g>
        </svg>
      </div>
      <BanTayCan x={X} y={Y} s={S} xoay={R} run={ra < 0.1} dang="xoe" da="#e8c9a8" mauTay="#cfc6a8" seed="tay-ha-che-c6" />
    </>
  );
};
const THEM_TAY_CHE_MAT: Them = {loai: 'C', C: TayCheMat, lop: 'man'};
const ThemNuocMat: Them = {loai: 'C', C: () => <GiotNuocMat />, lop: 'man'};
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
// Bàn tay Đồng lau mặt, kéo ngang qua hai mắt.
const TayLauMat: React.FC = () => {
  const f = useCurrentFrame();
  const {dur} = useNhip();
  const p = interpolate(f, [4, Math.max(8, dur * 0.7)], [0, 1], {...clamp, easing: ease});
  return <TayCan x={780 + p * 360} y={640 + Math.sin(p * Math.PI) * -20} s={0.4} xoay={-70} tuDuoi da="#f5d5b8" mauTay="#2e3452" seed="lau-mat-c6" />;
};
const THEM_LAU_MAT: Them = {loai: 'C', C: TayLauMat, lop: 'man'};
// Ngón tay Đồng chạm vào hàng chữ tro (cận chậu).
const TayChamTro: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, 30], [0, 1], {...clamp, easing: ease});
  return <TayCan x={1180 - p * 220} y={820 - p * 200} s={0.45} xoay={-40} tuDuoi da="#f5d5b8" mauTay="#2e3452" seed="cham-tro-c6" />;
};
// Tên Hạnh khâu bằng chỉ vàng hiện trên màn kiệu (cận).
const ChuHanhManKieu: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [10, 52], [0, 1], {...clamp, easing: ease});
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      <rect x={0} y={0} width={1920} height={1080} fill="#4a1215" />
      <path d="M 0 140 Q 480 60 960 120 T 1920 100 L 1920 960 Q 1440 1040 960 980 T 0 1000 Z" fill="#8f1f27" stroke={VIEN} strokeWidth={12} />
      {[0, 1, 2, 3, 4, 5].map((k) => <path key={k} d={`M ${200 + k * 300} 120 Q ${230 + k * 300} 540 ${190 + k * 300} 990`} fill="none" stroke="#6e151c" strokeWidth={10} opacity={0.7} />)}
      <text x={960} y={620} textAnchor="middle" fontFamily={chuTay} fontSize={190} fontWeight={700} fill="#e1b042" stroke="#6c4908" strokeWidth={3} paintOrder="stroke" opacity={p}
        style={{clipPath: `inset(-20% ${100 - p * 100}% -20% 0)`, filter: 'drop-shadow(0 0 12px rgba(255,210,120,0.4))'}}>Hạnh</text>
      <path d="M 640 700 Q 960 760 1280 690" fill="none" stroke="#e1b042" strokeWidth={5} strokeDasharray="14 12" opacity={p} />
    </svg>
  );
};

// ---------------------------------------------------------------- bong bóng hồi ức
const HinhNhanChayBong: React.FC = () => (
  <>
    <DoCode ten="hinhNhanGiay" x={230} y={420} cao={260} />
    <Lua x={226} y={360} rong={110} seed="bong-hinh-nhan-c6" />
    <Lua x={170} y={400} rong={70} seed="bong-hinh-nhan-c6-2" />
  </>
);
const GiuongCauBong: React.FC = () => (
  <>
    <DoCode ten="giuongTre" x={230} y={400} cao={170} />
    <NguoiPhang x={250} y={338} s={0.4} vai="ld001-cau-tan" tu="nam" seed="cau-bong-c6" bieu={[[0, 'nham']]} />
  </>
);
const NuaKieuBong: React.FC = () => <DoCode ten="kieuHoa" x={230} y={410} cao={290} />;
const ThachDocKieuBong: React.FC = () => (
  <>
    <DoCode ten="kieuHoa" x={310} y={410} cao={270} />
    <NguoiPhang x={120} y={425} s={0.5} vai="ld001-thay-thach" seed="thach-doc-bong-c6" quay={0.5} nhin={1} bieu={[[0, 'thuong']]} tayP={70} />
  </>
);
const HonChaBong: React.FC = () => (
  <>
    <DoCode ten="kieuHoa" x={320} y={410} cao={270} />
    <NguoiPhang x={120} y={430} s={0.55} vai="dv-dan-ong-gay" tu="ngoi" ma={0.8} seed="hon-cha-bong-c6" quay={0.4} nhin={1} bieu={[[0, 'buon']]} />
  </>
);
// Ký ức cha dạy con và cha ngồi đỡ Đồng ngủ gục.
const ChaNuoiBong: React.FC = () => (
  <>
    <NguoiPhang x={140} y={460} s={0.55} vai="dv-dan-ong-gay" seed="cha-nuoi-c6" quay={0.6} nhin={1} bieu={[[0, 'thuong']]} tayP={60} />
    <NguoiPhang x={305} y={460} s={0.42} vai="dv-be-gai" seed="be-nuoi-c6" quay={-0.5} nhin={-1} bieu={[[0, 'thuong']]} />
  </>
);

// ---------------------------------------------------------------- đêm hàn y
const VAI_AO_DEN = 'ld001-nguoi-nha-tan';
// Người hầu nhà Tần: khăn xếp đen, áo dài nam đen (cùng lối áo dài với ông Tần), quần trắng; cả ba người cùng một bộ.
const VAI_AO_DEN_KHAI: VaiPhang = {
  ...DOAN['dv-ong-truong-thon'], ten: 'Người nhà Tần, khăn xếp đen áo dài đen', mauMu: '#17171d', toc: '#1b1b22',
  ao: {...DOAN['dv-ong-truong-thon'].ao, mau: '#1b1b22'}, quan: {mau: '#cfcabb'}, mauGiay: '#201c1c',
};
DOAN[VAI_AO_DEN] = VAI_AO_DEN_KHAI;
// Nửa khung kiệu cháy xém bác Lương ôm ra khỏi lửa: lấy kiệu hoa lớn đang cháy (chay cao) thu nhỏ, gốc ở chỗ tay ôm.
const KhungKieuNua: React.FC = () => (
  <g transform="translate(0 112) scale(0.27)">
    <KieuHoa chay={0.82} />
  </g>
);
// Lửa lan từ trong ra ngoài, vẽ ở lớp sau người (dan.sau) nên người đứng trước tiệm che lửa chứ không bị lửa phủ lên mặt.
// Cụm lửa: cửa chính, hai bên cửa, hai ô cửa sổ, hai điểm trên mái; bùng lần lượt theo câu kể.
const LuaTiem: React.FC = () => {
  const f = useCurrentFrame();
  const {atCanh} = useNhip();
  const khoi = atCanh('Rồi khói bốc lên');
  const lan = atCanh('Lửa đi từ trong ra ngoài');
  const mai = lan + 60;
  const m = (a: number, b: number) => interpolate(f, [a, b], [0, 1], {...clamp, easing: ease});
  const kh = interpolate(f, [khoi, khoi + 40], [0, 0.75], clamp);
  return (
    <>
      <Den x={1450} y={640} r={900} mau="rgba(255,120,30,0.9)" muc={0.6 * m(lan, mai)} seed="lua-tiem-den-c6" />
      <Lua x={1450} y={860} rong={330} muc={m(lan, lan + 40)} seed="lua-tiem-1-c6" />
      <Lua x={1240} y={840} rong={250} muc={m(lan + 14, lan + 64)} seed="lua-tiem-2-c6" />
      <Lua x={1670} y={845} rong={280} muc={m(lan + 26, mai + 10)} seed="lua-tiem-3-c6" />
      <Lua x={1180} y={640} rong={170} muc={m(lan + 30, mai)} seed="lua-tiem-cs1-c6" />
      <Lua x={1760} y={640} rong={170} muc={m(lan + 44, mai + 14)} seed="lua-tiem-cs2-c6" />
      <Lua x={1450} y={330} rong={260} muc={m(mai - 20, mai + 40)} seed="lua-tiem-mai-c6" />
      <Lua x={1700} y={320} rong={190} muc={m(mai, mai + 60)} seed="lua-tiem-mai2-c6" />
      <Lua x={1200} y={330} rong={150} muc={m(mai + 10, mai + 70)} seed="lua-tiem-mai3-c6" />
      <Tro so={60} seed="tan-chay-c6" vung={[1000, 0, 1920, 800]} mau="rgba(255,170,80,0.95)" mo={m(lan, lan + 50)} />
      {kh > 0 ? <div style={{position: 'absolute', left: 1250, top: -120, width: 460, height: 760, background: 'linear-gradient(0deg, rgba(60,50,50,0.6), rgba(60,50,50,0))', filter: 'blur(26px)', opacity: kh}} /> : null}
    </>
  );
};
// Ánh lửa lên mặt người đứng xem, mạnh dần từ lúc khói bốc.
const ANH_LUA: Them = {loai: 'den', x: 1300, y: 640, r: 1100, mau: 'rgba(255,125,35,0.9)', muc: 0.42, seed: 'anh-lua-c6'};

// ======================================================================== cảnh 19: mẩu giấy bạc, khung cửa lụa, phủ Tần mười năm trước
const DAN19: DanCanh = {
  ...KHO, y: Y, s: 1.2,
  nguoi: {
    dong: {vai: 'dv-co-gai-tre', x: 760, y: Y, tu: 'quy', lat: true, h: 1, bieu: 'buon'},
    cha: {vai: 'dv-dan-ong-gay', x: 560, y: Y - 67, tu: 'ngoi', h: 1, an: true},
    tan: {vai: 'ld001-ong-tan', x: 1370, y: Y - 67, tu: 'ngoi', h: -1, an: true, cam: {T: <ChuoiHat />}},
    thach: {vai: 'ld001-thay-thach', x: 960, y: Y, h: -1, an: true, cam: {P: <g transform="scale(1.5)"><NamToc /></g>}},
  },
  vat: {
    kieu: {do: 'kieuHoa', x: 1270, y: Y, cao: 640, bong: 820},
    chau: {do: 'huSanh', x: CHAU_X, y: CHAU_Y, cao: 170, bong: 210},
    denDat: {C: DenSan, x: 400, y: Y},
    tui: {C: TuiDat, x: 560, y: Y},
    ban: {do: 'banGoTron', x: 960, y: Y + 10, cao: 190, bong: 300, an: true, truoc: true},
    denBan: {C: DenBanHien, x: 960, y: Y - 40, an: true, truoc: true},
    ghe1: {C: () => <GheGo lung="T" s={1.2} />, x: 560, y: Y, an: true},
    ghe2: {C: () => <GheGo lung="P" s={1.2} />, x: 1370, y: Y, an: true},
  },
};
// Dựng khung hàng hiên phủ Tần: ẩn đồ kho, hiện bàn ghế đèn dầu.
const VAO_HIEN = {kieu: {an: true}, chau: {an: true}, denDat: {an: true}, tui: {an: true}, ban: {an: false}, denBan: {an: false}, ghe1: {an: false}, ghe2: {an: false}};
const VE_KHO = {kieu: {an: false}, chau: {an: false}, denDat: {an: false}, tui: {an: false}, ban: {an: true}, denBan: {an: true}, ghe1: {an: true}, ghe2: {an: true}};

// @@canh 19
export const NHIP19: Nhip[] = [
  dungNoi({neo: 'Tôi không còn giấy vàng', ten: 'hết giấy vàng, hai tay trống', tam: [DONG, 'chau'], phong: [1.12, 1.2],
    nguoi: {dong: {nhin: 1, nhinY: 0.6, bieu: 'buon', tayP: 30}}, them: [DEN_TREN, KIEU_DO, DEN_CAM]}),
  dungNoi({neo: 'Tôi lục khắp túi', ten: 'lục khắp túi vải chỉ thấy mẩu giấy bạc', tam: [DONG], phong: [1.2, 1.3],
    nguoi: {dong: {nhin: 1, nhinY: 0.8, tayT: [[0.2, 20], [1.0, 70], [2.0, 40]], bieu: 'lo'}}, them: [DEN_TREN, KIEU_DO, DEN_CAM]}),
  canVat({neo: 'Tôi lục khắp túi', lech: 2.6, ten: 'mẩu giấy bạc gấp dở, vàng mã trẻ con vẫn nghịch', nen: NEN_KHO, phong: [1.0, 1.08],
    vat: [{loai: 'node', node: <BacChayCan />}], them: [DEN_TREN]}),
  canVat({neo: 'Tôi châm lửa vào đó', ten: 'châm lửa vào mẩu giấy bạc không hy vọng', nen: NEN_KHO, phong: [1.0, 1.1],
    vat: [{loai: 'node', node: <BacChayCan chay />}], them: [DEN_TREN]}),
  canVat({neo: 'Ngọn lửa trong chậu không tắt', ten: 'ngọn lửa trong chậu không tắt khi giấy hết', nen: NEN_KHO, phong: [1.35, 1.5], tam: [960, 800],
    vat: [VAT_CHAU], them: [THEM_CHAU_BAT]}),
  dungNoi({neo: 'Nó cao lên, ngả sang xanh', ten: 'lửa cao lên ngả sang xanh', tam: [DONG, 'chau'], phong: [1.1, 1.2],
    nguoi: {dong: {nhin: 1, nhinY: 0.5, bieu: 'lo'}}, them: [DEN_TREN, KIEU_DO, THEM_CHAU_BAT]}),
  dungNoi({neo: 'Nó cao lên, ngả sang xanh', lech: 2.7, ten: 'tấm màn lụa sáng như khung cửa sổ mở ra', tam: [1200, 600], phong: [1.12, 1.24],
    nguoi: {dong: {nhin: 1, bieu: 'lo'}}, them: [DEN_TREN, KIEU_DO, THEM_CHAU_BAT, {loai: 'C', C: () => <KhungCuaLua tu="Nó cao lên, ngả sang xanh" lech={2.4} />, lop: 'may'}]}),
  // ---- hồi ức: hàng hiên phủ Tần
  dungNoi({neo: 'Tôi thấy hàng hiên phủ Tần', ten: 'hàng hiên phủ Tần ba chiếc ghế đĩa đèn giữa bàn', ...KY_HIEN, an: [DONG], tam: [960, 700], phong: [1.0, 1.08],
    doi: VAO_HIEN, them: [THEM_KY, DEN_BAN]}),
  dungNoi({neo: 'Cha ngồi đối diện ông Tần', ten: 'cha ngồi đối diện ông Tần', ...KY_HIEN, an: [DONG], tam: [CHA, TAN], phong: [1.06, 1.14],
    doi: {cha: {an: false}, tan: {an: false}},
    nguoi: {cha: {nhin: 1, bieu: 'buon'}, tan: {nhin: -1, bieu: 'thuong', tayT: 30}}, them: [THEM_KY, DEN_BAN]}),
  dungNoi({neo: 'Thầy Thạch đứng giữa', ten: 'thầy Thạch đứng giữa mân mê nắm tóc bó chỉ đỏ', ...KY_HIEN, an: [DONG], tam: [CHA, THACH, TAN], phong: [1.0, 1.08],
    doi: {thach: {an: false}},
    nguoi: {thach: {nhin: 1, bieu: 'thuong', tayP: [[0, 60], [1.0, 80], [2.0, 60]]}, cha: {nhin: 1}, tan: {nhin: -1}}, them: [THEM_KY, DEN_BAN]}),
  dungNoi({neo: 'Đêm ba mươi tháng chín', ten: 'đêm ba mươi tháng chín', ...KY_HIEN, an: [DONG], tam: [CHA], phong: [1.3, 1.4],
    nguoi: {cha: {nhin: 1, bieu: 'buon'}}, them: [THEM_KY, DEN_BAN, {loai: 'chu', chu: '30 tháng 9', tu: 0, den: 1.3, x: 960, y: 230, co: 78, mau: '#e8d9b5'}]}),
  dungNoi({neo: 'Tôi biết ngày ấy vì bộ áo cha mặc', ten: 'bộ đồ lễ nâu duy nhất chỉ mặc khi đưa người khác', ...KY_HIEN, an: [DONG], tam: [CHA], phong: [1.4, 1.52],
    nguoi: {cha: {nhin: 1, nhinY: 0.5, bieu: 'buon', tayP: [[0, 20], [2.4, 50]]}}, them: [THEM_KY, DEN_BAN]}),
  dungNoi({neo: 'Tôi đổi, cha nói', ten: 'cha nói: tôi đổi', ...KY_HIEN, an: [DONG], tam: [CHA, TAN], phong: [1.12, 1.2], cang: true,
    nguoi: {cha: {noi: ['Tôi đổi, cha nói'], nhin: 1, bieu: 'dutKhoat'}, tan: {nhin: -1, bieu: 'thuong'}}, them: [THEM_KY, DEN_BAN]}),
  canVat({neo: 'Ông Tần xoay chuỗi hạt gỗ trầm', ten: 'ông Tần xoay chuỗi hạt nụ cười mềm như lụa', nen: NEN_HIEN, phong: [1.0, 1.08],
    vat: [{loai: 'node', node: <TayChuoi />}], them: [THEM_KY, DEN_BAN]}),
  dungNoi({neo: 'Đổi gì, bác Mạc', ten: 'đổi gì bác Mạc: mạng tôi', ...KY_HIEN, an: [DONG], tam: [CHA, TAN], phong: [1.12, 1.2],
    nguoi: {tan: {noi: ['Đổi gì, bác Mạc'], nhin: -1, bieu: 'thuong'}, cha: {noi: ['Mạng tôi'], nhin: 1, bieu: 'dutKhoat'}}, them: [THEM_KY, DEN_BAN]}),
  hoiUc({kieu: 'bong', neo: 'Thợ hàng mã đốt mình đúng đêm hàn y', ten: 'đốt mình trong lửa tiệm mình là đồ mã thế mạng', ...KY_HIEN, an: [DONG], quanh: CHA, dx: 280, dy: -300, r: 200, tam: [CHA], phong: [1.12, 1.2],
    noi: <HinhNhanChayBong />, nguoi: {cha: {noi: ['Thợ hàng mã đốt mình đúng đêm hàn y'], nhin: 1, bieu: 'buon'}}, them: [THEM_KY, DEN_BAN]}),
  dungNoi({neo: 'Ông biết luật', ten: 'ông biết luật', ...KY_HIEN, an: [DONG], tam: [CHA, TAN], phong: [1.12, 1.2],
    nguoi: {cha: {noi: ['Ông biết luật'], nhin: 1, bieu: 'dutKhoat'}, tan: {nhin: -1, bieu: 'thuong'}}, them: [THEM_KY, DEN_BAN]}),
  dungNoi({neo: 'Thầy Thạch nheo mắt tính toán', ten: 'thầy Thạch nheo mắt tính toán nói nhỏ', ...KY_HIEN, an: [DONG], tam: [THACH, TAN], phong: [1.14, 1.22],
    nguoi: {thach: {noi: ['Thầy Thạch nheo mắt tính toán'], nhin: 1, bieu: 'thuong', tayP: 70}, tan: {nhin: -1, bieu: 'thuong'}}, them: [THEM_KY, DEN_BAN]}),
  hoiUc({kieu: 'bong', neo: 'Chỉ còn mấy ngày nữa là tắt', ten: 'cậu cả nằm giường chỉ còn mấy ngày là tắt', ...KY_HIEN, an: [DONG], quanh: THACH, dx: 270, dy: -280, r: 200, tam: [THACH, TAN], phong: [1.1, 1.18],
    noi: <GiuongCauBong />, nguoi: {thach: {noi: ['Chỉ còn mấy ngày nữa là tắt'], nhin: 1, bieu: 'thuong'}, tan: {nhin: -1, bieu: 'buon'}}, them: [THEM_KY, DEN_BAN]}),
  dungNoi({neo: 'Còn con bé', ten: 'còn con bé? ông Tần hỏi', ...KY_HIEN, an: [DONG], tam: [CHA, TAN], phong: [1.12, 1.2],
    nguoi: {tan: {noi: ['Còn con bé', 'ông Tần hỏi'], nhin: -1, bieu: 'thuong'}, cha: {nhin: 1, bieu: 'buon'}}, them: [THEM_KY, DEN_BAN]}),
  dungNoi({neo: 'Hôn ước chỉ thành khi nó tự ký', ten: 'hôn ước chỉ thành khi nó tự ký', ...KY_HIEN, an: [DONG], tam: [CHA, TAN], phong: [1.14, 1.22],
    nguoi: {cha: {noi: ['Hôn ước chỉ thành khi nó tự ký, cha nói'], nhin: 1, bieu: 'dutKhoat'}, tan: {nhin: -1, bieu: 'thuong'}}, them: [THEM_KY, DEN_BAN]}),
  canVat({neo: 'Ông cầm canh thiếp mà không có chữ ký', ten: 'canh thiếp mở không có chữ ký chỉ là tờ giấy', nen: NEN_HIEN, phong: [1.0, 1.08],
    vat: [{loai: 'node', node: <CanhThiepTrong />}], them: [THEM_KY, DEN_BAN]}),
  dungNoi({neo: 'Nó thà bị đưa đi chứ không ký', ten: 'nó thà bị đưa đi chứ không ký', ...KY_HIEN, an: [DONG], tam: [CHA, TAN], phong: [1.12, 1.2],
    nguoi: {cha: {noi: ['Nó thà bị đưa đi chứ không ký'], nhin: 1, bieu: 'dutKhoat'}, tan: {nhin: -1, bieu: 'thuong'}}, them: [THEM_KY, DEN_BAN]}),
  hoiUc({kieu: 'bong', neo: 'Tôi nuôi nó mười bốn năm', ten: 'nuôi nó mười bốn năm tôi biết', ...KY_HIEN, an: [DONG], quanh: CHA, dx: 280, dy: -300, r: 190, tam: [CHA], phong: [1.18, 1.26],
    noi: <ChaNuoiBong />, nguoi: {cha: {noi: ['Tôi nuôi nó mười bốn năm, tôi biết'], nhin: 1, bieu: 'buon'}}, them: [THEM_KY, DEN_BAN]}),
  canVat({neo: 'Ông Tần im lặng', ten: 'ông Tần im lặng chuỗi hạt ngừng xoay', nen: NEN_HIEN, phong: [1.0, 1.06],
    vat: [{loai: 'node', node: <TayChuoi ngung />}], them: [THEM_KY, DEN_BAN]}),
  dungNoi({neo: 'Rồi ông nói: mười năm', ten: 'rồi ông nói: mười năm', ...KY_HIEN, an: [DONG], tam: [TAN], phong: [1.3, 1.4], cang: true,
    nguoi: {tan: {noi: ['Rồi ông nói: mười năm'], nhin: -1, bieu: 'thuong'}},
    them: [THEM_KY, DEN_BAN, {loai: 'chu', chu: 'mười năm', tu: 0.3, den: 1.6, x: 560, y: 300, co: 84, mau: '#e8d9b5'}]}),
  hoiUc({kieu: 'bong', neo: 'Mười năm sau, đêm hạ nguyên', ten: 'đêm hạ nguyên nó phải ngồi vào kiệu', ...KY_HIEN, an: [DONG], quanh: TAN, dx: -280, dy: -300, r: 200, tam: [CHA, TAN], phong: [1.08, 1.16],
    noi: <NuaKieuBong />, nguoi: {tan: {noi: ['Mười năm sau, đêm hạ nguyên, nó phải ngồi vào kiệu'], nhin: -1, bieu: 'thuong'}, cha: {nhin: 1, bieu: 'buon'}}, them: [THEM_KY, DEN_BAN]}),
  dungNoi({neo: 'Tôi không cần ép', ten: 'tôi không cần ép, cô nó nợ tôi', ...KY_HIEN, an: [DONG], tam: [CHA, TAN], phong: [1.14, 1.22],
    nguoi: {tan: {noi: ['Tôi không cần ép', 'Cô nó nợ tôi, nó sẽ tự đến'], nhin: -1, bieu: 'thuong', tayT: 36}, cha: {nhin: 1, bieu: 'buon'}}, them: [THEM_KY, DEN_BAN]}),
  dungNoi({neo: 'Cha gật đầu một lần', ten: 'cha gật đầu đứng dậy cúi chào quay lưng đi', ...KY_HIEN, an: [DONG], tam: [CHA, TAN], phong: [1.0, 1.08],
    doi: {cha: {tu: 'dung', y: Y}, ghe1: {an: true}},
    nguoi: {cha: {cui: [[0.3, 0], [1.2, 0.3], [2.2, 0]], di: {x: 120, tu: 2.3, den: 3.7, ra: true}, nhin: 1, bieu: 'buon'}, tan: {nhin: -1, bieu: 'thuong'}}, them: [THEM_KY, DEN_BAN]}),
  canVat({neo: 'Dưới ánh đèn dầu, tôi thấy hai bàn tay ông run', ten: 'hai bàn tay cha run giấu vào tay áo', nen: NEN_HIEN, phong: [1.0, 1.08], cang: true,
    vat: [{loai: 'node', node: <TayChaRun />}], them: [THEM_KY, DEN_BAN]}),
];
export const Canh19: React.FC = () => <CanhNhip dan={DAN19} nhip={NHIP19} mo={[true, false]} />;
const DAN_CUOI_CANH19 = ketThuc(DAN19, NHIP19);

// ======================================================================== cảnh 20: đêm hàn y, cha tự đốt tiệm
// Đám đông xếp ba hàng gần xa so le: hàng sau nhỏ (y 905, s 0,6), hàng giữa (y 975, s 0,78), hàng trước lớn (y 1035, s 1). Người có khóa ở hàng trước và giữa;
// phần còn lại vẽ thẳng trong lớp sau người (khuôn không cho hai người có khóa đứng chồng nhau theo x). Hiện từ nhịp đứng ngoài tiệm giữa đám đông.
const KHACH_NEN: {x: number; y: number; s: number; vai: string; quay: number}[] = [
  {x: 40, y: 902, s: 0.58, vai: 'dv-nong-dan-vo', quay: 0.4},
  {x: 250, y: 908, s: 0.6, vai: 'dv-ong-lao-danh-ca', quay: 0.4},
  {x: 470, y: 904, s: 0.62, vai: 'dv-ba-cu-lung-cong', quay: 0.4},
  {x: 700, y: 910, s: 0.6, vai: 'dv-nong-dan-chong', quay: 0.4},
  {x: 930, y: 903, s: 0.6, vai: 'dv-dan-lang-nam', quay: 0.35},
  {x: 1150, y: 908, s: 0.58, vai: 'dv-thanh-nien-lang', quay: 0.3},
  {x: 215, y: 978, s: 0.78, vai: 'dv-dan-lang-nu', quay: 0.45},
  {x: 480, y: 982, s: 0.76, vai: 'dv-thanh-nien-lang', quay: 0.45},
  {x: 720, y: 972, s: 0.8, vai: 'dv-nong-dan-vo', quay: 0.4},
  {x: 975, y: 984, s: 0.8, vai: 'dv-ong-truong-thon', quay: 0.35},
];
const KhachNen: React.FC = () => {
  const f = useCurrentFrame();
  const {atCanh} = useNhip();
  if (f < atCanh(['Khung cửa trên màn lụa nhòe đi', 2.4])) return null;
  return (
    <>
      {KHACH_NEN.map((k, i) => (
        <NguoiPhang key={i} x={k.x} y={k.y} s={k.s} vai={k.vai} seed={`khach-nen-c6-${i}`} quay={k.quay} nhin={1} bieu={[[0, i % 3 === 0 ? 'lo' : 'thuong']]} />
      ))}
    </>
  );
};
const DAN20: DanCanh = {
  ...DAN_CUOI_CANH19,
  // Lửa tiệm vẽ ở lớp sau người; cảnh 21 trở về kho nên bỏ.
  sau: <><KhachNen /><LuaTiem /></>,
  nguoi: {
    ...DAN_CUOI_CANH19.nguoi,
    // Ký ức đêm hàn y: người trong trấn đứng thành vòng nhìn tiệm cháy ở bên phải khung.
    // hàng trước
    ba: {vai: 'dv-ba-cu-nuoc-che', x: 365, y: 1040, s: 1.0, h: 1, an: true, phu: true},
    be: {vai: 'dv-be-gai-2', x: 610, y: 1058, s: 0.9, h: 1, an: true},
    ha: {vai: 'dv-phu-nu-trung-nien', x: 850, y: 1034, s: 0.98, h: 1, an: true},
    // hàng giữa
    dan1: {vai: 'dv-dan-lang-nam', x: 85, y: 972, s: 0.8, h: 1, an: true, phu: true},

    // người nhà Tần đứng rải quanh cửa tiệm, không ai cầm đuốc
    den1: {vai: VAI_AO_DEN, x: 1130, y: 955, s: 0.78, h: -1, an: true},
    den2: {vai: VAI_AO_DEN, x: 1810, y: 990, s: 0.86, h: -1, an: true},
    den3: {vai: VAI_AO_DEN, x: 1350, y: 1030, s: 0.96, h: -1, an: true},
    luong: {vai: 'dv-ong-cu', x: 1620, y: 1030, s: 1.0, h: -1, an: true},
    cha: {vai: 'dv-dan-ong-gay', x: 1480, y: 1030, s: 1.0, h: -1, an: true},
  },
};
// Về kho: giữ nguyên người đã ở đó từ cảnh trước.

// @@canh 20
export const NHIP20: Nhip[] = [
  dungNoi({neo: 'Ngọn lửa trong chậu tí tách', ten: 'ngọn lửa xanh tí tách trong chậu', tam: [DONG, 'chau'], phong: [1.1, 1.18],
    doi: {...VE_KHO, cha: {an: true}, tan: {an: true}, thach: {an: true}},
    chuyen: {ra: 'loe', dai: 0.6},
    nguoi: {dong: {nhin: 1, nhinY: 0.5, bieu: 'lo'}}, them: [DEN_TREN, KIEU_DO, THEM_CHAU]}),
  dungNoi({neo: 'Khung cửa trên màn lụa nhòe đi', ten: 'khung cửa trên màn lụa nhòe đi rồi sáng lại', tam: [1200, 620], phong: [1.12, 1.24], chuyen: {vao: 'loe', ra: 'loe', dai: 0.9},
    nguoi: {dong: {nhin: 1, bieu: 'lo'}}, them: [DEN_TREN, KIEU_DO, THEM_CHAU, {loai: 'C', C: () => <KhungCuaLua tu="Khung cửa trên màn lụa nhòe đi" lech={-3} nhoe="Khung cửa trên màn lụa nhòe đi" />, lop: 'may'}]}),
  dungNoi({neo: 'Khung cửa trên màn lụa nhòe đi', lech: 2.4, ten: 'lần này đứng ngoài tiệm giữa một đám đông', ...KY_TIEM, an: [DONG],
    tam: [680, 760], tam1: [1000, 760], phong: [1.0, 1.08], chuyen: {vao: 'loe', dai: 0.9},
    doi: {kieu: {an: true}, chau: {an: true}, denDat: {an: true}, tui: {an: true}, ban: {an: true}, denBan: {an: true},
      be: {an: false}, ha: {an: false}, ba: {an: false}, dan1: {an: false}, den1: {an: false}, den2: {an: false}, den3: {an: false},},
    nguoi: {be: {nhin: 1, bieu: 'lo'}, ha: {nhin: 1, bieu: 'buon'}, ba: {nhin: 1}, dan1: {nhin: 1}, den1: {nhin: -1}, den2: {nhin: -1}, den3: {nhin: -1}},
    them: [THEM_KY, ANH_LUA]}),
  dungNoi({neo: 'Đêm hàn y', ten: 'đêm hàn y', ...KY_TIEM, an: [DONG], tam: [760, 760], tam1: [1100, 760], phong: [1.0, 1.06],
    them: [THEM_KY, ANH_LUA, {loai: 'chu', chu: 'đêm hàn y', tu: 0.1, den: 1.0, x: 960, y: 190, co: 84, mau: '#e8d9b5'}]}),
  dungNoi({neo: 'Tôi mười bốn tuổi', ten: 'mười bốn tuổi đứng sau lưng bà bán hàng nước chân lạnh như đá', ...KY_TIEM, an: [DONG], tam: [BE, 'ba'], phong: [1.18, 1.28],
    nguoi: {be: {nhin: 1, bieu: 'lo'}, ba: {nhin: 1}}, them: [THEM_KY, ANH_LUA]}),
  dungNoi({neo: 'Có một bàn tay che mắt tôi', ten: 'bàn tay cô Hà che mắt run bần bật', ...KY_TIEM, an: [DONG, 'ba', 'dan1'], tam: [620, 850], phong: [1.9, 2.0],
    nguoi: {be: {nhin: 1, bieu: 'lo'}}, them: [THEM_KY, ANH_LUA, THEM_TAY_CHE_MAT]}),
  dungNoi({neo: 'Tôi gạt nó ra', ten: 'gạt tay ra tôi muốn nhìn', ...KY_TIEM, an: [DONG], tam: [BE, HA], phong: [1.12, 1.2],
    nguoi: {be: {nhin: 1, bieu: 'dutKhoat'}, ha: {nhin: 1, bieu: 'buon', cui: 0.2, run: true}}, them: [THEM_KY, ANH_LUA]}),
  dungNoi({neo: 'Quanh tiệm có người nhà Tần', ten: 'người nhà Tần mặc đen đứng thành vòng không ai cầm đuốc', ...KY_TIEM, an: [DONG],
    tam: [1180, 760], tam1: [1700, 760], phong: [1.0, 1.1],
    nguoi: {den1: {nhin: -1}, den2: {nhin: -1}, den3: {nhin: -1}}, them: [THEM_KY, ANH_LUA]}),
  dungNoi({neo: 'Thầy Thạch đứng sát cửa', ten: 'thầy Thạch đứng sát cửa đòi giao kiệu', ...KY_TIEM, an: [DONG], tam: [THACH, 'den2'], phong: [1.1, 1.2],
    doi: {thach: {an: false, x: 1330, y: 1020, s: 1.0, h: 1, cam: {P: <g />}}, den1: {an: true}, den3: {an: true}},
    nguoi: {thach: {noi: ['Thầy Thạch đứng sát cửa'], nhin: 1, bieu: 'thuong', tayP: 80}}, them: [THEM_KY, ANH_LUA]}),
  dungNoi({neo: 'Giọng cha vọng ra qua khe cửa', ten: 'giọng cha bình thản vọng ra qua khe cửa kiệu đã đứng tên người khác', ...KY_TIEM, an: [DONG], tam: [THACH], phong: [1.12, 1.2],
    nguoi: {thach: {nhin: 1, bieu: 'lo'}}, them: [THEM_KY, ANH_LUA, {loai: 'den', x: 1500, y: 700, r: 260, mau: 'rgba(255,190,100,0.9)', muc: 0.5, seed: 'khe-cua-c6'}]}),
  dungNoi({neo: 'Rồi khói bốc lên', ten: 'khói bốc lên', ...KY_TIEM, an: [DONG], tam: [1500, 600], phong: [1.0, 1.1], cang: true,
    nguoi: {thach: {nhin: 1}}, them: [THEM_KY, ANH_LUA]}),
  dungNoi({neo: 'Lửa đi từ trong ra ngoài', ten: 'lửa đi từ trong ra ngoài bùng lên mái cuốn đèn lồng giấy', ...KY_TIEM, an: [DONG], tam: [1500, 560], phong: [1.0, 1.12], cang: true,
    nguoi: {thach: {nhin: 1, bieu: 'lo'}}, them: [THEM_KY, ANH_LUA, {loai: 'mach', nhip: 38}]}),
  dungNoi({neo: 'Đám đông lùi lại', ten: 'đám đông lùi lại', ...KY_TIEM, an: [DONG], tam: [700, 760], tam1: [500, 760], phong: [1.0, 1.08],
    nguoi: {be: {nhin: 1, bieu: 'lo'}, ha: {nhin: 1, bieu: 'buon'}, ba: {nhin: 1}, dan1: {di: {x: 60, tu: 0.1, den: 0.9}, nhin: 1}},
    them: [THEM_KY, ANH_LUA]}),
  dungNoi({neo: 'Tiếng ho khản đặc', ten: 'tiếng ho khản đặc của bác Lương vang từ sau tiệm rồi im', ...KY_TIEM, an: [DONG], tam: [1500, 650], phong: [1.05, 1.14], cang: true,
    them: [THEM_KY, ANH_LUA, {loai: 'chu', chu: 'khụ... khụ...', tu: 0.2, den: 2.5, x: 1650, y: 330, co: 54, mau: '#d7cdb8', xoay: 4}]}),
  dungNoi({neo: 'Bác lao ra từ cánh cửa sau', ten: 'bác lao ra ôm nửa khung kiệu ngã quỵ', ...KY_TIEM, an: [DONG, THACH], tam: [LUONG], phong: [1.12, 1.22], cang: true,
    doi: {thach: {an: true}, luong: {an: false, x: 1700, tu: 'dung', cam: {T: <KhungKieuNua />, P: <g />}}},
    nguoi: {luong: {di: {x: 1360, tu: 0.4, den: 2.2}, cui: [[2.4, 0], [3.4, 0.5]], nhin: -1, bieu: 'lo', tayT: 70, tayP: 70, run: true}}, them: [THEM_KY, ANH_LUA]}),
  dungNoi({neo: 'Người nhà Tần giật nửa khung kiệu', ten: 'người nhà Tần giật nửa khung kiệu như nhặt thứ đã đặt trước', ...KY_TIEM, an: [DONG, THACH], tam: [LUONG, 'den2'], phong: [1.1, 1.2],
    doi: {luong: {tu: 'quy', x: 1360, cam: {T: <g />, P: <g />}}, den2: {x: 1650, cam: {T: <KhungKieuNua />}}},
    nguoi: {den2: {tayT: [[0.3, 20], [1.2, 70]], nhin: -1}, luong: {nhin: 1, bieu: 'buon', cui: 0.4}}, them: [THEM_KY, ANH_LUA]}),
  canMat({neo: 'Người ta bảo bác hít khói', ten: 'bác hít khói mà mất giọng', ai: LUONG, phong: [2.0, 2.14],
    nguoi: {luong: {bieu: 'buon', nhin: 0.4, cui: 0.2}}, them: [ANH_LUA]}),
  dungNoi({neo: 'Bây giờ tôi nghĩ khói chỉ lấy đi một nửa', ten: 'khói lấy đi một nửa nửa kia là nỗi sợ', ...KY_TIEM, an: [DONG, THACH], tam: [LUONG, 'den2'], phong: [1.18, 1.28],
    nguoi: {luong: {nhin: 1, bieu: 'buon', cui: 0.45, run: true}}, them: [THEM_KY, ANH_LUA]}),
  dungNoi({neo: 'Ông Tần đứng ở cuối đám đông', ten: 'ông Tần đứng cuối đám đông chuỗi hạt nhìn lửa không chớp mắt', ...KY_TIEM, an: [DONG],
    tam: [TAN], phong: [1.12, 1.22],
    doi: {tan: {an: false, x: 250, y: 1030, s: 1.0, tu: 'dung', h: 1, cam: {T: <ChuoiHat />}}, dan1: {an: true}, ba: {an: true}},
    nguoi: {tan: {nhin: 1, bieu: 'thuong'}}, them: [THEM_KY, ANH_LUA]}),
  dungNoi({neo: 'Ông không cần cứu', ten: 'ông không cần cứu ông đã trả giá cho đêm này', ...KY_TIEM, an: [DONG], tam: [TAN], phong: [1.5, 1.6], cang: true,
    nguoi: {tan: {nhin: 1, bieu: 'thuong'}}, them: [THEM_KY, ANH_LUA, {loai: 'mach', nhip: 36}]}),
  dungNoi({neo: 'Người trong trấn đứng im', ten: 'người trong trấn đứng im', ...KY_TIEM, an: [DONG], tam: [500, 760], tam1: [900, 760], phong: [1.0, 1.08],
    doi: {tan: {an: true}, dan1: {an: false, x: 85}, ba: {an: false, x: 365}},
    nguoi: {be: {nhin: 1, bieu: 'lo'}, ha: {nhin: 1, bieu: 'buon'}, ba: {nhin: 1}, dan1: {nhin: 1}}, them: [THEM_KY, ANH_LUA]}),
  dungNoi({neo: 'Cánh cửa tiệm hé ra', ten: 'cánh cửa tiệm hé ra cha đứng trong khung cửa lửa', ...KY_TIEM, an: [DONG], tam: [CHA], phong: [1.2, 1.3], cang: true,
    doi: {cha: {an: false}, den3: {an: true}, den2: {an: true, x: 1840}, luong: {an: true}, thach: {an: true}},
    nguoi: {cha: {nhin: -1, bieu: 'buon'}}, them: [THEM_KY, ANH_LUA]}),
  dungNoi({neo: 'Ông không kêu, không chạy', ten: 'không kêu không chạy đưa mắt nhìn khắp đám đông rất chậm', ...KY_TIEM, an: [DONG], tam: [CHA], tam1: [CHA], phong: [1.3, 1.4],
    nguoi: {cha: {nhin: -1, bieu: 'buon'}}, them: [THEM_KY, ANH_LUA]}),
  dungNoi({neo: 'Ông đưa mắt nhìn khắp đám đông', ten: 'nhìn từng gương mặt rồi dừng đúng chỗ con bé mười bốn tuổi', ...KY_TIEM, an: [DONG], tam: [1500, 760], tam1: [700, 760], phong: [1.0, 1.1], cang: true,
    nguoi: {cha: {nhin: -1, bieu: 'buon'}, be: {nhin: 1, bieu: 'lo'}}, them: [THEM_KY, ANH_LUA]}),
  dungNoi({neo: 'Ông đưa mắt nhìn khắp đám đông', lech: 3.6, ten: 'ánh mắt cha dừng đúng chỗ Đồng mười bốn tuổi', ...KY_TIEM, an: [DONG], tam: [640, 850], phong: [1.9, 2.0], cang: true,
    nguoi: {be: {nhin: 1, bieu: 'lo'}}, them: [THEM_KY, ANH_LUA, {loai: 'mach', nhip: 34}]}),
  canMat({neo: 'Mười năm tôi cứ tưởng', ten: 'mười năm tưởng ông tìm lối thoát, không ngờ ông tìm tôi', ai: CHA, phong: [1.9, 2.05],
    doi: {cha: {an: false}}, nguoi: {cha: {nhin: -1, bieu: 'buon'}}, them: [ANH_LUA]}),
  dungNoi({neo: 'Ông đưa bàn tay lên', ten: 'đưa bàn tay lên nhẹ nhàng như bảo tôi đứng yên', ...KY_TIEM, an: [DONG], tam: [CHA, 'den2'], phong: [1.14, 1.24],
    nguoi: {cha: {tayT: [[0.3, 20], [1.2, 100]], nhin: -1, bieu: 'buon'}}, them: [THEM_KY, ANH_LUA]}),
  dungNoi({neo: 'Ông mỉm cười', ten: 'ông mỉm cười', ...KY_TIEM, an: [DONG], tam: [CHA], phong: [1.5, 1.6],
    nguoi: {cha: {nhin: -1, bieu: 'thuong'}}, them: [THEM_KY, ANH_LUA]}),
  dungNoi({neo: 'Rồi ông quay vào, đóng cửa lại', ten: 'quay vào đóng cửa lại sau lưng', ...KY_TIEM, an: [DONG], tam: [CHA], phong: [1.12, 1.2],
    nguoi: {cha: {di: {x: 1700, tu: 0.4, den: 1.9, ra: true}, nhin: 1, bieu: 'buon'}}, them: [THEM_KY, ANH_LUA]}),
  dungNoi({neo: 'Người ta không cần cầm đuốc', ten: 'người ta không cần cầm đuốc mới là kẻ đốt nhà', ...KY_TIEM, an: [DONG], tam: [500, 760], tam1: [1100, 760], phong: [1.0, 1.1],
    nguoi: {be: {nhin: 1, bieu: 'lo'}, ha: {nhin: 1, bieu: 'buon'}, ba: {nhin: 1}, dan1: {nhin: 1}, den1: {nhin: -1}, den2: {nhin: -1}, den3: {nhin: -1}}, them: [THEM_KY, ANH_LUA]}),
  dungNoi({neo: 'Đứng nhìn cũng là một cách', ten: 'đứng nhìn cũng là một cách', ...KY_TIEM, an: [DONG], tam: [BE, 'den1'], phong: [1.06, 1.14], cang: true, chuyen: {ra: 'den', dai: 0.7},
    nguoi: {be: {nhin: 1, bieu: 'lo'}, den1: {nhin: -1}, ha: {nhin: 1, bieu: 'buon'}}, them: [THEM_KY, ANH_LUA, {loai: 'mach', nhip: 34}]}),
];
export const Canh20: React.FC = () => <CanhNhip dan={DAN20} nhip={NHIP20} mo={[false, false]} />;
const DAN_CUOI_CANH20 = ketThuc(DAN20, NHIP20);

// ======================================================================== cảnh 21: trở lại kho, chữ tro của cha
const DAN21: DanCanh = {
  ...DAN_CUOI_CANH20,
  sau: undefined,
  nguoi: {
    ...DAN_CUOI_CANH20.nguoi,
    dong: {...DAN_CUOI_CANH20.nguoi.dong, tu: 'xom', x: 760, y: Y, lat: true, h: 1, bieu: 'buon'},
  },
};
const VE_KHO_21 = {...VE_KHO, be: {an: true}, ha: {an: true}, ba: {an: true}, dan1: {an: true}, den1: {an: true}, den2: {an: true}, den3: {an: true}, luong: {an: true}, cha: {an: true}, tan: {an: true}, thach: {an: true}};

const TRO_A: DongTro[] = [
  {neo: 'Đốt hàng mã phải đốt cho hết', chu: 'Đốt hàng mã phải đốt cho hết.'},
  {neo: 'Chừa lại một mảnh', chu: 'Chừa lại một mảnh là chừa lại một đường về.'},
  {neo: 'Cha biết chừa lại', chu: 'Cha biết chừa lại là giữ người ở lại,'},
  {neo: 'Cha biết chừa lại', lech: 1.5, chu: 'mà ở lại thì vương vấn.'},
  {neo: 'Cha vẫn chừa cho Hạnh', chu: 'Cha vẫn chừa cho Hạnh, vì chuyện của nó chưa xong.'},
  {neo: 'Còn phần chừa cho con', chu: 'Còn phần chừa cho con là cha ích kỷ.'},
];
const TRO_B: DongTro[] = [
  {neo: 'Cha ở lại được', chu: 'Cha ở lại được là nhờ nửa kiệu này,'},
  {neo: 'Cha ở lại được', lech: 1.9, chu: 'vì tay thợ dán lên đâu là để hơi mình ở đó.'},
  {neo: 'Kiệu rung mỗi lần', chu: 'Kiệu rung mỗi lần con gật gù là vì thế.'},
  {neo: 'Họ khóa con trong kho', chu: 'Họ khóa con trong kho để kiệu nhận hơi con.'},
  {neo: 'Hơi con chưa quen kiệu', chu: 'Hơi con chưa quen kiệu thì lụa ký xuống cũng chỉ là lụa,'},
  {neo: 'Hơi con chưa quen kiệu', lech: 2.4, chu: 'nên họ cần con ngủ quên bên nó một đêm.'},
];
const TRO_C: DongTro[] = [
  {neo: 'Tro viết tiếp', lech: 0.4, chu: 'Dòng cha viết dưới màn kiệu, bảo con đừng đốt,'},
  {neo: 'Tro viết tiếp', lech: 2.6, chu: 'chừa lại cho cha, là viết cho thầy Thạch đọc.'},
  {neo: 'Ông ta đọc được mọi chữ trên kiệu', chu: 'Ông ta đọc được mọi chữ trên kiệu,'},
  {neo: 'Ông ta đọc được mọi chữ trên kiệu', lech: 1.7, chu: 'sẽ tưởng cha chỉ giữ chỗ cho riêng mình.'},
  {neo: 'Một hồn thợ quanh quẩn', chu: 'Một hồn thợ quanh quẩn bên kiệu của mình thì chẳng hại gì,'},
  {neo: 'Một hồn thợ quanh quẩn', lech: 2.2, chu: 'nên ông ta không đem kiệu đi phá.'},
  {neo: 'Thật ra cha chừa nó cho Hạnh', chu: 'Thật ra cha chừa nó cho Hạnh.'},
];
const TRO_CUOI: DongTro[] = [
  {neo: 'Hạn mười năm tính đến hạ nguyên', chu: 'Hạn mười năm tính đến hạ nguyên.'},
  {neo: 'Đêm ấy họ sẽ cần', chu: 'Đêm ấy họ sẽ cần một cô dâu sống,'},
  {neo: 'Đêm ấy họ sẽ cần', lech: 2.2, chu: 'và họ sẽ ép con tự tay ký.'},
];
const OPT_A = {co: 46, cach: 62, y: 110, tan: 'Cha ở lại được'};
const OPT_B = {co: 44, cach: 64, y: 130, tan: 'Tôi đưa tay lên lau mặt'};
const OPT_C = {co: 44, cach: 60, y: 100, nhan: 'Tro viết tiếp:', tan: 'Tôi chạm vào mấy chữ ấy'};
const OPT_CUOI = {run: true, nhanh: true, co: 64, cach: 104, y: 300};
const T_A = themTro(TRO_A, 'tro-a-c6', OPT_A);
const T_B = themTro(TRO_B, 'tro-b-c6', OPT_B);
const T_C = themTro(TRO_C, 'tro-c-c6', OPT_C);
const T_CUOI = themTro(TRO_CUOI, 'tro-cuoi-c6', OPT_CUOI);

// @@canh 21
export const NHIP21: Nhip[] = [
  dungNoi({neo: 'Chậu lửa tắt phụt', ten: 'chậu lửa tắt phụt chỉ còn than', tam: [DONG, 'chau'], phong: [1.1, 1.18],
    doi: {...VE_KHO_21, dong: {tu: 'xom'}}, nguoi: {dong: {nhin: 1, bieu: 'buon'}}, them: [DEN_TREN, KIEU_DO, THEM_CHAU_TAT, {loai: 'mach', nhip: 40}]}),
  dungNoi({neo: 'Tấm màn lụa tối lại', ten: 'màn lụa tối lại mùi khét hơi thở dồn dập trong kho lạnh', tam: [DONG, KIEU], phong: [1.06, 1.14],
    nguoi: {dong: {nhin: 1, bieu: 'buon', run: true}}, them: [DEN_TREN, KIEU_DO, THEM_CHAU_TAT,
      {loai: 'mui', tu: 0.3, x0: 1250, y0: 740, x1: 850, y1: 700, mau: 'rgba(205,180,130,0.5)', day: 5, so: 3, bien: 16, mo: 0.55, giua: 25}]}),
  dungNoi({neo: 'Tôi úp mặt xuống hai đầu gối', ten: 'úp mặt xuống hai đầu gối khóc không thành tiếng', tam: [DONG], phong: [1.18, 1.28],
    nguoi: {dong: {cui: [[0, 0], [0.6, 0.55]], bieu: 'buon', run: [[0.5, 2.6]], nhin: 1}}, them: [DEN_TREN, THEM_CHAU_TAT, ThemNuocMat]}),
  dungNoi({neo: 'Khi ngẩng lên, trong tro nguội', ten: 'ngẩng lên trong tro nguội hiện thêm những dòng chữ nhỏ', tam: [DONG, 'chau'], phong: [1.12, 1.22],
    nguoi: {dong: {cui: [[0, 0.5], [0.8, 0]], bieu: 'lo', nhin: 1, nhinY: 0.6}}, them: [DEN_TREN, THEM_CHAU_TAT]}),
  canVat({neo: 'Khi ngẩng lên, trong tro nguội', lech: 2.4, ten: 'tro xoay lên thành những nét chữ nhỏ', nen: NEN_KHO, phong: [1.3, 1.4], tam: [960, 700],
    vat: [VAT_CHAU, {loai: 'node', node: <TroXoay neo="Khi ngẩng lên, trong tro nguội" so={26} />}], them: [THEM_CHAU_TAT]}),
  canMat({neo: 'Tôi đọc từng chữ', ten: 'đọc từng chữ', ai: DONG, phong: [2.0, 2.14],
    nguoi: {dong: {bieu: 'buon', nhin: 1, nhinY: 0.35}}, them: [ThemNuocMat]}),
  canVat({neo: 'Đốt hàng mã phải đốt cho hết', ten: 'đốt hàng mã phải đốt cho hết', nen: NEN_KHO, cang: true,
    vat: [VAT_CHAU], them: [THEM_CHAU_TAT, T_A]}),
  dungNoi({neo: 'Chừa lại một mảnh', ten: 'chừa lại một mảnh là chừa lại một đường về', tam: [1000, 540], phong: [1.08, 1.17],
    nguoi: {dong: {bieu: 'buon', nhin: 1}}, them: [DEN_TREN, THEM_CHAU_TAT, T_A]}),
  canVat({neo: 'Cha biết chừa lại', ten: 'chừa lại là giữ người ở lại mà ở lại thì vương vấn', nen: NEN_KHO, phong: [1.04, 1.12],
    vat: [VAT_CHAU], them: [THEM_CHAU_TAT, T_A]}),
  hoiUc({kieu: 'bong', neo: 'Cha vẫn chừa cho Hạnh', ten: 'cha vẫn chừa cho Hạnh vì chuyện của nó chưa xong', quanh: DONG, dx: 300, dy: -300, r: 200, tam: [DONG, KIEU], phong: [1.1, 1.18],
    noi: <NuaKieuBong />, nguoi: {dong: {bieu: 'buon', nhin: 1}}, them: [DEN_TREN, KIEU_DO, THEM_CHAU_TAT, T_A]}),
  canMat({neo: 'Còn phần chừa cho con', ten: 'phần chừa cho con là cha ích kỷ', ai: DONG, phong: [2.0, 2.16],
    nguoi: {dong: {bieu: 'buon', run: true, nhin: 1}}, them: [ThemNuocMat]}),
  dungNoi({neo: 'Cha ở lại được', ten: 'cha ở lại được là nhờ nửa kiệu này tay thợ dán lên đâu hơi mình ở đó', tam: [DONG, KIEU], phong: [1.06, 1.14],
    nguoi: {dong: {bieu: 'buon', nhin: 1}}, them: [DEN_TREN, KIEU_DO, THEM_CHAU_TAT, T_A, T_B]}),
  dungNoi({neo: 'Kiệu rung mỗi lần', ten: 'kiệu rung mỗi lần con gật gù', tam: [KIEU], phong: [1.12, 1.22], rung: [0.2],
    nguoi: {kieu: {rung: [[0.3, 36, 0.7]]}}, an: [DONG], them: [DEN_TREN, KIEU_DO, THEM_CHAU_TAT, T_B]}),
  canVat({neo: 'Họ khóa con trong kho', ten: 'họ khóa con trong kho để kiệu nhận hơi con', nen: NEN_KHO, phong: [1.0, 1.06],
    vat: [{loai: 'node', node: <CuaSat />}]}),
  dungNoi({neo: 'Hơi con chưa quen kiệu', ten: 'hơi con chưa quen kiệu thì lụa ký cũng chỉ là lụa', tam: [DONG, KIEU], phong: [1.1, 1.18],
    nguoi: {dong: {bieu: 'buon', nhin: 1, nhinY: 0.4}}, them: [DEN_TREN, KIEU_DO, THEM_CHAU_TAT, T_B]}),
  dungNoi({neo: 'Hơi con chưa quen kiệu', lech: 2.5, ten: 'họ cần con ngủ quên bên nó một đêm', tam: [DONG], phong: [1.22, 1.32], cang: true,
    nguoi: {dong: {bieu: 'nham', nhin: 1, cui: 0.25}}, them: [DEN_TREN, THEM_CHAU_TAT, T_B, {loai: 'mach', nhip: 36}]}),
  canMat({neo: 'Tôi đưa tay lên lau mặt', ten: 'đưa tay lên lau mặt rồi nhìn xuống chậu', ai: DONG, phong: [2.0, 2.14],
    nguoi: {dong: {bieu: 'buon', nhin: 1}}, them: [THEM_LAU_MAT, ThemNuocMat]}),
  canVat({neo: 'Tro chưa nguội', ten: 'tro chưa nguội một hàng chữ mới đã hiện', nen: NEN_KHO, phong: [1.2, 1.3], tam: [960, 720],
    vat: [VAT_CHAU, {loai: 'node', node: <TroXoay neo="Tro chưa nguội" so={28} />}], them: [THEM_CHAU_TAT]}),
  canVat({neo: 'Tro viết tiếp', ten: 'tro viết tiếp: dòng cha viết cho thầy Thạch đọc', nen: NEN_KHO, phong: [1.04, 1.1],
    vat: [VAT_CHAU], them: [THEM_CHAU_TAT, T_C]}),
  dungNoi({neo: 'Tro viết tiếp', lech: 3.0, ten: 'Đồng đọc dòng tro tiếp theo', tam: [1000, 540], phong: [1.08, 1.16],
    nguoi: {dong: {bieu: 'lo', nhin: 1}}, them: [DEN_TREN, THEM_CHAU_TAT, T_C]}),
  hoiUc({kieu: 'bong', neo: 'Ông ta đọc được mọi chữ trên kiệu', ten: 'thầy Thạch đọc được mọi chữ trên kiệu', quanh: DONG, dx: 300, dy: -300, r: 200, tam: [DONG, KIEU], phong: [1.1, 1.18],
    noi: <ThachDocKieuBong />, nguoi: {dong: {bieu: 'lo', nhin: 1}}, them: [DEN_TREN, KIEU_DO, THEM_CHAU_TAT, T_C]}),
  hoiUc({kieu: 'bong', neo: 'Một hồn thợ quanh quẩn', ten: 'một hồn thợ quanh quẩn bên kiệu của mình thì chẳng hại', quanh: DONG, dx: 300, dy: -300, r: 200, tam: [DONG, KIEU], phong: [1.1, 1.18],
    noi: <HonChaBong />, nguoi: {dong: {bieu: 'buon', nhin: 1}}, them: [DEN_TREN, KIEU_DO, THEM_CHAU_TAT, T_C]}),
  canVat({neo: 'Thật ra cha chừa nó cho Hạnh', ten: 'thật ra cha chừa nó cho Hạnh', nen: NEN_KHO, phong: [1.04, 1.12], cang: true,
    vat: [VAT_CHAU], them: [THEM_CHAU_TAT, T_C, {loai: 'mach', nhip: 36}]}),
  canVat({neo: 'Tôi chạm vào mấy chữ ấy', ten: 'chạm vào mấy chữ ấy chúng vỡ thành bụi', nen: NEN_KHO, phong: [1.04, 1.14], tam: [930, 520],
    vat: [VAT_CHAU, {loai: 'node', node: <TayChamTro />}], them: [THEM_CHAU_TAT, T_C]}),
  canMat({neo: 'Tôi chạm vào mấy chữ ấy', lech: 2.2, ten: 'bụi bay lên mũi mùi thuốc lào', ai: DONG, phong: [2.0, 2.14],
    nguoi: {dong: {bieu: 'ngui', ngui: [[0, 2.0]], nhin: 1}},
    them: [{loai: 'mui', tu: 0.1, x0: 1150, y0: 760, x1: 960, y1: 600, mau: 'rgba(205,180,130,0.6)', day: 5, so: 3, bien: 14, mo: 0.6, giua: 22}]}),
  dungNoi({neo: 'Tôi ngẩng nhìn nửa chiếc kiệu', ten: 'ngẩng nhìn nửa chiếc kiệu tấm màn nhấp nhô như lồng ngực', tam: [DONG, KIEU], phong: [1.1, 1.2],
    nguoi: {kieu: {rung: [[0.2, 30, 0.3], [1.6, 30, 0.3]]}, dong: {bieu: 'lo', nhin: 1}}, them: [DEN_TREN, KIEU_DO, THEM_CHAU_TAT]}),
  canVat({neo: 'Nó là cái kiệu của một cô dâu tên Hạnh', ten: 'tên Hạnh vẫn còn trên kiệu hôn ước vẫn còn mở', nen: NEN_KHO, phong: [1.0, 1.08], cang: true,
    vat: [{loai: 'node', node: <ChuHanhManKieu />}], them: [{loai: 'mach', nhip: 36}]}),
  dungNoi({neo: 'Nó là cái kiệu của một cô dâu tên Hạnh', lech: 3.4, ten: 'chưa bị đốt nên hôn ước của cô vẫn còn mở', tam: [DONG, KIEU], phong: [1.12, 1.22],
    nguoi: {dong: {bieu: 'dutKhoat', nhin: 1}}, them: [DEN_TREN, KIEU_DO, THEM_CHAU_TAT]}),
  dungNoi({neo: 'Nửa chiếc kiệu rung lên khẽ một tiếng', ten: 'nửa chiếc kiệu rung lên như người vừa thở ra', tam: [DONG, KIEU], phong: [1.08, 1.18], cang: true, rung: [0.1],
    nguoi: {kieu: {rung: [[0.1, 40, 0.8]]}, dong: {giat: [0.1], bieu: 'so', nhin: 1}},
    them: [DEN_TREN, KIEU_DO, THEM_CHAU_TAT, {loai: 'mui', tu: 0.1, x0: 1190, y0: 710, x1: 1010, y1: 710, mau: 'rgba(190,200,210,0.45)', day: 8, so: 3, bien: 14, mo: 0.45, giua: 32}]}),
  canVat({neo: 'Rồi một dòng nữa', ten: 'một dòng nữa nét chữ nghiêng ngả vì vội', nen: NEN_KHO, phong: [1.2, 1.3], tam: [960, 650], cang: true,
    vat: [VAT_CHAU, {loai: 'node', node: <TroXoay neo="Rồi một dòng nữa" run so={26} />}], them: [THEM_CHAU_TAT, {loai: 'mach', nhip: 32}]}),
  canVat({neo: 'Hạn mười năm tính đến hạ nguyên', ten: 'hạn mười năm tính đến hạ nguyên', nen: NEN_KHO, phong: [1.1, 1.2], tam: [960, 520], cang: true,
    vat: [VAT_CHAU], them: [THEM_CHAU_TAT, T_CUOI, {loai: 'mach', nhip: 30}]}),
  canVat({neo: 'Đêm ấy họ sẽ cần', ten: 'đêm ấy họ cần một cô dâu sống và ép con tự tay ký', nen: NEN_KHO, phong: [1.12, 1.24], tam: [960, 450], cang: true, chuyen: {ra: 'den', dai: 0.8},
    vat: [VAT_CHAU], them: [THEM_CHAU_TAT, T_CUOI, {loai: 'mach', nhip: 30}]}),
];
export const Canh21: React.FC = () => <CanhNhip dan={DAN21} nhip={NHIP21} mo={[false, true]} />;
