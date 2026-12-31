// Đồ và động tác riêng của chương 3 hm001: hàng ba trăm người, bàn tay soát vé, cửa giả, nước phun, tấm khăn trải bàn.
// Người trong hàng: vài NguoiPhang phía trước, còn lại là bóng dáng SVG đơn giản (BongNguoi) mờ và nhỏ dần.
import React from 'react';
import {AbsoluteFill, interpolate, random, useCurrentFrame} from 'remotion';
import {chuTay} from '../../../hoat-hinh/GiayViet';
import {clamp, ease, theoMoc, type Moc} from '../../../hoat-hinh/dong';
import {NguoiPhang, type BieuCam} from '../../../hoat-hinh/phang/NguoiPhang';
import {BOI_CANH} from '../../../hoat-hinh/phang/canh/ds-canh';
import {NenCode} from '../../../hoat-hinh/phang/canh/NenCode';
import {QuangSang} from '../../../hoat-hinh/phang/canh/khoi/den';
import {San, TuongTrong} from '../../../hoat-hinh/phang/canh/khoi/nha';
import {Hcn, K, Ke, Tron} from '../../../hoat-hinh/phang/canh/khoi/ve';
import {DOAN, MA_VAI, NHOM_VAI} from '../../../hoat-hinh/phang/vai';
import {VIEN} from '../../../hoat-hinh/phang/toc';
import type {Them, Tg} from '../../../hoat-hinh/phang/nhip';
import './vai-hm001';
import './do-ch02'; // vai hm001-quan-ly dùng chung với chương 2
import {CanCuoc, Micro, VongNhuaDo} from './do-hm001';
import {ChuT, Dat, Svg, lop, nay} from './do-ch01';

