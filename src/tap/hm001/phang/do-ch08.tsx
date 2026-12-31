// Dàn cảnh cái giường giữa điện chính (chương 8, dùng lại ở chương 9). Giường gốc (960, 1000), phóng 1,25; đầu giường bên trái.
//   DAN_GIUONG({quy: 'nam' | 'ngoi' | 'khong', chan, nguoi, vat, ...}): Quý là người `quy` trong dàn cảnh nên khuôn chỉnh nét mặt được.
//   chan: chăn kéo lên tới đâu theo khung hình, 0 ở chân giường .. 1 ngang ngực (số hoặc mốc). Thêm AM_GIUONG(...) vào `them` để giữa điện sáng ấm.
import React from 'react';
import {AbsoluteFill, interpolate, random, useCurrentFrame} from 'remotion';
import {chuTay} from '../../../hoat-hinh/GiayViet';
import {clamp, ease, theoMoc, type Moc} from '../../../hoat-hinh/dong';
import {NguoiPhang} from '../../../hoat-hinh/phang/NguoiPhang';
import {Hcn, K, Ke, Tron} from '../../../hoat-hinh/phang/canh/khoi/ve';
import {SANG} from '../../../hoat-hinh/phang/anh-sang';
import type {DanCanh, Nguoi, Tg, Them, VatLon} from '../../../hoat-hinh/phang/nhip';
import {VIEN} from '../../../hoat-hinh/phang/toc';
import {dienDem, dienMatDem} from './chung';
import {ChuT, Svg, lop, nay} from './do-ch01';
import {BatMiBo, CoiTay, GiuongCu} from './do-hm001';

const V = {stroke: VIEN, strokeWidth: 5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
export const GIUONG = {x: 960, y: 1000, s: 1.25, mat: 862}; // mat: y của mặt nệm
export const quyNam: Nguoi = {vai: 'hm001-quy', x: 1078, y: GIUONG.mat + 30, tu: 'nam', s: 1.12, h: 0, bieu: 'met'};
export const quyNgoiGiuong: Nguoi = {vai: 'hm001-quy', x: 990, y: GIUONG.mat + 6, tu: 'ghe', s: 1.12, h: 0, bieu: 'met'};

// Chăn phủ trên người nằm: vẽ trước người. Mép chăn chạy từ chân giường lên ngang ngực.
export const ChanPhu: React.FC<{k: number | Moc}> = ({k}) => {
  const f = useCurrentFrame(), v = typeof k === 'number' ? k : theoMoc(f, k);
  if (v <= 0.01) return null;
  const a = 250 - 336 * v, th = Math.sin(f / 26) * 3, w = 254 - a, C = 178 + (72 + th) * v; // a: x mép chăn, C: chỗ gồ lên trên ngực
  const bz = (t: number, p: number[]) => (1 - t) ** 3 * p[0] + 3 * (1 - t) ** 2 * t * p[1] + 3 * (1 - t) * t * t * p[2] + t ** 3 * p[3];
  const X = [a, a + 0.15 * w, a + 0.6 * w, 254], Y = [-178, -C - 5, -C - 5, -128], mep = `M ${a} -178 Q ${a - 22} -114 ${a - 12} -50`;
  return (
    <g>
      <path d={`M ${a} -178 C ${X[1]} ${Y[1]} ${X[2]} ${Y[2]} 254 -128 V -50 H ${a - 12} Q ${a - 22} -114 ${a} -178 Z`} fill="#c9744a" {...V} />
      {[0.32, 0.55, 0.78].map((t) => <path key={t} d={`M ${bz(t, X)} ${bz(t, Y) + 5} Q ${bz(t, X) - 10} -90 ${bz(t, X)} -54`} fill="none" stroke="#f3c48a" strokeWidth={8} opacity={0.85} strokeLinecap="round" />)}
      <path d={mep} fill="none" stroke={VIEN} strokeWidth={27} strokeLinecap="round" /><path d={mep} fill="none" stroke="#f6e3c0" strokeWidth={17} strokeLinecap="round" />
    </g>
  );
};
// ghế gỗ đầu giường, bát mì bò có hành (không rau mùi)
export const GheMi: React.FC<{mi?: boolean}> = ({mi = true}) => {
  const f = useCurrentFrame();
  return (
    <g>
      {[-62, 62].map((x) => <rect key={x} x={x - 9} y={-150} width={18} height={150} fill="#7a4f2e" {...V} />)}
      <path d="M -62 -52 H 62" {...V} strokeWidth={16} /><path d="M -62 -52 H 62" stroke="#7a4f2e" strokeWidth={7} />
      <rect x={-84} y={-170} width={168} height={24} rx={6} fill="#9a6a40" {...V} />
      {mi ? <g transform="translate(0 -196) scale(.82)"><BatMiBo />{[[-20, -56], [22, -54], [-52, -44], [56, -42], [0, -48]].map(([x, y]) => <path key={x} d={`M ${x - 7} ${y} q 7 -7 14 0`} fill="none" stroke="#4f9a3c" strokeWidth={6} strokeLinecap="round" />)}
        {[0, 1, 2].map((i) => { const t = ((f + i * 28) % 84) / 84; return <path key={i} d={`M ${-30 + i * 30} ${-90 - t * 90} q ${-18 + 8 * Math.sin(f / 20 + i)} -22 0 -44`} fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.6 * Math.sin(Math.PI * t)} />; })}</g> : null}
    </g>
  );
};
const AM: DanCanh['anhSang'] = {...SANG.denVang, khuat: 0.18, manh: 0.5};
export const DAN_GIUONG = (p: {quy?: 'nam' | 'ngoi' | 'khong'; chan?: number | Moc; mi?: boolean; mat?: boolean; am?: boolean; nguoi?: DanCanh['nguoi']; vat?: Record<string, VatLon>; quyThem?: Partial<Nguoi>; sau?: React.ReactNode} = {}): DanCanh => {
  const {quy = 'nam', chan = 1, mi = true, mat = false, am = true} = p, k = quy === 'nam' ? chan : 0;
  const q: DanCanh['nguoi'] = quy === 'khong' ? {} : {quy: {...(quy === 'nam' ? quyNam : quyNgoiGiuong), ...p.quyThem}};
  return {...(mat ? dienMatDem : dienDem)({...q, ...p.nguoi}, {
    giuong: {C: () => <g transform={`scale(${GIUONG.s})`}><GiuongCu /></g>, x: GIUONG.x, y: GIUONG.y, bong: 760},
    ghe: {C: () => <GheMi mi={mi} />, x: 478, y: 1012, bong: 190},
    chan: {C: () => <g transform={`scale(${GIUONG.s})`}><ChanPhu k={k} /></g>, x: GIUONG.x, y: GIUONG.y, truoc: true},
    ...p.vat,
  }, p.sau), ...(am ? {anhSang: AM} : {})};
};
// Ánh ấm quanh giường, rìa điện chìm tối. muc: mốc độ ấm 0..1; toi: mốc tối dần theo mắt Quý 0..1
export const AM_GIUONG = (muc: [Tg, number][] = [[0, 1]], toi: [Tg, number][] = [[0, 0]]): Them => lop(({at}) => {
  const f = useCurrentFrame(), m = (d: [Tg, number][]) => theoMoc(f, d.map(([t, v]) => [at(t), v] as [number, number]));
  const a = m(muc), t = m(toi);
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 62% 74% at 46% 74%, rgba(24,26,62,0) 45%, rgba(8,8,26,0.8) 100%)', mixBlendMode: 'multiply'}} />
      <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 60%, rgba(24,26,62,0.42) 20%, rgba(8,8,26,0.74) 100%)', mixBlendMode: 'multiply', opacity: 1 - a}} />
      <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 48% 58% at 46% 72%, rgba(255,205,120,0.42) 0%, rgba(255,170,80,0.16) 60%, rgba(255,170,80,0) 100%)', mixBlendMode: 'screen', opacity: a}} />
      {t > 0 ? <Svg o={Math.min(1, t)}><rect x={-60} y={-60} width={2040} height={1200} fill="#050409" /></Svg> : null}
    </>
  );
});