const V = {stroke: VIEN, strokeWidth: 5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
const PHONT = 'Arial, "Segoe UI", sans-serif';

// ---------------------------------------------------------------- vai thêm
const them = (k: string, v: (typeof DOAN)[string]) => { if (!DOAN[k]) MA_VAI.push(k); DOAN[k] = v; NHOM_VAI[k] = 'hm001'; };
them('hm001-khach-4', {...DOAN['hm001-khach-1'], ten: 'Khách nam áo cam', da: '#e8bd94', kieuToc: 'ngan', toc: '#1d1b24', ao: {kieu: 'thun', mau: '#c96a3a', phu: '#f4f1ea'}});
them('hm001-khach-5', {...DOAN['hm001-khach-2'], ten: 'Khách nữ áo xanh lơ', kieuToc: 'bob', toc: '#4a2c22', ao: {kieu: 'thun', mau: '#4f8fb0', phu: '#f4f1ea'}});
them('hm001-tho-dien', {...DOAN['hm001-khach-1'], ten: 'Thợ điện của quán', mu: 'luoiTrai', mauMu: '#e8a81f', ao: {kieu: 'thun', mau: '#3f6c8a', phu: '#f4f1ea'}});

// ---------------------------------------------------------------- nền: sảnh lúc bị che mắt. Cửa thoát hiểm hiện thành cửa chính mở toang; cửa thật chìm trong tối
const sanhGia = (coBien: boolean): (typeof BOI_CANH)[string] => ({
  ten: 'hm001: sảnh lúc bị che mắt, cửa thoát hiểm trông như cửa chính mở toang', trong: true, san: 790, diem: {cua: [260, 1030], giua: [960, 1030]},
  Sau: () => (
    <g>
      <TuongTrong y1={790} mau="#1f3a34" mauToi="#162a26" seed="hm-sanh" />
      <Hcn x={-100} y={-80} w={2120} h={170} f="#1a1222" />
      <San y={790} kieu="gach" mau="#1c2b28" />
      <Hcn x={92} y={258} w={336} h={532} f="#c9a23a" />
      <Hcn x={114} y={280} w={292} h={510} f="#050409" />
      {[-1, 1].map((b) => { const x = 260 + b * 168, d = b * 74; return <g key={b}><K d={`M ${x} 258 L ${x + d} 236 V 836 L ${x} 790 Z`} f="#c9a23a" /><K d={`M ${x + d * 0.2} 282 L ${x + d * 0.8} 268 V 790 L ${x + d * 0.2} 764 Z`} f="#131a30" /><Tron cx={x + d * 0.84} cy={540} r={8} f="#f1d884" /></g>; })}
      {coBien ? <><Hcn x={175} y={168} w={170} h={66} r={8} f="#1f8a52" sang />
      <text x={260} y={215} textAnchor="middle" fontFamily={PHONT} fontWeight={900} fontSize={40} fill="#eafff2">EXIT</text></> : null}
      <Ke d="M -100 108 H 2020" w={14} f="#b3262b" o={1} />
      {[640, 1280, 1600].map((x) => <g key={x}><Hcn x={x - 8} y={108} w={16} h={34} f="#8a8f9a" /><Tron cx={x} cy={148} r={24} ry={8} f="#5c616b" /></g>)}
      <defs><linearGradient id="gia-toi" x1="0" y1="0" x2="1" y2="0"><stop offset={0} stopColor="#07100e" stopOpacity={0} /><stop offset={0.45} stopColor="#07100e" stopOpacity={0.55} /><stop offset={1} stopColor="#07100e" stopOpacity={0.86} /></linearGradient></defs>
      <rect x={430} y={-80} width={1600} height={870} fill="url(#gia-toi)" />
    </g>
  ),
  Quang: () => <QuangSang x={260} y={210} r={620} mau="#5dff9a" muc={0.75} />,
});
BOI_CANH['hm001-sanh-gia'] = sanhGia(true);
BOI_CANH['hm001-sanh-gia-khong-bien'] = sanhGia(false);
// phủ sảnh giả lên sảnh thật rồi tan dần: k là độ đậm của sảnh giả
export const CuaGiaTan: React.FC<{k: Moc}> = ({k}) => { const f = useCurrentFrame(), o = theoMoc(f, k); return o <= 0 ? null : <AbsoluteFill style={{opacity: o}}><NenCode ma="hm001-sanh-gia" gio="ngay" tt="quang" /></AbsoluteFill>; };

// cửa thoát hiểm mở trên nền sảnh thật (150..370, 290..790). trong: thấy cầu thang, bóng đèn vàng, cái bình
export const ThoatMo: React.FC<{sang?: Moc; children?: React.ReactNode}> = ({sang = [[0, 0]], children}) => {
  const f = useCurrentFrame(), k = theoMoc(f, sang);
  return (
    <Svg>
      <defs><clipPath id="tm-cua"><rect x={150} y={290} width={220} height={500} /></clipPath><radialGradient id="tm-den"><stop offset={0} stopColor="#ffe7a8" stopOpacity={0.9} /><stop offset={1} stopColor="#ffd070" stopOpacity={0} /></radialGradient></defs>
      <g clipPath="url(#tm-cua)">
        <rect x={150} y={290} width={220} height={500} fill="#8d8a72" />
        {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M ${210 + i * 28} ${760 - i * 42} H 380 V 800 H ${210 + i * 28} Z`} fill={i % 2 ? '#6d6f6c' : '#7d807e'} {...V} strokeWidth={4} />)}
        <circle cx={250} cy={356} r={150} fill="url(#tm-den)" /><path d="M 250 290 V 336" {...V} strokeWidth={4} /><circle cx={250} cy={350} r={17} fill="#fff3c4" {...V} strokeWidth={4} />
        {children}
        <rect x={150} y={290} width={220} height={500} fill="#050409" opacity={1 - k} />
      </g>
      <rect x={150} y={290} width={220} height={500} fill="none" {...V} />
      <path d="M 150 290 L 62 264 V 846 L 150 790 Z" fill="#9aa0a8" {...V} /><path d="M 138 500 L 74 494 V 522 L 138 526 Z" fill="#c2362e" {...V} strokeWidth={4} />
    </Svg>
  );
};

// ---------------------------------------------------------------- bóng dáng người trong hàng
const hex = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
export const tron = (a: string, b: string, k: number) => { const [p, q] = [hex(a), hex(b)]; return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join(',')})`; };
const AO = ['#6d4f9c', '#d6a21f', '#3f8a6a', '#8f2746', '#4f8fb0', '#c96a3a', '#8a8f9a', '#2f9c93'], TOC = ['#1d1b24', '#3a2a22', '#4a2c22', '#1d1b24', '#6d6d76'], DA = ['#f3d2b2', '#e8bd94', '#f5d5b8', '#d9a77f'];
const TOAN_TOI = '#10201c';
// Một người vẽ gọn, cỡ như NguoiPhang (gốc giữa hai chân, cao khoảng 400). mo: 0 rõ .. 1 chìm vào nền; the: 0 buông .. 1 thẻ ngang ngực; ngoi: ngồi thụp ôm đầu; gio: giơ hai tay reo
export const BongNguoi: React.FC<{i: number; h?: number; mo?: number; the?: number; dang?: 'dung' | 'ngoi' | 'reo'; lung?: boolean; chan?: number}> = ({i, h = -1, mo = 0.4, the = 1, dang = 'dung', lung, chan = 0}) => {
  const c = (m: string) => tron(m, TOAN_TOI, mo), ao = c(AO[(i * 5 + 2) % 8]), toc = c(TOC[(i * 3 + 1) % 5]), da = c(DA[(i * 7) % 4]), net = {stroke: c(VIEN), strokeWidth: 6, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
  const nu = i % 3 === 1, fx = h * 16, ngoi = dang === 'ngoi', dy = ngoi ? 104 : 0;
  const tay = (d: string) => <><path d={d} fill="none" stroke={c(VIEN)} strokeWidth={34} strokeLinecap="round" strokeLinejoin="round" /><path d={d} fill="none" stroke={ao} strokeWidth={23} strokeLinecap="round" strokeLinejoin="round" /></>;
  return (
    <g>
      {ngoi ? <path d="M -74 -4 Q -84 -76 -30 -78 H 30 Q 84 -76 74 -4 Z" fill={c('#2b2d3a')} {...net} /> : [-1, 1].map((b) => <rect key={b} x={b * 24 - 15} y={-98 - Math.max(0, b * chan) * 14} width={30} height={96} rx={10} fill={c('#2b2d3a')} {...net} />)}
      <g transform={`translate(0 ${dy})`}>
        {nu ? <path d="M -100 -300 Q -120 -170 -86 -140 H 86 Q 120 -170 100 -300 Z" fill={toc} {...net} /> : null}
        <path d="M -48 -224 Q 0 -238 48 -224 L 62 -94 Q 0 -82 -62 -94 Z" fill={ao} {...net} />
        <circle cx={0} cy={-296} r={101} fill={lung ? toc : da} {...net} />
        {lung ? null : <><path d={`M -102 -290 Q -108 -402 0 -402 Q 108 -402 102 -290 Q ${70 + fx} -350 ${fx} -346 Q ${-70 + fx} -350 -102 -290 Z`} fill={toc} {...net} />
          {[-1, 1].map((b) => <ellipse key={b} cx={fx * 1.4 + b * 34} cy={-288} rx={8} ry={11} fill={c(VIEN)} />)}<path d={`M ${fx * 1.4 - 9} -240 H ${fx * 1.4 + 9}`} {...net} strokeWidth={5} /></>}
        {dang === 'dung' && !lung ? <><g>{[-1, 1].map((b) => <g key={b}>{tay(`M ${b * 48} -206 L ${b * 74} -152 L ${b * 44} ${-128 + (1 - the) * 30}`)}</g>)}</g>{the > 0.05 ? <g transform={`translate(0 ${-132 + (1 - the) * 40}) scale(1.05)`}><rect x={-46} y={-30} width={92} height={60} rx={7} fill={tron('#c4e8d6', TOAN_TOI, mo * 0.6)} {...net} strokeWidth={5} /><rect x={-36} y={-12} width={22} height={28} fill={c('#5a6a66')} /><path d="M -4 -6 H 34 M -4 8 H 26" stroke={c('#3f6a5a')} strokeWidth={5} /></g> : null}</> : null}
        {ngoi ? [-1, 1].map((b) => <g key={b}>{tay(`M ${b * 50} -200 L ${b * 128} -262 L ${b * 66} -366`)}<circle cx={b * 60} cy={-370} r={17} fill={da} {...net} /></g>) : null}
        {dang === 'reo' ? [-1, 1].map((b) => <g key={b}>{tay(`M ${b * 50} -206 L ${b * 104} -290 L ${b * 118} -400`)}<circle cx={b * 119} cy={-414} r={18} fill={da} {...net} /></g>) : null}
      </g>
    </g>
  );
};

// hai tay gập trước ngực cầm thẻ, vẽ đè lên NguoiPhang đã ẩn tay
export const TheNguc: React.FC<{vai: string; nang?: number; xoay?: number; the?: boolean; lat?: number}> = ({vai, nang = 1, xoay = 0, the = true, lat = 1}) => {
  const d = DOAN[vai], w = d.dang?.rong ?? 1, ngan = d.ao.tayNgan, y = -122 + (1 - nang) * 46;
  return (
    <g>
      {the ? <g transform={`translate(0 ${y - 8}) rotate(${xoay}) scale(${1.12 * (Math.abs(lat) < 0.04 ? 0.04 : Math.abs(lat))} 1.12)`}>{lat < 0 ? <MatSau /> : <CanCuoc />}</g> : null}
      {[-1, 1].map((b) => { const p = `M ${b * 50 * w} -196 L ${b * (58 + 22 * w)} -146 L ${b * 56} ${y}`; return <g key={b} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={p} stroke={VIEN} strokeWidth={34} /><path d={p} stroke={ngan ? d.da : d.ao.mau} strokeWidth={24} />{ngan ? <><path d={`M ${b * 50 * w} -196 L ${b * (56 + 14 * w)} -164`} stroke={VIEN} strokeWidth={36} /><path d={`M ${b * 50 * w} -196 L ${b * (56 + 14 * w)} -164`} stroke={d.ao.mau} strokeWidth={26} /></> : null}<circle cx={b * 54} cy={y} r={16} fill={d.da} {...V} /></g>; })}
    </g>
  );
};
type XF = number | ((f: number) => number);
// người đứng cầm thẻ, đi được: x là số hoặc hàm của khung
export const NT: React.FC<{x: XF; y: number; s?: number; vai: string; seed?: string; h?: number; bieu?: [number, BieuCam][]; the?: boolean; nang?: Moc; xoay?: Moc; latThe?: Moc; lung?: boolean; nhinY?: number | Moc; run?: [number, number][]; giat?: number[]; moHoi?: [number, number][]; toi?: number}> = ({x, y, s = 1, vai, seed, h = -1, bieu = [[0, 'dai']], the = true, nang = [[0, 1]], xoay = [[0, 0]], latThe = [[0, 1]], lung, toi, ...p}) => {
  const f = useCurrentFrame(), X = (t: number) => (typeof x === 'number' ? x : x(t));
  return (
    <div style={{position: 'absolute', inset: 0, filter: toi ? `brightness(${1 - toi}) saturate(${1 - toi * 0.6})` : undefined}}>
      <NguoiPhang x={typeof x === 'number' ? x : [[f - 1, X(f - 1)], [f, X(f)], [f + 1, X(f + 1)]]} y={y} s={s} vai={vai} seed={seed ?? vai} quay={h * 0.75} nhin={h} bieu={bieu} lung={lung} anTay={the && !lung ? {T: 0, P: 0} : undefined} {...p} />
      {the && !lung ? <Dat x={X(f)} y={y} s={s}><TheNguc vai={vai} nang={theoMoc(f, nang)} xoay={theoMoc(f, xoay)} lat={theoMoc(f, latThe)} /></Dat> : null}
    </div>
  );
};
// bước đều cả hàng: mỗi T khung nhích một bước rồi đứng. Trả về số bước (có phần lẻ)
export const nhich = (f: number, T = 32) => Math.floor(f / T) + interpolate(((f % T) + T) % T, [0, 16], [0, 1], {...clamp, easing: ease});

// Hàng dài nhìn chếch: đầu hàng ở cửa bên trái, kéo hút về bên phải. tien: 0..1 cả hàng nhích một chỗ; that: vai rõ mặt ở đầu hàng gần
const DAU_X = 560, XV = 2380;
const BUOC_HANG = 0.13;
export const HangCheo: React.FC<{n?: number; that?: string[]; tien?: Moc; dang?: 'dung' | 'ngoi'; tu?: number; mo?: number; bieu?: BieuCam; x0?: number}> = ({n = 24, that = ['hm001-khach-1', 'hm001-khach-2', 'hm001-khach-3'], tien = [[0, 1]], dang = 'dung', tu = 0, mo = 0, bieu = 'dai', x0 = DAU_X}) => {
  const f = useCurrentFrame(), t = 1 - theoMoc(f, tien), dangDi = Math.abs(theoMoc(f + 1, tien) - theoMoc(f - 1, tien)) > 0.004;
  const cho = (j: number, hang: number): [number, number, number] => { const z = 1 + (j + t) * BUOC_HANG + hang * 0.09, k = 1 / z; return [XV - (XV - x0) * k, 690 + 325 * k, 0.94 * k]; };
  const ds: [number, number][] = [];
  for (let j = n - 1; j >= tu; j--) ds.push([j, 0]); // một hàng cho gọn (người dùng bảo bỏ hàng sau, 2026-12-29)
  return (
    <>
      <Svg>{ds.filter(([j, h]) => h === 1 || j >= that.length + tu).map(([j, h]) => { const [x, y, s] = cho(j, h); return <g key={`${j}${h}`} transform={`translate(${x + (h ? 40 * s : 0)} ${y - (h ? 74 * s : 0)}) scale(${s})`}><BongNguoi i={j * 2 + h + 1} mo={Math.min(0.9, mo + 0.3 + (1 - s / 0.94) * 0.62 + h * 0.1)} dang={dang} chan={dangDi ? Math.sin(f * 0.5) : 0} /></g>; })}</Svg>
      {that.map((v, i) => ({v, i})).reverse().map(({v, i}) => { const s = cho(i + tu, 0)[2], y = cho(i + tu, 0)[1]; return dang === 'ngoi' ? <OmDau key={v} x={cho(i + tu, 0)[0]} y={y} s={s} vai={v} /> : <NT key={v} x={(q) => { const tt = 1 - theoMoc(q, tien), z = 1 + (i + tu + tt) * BUOC_HANG; return XV - (XV - x0) / z; }} y={y} s={s} vai={v} bieu={[[0, bieu]]} toi={0.16 + mo * 0.5} />; })}
    </>
  );
};
// Hàng nhìn thẳng: hai cột hút sâu vào bóng tối, cùng giơ thẻ. nang: 0..1
export const HangDoc: React.FC<{nang?: Moc; that?: string[]}> = ({nang = [[0, 1]], that = ['hm001-khach-3', 'hm001-khach-2', 'hm001-khach-4', 'hm001-khach-5']}) => {
  const f = useCurrentFrame(), k = theoMoc(f, nang);
  const cho = (i: number): [number, number] => { const z = 1 + i * 0.42; return [1 / z, 400 + 660 / z]; };
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 34%, #2f8a5c 0%, #173a30 22%, #0b1715 60%, #060b0a 100%)'}}>
      <Svg>
        <path d="M 960 400 L -700 1100 H 2620 Z" fill="#13231f" /><path d="M 960 400 L 700 1100 H 1220 Z" fill="#1f3f35" opacity={0.7} />
        {[-900, -420, 420, 900].map((d) => <path key={d} d={`M 960 400 L ${960 + d * 1.6} 1100`} stroke="#0a1412" strokeWidth={4} opacity={0.6} />)}
        <rect x={875} y={226} width={170} height={66} rx={8} fill="#1f8a52" {...V} /><text x={960} y={273} textAnchor="middle" fontFamily={PHONT} fontWeight={900} fontSize={40} fill="#eafff2">EXIT</text>
        {Array.from({length: 20}, (_, q) => 21 - q).map((i) => { const [s, y] = cho(i); return <g key={i}>{[-1, 1].map((b) => <g key={b} transform={`translate(${960 + b * 520 * s} ${y}) scale(${s * 1.24})`}><BongNguoi i={i * 2 + (b > 0 ? 1 : 0)} h={0} mo={Math.min(0.86, 0.2 + (1 - s) * 0.72)} the={k} /></g>)}</g>; })}
      </Svg>
      {[1, 0].map((i) => [-1, 1].map((b) => { const [s, y] = cho(i); return <NT key={`${i}${b}`} x={960 + b * 520 * s} y={y} s={s * 1.24} vai={that[i * 2 + (b > 0 ? 1 : 0)]} h={0} nang={nang} toi={0.14 + i * 0.12} />; }))}
    </AbsoluteFill>
  );
};
// ngồi thụp ôm đầu, vai rõ mặt
export const OmDau: React.FC<{x: number; y: number; s?: number; vai: string; h?: number; bieu?: BieuCam; tu?: number}> = ({x, y, s = 1, vai, h = 0, bieu = 'hoangSo', tu = 0}) => {
  const f = useCurrentFrame(), k = interpolate(f, [tu, tu + 7], [0, 1], {...clamp, easing: ease}), d = DOAN[vai], w = d.dang?.rong ?? 1;
  if (k < 0.5) return <NguoiPhang x={x} y={y + k * 60 * s} s={s} vai={vai} seed={vai} quay={h} nhin={h} bieu={[[0, 'kinhHai']]} />;
  return (
    <>
      <NguoiPhang x={x} y={y} s={s} vai={vai} seed={vai} tu="xom" quay={h * 0.7} nhin={h} nhinY={0.5} bieu={[[0, bieu]]} anTay={{T: 0, P: 0}} />
      <Dat x={x} y={y} s={s}>{[-1, 1].map((b) => { const p = `M ${b * 48 * w} -118 L ${b * (112 + 14 * w)} -200 L ${b * 74} -282`; return <g key={b} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={p} stroke={VIEN} strokeWidth={34} /><path d={p} stroke={d.ao.mau} strokeWidth={24} /><circle cx={b * 70} cy={-288} r={17} fill={d.da} {...V} /></g>; })}</Dat>
    </>
  );
};

// ---------------------------------------------------------------- bàn tay thò ra từ bóng tối
export type KieuTay = 'tron' | 'ngua' | 'xoe';
const NGON: Record<KieuTay, string[]> = {
  tron: [],
  ngua: ['M 8 -4 Q 34 0 58 -14', 'M 6 6 Q 36 12 64 -4', 'M 2 14 Q 32 24 60 12', 'M -8 -12 Q 0 -34 14 -44'],
  xoe: ['M 0 -14 L 26 -56', 'M 8 -8 L 50 -34', 'M 10 4 L 58 0', 'M 6 14 L 48 32', 'M -12 14 L -2 50'],
};
export const BanTayMa: React.FC<{kieu?: KieuTay; mau?: string}> = ({kieu = 'tron', mau = '#dfe5e8'}) => (
  <g fill="none" strokeLinecap="round">
    {NGON[kieu].map((d) => <path key={d} d={d} stroke={VIEN} strokeWidth={27} />)}<ellipse rx={kieu === 'ngua' ? 35 : 32} ry={kieu === 'ngua' ? 25 : 32} fill={VIEN} />
    {NGON[kieu].map((d) => <path key={d} d={d} stroke={mau} strokeWidth={17} />)}<ellipse rx={kieu === 'ngua' ? 30 : 27} ry={kieu === 'ngua' ? 20 : 27} fill={mau} />
    {kieu === 'ngua' ? <path d="M -14 4 Q 6 12 24 2" stroke="#a9b6bd" strokeWidth={4} /> : kieu === 'xoe' ? <path d="M -10 -10 Q 8 -2 6 16 M -14 2 Q -4 6 -4 18" stroke="#a9b6bd" strokeWidth={4} /> : null}
  </g>
);
// cánh tay dài từ (x0, y0) trong tối tới bàn tay ở (x1, y1); ra: 0..1 thò ra tới đâu; cong: độ võng của cánh tay; vong: vòng nhựa đỏ ở cổ tay
export const TayDai: React.FC<{x0: number; y0: number; x1: number; y1: number; ra?: Moc; s?: number; kieu?: KieuTay; cong?: number; vong?: boolean; xoay?: number; pha?: number; the?: number; children?: React.ReactNode}> = ({x0, y0, x1, y1, ra = [[0, 1]], s = 1, kieu = 'tron', cong = 30, vong, xoay, pha = 0, the, children}) => {
  const f = useCurrentFrame(), id = React.useId().replace(/:/g, ''), k = theoMoc(f, ra);
  if (k <= 0.01) return null;
  const hx = x0 + (x1 - x0) * k, hy = y0 + (y1 - y0) * k + Math.sin(f / 17 + pha) * 6 * k, mx = (x0 + hx) / 2, my = (y0 + hy) / 2 + cong * k;
  const g = (Math.atan2(hy - my, hx - mx) * 180) / Math.PI, d = `M ${x0} ${y0} Q ${mx} ${my} ${hx} ${hy}`;
  return (
    <Svg>
      <defs><linearGradient id={id} gradientUnits="userSpaceOnUse" x1={x0} y1={y0} x2={hx} y2={hy}><stop offset={0} stopColor="#050409" /><stop offset={0.3} stopColor="#3a4348" /><stop offset={0.75} stopColor="#dfe5e8" /></linearGradient></defs>
      <path d={d} fill="none" stroke={VIEN} strokeWidth={42 * s} strokeLinecap="round" /><path d={d} fill="none" stroke={`url(#${id})`} strokeWidth={31 * s} strokeLinecap="round" />
      <g transform={`translate(${hx} ${hy}) rotate(${xoay ?? g}) scale(${s})`}>
        {vong ? <g transform={`rotate(${g - (xoay ?? g)}) translate(-46 0) rotate(90) scale(.86)`}><VongNhuaDo /></g> : null}
        {the !== undefined ? <g transform={`rotate(${-(xoay ?? g)}) translate(40 -18) rotate(${the})`}><CanCuoc /></g> : null}
        <BanTayMa kieu={kieu} />{children}
      </g>
    </Svg>
  );
};

// ---------------------------------------------------------------- nước phun, đèn báo cháy
export const Phun: React.FC<{tu?: number; mau?: string; manh?: number}> = ({tu = 0, mau = '#bfe6f5', manh = 1}) => {
  const f = useCurrentFrame() - tu;
  if (f < 0) return null;
  const k = interpolate(f, [0, 12], [0, 1], clamp);
  return (
    <Svg>
      {[320, 640, 1280, 1600].map((x) => <path key={x} d={`M ${x - 20} 154 L ${x - 330} ${154 + 960 * k} H ${x + 330} L ${x + 20} 154 Z`} fill={mau} opacity={0.1 * manh} />)}
      {Array.from({length: Math.round(90 * manh)}, (_, i) => { const x = random(`px${i}`) * 1960 - 20, T = 16 + random(`pt${i}`) * 10, t = ((f + random(`pp${i}`) * T) % T) / T, y = 150 + t * 980; return y > 150 + 980 * k ? null : <path key={i} d={`M ${x} ${y} l ${(x % 97) / 20 - 2.4} 44`} stroke={mau} strokeWidth={5} strokeLinecap="round" opacity={0.75} />; })}
      {Array.from({length: Math.round(16 * manh)}, (_, i) => { const T = 14, t = ((f + i * 5) % T) / T; return <ellipse key={i} cx={random(`bx${i}`) * 1900} cy={850 + random(`by${i}`) * 220} rx={8 + t * 34} ry={2 + t * 8} fill="none" stroke={mau} strokeWidth={4} opacity={(1 - t) * 0.8 * k} />; })}
    </Svg>
  );
};
export const denDo = (tu: Tg = 0, muc = 0.34): Them => lop(({at}) => { const f = useCurrentFrame() - at(tu); return f < 0 ? null : <AbsoluteFill style={{background: 'radial-gradient(ellipse at 85% 40%, rgba(255,50,40,1), rgba(180,10,20,.75) 70%)', opacity: muc * (0.5 + 0.5 * Math.sin(f / 4.2))}} />; }, 'man');
// giọt nước nhỏ từ tóc, áo một người ướt; đặt ở chân (x, y), cỡ s. cao: từ vai xuống bao nhiêu
export const Uot: React.FC<{x: number; y: number; s?: number; tren?: number; n?: number; vung?: boolean}> = ({x, y, s = 1, tren = 330, n = 6, vung = true}) => {
  const f = useCurrentFrame();
  return (
    <Svg><g transform={`translate(${x} ${y}) scale(${s})`}>
      {vung ? <ellipse cx={0} cy={10} rx={128} ry={13} fill="#a9d6e6" opacity={0.55} /> : null}
      {Array.from({length: n}, (_, i) => { const T = 34, t = ((f + i * 13) % T) / T, b = i % 2 ? 1 : -1, gx = b * (96 - (i % 3) * 14); return <path key={i} transform={`translate(${gx} ${-tren + (i % 3) * 40 + t * t * (tren * 0.8)})`} d="M 0 -13 Q 11 4 0 10 Q -11 4 0 -13 Z" fill="#9fdcf2" {...V} strokeWidth={3} opacity={t < 0.92 ? 1 : 0} />; })}
    </g></Svg>
  );
};

// ---------------------------------------------------------------- khăn trải bàn quấn chung (khung hai người trên ghế xô pha, dùng lại ở chương 7)
// Dùng với DAN_KHAN trong chuong-3.tsx: Quý x 690, Khang x 960, mặt ghế y 806. Đặt trong `giua` để phủ lên hai người.
export const KhanChung: React.FC<{x0?: number; x1?: number; y?: number}> = ({x0 = 690, x1 = 960, y = 806}) => {
  const f = useCurrentFrame(), th = Math.sin(f / 19) * 3, id = 'khan-caro', a = x0 - 92, b = x1 + 146, g = (x0 + x1) / 2 - 6;
  const d = `M ${a + 34} ${y - 122 + th} Q ${x0} ${y - 146 + th} ${x0 + 44} ${y - 116} Q ${g} ${y - 92} ${x1 - 62} ${y - 116} Q ${x1} ${y - 150 - th} ${b - 56} ${y - 146 - th} Q ${b + 14} ${y - 70} ${b + 8} ${y + 58} Q ${b - 40} ${y + 84} ${b - 90} ${y + 62} T ${g + 60} ${y + 66} T ${a + 90} ${y + 64} T ${a - 12} ${y + 56} Q ${a - 8} ${y - 70} ${a + 34} ${y - 122 + th} Z`;
  return (
    <Svg>
      <defs><pattern id={id} width={56} height={56} patternUnits="userSpaceOnUse"><rect width={56} height={56} fill="#f7efe2" /><rect width={28} height={56} fill="#d8474f" opacity={0.5} /><rect width={56} height={28} fill="#d8474f" opacity={0.5} /></pattern></defs>
      <path d={d} fill={`url(#${id})`} {...V} strokeWidth={6} />
      <path d={`M ${g - 6} ${y - 96} Q ${g - 26} ${y - 20} ${g - 10} ${y + 66} M ${x0 - 36} ${y - 70} Q ${x0 - 52} ${y} ${x0 - 40} ${y + 50} M ${x1 + 62} ${y - 74} Q ${x1 + 84} ${y - 6} ${x1 + 66} ${y + 52}`} fill="none" stroke={VIEN} strokeWidth={5} strokeLinecap="round" opacity={0.45} />
      {[[x0 + 40, y - 104, '#f3d2b2'], [x1 - 58, y - 104, '#fbe0c8']].map(([hx, hy, m]) => <circle key={hx} cx={Number(hx)} cy={Number(hy)} r={17} fill={String(m)} {...V} />)}
    </Svg>
  );
};

// ---------------------------------------------------------------- đồ lẻ
export const Thang: React.FC<{x: number; y0?: number; y1?: number}> = ({x, y0 = -20, y1 = 1000}) => <Svg>{[-62, 62].map((d) => <rect key={d} x={x + d - 9} y={y0} width={18} height={y1 - y0} fill="#8a8f9a" {...V} />)}{Array.from({length: Math.floor((y1 - y0) / 78)}, (_, i) => <rect key={i} x={x - 62} y={y0 + 40 + i * 78} width={124} height={14} fill="#a9aeb8" {...V} strokeWidth={4} />)}</Svg>;
export const Buc: React.FC<{x: number; y?: number; w?: number}> = ({x, y = 1010, w = 460}) => <Svg><rect x={x - w / 2} y={y - 130} width={w} height={130} fill="#5a2f56" {...V} /><rect x={x - w / 2 - 16} y={y - 150} width={w + 32} height={26} rx={8} fill="#c9a23a" {...V} />{Array.from({length: 7}, (_, i) => <circle key={i} cx={x - w / 2 + 34 + (i * (w - 68)) / 6} cy={y - 66} r={11} fill="#ffe7a8" {...V} strokeWidth={4} />)}</Svg>;
// tay phải (màn hình) cầm micro đưa lên miệng; người đã ẩn tay P
export const TayMic: React.FC<{x: number; y: number; s?: number; mau?: string; da?: string}> = ({x, y, s = 1, mau = '#8b93a3', da = '#f3d2b2'}) => (
  <Dat x={x} y={y} s={s}><g fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M 42 -196 L 104 -158 L 78 -212" stroke={VIEN} strokeWidth={34} /><path d="M 42 -196 L 104 -158 L 78 -212" stroke={da} strokeWidth={24} /><path d="M 42 -196 L 74 -176" stroke={VIEN} strokeWidth={36} /><path d="M 42 -196 L 74 -176" stroke={mau} strokeWidth={26} />
    <g transform="translate(74 -216) rotate(-38) scale(.9)"><Micro /></g><circle cx={76} cy={-212} r={17} fill={da} {...V} />
  </g></Dat>
);
// đám đông nhìn từ sau lưng ở mép dưới khung, reo hò khi tới khung `reo`
export const LungDam: React.FC<{reo?: number; n?: number; y?: number; bo?: [number, number]; mo?: number}> = ({reo = 1e9, n = 9, y = 1250, bo, mo = 0.3}) => {
  const f = useCurrentFrame();
  return <Svg>{Array.from({length: n * 2}, (_, q) => { const h = q < n ? 0 : 1, i = q % n, x = 60 + (i + h * 0.5) * (1900 / (n - 0.5)), on = f >= reo + ((i * 5) % 7); if (bo && x > bo[0] && x < bo[1]) return null; return <g key={q} transform={`translate(${x} ${y - (h ? 0 : 70) - (on ? Math.abs(Math.sin(f / 5 + i * 1.3)) * 30 : 0)}) scale(${h ? 0.92 : 0.8})`}><BongNguoi i={q + 3} lung mo={mo + (h ? 0 : 0.18)} the={0} dang={on ? 'reo' : 'dung'} /></g>; })}</Svg>;
};
export const HatGiay: React.FC<{tu?: number; n?: number}> = ({tu = 0, n = 46}) => { const f = useCurrentFrame() - tu; return f < 0 ? null : <Svg>{Array.from({length: n}, (_, i) => { const y = -60 + ((f * (5 + random(`hv${i}`) * 5) + random(`hy${i}`) * 1200) % 1200), x = random(`hx${i}`) * 1900 + Math.sin(f / 9 + i) * 20; return <rect key={i} x={x} y={y} width={20} height={11} transform={`rotate(${f * 6 + i * 40} ${x + 10} ${y})`} fill={['#ff4fa8', '#ffe27a', '#3fd8ff', '#8a5cff'][i % 4]} />; })}</Svg>; };
export const DongHoTuong: React.FC<{gio: number; phut: number}> = ({gio, phut}) => { const f = useCurrentFrame(), a = ((gio % 12) + phut / 60) * 30, b = phut * 6; return <AbsoluteFill style={{background: '#16241f'}}><Svg><circle cx={960} cy={540} r={330} fill="#f4efdc" {...V} strokeWidth={16} />{Array.from({length: 12}, (_, i) => <path key={i} transform={`rotate(${i * 30} 960 540)`} d="M 960 236 V 276" {...V} strokeWidth={12} />)}<path transform={`rotate(${a} 960 540)`} d="M 960 560 V 380" {...V} strokeWidth={24} /><path transform={`rotate(${b} 960 540)`} d="M 960 570 V 290" {...V} strokeWidth={14} /><path transform={`rotate(${Math.floor(f / 30) * 6 + 40} 960 540)`} d="M 960 590 V 270" stroke="#c2262e" strokeWidth={7} /><circle cx={960} cy={540} r={20} fill="#c2262e" {...V} /></Svg></AbsoluteFill>; };
// mặt sau thẻ căn cước
export const MatSau: React.FC = () => <g><rect x={-48} y={-31} width={96} height={62} rx={7} fill="#d3ecdf" {...V} strokeWidth={3.5} /><rect x={-38} y={-20} width={20} height={15} rx={3} fill="#e3b43c" stroke={VIEN} strokeWidth={2} />{[6, 11, 16].map((q) => <ellipse key={q} cx={24} cy={-4} rx={q * 0.7} ry={q} fill="none" stroke="#b5564a" strokeWidth={2} />)}<path d="M -40 8 H 4 M -40 17 H 0 M -40 25 H 40" stroke="#2f5a4a" strokeWidth={3} /></g>;

// Cận cánh cửa, nhìn thẳng: khung vàng, bên trong tối đặc (x 600..1320, y 170..960)
export const CuaCan: React.FC<{am?: Moc; children?: React.ReactNode}> = ({am = [[0, 0]], children}) => {
  const f = useCurrentFrame(), k = theoMoc(f, am);
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 6%, #2f7a55 0%, #1d4036 34%, #0e1d19 80%)'}}>
      <Svg>
        <rect x={-20} y={960} width={1960} height={140} fill="#13231f" /><path d="M -20 960 H 1940" {...V} />
        {[-1, 1].map((b) => <g key={b}><path d={`M ${960 + b * 390} 140 L ${960 + b * 590} 84 V 1050 L ${960 + b * 390} 960 Z`} fill="#c9a23a" {...V} strokeWidth={7} /><path d={`M ${960 + b * 424} 180 L ${960 + b * 556} 146 V 976 L ${960 + b * 424} 912 Z`} fill="#131a30" {...V} /></g>)}
        <rect x={570} y={140} width={780} height={820} fill="#c9a23a" {...V} strokeWidth={7} /><rect x={612} y={182} width={696} height={778} fill="#040308" {...V} />
        <rect x={860} y={34} width={200} height={78} rx={9} fill="#1f8a52" {...V} /><text x={960} y={90} textAnchor="middle" fontFamily={PHONT} fontWeight={900} fontSize={48} fill="#eafff2">EXIT</text>
      </Svg>
      {k > 0 ? <AbsoluteFill style={{background: 'radial-gradient(ellipse 620px 520px at 50% 56%, rgba(240,180,90,.42), rgba(240,180,90,0) 100%)', opacity: k}} /> : null}
      {children}
    </AbsoluteFill>
  );
};
export const NenToi: React.FC<{am?: boolean; children?: React.ReactNode}> = ({am, children}) => <AbsoluteFill style={{background: am ? 'radial-gradient(ellipse at 50% 55%, #4a3a28 0%, #17211d 60%, #070b0a 100%)' : 'radial-gradient(ellipse at 62% 45%, #2a5e4a 0%, #142c25 45%, #060a09 100%)'}}>{children}</AbsoluteFill>;
// tay ma lật tấm thẻ của khách, xem mặt trước, mặt sau rồi trả
export const LatThe: React.FC = () => {
  const f = useCurrentFrame(), l = theoMoc(f, [[0, 1], [30, 1], [44, -1], [58, -1], [72, 1]]), x = theoMoc(f, [[0, 1130], [16, 900], [80, 900], [98, 1130]]), kx = theoMoc(f, [[0, 1500], [14, 1360], [30, 1500], [78, 1500], [96, 1340]]), lx = Math.max(0.05, Math.abs(l));
  return (
    <NenToi>
      <TayDai x0={-200} y0={470} x1={x - 190} y1={590} s={3} cong={60} />
      <Svg>
        <g transform={`translate(${kx} 600)`}><path d="M 20 10 Q 260 120 700 250" stroke={VIEN} strokeWidth={150} strokeLinecap="round" fill="none" /><path d="M 20 10 Q 260 120 700 250" stroke="#4f8fb0" strokeWidth={134} strokeLinecap="round" fill="none" /><circle r={74} fill="#e8c8a8" {...V} strokeWidth={8} /></g>
        <g transform={`translate(${x} 520) rotate(-4) scale(${5 * lx} 5)`}>{l < 0 ? <MatSau /> : <CanCuoc />}</g>
        {[0, 1].map((i) => <g key={i} transform={`translate(${x - 214 * lx - 6} ${548 + i * 50}) rotate(-8)`}><path d="M -40 0 H 34" stroke={VIEN} strokeWidth={50} strokeLinecap="round" /><path d="M -40 0 H 34" stroke="#dfe5e8" strokeWidth={36} strokeLinecap="round" /></g>)}
      </Svg>
    </NenToi>
  );
};
// chân Quý nhấc qua ngưỡng cửa
export const ChanNguong: React.FC = () => {
  const f = useCurrentFrame(), k = interpolate(f, [4, 30], [0, 1], {...clamp, easing: ease});
  const chan = (x: number, y: number) => <g transform={`translate(${x} ${y})`}><rect x={-62} y={-900} width={124} height={890} rx={40} fill="#4a5474" {...V} strokeWidth={8} /><path d="M 74 6 H -96 Q -170 0 -150 -46 Q -120 -84 -56 -84 H 66 Q 92 -44 74 6 Z" fill="#c63a30" {...V} strokeWidth={8} /><path d="M -150 0 H 76" stroke="#f1eee6" strokeWidth={16} /></g>;
  return <NenToi><Svg><rect x={-20} y={880} width={1960} height={220} fill="#1c2b28" {...V} /><rect x={-20} y={-20} width={640} height={960} fill="#040308" /><rect x={600} y={-20} width={70} height={930} fill="#c9a23a" {...V} strokeWidth={7} /><path d="M -20 880 H 640 L 690 940 H -20 Z" fill="#c9a23a" {...V} strokeWidth={7} />{chan(1230, 930)}{chan(1010 - k * 210, 930 - k * 170)}</Svg></NenToi>;
};
// cửa chính thật bị đập từ bên ngoài. dap: các khung bị đập
export const CuaBiDap: React.FC<{dap: number[]}> = ({dap}) => {
  const f = useCurrentFrame(), k = dap.reduce((a, t) => a + (f >= t && f < t + 9 ? 1 - (f - t) / 9 : 0), 0), l = k * (Math.round(f) % 2 ? 9 : -9);
  return (
    <Svg>
      <rect x={720} y={200} width={486} height={590} fill="#c9a23a" {...V} />
      <g transform={`translate(${l} 0)`}>
        <rect x={720} y={200} width={480} height={590} fill="#c9a23a" {...V} /><rect x={744} y={224} width={432} height={566} fill="#131a30" {...V} />
        <g opacity={0.9}><path d="M 800 790 V 520 Q 800 450 870 440 V 420 Q 850 400 850 360 Q 850 296 910 296 Q 970 296 970 360 Q 970 400 950 420 V 440 Q 1080 450 1080 540 V 790 Z" fill="#070a16" />{dap.map((t, i) => { const p = interpolate(f, [t - 8, t, t + 8], [0, 1, 0], clamp); return p > 0 ? <g key={i} transform={`translate(${i % 2 ? 1070 : 830} ${500 - (i % 3) * 30}) scale(${0.7 + p * 0.7})`}><circle r={44} fill="#0a0d1c" stroke="#33406a" strokeWidth={6} /></g> : null; })}</g>
        <path d="M 960 224 V 790" stroke="#c9a23a" strokeWidth={16} /><rect x={905} y={560} width={110} height={26} rx={10} fill="#5c616b" {...V} />{[930, 990].map((x) => <circle key={x} cx={x} cy={520} r={11} fill="#f1d884" {...V} strokeWidth={4} />)}
      </g>
      {k > 0.3 ? [-1, 1].map((b) => [0, 1, 2].map((i) => <path key={`${b}${i}`} d={`M ${960 + b * 268} ${330 + i * 130} l ${b * 54} ${(i - 1) * 24}`} stroke="#ffe27a" strokeWidth={10} strokeLinecap="round" />)) : null}
    </Svg>
  );
};
// cửa chính đã phá khóa, mở ra phố đêm; người đứng ngoài vẽ riêng (y khoảng 800)
export const CuaChinhMo: React.FC<{mo?: Moc}> = ({mo = [[0, 1]]}) => {
  const f = useCurrentFrame(), k = theoMoc(f, mo);
  return <Svg><rect x={720} y={200} width={480} height={590} fill="#c9a23a" {...V} /><rect x={744} y={224} width={432} height={566} fill="#232d52" {...V} /><path d="M 744 560 H 800 V 500 H 900 V 590 H 1010 V 470 H 1110 V 560 H 1176 V 720 H 744 Z" fill="#161d38" /><circle cx={1110} cy={300} r={30} fill="#f1e8c8" /><rect x={744} y={716} width={432} height={72} fill="#39405c" />{[-1, 1].map((b) => { const x = 960 + b * 216, w = 216 * (1 - k) + 8, d = b * 70 * k; return <g key={b}><path d={`M ${x} 224 L ${x - b * w + d} ${224 - 26 * k} V ${790 + 50 * k} L ${x} 790 Z`} fill="#c9a23a" {...V} /><path d={`M ${x - b * 10} 250 L ${x - b * (w - 14) + d * 0.8} ${250 - 18 * k} V ${764 + 34 * k} L ${x - b * 10} 764 Z`} fill="#131a30" {...V} strokeWidth={4} /></g>; })}</Svg>;
};
export const IconNha: React.FC<{x: number; y: number; s?: number; tu?: number}> = ({x, y, s = 1, tu = 0}) => { const f = useCurrentFrame(); return f < tu ? null : <Svg><g transform={`translate(${x} ${y + Math.sin(f / 14 + x) * 5}) scale(${s * nay(f, tu)})`}><circle cx={6} cy={82} r={9} fill="#fffdf4" {...V} strokeWidth={4} /><circle r={62} fill="#fffdf4" {...V} /><path d="M -36 0 L 0 -36 L 36 0 V 34 H -36 Z" fill="#ffce6a" {...V} strokeWidth={4} /><path d="M -46 4 L 0 -42 L 46 4" fill="none" stroke="#c22a22" strokeWidth={10} strokeLinejoin="round" /><rect x={-9} y={8} width={18} height={26} fill="#8a4a2c" /></g></Svg>; };
export const VongSang: React.FC<{x: number; y: number}> = ({x, y}) => <Svg><ellipse cx={x} cy={y} rx={74} ry={17} fill="none" stroke={VIEN} strokeWidth={20} /><ellipse cx={x} cy={y} rx={74} ry={17} fill="none" stroke="#ffe27a" strokeWidth={11} /></Svg>;
// mảnh tường che dãy nhà của nền tràn ra ngoài khung cửa chính
export const VaTuong: React.FC = () => <Svg><rect x={1203} y={470} width={96} height={230} fill="#2f453f" /><rect x={1203} y={700} width={96} height={20} fill="#2a3f39" /></Svg>;
// bọc người đang bay: bỏ bóng dưới chân
export const KhongBong: React.FC<{children: React.ReactNode}> = ({children}) => <div className="khong-bong" style={{position: 'absolute', inset: 0}}><style>{'.khong-bong ellipse[ry="15"]{display:none}'}</style>{children}</div>;

// vạch pin trên cán dùi cui, đặt giữa khung
export const VachPin: React.FC = () => { const f = useCurrentFrame(); return <NenToi><Svg><g transform="translate(960 560)"><rect x={-470} y={-190} width={940} height={380} rx={60} fill="#2a2a32" {...V} strokeWidth={12} />{[-400, 340].map((x) => <path key={x} d={`M ${x} -150 V 150 M ${x + 34} -150 V 150`} stroke="#55555f" strokeWidth={14} strokeLinecap="round" />)}<rect x={-310} y={-110} width={560} height={220} rx={26} fill="#0f1418" {...V} strokeWidth={9} /><rect x={254} y={-50} width={34} height={100} rx={10} fill="#0f1418" {...V} strokeWidth={9} />{[0, 1, 2, 3].map((i) => <rect key={i} x={-284 + i * 132} y={-84} width={112} height={168} rx={12} fill={i ? '#222b31' : '#ff4a3a'} opacity={i || Math.floor(f / 6) % 2 === 0 ? 1 : 0.25} />)}</g></Svg></NenToi>; };
// phép tính trên giấy
export const TinhNham: React.FC = () => { const f = useCurrentFrame(); return <AbsoluteFill style={{background: '#1d3129'}}><Svg><rect x={330} y={130} width={1260} height={820} rx={14} fill="#fff6d8" {...V} strokeWidth={9} transform="rotate(-1.5 960 540)" />{([[0, 300, '300 người', '#1b1414'], [10, 470, '× 1 phút một phát', '#1b1414'], [30, 740, '= 5 tiếng', '#c22a22']] as const).map(([t, y, c, m]) => (f < t ? null : <g key={c} transform={`translate(960 ${y}) scale(${nay(f, t)})`}><ChuT x={0} y={40} s={m === '#c22a22' ? 170 : 120} f={m}>{c}</ChuT></g>))}<path d="M 560 610 H 1360" {...V} strokeWidth={10} /></Svg></AbsoluteFill>; };
// lưng Khang tì vào nút báo cháy: tu là khung chạm
export const LungTiNut: React.FC<{tu: number; mau: string}> = ({tu, mau}) => { const f = useCurrentFrame(), k = interpolate(f, [0, tu], [0, 1], clamp), an = f >= tu; return <AbsoluteFill style={{background: 'linear-gradient(90deg,#2a5247,#1c3831)'}}><Svg><rect x={1000} y={230} width={560} height={620} rx={44} fill="#c2262e" {...V} strokeWidth={12} /><ChuT x={1280} y={350} s={96} f="#fff">CHÁY</ChuT><circle cx={1280} cy={600} r={150} fill="#8f1a20" {...V} strokeWidth={10} /><circle cx={1280 + (an ? 12 : 0)} cy={600 + (an ? 12 : 0)} r={122} fill={an ? '#ffb3a8' : '#f1eee6'} {...V} strokeWidth={10} /><g transform={`translate(${-330 + k * 330} 0)`}><path d="M -40 -40 H 820 Q 1000 180 1150 520 Q 1210 680 1130 860 L 1080 1140 H -40 Z" fill={mau} {...V} strokeWidth={14} strokeLinejoin="round" /><path d="M 760 -40 Q 640 360 700 1140" fill="none" stroke="#1b1414" strokeWidth={9} opacity={0.35} /></g>{an ? [0, 1, 2].map((i) => <path key={i} d={`M ${1460 + i * 6} ${440 + i * 150} l 110 ${(i - 1) * 60}`} stroke="#ffe27a" strokeWidth={18} strokeLinecap="round" />) : null}</Svg></AbsoluteFill>; };
// còi báo cháy treo tường, rung và nháy; gốc ở giữa
export const Coi: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => { const f = useCurrentFrame(); return <Svg><g transform={`translate(${x + (Math.round(f) % 2 ? 4 : -4)} ${y}) scale(${s})`}>{[0, 1, 2].map((i) => { const t = ((f + i * 6) % 18) / 18; return <circle key={i} r={110 + t * 120} fill="none" stroke="#ff6a5a" strokeWidth={10} opacity={1 - t} />; })}<circle r={100} fill="#d0262e" {...V} strokeWidth={8} /><circle r={62} fill="#a81b22" {...V} strokeWidth={6} /><circle r={24} fill="#ffe27a" {...V} strokeWidth={5} /></g></Svg>; };
// tủ lạnh hai cánh, gốc giữa đáy, cao 700
export const TuLanhHaiCanh: React.FC = () => <g><ellipse cx={0} cy={4} rx={260} ry={22} fill="rgba(0,0,0,.35)" /><rect x={-220} y={-700} width={440} height={690} rx={26} fill="#dfe6ea" {...V} strokeWidth={8} /><path d="M 0 -700 V -10" {...V} strokeWidth={8} /><path d="M -34 -470 V -250 M 34 -470 V -250" stroke="#8b939c" strokeWidth={20} strokeLinecap="round" /><rect x={-170} y={-600} width={100} height={70} rx={10} fill="#1d2a3a" {...V} /><text x={-120} y={-552} textAnchor="middle" fontFamily={PHONT} fontWeight={900} fontSize={42} fill="#8fe0ff">-18°</text><rect x={-190} y={-20} width={50} height={22} fill="#444" /><rect x={140} y={-20} width={50} height={22} fill="#444" /></g>;
export const NhanTen: React.FC = () => <g><rect x={-230} y={-62} width={460} height={124} rx={16} fill="#ffe27a" {...V} strokeWidth={8} /><ChuT x={0} y={28} s={78} f="#1b1414">TỦ LẠNH</ChuT></g>;

// áo khoác vắt trên lưng ghế xô pha, gốc giữa mép trên
export const AoVat: React.FC<{mau?: string}> = ({mau = DOAN['hm001-quy'].ao.mau}) => <g fill={mau} {...V}><path d="M -96 0 Q 0 -30 96 0 L 116 176 Q 0 204 -112 176 Z" /><path d="M -90 14 L -138 150 L -98 168 L -66 40 Z M 90 14 L 138 150 L 98 168 L 66 40 Z" /><path d="M 0 -14 V 188" fill="none" /></g>;
const SON = '#ff5563';
// mặt ghế xô pha nhìn từ trên xuống, chỗ lõm và dòng son. hien 0..1: nét chữ lộ ra từ trái sang; x: đẩy ngang, s: phóng
export const DongSon: React.FC<{hien?: number; ao?: number; chu?: boolean}> = ({hien = 1, ao, chu = true}) => <AbsoluteFill style={{background: '#4c1530'}}><Svg>
  <defs><radialGradient id="ds-lom"><stop offset={0} stopColor="#2c0a1b" /><stop offset={0.72} stopColor="#431128" /><stop offset={1} stopColor="#5d1c3b" stopOpacity={0} /></radialGradient><clipPath id="ds-hien"><rect x={0} y={0} width={1920 * hien} height={1080} /></clipPath></defs>
  <rect x={-20} y={-20} width={1960} height={150} fill="#7c2850" {...V} strokeWidth={10} /><rect x={40} y={150} width={1840} height={840} rx={90} fill="#5d1c3b" {...V} strokeWidth={10} /><ellipse cx={960} cy={570} rx={860} ry={380} fill="url(#ds-lom)" />
  {[[250, 260, 40], [1670, 260, -40], [250, 880, -40], [1670, 880, 40]].map(([x, y, r]) => <path key={`${x}${y}`} transform={`translate(${x} ${y}) rotate(${r})`} d="M -70 0 Q 0 16 70 0" fill="none" stroke="#2c0a1b" strokeWidth={8} strokeLinecap="round" />)}
  {chu ? <g clipPath="url(#ds-hien)" transform="translate(86 6)" fill={SON} stroke={SON} strokeWidth={5} strokeLinejoin="round" fontFamily={chuTay} fontWeight={700} fontSize={218} textAnchor="middle">{([['Đừng', 440, 500, -5], ['tin', 850, 480, 3], ['người', 1330, 516, -3], ['trả', 660, 782, 4], ['tiền', 1120, 770, -4]] as const).map(([c, x, y, r]) => <text key={c} transform={`translate(${x} ${y}) rotate(${r}) skewX(15)`}>{c}</text>)}</g> : null}
  {ao !== undefined && ao < 1 ? <g transform={`translate(${960 + ao * 1500} ${330 - ao * 500}) rotate(${ao * 20}) scale(4.4)`}><AoVat /></g> : null}
</Svg></AbsoluteFill>;
// tờ hóa đơn; dau: khung đóng dấu
export const HoaDon: React.FC<{dau?: number; to?: number}> = ({dau = 1e9, to = 1e9}) => { const f = useCurrentFrame(), d = f >= dau ? interpolate(f, [dau, dau + 6], [2.2, 1], clamp) : 0; return <g><path d={`M -330 -450 H 330 V 440 ${Array.from({length: 11}, (_, i) => `L ${330 - (i + 0.5) * 60} ${i % 2 ? 410 : 462}`).join(' ')} L -330 440 Z`} fill="#fffdf4" {...V} strokeWidth={8} /><ChuT x={0} y={-360} s={62}>HÓA ĐƠN KIM ĐỈNH</ChuT><path d="M -290 -326 H 290" {...V} strokeWidth={4} strokeDasharray="14 12" />{([['Bia, 300 người', '92.000'], ['Trái cây', '31.500'], ['Nước phun', 'miễn phí'], ['Khăn trải bàn', '500'], ['Còi báo cháy', '56.000']] as const).map(([a, b], i) => <g key={a} fontFamily={PHONT} fontWeight={700} fontSize={38} fill={VIEN}><text x={-290} y={-264 + i * 62}>{a}</text><text x={290} y={-264 + i * 62} textAnchor="end">{b}</text></g>)}<path d="M -290 20 H 290" {...V} strokeWidth={6} /><g transform={`translate(0 112) scale(${f >= to ? nay(f, to) : 1})`}><ChuT x={0} y={36} s={104} f="#c22a22">180.000 tệ</ChuT></g>{d ? <g transform={`translate(130 290) rotate(-14) scale(${d})`} opacity={0.92}><circle r={96} fill="rgba(208,38,46,.1)" stroke="#d0262e" strokeWidth={10} /><circle r={78} fill="none" stroke="#d0262e" strokeWidth={4} /><ChuT x={0} y={-2} s={54} f="#d0262e">TIÊU</ChuT><ChuT x={0} y={48} s={54} f="#d0262e">THỊ</ChuT></g> : null}</g>; };
// người cầm tờ hóa đơn trước ngực, đặt ở chân (x, y); người dùng anTay cả hai tay
export const OmBill: React.FC<{x: number; y: number; s?: number; vai: string}> = ({x, y, s = 1.05, vai}) => <Dat x={x} y={y} s={s}><g transform="translate(0 -108) scale(.21)"><HoaDon /></g><TheNguc vai={vai} the={false} /></Dat>;