// ======================================================================== đồ của chương 8
const E = {...clamp, easing: ease};
// xe cách âm nhìn ngang, đầu xe bên phải, gốc giữa đáy. cua: 0 đóng .. 1 cửa sau mở
export const XeDen: React.FC<{cua?: number; quay?: number}> = ({cua = 0, quay = 0}) => (
  <g>
    <ellipse cx={0} cy={4} rx={350} ry={18} fill="#000" opacity={0.35} />
    <K d="M -330 -52 V -130 Q -320 -160 -240 -168 L -170 -240 Q -150 -256 -110 -256 H 90 Q 120 -256 142 -236 L 214 -166 L 300 -150 Q 334 -140 334 -100 V -52 Z" f="#33353f" net={5} />
    <K d="M -150 -226 Q -140 -236 -120 -236 H -36 V -170 H -204 Z" f="#6f8896" net={4} /><K d="M -18 -236 H 84 Q 104 -236 116 -224 L 172 -170 H -18 Z" f="#6f8896" net={4} />
    {cua > 0 ? <g transform={`translate(-196 0) skewY(${8 * cua}) scale(${1 - 0.55 * cua} 1)`}><K d="M 0 -170 H 168 V -58 H 0 Z" f="#4a4d5a" net={5} /></g> : <Ke d="M -27 -168 V -58 M -196 -150 V -60" w={4} o={0.8} />}
    <Hcn x={-72} y={-150} w={34} h={9} r={4} f="#c9ccd2" /><Hcn x={96} y={-150} w={34} h={9} r={4} f="#c9ccd2" />
    <Hcn x={306} y={-128} w={26} h={26} r={8} f="#ffe9a8" sang /><Hcn x={-332} y={-126} w={16} h={26} r={5} f="#e2493a" sang />
    {[-206, 206].map((x) => <g key={x} transform={`rotate(${quay} ${x} -48)`}><Tron cx={x} cy={-48} r={50} f="#17161b" net={5} /><Tron cx={x} cy={-48} r={24} f="#a9adb5" /><Ke d={`M ${x} -70 V -26 M ${x - 22} -48 H ${x + 22}`} w={5} o={0.7} /></g>)}
  </g>
);
// rào chăng dây và biển sửa đường
export const RaoChan: React.FC<{rong?: number; bien?: boolean; treo?: number}> = ({rong = 620, bien = true, treo = 1}) => (
  <g>
    {[-rong / 2, rong / 2].map((x) => <g key={x}><Hcn x={x - 40} y={-14} w={80} h={16} r={6} f="#4a4d55" /><Hcn x={x - 9} y={-190} w={18} h={180} f="#e8833a" /><Hcn x={x - 9} y={-140} w={18} h={26} f="#f4f1ea" /></g>)}
    <K d={`M ${-rong / 2} -176 Q 0 -150 ${rong / 2} -176 V -150 Q 0 -124 ${-rong / 2} -150 Z`} f="#f4d13a" />
    {Array.from({length: Math.floor(rong / 62)}, (_, i) => { const x = -rong / 2 + 30 + i * 62, u = 1 - (2 * x / rong) ** 2; return <path key={i} d={`M ${x} ${-175 + 13 * u} l 24 1 l -14 24 l -24 -1 Z`} fill="#1b1a20" />; })}
    {bien ? <g transform={`translate(0 -140) rotate(${(1 - treo) * -24}) translate(0 ${(1 - treo) * -40})`}><Hcn x={-150} y={-10} w={300} h={112} r={10} f="#e8a81f" net={5} /><ChuT x={0} y={60} s={39}>SỬA ĐƯỜNG</ChuT></g> : null}
  </g>
);
// tiếng bước chân đếm trên mặt đá
export const DemBuoc: React.FC<{ds: [number, number, number][]}> = ({ds}) => {
  const f = useCurrentFrame();
  return <Svg>{ds.map(([t, x, y], i) => (f < t || f > t + 34 ? null : <g key={i} opacity={interpolate(f, [t + 16, t + 34], [1, 0], clamp)} transform={`translate(${x} ${y - (f - t) * 0.8}) scale(${nay(f, t)})`}><ChuT x={0} y={0} s={46} f="#e6ecff" vien="#141830">{i + 1}</ChuT></g>))}</Svg>;
};
// cả phố giật mình: các cửa sổ bật sáng, đầu người thò ra tóc dựng
export const CaPho: React.FC<{tu?: number}> = ({tu = 8}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: 'linear-gradient(#10152c, #26305a)'}}><Svg>
      {[0, 1, 2, 3].map((n) => { const x = 60 + n * 460, h = [780, 880, 720, 840][n]; return (
        <g key={n}><rect x={x} y={1080 - h} width={420} height={h} fill={['#4d4a63', '#5a4d5c', '#464f68', '#554a58'][n]} {...V} />
          {[0, 1, 2, 3, 4, 5].map((w) => { const wx = x + 52 + (w % 2) * 176, wy = 1130 - h + Math.floor(w / 2) * 220, t = tu + ((n * 5 + w * 3) % 11) * 2, b = f >= t, nh = b ? nay(f, t) : 0; return (
            <g key={w}><rect x={wx} y={wy} width={140} height={150} rx={6} fill={b ? '#ffd873' : '#1b2038'} {...V} />
              {b ? <g transform={`translate(${wx + 70} ${wy + 150}) scale(${0.52 * nh})`}><path d="M -80 0 Q -70 -70 0 -76 Q 70 -70 80 0 Z" fill={['#d8413c', '#7fa6cf', '#5b9a4a', '#d99a26', '#8a5cff'][(n + w) % 5]} {...V} /><circle cx={0} cy={-140} r={82} fill="#f3d2b2" {...V} /><path d="M -80 -160 L -84 -250 L -48 -214 L -22 -270 L 8 -218 L 40 -266 L 56 -212 L 88 -242 L 80 -160 Q 0 -206 -80 -160 Z" fill="#1d1b24" {...V} />{[-28, 28].map((e) => <g key={e}><circle cx={e} cy={-138} r={19} fill="#fff" {...V} strokeWidth={3} /><circle cx={e} cy={-138} r={5} fill={VIEN} /></g>)}<ellipse cx={0} cy={-90} rx={16} ry={20} fill="#7a1f22" {...V} strokeWidth={3} /></g> : null}
              <path d={`M ${wx - 8} ${wy + 152} H ${wx + 148}`} {...V} strokeWidth={12} /></g>
          ); })}
        </g>
      ); })}
    </Svg></AbsoluteFill>
  );
};
// cửa điện mở, trong có nến: đè lên cánh cửa đóng của nền sân quán
export const CuaDienMo: React.FC = () => {
  const f = useCurrentFrame(), l = 0.88 + 0.12 * Math.sin(f / 5) * Math.sin(f / 8);
  return (
    <Svg>
      <rect x={802} y={450} width={316} height={340} fill="#2b1a1c" />
      <defs><radialGradient id="cdm"><stop offset={0} stopColor="#f0a040" stopOpacity={0.85} /><stop offset={1} stopColor="#e8963a" stopOpacity={0} /></radialGradient><clipPath id="cdm-c"><rect x={802} y={450} width={316} height={340} /></clipPath></defs><ellipse clipPath="url(#cdm-c)" cx={960} cy={700} rx={260} ry={230} fill="url(#cdm)" opacity={l} />
      <path d="M 890 790 V 700 Q 896 620 936 604 A 26 26 0 1 1 984 604 Q 1024 620 1030 700 V 790 Z" fill="#4e3218" />
      {[846, 1074].map((x) => <g key={x}><rect x={x - 7} y={690} width={14} height={100} fill="#8a2a20" /><ellipse cx={x} cy={672} rx={9} ry={20 * l} fill="#ffe08a" /></g>)}
      <path d="M 802 790 H 1118 L 1230 960 H 690 Z" fill="#ffb84a" opacity={0.13 * l} />
      {[0, 1].map((b) => <g key={b}><path d={b ? 'M 1118 450 L 1182 420 V 820 L 1118 790 Z' : 'M 802 450 L 738 420 V 820 L 802 790 Z'} fill="#54201c" {...V} /></g>)}
      <rect x={780} y={786} width={360} height={24} rx={6} fill="#4a3022" {...V} />
    </Svg>
  );
};
// cận ngưỡng cửa: chân Quý nhấc lên, bước qua
export const NguongCua: React.FC<{tu: number; den: number}> = ({tu, den}) => {
  const f = useCurrentFrame(), k = interpolate(f, [tu, den], [0, 1], E), x = 640 + 500 * k, y = 830 - Math.sin(Math.PI * Math.min(1, k * 0.86)) * 330;
  return (
    <AbsoluteFill style={{background: '#151424'}}><Svg>
      <rect x={-20} y={0} width={960} height={1100} fill="#3b4058" /><path d="M -20 860 H 940 M -20 980 H 940 M 200 860 L 120 1080 M 560 860 L 520 1080" stroke="#2a2e44" strokeWidth={6} />
      <rect x={940} y={0} width={1000} height={1100} fill="#4a2e22" /><defs><radialGradient id="ngc"><stop offset={0} stopColor="#f0a040" stopOpacity={0.6} /><stop offset={1} stopColor="#e8963a" stopOpacity={0} /></radialGradient><clipPath id="ngc-c"><rect x={940} y={-20} width={1000} height={1120} /></clipPath></defs><ellipse clipPath="url(#ngc-c)" cx={1800} cy={560} rx={900} ry={800} fill="url(#ngc)" /><path d="M 940 880 H 1940 M 940 990 H 1940" stroke="#33201a" strokeWidth={6} />
      <path d="M 470 1100 V 380 Q 470 300 560 300" fill="none" stroke={VIEN} strokeWidth={0} />
      <g><path d="M 520 -60 L 540 850" stroke={VIEN} strokeWidth={166} /><path d="M 520 -60 L 540 850" stroke="#323a5e" strokeWidth={148} /><path d="M 450 900 Q 450 800 540 800 H 610 Q 740 810 750 880 V 910 H 450 Z" fill="#c63a30" {...V} strokeWidth={9} /><path d="M 448 912 H 752" stroke="#f4f1ea" strokeWidth={24} strokeLinecap="round" /></g>
      <rect x={850} y={760} width={190} height={210} rx={12} fill="#6b4630" {...V} strokeWidth={9} /><path d="M 850 800 H 1040" stroke="#8a6040" strokeWidth={14} />
      <g><path d={`M 620 -60 Q ${x + 60} ${y - 480} ${x} ${y}`} fill="none" stroke={VIEN} strokeWidth={166} /><path d={`M 620 -60 Q ${x + 60} ${y - 480} ${x} ${y}`} fill="none" stroke="#4a5474" strokeWidth={148} />
        <g transform={`translate(${x} ${y}) rotate(${-16 * Math.sin(Math.PI * k)})`}><path d="M -90 50 Q -90 -50 0 -50 H 70 Q 200 -40 210 30 V 60 H -90 Z" fill="#c63a30" {...V} strokeWidth={9} /><path d="M -92 62 H 212" stroke="#f4f1ea" strokeWidth={24} strokeLinecap="round" /></g></g>
    </Svg></AbsoluteFill>
  );
};
// điếu thuốc, khói
export const KhoiThuoc: React.FC<{x: number; y: number; tu?: number}> = ({x, y, tu = 0}) => {
  const f = useCurrentFrame() - tu;
  if (f < 0) return null;
  return <Svg><circle cx={x} cy={y} r={8} fill="#ff7a3a" /><circle cx={x} cy={y} r={20 + 5 * Math.sin(f / 4)} fill="#ff9a4a" opacity={0.3} />{[0, 1, 2, 3].map((i) => { const t = ((f + i * 22) % 88) / 88; return <circle key={i} cx={x + Math.sin(t * 5 + i) * 26 + t * 40} cy={y - 14 - t * 190} r={10 + t * 34} fill="#dfe3ee" opacity={0.34 * Math.sin(Math.PI * t)} />; })}</Svg>;
};
export const VoLang: React.FC = () => (
  <g><path d="M -190 0 A 190 150 0 0 1 190 0" fill="none" stroke={VIEN} strokeWidth={46} /><path d="M -190 0 A 190 150 0 0 1 190 0" fill="none" stroke="#3a3d48" strokeWidth={34} /><path d="M -190 -4 Q 0 -60 190 -4" fill="none" stroke={VIEN} strokeWidth={36} /><path d="M -190 -4 Q 0 -60 190 -4" fill="none" stroke="#4a4d5a" strokeWidth={24} /><ellipse cx={0} cy={-34} rx={52} ry={26} fill="#5a5d6a" {...V} /></g>
);
// trang cuối sổ của Tủ Lạnh. tu: lúc dòng mới hiện
export const TrangSo: React.FC<{tu: number; to?: boolean}> = ({tu, to}) => {
  const f = useCurrentFrame(), p = interpolate(f, [tu, tu + 44], [0, 1], clamp);
  return (
    <AbsoluteFill style={{background: '#1d1a22'}}><Svg><g transform={to ? 'translate(960 560) scale(1.16) translate(-960 -660)' : undefined}>
      <rect x={250} y={60} width={1420} height={1100} rx={26} fill="#2f4a6e" {...V} strokeWidth={9} /><rect x={330} y={100} width={1300} height={1080} rx={8} fill="#f6f1e2" {...V} />
      {Array.from({length: 7}, (_, i) => <path key={i} d={`M 400 ${330 + i * 124} H 1570`} stroke="#c3d0dc" strokeWidth={4} />)}
      {Array.from({length: 8}, (_, i) => <circle key={i} cx={332} cy={160 + i * 130} r={20} fill="#c9ccd2" {...V} />)}
      <text x={420} y={306} fontFamily={chuTay} fontWeight={700} fontSize={78} fill="#23304f">Rằm: Bích Vân quán.</text><text x={420} y={430} fontFamily={chuTay} fontWeight={700} fontSize={78} fill="#23304f">Không cần đưa về.</text>
      <clipPath id="ts8a"><rect x={400} y={560} width={1180 * Math.min(1, p * 2)} height={150} /></clipPath><clipPath id="ts8b"><rect x={400} y={712} width={1180 * Math.max(0, p * 2 - 1)} height={130} /></clipPath>
      <text clipPath="url(#ts8a)" x={420} y={678} fontFamily={chuTay} fontWeight={700} fontSize={82} fill="#a3202a">Nếu đại sư không vào</text><text clipPath="url(#ts8b)" x={420} y={802} fontFamily={chuTay} fontWeight={700} fontSize={82} fill="#a3202a">thì đưa cậu ấm vào.</text>
      {to ? <path d="M 420 826 q 180 16 340 0 t 330 0" fill="none" stroke="#a3202a" strokeWidth={8} strokeLinecap="round" strokeDasharray={700} strokeDashoffset={interpolate(f, [16, 40], [700, 0], clamp)} /> : null}
    </g></Svg></AbsoluteFill>
  );
};
// gương chiếu hậu: mắt Tủ Lạnh nhìn xuống ghế sau, trán lấm tấm mồ hôi
export const GuongXe: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: 'linear-gradient(#1a1b26, #2b2a36)'}}>
      <Svg><rect x={-20} y={-20} width={1960} height={190} fill="#3a3338" {...V} /><rect x={-20} y={170} width={1960} height={620} fill="#1c2542" />{[[90, 300], [420, 220], [1480, 260], [1740, 330]].map(([x, h]) => <g key={x}><rect x={x - 110} y={790 - h} width={230} height={h} fill="#27304e" {...V} /><rect x={x - 60} y={840 - h} width={50} height={40} fill="#e9b866" /></g>)}<rect x={-20} y={780} width={1960} height={340} fill="#24222b" {...V} /><rect x={930} y={150} width={60} height={130} fill="#17161b" {...V} /><rect x={390} y={260} width={1140} height={430} rx={110} fill="#17161b" {...V} strokeWidth={10} /></Svg>
      <div style={{position: 'absolute', left: 424, top: 292, width: 1072, height: 366, borderRadius: 84, overflow: 'hidden', background: '#4a4652'}}>
        <div style={{position: 'absolute', left: -424, top: -292, width: 1920, height: 1080}}><NguoiPhang x={960} y={1690} s={3.4} vai="hm001-tu-lanh" seed="tl" quay={0.12} nhin={[[0, 0], [30, 0], [44, 0.8], [80, 0.8], [92, 0]]} nhinY={0.3} bieu={[[0, 'soLang']]} anhSang={null} /></div>
        <Svg>{[[250, 92], [420, 50], [560, 96], [700, 56], [820, 104]].map(([x, y], i) => { const t = Math.max(0, (f - 24 - i * 9) / 60), r = i % 2 ? t * t * 60 : 0; return t <= 0 ? null : <path key={i} transform={`translate(${x} ${y + r}) scale(${Math.min(1, t * 6)})`} d="M 0 -20 Q 17 8 0 16 Q -17 8 0 -20 Z" fill="#a8dcf0" {...V} strokeWidth={4} />; })}<path d="M 60 30 L 170 14 M 90 70 L 150 60" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.3} /></Svg>
      </div>
    </AbsoluteFill>
  );
};
// ngón tay to bấm nút mở khóa, chốt cửa bật lên
export const NutKhoa: React.FC<{bam: number}> = ({bam}) => {
  const f = useCurrentFrame(), v = interpolate(f, [0, bam - 4], [0, 1], E), n = f >= bam ? Math.max(0, 1 - (f - bam) / 14) : 0, mo = f >= bam + 3;
  const x = 1560 - 480 * v, y = 1000 - 270 * v + n * 22;
  return (
    <AbsoluteFill style={{background: '#3a3038'}}><Svg>
      <rect x={-20} y={-20} width={1960} height={240} fill="#1c2542" {...V} /><rect x={340} y={200} width={90} height={mo ? 100 - 0 : 100} fill="none" /><g transform={`translate(385 ${mo ? 110 - 34 * nay(f, bam + 3) + 34 : 170})`}><rect x={-22} y={0} width={44} height={110} rx={20} fill={mo ? '#f4f1ea' : '#8a2a20'} {...V} strokeWidth={8} /></g><rect x={300} y={216} width={170} height={40} rx={10} fill="#2a2329" {...V} />
      <rect x={560} y={440} width={860} height={420} rx={50} fill="#2a2329" {...V} strokeWidth={9} />
      <g transform={`translate(0 ${n * 20})`}><rect x={800} y={510} width={310} height={270} rx={36} fill={mo ? '#5fbf6a' : '#c2463a'} {...V} strokeWidth={9} /><g transform="translate(955 660)"><rect x={-54} y={-20} width={108} height={84} rx={12} fill="#fff" {...V} /><path d={mo ? 'M -34 -20 V -60 Q -30 -96 6 -92 Q 30 -88 34 -66' : 'M -34 -20 V -56 Q 0 -112 34 -56 V -20'} fill="none" stroke={VIEN} strokeWidth={17} strokeLinecap="round" /></g></g>
      <g transform={`translate(${x} ${y})`}><path d="M 40 30 Q 330 210 1300 560" stroke={VIEN} strokeWidth={230} fill="none" strokeLinecap="round" /><path d="M 40 30 Q 330 210 1300 560" stroke="#3f4660" strokeWidth={212} fill="none" strokeLinecap="round" /><circle cx={70} cy={50} r={118} fill="#f0d2b4" {...V} strokeWidth={9} /><path d="M 40 20 L -40 -14" stroke={VIEN} strokeWidth={86} strokeLinecap="round" /><path d="M 40 20 L -40 -14" stroke="#f0d2b4" strokeWidth={68} strokeLinecap="round" /></g>
    </Svg></AbsoluteFill>
  );
};
// lá bay rồi đứng khựng giữa không trung ở khung `dung`
export const LaBay: React.FC<{dung: number; n?: number}> = ({dung, n = 16}) => {
  const f = Math.min(useCurrentFrame(), dung);
  return <Svg>{Array.from({length: n}, (_, i) => { const r = (k: number) => random(`la8-${i}-${k}`), t = (r(1) * 200 + f * 3.4) / 200; return <g key={i} transform={`translate(${((r(2) * 2100 + f * (9 + r(3) * 7)) % 2100) - 90} ${180 + ((r(4) + t * 0.6) % 1) * 760 + Math.sin(f / 7 + i) * 24}) rotate(${r(5) * 360 + f * (6 + r(6) * 8)}) scale(${0.8 + r(7) * 0.7})`}><path d="M -26 0 Q 0 -20 28 0 Q 0 20 -26 0 Z M -26 0 H 16" fill={['#8fa05a', '#b98a3a', '#7a8a4a'][i % 3]} {...V} strokeWidth={3} /></g>; })}</Svg>;
};
// hai hàng nến, ngọn lửa ngả về giữa điện theo mốc k 0..1
const HANG_NEN: [number, number, number][] = [[250, 846, 1], [142, 926, 1.1], [30, 1024, 1.24]];
export const HaiHangNen: React.FC<{k: Moc}> = ({k}) => {
  const f = useCurrentFrame(), v = theoMoc(f, k);
  return <Svg><defs><radialGradient id="hn-am"><stop offset={0} stopColor="#ffc45a" stopOpacity={0.5} /><stop offset={1} stopColor="#ffb84a" stopOpacity={0} /></radialGradient></defs>{[1, -1].flatMap((b) => HANG_NEN.map(([x, y, s], i) => { const px = b > 0 ? x : 1920 - x, l = 1 + 0.08 * Math.sin(f / 3 + i * 2) * (1 - v * 0.7); return (
    <g key={`${b}${i}`} transform={`translate(${px} ${y}) scale(${s})`}>
      <circle cx={b * 20 * v} cy={-344} r={170} fill="url(#hn-am)" />
      <rect x={-34} y={-180} width={68} height={180} rx={6} fill="#4a3226" {...V} /><rect x={-44} y={-192} width={88} height={18} rx={6} fill="#5e4030" {...V} />
      <rect x={-13} y={-322} width={26} height={132} rx={6} fill="#b8362e" {...V} /><path d="M -13 -300 q 6 20 10 2 q 6 14 16 -4" fill="none" stroke="#e8837a" strokeWidth={5} />
      <g transform={`translate(0 -324) rotate(${b * v * 66}) scale(1 ${l + v * 0.35})`}><path d="M 0 0 Q -17 -14 -10 -32 Q -4 -46 0 -60 Q 4 -46 10 -32 Q 17 -14 0 0 Z" fill="#ffb03a" stroke="#c2562a" strokeWidth={3} /><path d="M 0 -4 Q -8 -14 0 -34 Q 8 -14 0 -4 Z" fill="#fff6c8" /></g>
    </g>); }))}</Svg>;
};
export const CoiQuay: React.FC<{tu?: number; den?: number; toc?: number}> = ({tu = 0, den = 1e9, toc = 14}) => { const f = useCurrentFrame(); return <CoiTay quay={Math.max(0, Math.min(f, den) - tu) * toc} />; };

// ---- bích họa trên trần: cả khung là mặt vữa nhìn từ dưới lên, tranh hiện từng nét
export type MocTranh = {loang?: number; mat?: number; tay?: [number, number]; mam?: number}; // khung bắt đầu mỗi phần; âm lớn là đã có sẵn
const CANH_TAY: [string, number, number, number][] = [ // đường cánh tay bên phải màn hình, chỗ bàn tay, góc bàn tay
  ['M 1010 716 C 1210 700 1330 550 1400 330', 1400, 330, 14], ['M 1010 732 C 1240 780 1450 700 1590 560', 1590, 560, 52], ['M 1010 750 C 1190 850 1370 900 1530 850', 1530, 850, 74]];
export const TranhTran: React.FC<{m: MocTranh; khung?: [number, number, number]}> = ({m, khung = [960, 540, 1]}) => {
  const f = useCurrentFrame(), q = (t: number | undefined, d: number) => (t === undefined ? 0 : interpolate(f, [t, t + d], [0, 1], E));
  const loang = q(m.loang, 70), mat = q(m.mat, 60), mam = q(m.mam, 80), dap = 1 + 0.035 * Math.sin(f / 11) * mam;
  const ve = (p: number) => ({pathLength: 1, strokeDasharray: 1, strokeDashoffset: 1 - p});
  const net = '#e0bd6a';
  return (
    <AbsoluteFill style={{background: '#4a3f45'}}><Svg>
      <defs>
        <radialGradient id="tr-am"><stop offset={0} stopColor="#1f1a28" stopOpacity={0.85} /><stop offset={0.7} stopColor="#241e2c" stopOpacity={0.5} /><stop offset={1} stopColor="#241e2c" stopOpacity={0} /></radialGradient>
        <radialGradient id="tr-nen"><stop offset={0} stopColor="#ffc46a" stopOpacity={0.3} /><stop offset={1} stopColor="#ffc46a" stopOpacity={0} /></radialGradient>
        <radialGradient id="tr-mam"><stop offset={0} stopColor="#8d7c80" stopOpacity={0.9} /><stop offset={0.6} stopColor="#6a5c62" stopOpacity={0.6} /><stop offset={1} stopColor="#5e5058" stopOpacity={0} /></radialGradient>
      </defs>
      <g transform={`translate(960 540) scale(${khung[2]}) translate(${-khung[0]} ${-khung[1]})`}>
        {[0, 1].map((b) => <rect key={b} x={-60} y={b ? 1010 : -60} width={2040} height={130} fill="#33262a" {...V} />)}
        <path d="M 180 70 l 40 90 l -24 80 l 60 120 M 1760 1010 l -50 -120 l 30 -70 M 420 1010 l 30 -90 l -20 -60" fill="none" stroke="#2f272c" strokeWidth={4} />
        <circle cx={160} cy={1010} r={520} fill="url(#tr-nen)" /><circle cx={1760} cy={1010} r={520} fill="url(#tr-nen)" />
        {loang > 0 ? <g opacity={Math.min(1, loang * 1.6)}><ellipse cx={960} cy={560} rx={760 * loang} ry={460 * loang} fill="url(#tr-am)" /><ellipse cx={820} cy={470} rx={420 * loang} ry={300 * loang} fill="url(#tr-am)" /><ellipse cx={1130} cy={650} rx={440 * loang} ry={300 * loang} fill="url(#tr-am)" /></g> : null}
        {/* vầng sáng */}
        <circle cx={960} cy={440} r={270} fill="none" stroke={net} strokeWidth={7} opacity={0.75} {...ve(mat)} /><circle cx={960} cy={440} r={296} fill="none" stroke={net} strokeWidth={3} opacity={0.6} {...ve(mat)} />
        {/* cánh tay */}
        {m.tay ? [1, -1].flatMap((b) => CANH_TAY.map(([d, hx, hy, g], i) => {
          const p = q(m.tay![0] + (i * 2 + (b > 0 ? 0 : 1)) * m.tay![1], 46), t = interpolate(p, [0.8, 1], [0, 1], clamp); if (p <= 0) return null;
          return <g key={`${b}${i}`} transform={b < 0 ? 'translate(1920 0) scale(-1 1)' : undefined} fill="none" strokeLinecap="round">
            <path d={d} stroke={net} strokeWidth={50} {...ve(p)} /><path d={d} stroke="#3b3049" strokeWidth={42} {...ve(p)} />
            {t > 0 ? <g opacity={t} transform={`translate(${hx} ${hy}) rotate(${g})`}>
              {[[-22, -74, -10], [-7, -92, -3], [9, -92, 4], [24, -76, 12]].map(([x, y, c]) => <g key={x}><path d={`M ${x * 0.7} -16 Q ${x + c} -50 ${x + c * 1.6} ${y}`} stroke={net} strokeWidth={19} /><path d={`M ${x * 0.7} -16 Q ${x + c} -50 ${x + c * 1.6} ${y}`} stroke="#3b3049" strokeWidth={13} /></g>)}
              <path d="M 22 4 Q 48 -10 54 -36" stroke={net} strokeWidth={19} /><path d="M 22 4 Q 48 -10 54 -36" stroke="#3b3049" strokeWidth={13} />
              <ellipse cx={0} cy={-4} rx={27} ry={31} fill="#3b3049" stroke={net} strokeWidth={3} /><circle cx={0} cy={-8} r={8} stroke={net} strokeWidth={3} />
              <path d="M -27 34 Q 0 46 27 34 M -28 46 Q 0 58 28 46" stroke="#f0cf7a" strokeWidth={8} /></g> : null}
          </g>; })) : null}
        {/* thân, tóc, mặt */}
        {mat > 0 ? <g>
          <g opacity={interpolate(mat, [0.45, 1], [0, 1], clamp)}><path d="M 840 1000 Q 850 760 880 690 Q 960 630 1040 690 Q 1070 760 1080 1000 Q 960 1040 840 1000 Z" fill="#5a2450" /><path d="M 900 690 Q 960 790 1020 690" fill="none" stroke={net} strokeWidth={7} /><path d="M 880 820 Q 960 860 1040 820 M 866 900 Q 960 944 1054 900" fill="none" stroke={net} strokeWidth={4} opacity={0.7} /><rect x={930} y={580} width={60} height={86} fill="#3b3049" /></g>
          <path d="M 840 640 Q 800 420 858 330 Q 900 262 960 262 Q 1020 262 1062 330 Q 1120 420 1080 640 Q 1062 600 1056 520 H 864 Q 858 600 840 640 Z" fill="#17131f" opacity={interpolate(mat, [0.3, 0.8], [0, 1], clamp)} />
          <path d="M 960 312 C 1040 312 1064 380 1060 450 C 1056 536 1006 606 960 610 C 914 606 864 536 860 450 C 856 380 880 312 960 312 Z" fill="#3b3049" fillOpacity={interpolate(mat, [0.25, 0.8], [0, 1], clamp)} stroke={net} strokeWidth={5} {...ve(mat)} />
          <g fill="none" stroke={net} strokeLinecap="round" opacity={1}><path d="M 888 452 Q 914 474 940 454 M 980 454 Q 1006 474 1032 452" strokeWidth={7} {...ve(q((m.mat ?? 0) + 34, 30))} /><path d="M 884 416 Q 912 398 942 414 M 978 414 Q 1008 398 1036 416" strokeWidth={5} {...ve(q((m.mat ?? 0) + 30, 30))} /><path d="M 960 440 Q 950 500 962 508" strokeWidth={4} {...ve(q((m.mat ?? 0) + 40, 24))} /><path d="M 932 546 Q 960 566 988 546" strokeWidth={7} {...ve(q((m.mat ?? 0) + 46, 26))} /><circle cx={960} cy={370} r={9} fill={net} strokeWidth={0} opacity={q((m.mat ?? 0) + 40, 20)} /></g>
          <path d="M 874 330 Q 838 296 850 244 Q 890 252 902 284 Q 892 236 918 200 Q 942 224 944 264 Q 938 206 960 168 Q 982 206 976 264 Q 978 224 1002 200 Q 1028 236 1018 284 Q 1030 252 1070 244 Q 1082 296 1046 330 Q 960 290 874 330 Z" fill="#c8973a" fillOpacity={interpolate(mat, [0.6, 1], [0, 1], clamp)} stroke={net} strokeWidth={5} {...ve(mat)} />
        </g> : null}
        {/* mầm tay thứ bảy: vữa phồng lên một chỗ */}
        {mam > 0 ? <g transform={`translate(1160 906) scale(${mam * dap})`}>
          <circle r={96} fill="url(#tr-mam)" /><path d="M -58 46 Q -10 76 48 52 M 62 -18 Q 72 6 62 28" fill="none" stroke="#2f272c" strokeWidth={3} strokeLinecap="round" opacity={0.7} />
          <path d="M -46 -26 Q -14 -52 20 -30 Q 48 -8 40 20 Q 28 48 -4 38 Q -36 26 -54 2 Z" fill="#3b3049" /><path d="M -46 -26 Q -14 -52 20 -30 Q 48 -8 40 20 Q 28 48 -4 38 Q -36 26 -54 2" fill="none" stroke={net} strokeWidth={3} strokeLinecap="round" /><path d="M 20 -8 Q 30 4 24 20 M 4 -14 Q 16 4 10 24" fill="none" stroke={net} strokeWidth={2} strokeLinecap="round" opacity={0.6} />
        </g> : null}
      </g>
    </Svg></AbsoluteFill>
  );
};
// tranh vẽ kiểu trẻ con: con quái trong tưởng tượng. kieu 0 gầm, 1 nhe nanh, 2 vươn tay túm
export const QuaiVat: React.FC<{kieu: 0 | 1 | 2}> = ({kieu}) => {
  const f = useCurrentFrame(), n = Math.sin(f / 3), h = kieu === 0 ? 34 + 12 * n : 22;
  return (
    <g transform={`rotate(${n * 3})`} strokeLinejoin="round" strokeLinecap="round">
      {kieu === 2 ? [-1, 1].map((b) => <path key={b} d={`M ${b * 90} 20 Q ${b * 160} -30 ${b * (150 + n * 14)} -120 m -22 -26 l 22 26 l 6 -36 m -6 36 l 30 -20`} fill="none" stroke="#5b2f6a" strokeWidth={16} />) : null}
      <path d="M -110 110 L -120 -40 L -96 -120 L -56 -70 L 0 -134 L 56 -70 L 96 -120 L 120 -40 L 110 110 L 70 84 L 36 114 L 0 84 L -36 114 L -70 84 Z" fill={['#c2463a', '#4f7a4a', '#7a4f9a'][kieu]} stroke={VIEN} strokeWidth={8} />
      {[-42, 42].map((x) => <g key={x}><circle cx={x} cy={-34} r={24} fill="#fff" stroke={VIEN} strokeWidth={6} /><circle cx={x + 5} cy={-30} r={8} fill={VIEN} /><path d={`M ${x - 28} ${x < 0 ? -72 : -56} L ${x + 28} ${x < 0 ? -56 : -72}`} stroke={VIEN} strokeWidth={10} /></g>)}
      <ellipse cx={0} cy={36} rx={62} ry={h} fill="#3a0f14" stroke={VIEN} strokeWidth={7} /><path d={`M -50 ${36 - h * 0.55} L -34 ${36 + (kieu === 1 ? 28 : 2)} L -18 ${36 - h * 0.9} M 50 ${36 - h * 0.55} L 34 ${36 + (kieu === 1 ? 28 : 2)} L 18 ${36 - h * 0.9}`} fill="#fff" stroke={VIEN} strokeWidth={5} />
    </g>
  );
};
// bàn tay mềm từ mép phải khung vươn tới, không cho thấy mặt. (x, y): đầu ngón tay
export const TayMau: React.FC<{x: number; y: number; vao?: [number, number]; mo?: number}> = ({x, y, vao = [0, 50], mo = 1}) => {
  const f = useCurrentFrame(), k = interpolate(f, vao, [0, 1], E), dx = (1 - k) * 700, l = Math.sin(f / 24) * 7;
  const C = '#5a4d70', d = 'M 900 -190 C 620 -150 380 -190 130 -30';
  return (
    <Svg o={mo * Math.min(1, k * 2)}><g transform={`translate(${x + dx} ${y + l})`} fill="none" strokeLinecap="round">
      <path d={d} stroke={VIEN} strokeWidth={60} /><path d={d} stroke={C} strokeWidth={49} />
      <path d="M 960 -200 C 760 -160 600 -170 440 -152" stroke={VIEN} strokeWidth={150} strokeLinecap="butt" /><path d="M 960 -200 C 760 -160 600 -170 440 -152" stroke="#5a2450" strokeWidth={138} strokeLinecap="butt" /><path d="M 446 -222 L 436 -84" stroke="#e3b43c" strokeWidth={16} />
      {[['M 110 -30 Q 50 -56 0 -40', 23], ['M 112 -16 Q 50 -24 -14 -4', 23], ['M 114 -2 Q 60 4 4 32', 22], ['M 122 8 Q 86 34 44 58', 20]].map(([p, w]) => <g key={p as string}><path d={p as string} stroke={VIEN} strokeWidth={(w as number) + 10} /><path d={p as string} stroke={C} strokeWidth={w as number} /></g>)}
      <ellipse cx={134} cy={-20} rx={42} ry={32} fill={C} stroke={VIEN} strokeWidth={5} transform="rotate(-20 134 -20)" /><ellipse cx={122} cy={-16} rx={34} ry={24} fill={C} />
      <path d="M 196 -100 Q 216 -66 214 -44 M 220 -112 Q 240 -76 238 -54" stroke="#e3b43c" strokeWidth={9} />
    </g></Svg>
  );
};
// mí mắt khép từ trên và dưới, k 0 mở .. 1 nhắm hẳn
export const MiMat: React.FC<{k: Moc; mo?: number}> = ({k, mo = 0.94}) => {
  const v = theoMoc(useCurrentFrame(), k); if (v <= 0) return null;
  return <Svg o={mo}><path d={`M -60 -60 H 1980 V ${-60 + 640 * v} Q 960 ${-300 + 1000 * v} -60 ${-60 + 640 * v} Z`} fill="#050409" /><path d={`M -60 1140 H 1980 V ${1140 - 600 * v} Q 960 ${1380 - 860 * v} -60 ${1140 - 600 * v} Z`} fill="#050409" /></Svg>;
};
// người trong kế hoạch: nét phấn đứt vẽ Khang bước vào, dí dùi cui; xoa: lúc nét phấn tan
export const KeHoach: React.FC<{x: number; y: number; s?: number; tu?: number; xoa?: number}> = ({x, y, s = 1, tu = 0, xoa = 1e9}) => {
  const f = useCurrentFrame(), p = (a: number) => interpolate(f, [tu + a, tu + a + 26], [0, 1], E), mo = interpolate(f, [xoa, xoa + 26], [1, 0], clamp);
  const net = (d: string, a: number, c = '#f3ecd8') => <path d={d} fill="none" stroke={c} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="22 15" opacity={p(a)} />;
  return (
    <Svg o={mo * 0.9}><g transform={`translate(${x + (1 - p(0)) * 120} ${y}) scale(${s})`}>
      {net('M -98 -300 A 98 92 0 1 0 98 -300 A 98 92 0 1 0 -98 -300 M -94 -326 Q -48 -350 0 -342 Q 48 -350 94 -326', 0)}
      {net('M -52 -172 L -38 -122 L -24 -172 M 0 -172 V -122 M 22 -122 V -172 Q 58 -170 52 -150 Q 46 -140 22 -144', 14)}
      {net('M -84 -212 Q -150 -150 -106 -76 Q 0 -56 106 -76 Q 150 -150 84 -212 M -44 -66 V -6 M 44 -66 V -6', 10)}
      {net('M -84 -190 Q -150 -170 -196 -118', 22)}{net('M -190 -108 L -300 -60 M -318 -76 L -306 -34', 34, '#ffd93b')}
      {p(46) > 0.5 && Math.floor(f / 5) % 2 ? <path d="M -334 -70 l -34 -10 M -334 -46 l -38 8 M -326 -92 l -20 -28" stroke="#9fd8ff" strokeWidth={8} strokeLinecap="round" /> : null}
    </g></Svg>
  );
};
