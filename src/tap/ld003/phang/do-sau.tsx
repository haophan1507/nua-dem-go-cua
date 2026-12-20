// Đồ và hiệu ứng ld003 từ chương 5 tới chương 10. Cận cảnh là component tự vẽ kín khung 1920 x 1080, đồ cầm tay gốc ở chỗ cầm, đồ đặt đất gốc giữa đáy.
import React, {useId} from 'react';
import {interpolate, random, useCurrentFrame} from 'remotion';
import {clamp, ease, theoMoc, type Moc} from '../../../hoat-hinh/dong';
import {TayTronCan} from '../../../hoat-hinh/phang/ban-tay';
import {NguoiPhang} from '../../../hoat-hinh/phang/NguoiPhang';
import {tinhHinh, type TuThe} from '../../../hoat-hinh/phang/ao';
import {DOAN} from '../../../hoat-hinh/phang/vai';
import type {Tg, Them, VatLon} from '../../../hoat-hinh/phang/nhip';

import {AO_THU, DA_BO, DA_THU, GheTiHon, HoiNuoc, QuanPhoDoChoi, Svg, V, VetBong} from './do-ld003';
import {BatPho, CaiBong, SapRau} from './do-quan';
import {KheSang, REU, REU_TOI} from './nen-ld003';

export const CHU = '"Helvetica Neue", Helvetica, Arial, sans-serif';
export const R: React.FC<{x: number; y: number; w: number; h: number; f: string; r?: number; n?: number}> = ({x, y, w, h, f, r = 0, n = 4}) => <rect x={x} y={y} width={w} height={h} rx={r} fill={f} stroke={V} strokeWidth={n} strokeLinejoin="round" />;
export const P: React.FC<{d: string; f?: string; n?: number; o?: number}> = ({d, f = 'none', n = 4, o = 1}) => <path d={d} fill={f} stroke={V} strokeWidth={n} strokeLinejoin="round" strokeLinecap="round" opacity={o} />;
export const tienDo = (f: number, a: number, b: number) => interpolate(f, [a, Math.max(a + 1, b)], [0, 1], {...clamp, easing: ease});
const roi = (t: number) => t * t;

// ================================================================ dùng chung
const NenBan: React.FC<{mau?: string}> = ({mau = '#a8764a'}) => <><rect x={-200} y={-200} width={2320} height={1480} fill={mau} /><path d="M -200 200 H 2120 M -200 520 H 2120 M -200 840 H 2120" stroke="#000" strokeWidth={5} opacity={0.16} /></>;
const NenGachQuan: React.FC<{lanh?: boolean}> = ({lanh}) => (
  <g>
    <g style={{filter: 'blur(4px)'}}><rect x={-200} y={-200} width={2320} height={900} fill={lanh ? '#8f9a80' : '#e3bd5c'} />{[-60, 110, 280].map((y, j) => <path key={y} d={`M -200 ${y} H 2120 ${[0, 1, 2, 3, 4, 5, 6].map((i) => `M ${-100 + i * 350 + (j % 2) * 175} ${y} v 170`).join(' ')}`} stroke={lanh ? '#6f7a64' : '#c79c3f'} strokeWidth={6} fill="none" opacity={0.6} />)}<rect x={-200} y={450} width={2320} height={260} fill={lanh ? '#6d8580' : '#87a084'} /></g>
    <rect x={-200} y={690} width={2320} height={600} fill={lanh ? '#b9c0b4' : '#efe3c8'} /><path d="M -200 690 H 2120" stroke={V} strokeWidth={8} /><path d="M -200 708 H 2120" stroke="#fff" strokeWidth={10} opacity={0.5} />
  </g>
);
// Phủ xanh lạnh lên cả khung (man)
export const phuLanh = (mo = 0.6, mau = '#4d6d80'): Them => ({loai: 'C', lop: 'man', C: () => <div style={{position: 'absolute', inset: 0, background: mau, mixBlendMode: 'multiply', opacity: mo}} />});
export const lopMay = (C: React.FC): Them => ({loai: 'C', lop: 'may', C});
export const lopMan = (C: React.FC): Them => ({loai: 'C', lop: 'man', C});

// Nước: mặt nước dâng từ dưới khung, cao: mốc [khung, y mặt nước]. nong: nước dùng đục
export const NuocDang: React.FC<{cao: number | Moc; mau?: string; nong?: boolean; mo?: number}> = ({cao, nong, mau = nong ? '#c9a05a' : '#7fa6b2', mo = 0.62}) => {
  const f = useCurrentFrame(), y = typeof cao === 'number' ? cao : theoMoc(f, cao);
  const song = (k: number, b: number) => Array.from({length: 24}, (_, i) => `${i ? 'L' : 'M'} ${-200 + i * 102} ${y + k + Math.sin(i * 1.1 + f / b) * 6}`).join(' ');
  return (
    <Svg>
      <path d={`${song(0, 13)} L 2200 1300 L -200 1300 Z`} fill={mau} opacity={mo} /><path d={song(0, 13)} fill="none" stroke="#f2fafb" strokeWidth={6} opacity={0.75} />
      {[46, 100, 170, 260].map((k, j) => <path key={k} d={song(k, 15 + j * 3)} fill="none" stroke="#f2fafb" strokeWidth={4} strokeDasharray={`${70 + j * 30} ${130 + j * 24}`} strokeDashoffset={-f * (1.2 + j * 0.5)} opacity={0.5} />)}
    </Svg>
  );
};
// Vũng nước loang trên sàn, tâm (x, y)
export const Vung: React.FC<{x: number; y: number; rx: number; tu?: number; den?: number; tu0?: number; nong?: boolean}> = ({x, y, rx, tu = 0, den = 60, tu0 = 0, nong}) => {
  const f = useCurrentFrame(), k = tu0 + (1 - tu0) * tienDo(f, tu, den), r = rx * k;
  if (k <= 0) return null;
  return <Svg><path d={`M ${x - r} ${y} Q ${x - r * 0.9} ${y - r * 0.15} ${x - r * 0.3} ${y - r * 0.13} Q ${x + r * 0.2} ${y - r * 0.2} ${x + r * 0.7} ${y - r * 0.12} Q ${x + r * 1.1} ${y} ${x + r * 0.7} ${y + r * 0.13} Q ${x} ${y + r * 0.22} ${x - r * 0.6} ${y + r * 0.13} Q ${x - r} ${y + r * 0.08} ${x - r} ${y} Z`} fill={nong ? '#c9a05a' : '#8fb4bc'} stroke={nong ? '#8a6430' : '#5f8796'} strokeWidth={5} opacity={0.82} />{[0, 1].map((i) => { const t = ((f + i * 30) % 60) / 60; return <ellipse key={i} cx={x} cy={y} rx={r * 0.8 * t} ry={r * 0.12 * t} fill="none" stroke="#f5fbfb" strokeWidth={5} opacity={0.8 * (1 - t)} />; })}</Svg>;
};
// Giọt nước chảy trên mặt người trong dàn cảnh (tóc ướt nằm trong vai, phuDau 'maiUot'; người đội mũ chỉ có giọt nước): lấy đúng chỗ khuôn mặt theo vai và tư thế
export type NguoiUot = {vai: string; x: number; y: number; s?: number; tu?: TuThe};
const GiotNguoi: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => { const f = useCurrentFrame(); return <g>{[[-96, -10, 0], [92, 6, 17], [-70, 60, 33], [104, 70, 48]].map(([dx, dy, l], i) => { const t = ((f + l) % 62) / 62; return <path key={i} d="M 0 -13 Q 9 2 0 8 Q -9 2 0 -13 Z" transform={`translate(${x + dx * s} ${y + dy * s + 230 * t * t}) scale(${1.1 * s})`} fill="#cfe6ee" stroke="#5f8796" strokeWidth={2.5} opacity={t < 0.08 ? t * 12 : 1 - t * t} />; })}</g>; };
export const uotNguoi = (ds: NguoiUot[], tu = 0): Them => lopMay(() => {
  const f = useCurrentFrame();
  return <Svg mo={interpolate(f, [tu, tu + 8], [tu ? 0 : 1, 1], clamp)}>{ds.map(({vai, x, y, s = 1.2, tu: t = 'dung'}) => <GiotNguoi key={x} x={x} y={y + tinhHinh(DOAN[vai], t).face * s} s={s} />)}</Svg>;
});
// Dòng nước mắt hoặc nước chảy trên mặt: tâm mặt (x, y)
export const NuocMat: React.FC<{x: number; y: number; s?: number; tu?: number}> = ({x, y, s = 1, tu = 0}) => {
  const f = useCurrentFrame(), k = tienDo(f, tu, tu + 50);
  return <Svg><g transform={`translate(${x} ${y}) scale(${s})`}>{[-38, 38].map((a) => <path key={a} d={`M ${a} 16 q ${a * 0.14} 26 ${a * 0.05} 54 q ${-a * 0.1} 12 ${-a * 0.34} 26`} pathLength={100} strokeDasharray="100" strokeDashoffset={100 * (1 - k)} fill="none" stroke="#bfe2ee" strokeWidth={9} strokeLinecap="round" />)}</g></Svg>;
};
// Hơi nước mù khắp khung
export const SuongMu: React.FC<{mo?: number; so?: number}> = ({mo = 0.34, so = 14}) => {
  const f = useCurrentFrame();
  return <Svg mo={mo}>{Array.from({length: so}, (_, i) => <ellipse key={i} cx={((random(`sm-${i}`) * 2300 + f * (0.8 + random(`sv-${i}`)) * (i % 2 ? 1 : -1) + 4600) % 2300) - 190} cy={330 + random(`sy-${i}`) * 760} rx={300 + random(`sr-${i}`) * 220} ry={70 + random(`st-${i}`) * 70} fill="#dfe8e6" opacity={0.5} style={{filter: 'blur(26px)'}} />)}</Svg>;
};
// Mảng vôi, bụi rơi lúc quán sụp
export const VoiRoi: React.FC<{so?: number}> = ({so = 18}) => {
  const f = useCurrentFrame();
  return <Svg>{Array.from({length: so}, (_, i) => { const T = 46 + random(`vt-${i}`) * 40, t = ((f + random(`vo-${i}`) * T) % T) / T, r = 14 + random(`vr-${i}`) * 34; return <path key={i} transform={`translate(${random(`vx-${i}`) * 1960 - 20} ${-60 + 1150 * roi(t)}) rotate(${t * 300 * (i % 2 ? 1 : -1)})`} d={`M ${-r} 0 L ${-r * 0.3} ${-r * 0.7} L ${r} ${-r * 0.3} L ${r * 0.6} ${r * 0.6} L ${-r * 0.5} ${r * 0.5} Z`} fill={i % 3 ? '#e3bd5c' : '#cfc6b0'} stroke={V} strokeWidth={4} />; })}</Svg>;
};

// Thẻ luật: chữ lớn giữa khung, đúng nguyên văn câu kể
export const theLuat = (dong: string[], tu: Tg, den: Tg, o: {y?: number; co?: number} = {}): Them => ({
  loai: 'C', lop: 'man', C: ({at}) => {
    const f = useCurrentFrame(), a = at(tu), b = at(den), k = tienDo(f, a, a + 10) * (1 - tienDo(f, b - 8, b));
    if (k <= 0) return null;
    return (
      <div style={{position: 'absolute', left: 0, right: 0, top: o.y ?? 690, textAlign: 'center', opacity: k, transform: `scale(${0.94 + 0.06 * k})`}}>
        <div style={{display: 'inline-block', padding: '26px 62px 32px', background: 'rgba(12,10,14,0.86)', borderTop: '7px solid #c23b30', borderBottom: '7px solid #c23b30', fontFamily: CHU, fontWeight: 700, fontSize: o.co ?? 74, lineHeight: 1.22, color: '#ffe9b0'}}>{dong.map((d) => <div key={d}>{d}</div>)}</div>
      </div>
    );
  },
});
export const LUAT1 = ['Ăn ở quán ấy, phải chừa lại', 'một miếng cuối trong bát.'], LUAT2 = ['Quán ăn đủ năm mạng thì quán đi.'];
// Bộ đếm hạn góc trên bên phải, đặt ngoài CanhNhip nên chạy suốt cảnh
export const DemHan: React.FC<{chu: string; gap?: boolean}> = ({chu, gap}) => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', right: 54, top: 46, display: 'flex', alignItems: 'center', gap: 18, padding: '12px 26px 12px 16px', background: 'rgba(12,10,14,0.78)', border: `4px solid ${gap ? '#e0443a' : '#c9a45c'}`, borderRadius: 14, opacity: interpolate(f, [4, 18], [0, 1], clamp)}}>
      <svg width={62} height={62} viewBox="-34 -34 68 68"><circle r={28} fill="#f3ead4" stroke="#c9a45c" strokeWidth={5} /><path d="M 0 0 V -19" stroke="#1b1414" strokeWidth={5} strokeLinecap="round" transform={`rotate(${f * 1.2})`} /><path d="M 0 0 V -12" stroke="#1b1414" strokeWidth={6} strokeLinecap="round" transform={`rotate(${f * 0.1 + 40})`} /></svg>
      <div style={{fontFamily: CHU, fontWeight: 700, color: gap ? '#ff9c8c' : '#ffe9b0', lineHeight: 1.05}}><div style={{fontSize: 24, opacity: 0.85}}>HẠN CỦA MẸ CÒN</div><div style={{fontSize: 46}}>{chu}</div></div>
    </div>
  );
};

// ================================================================ chương 5
// Sạp rau phủ bao tải ướt
export const SapPhu: React.FC = () => <g><SapRau /><P d="M -272 -128 Q -250 -196 -120 -190 Q 40 -214 180 -192 Q 268 -184 276 -124 L 284 -40 Q 200 -18 120 -36 Q 10 -14 -90 -36 Q -200 -16 -284 -42 Z" f="#b79a6a" n={6} /><path d="M -220 -150 L -232 -50 M -110 -170 L -120 -50 M 20 -180 L 14 -44 M 140 -174 L 148 -50 M 236 -150 L 246 -56 M -260 -100 H 270" stroke="#8a6f42" strokeWidth={5} fill="none" opacity={0.7} /><path d="M -180 -36 q -10 30 4 52 M 60 -26 q 10 30 -2 50 M 210 -30 q -8 26 2 44" stroke="#9cc3d1" strokeWidth={8} strokeLinecap="round" fill="none" /></g>;
// Kẹo dừa: viên kẹo gói giấy xoắn hai đầu, gốc giữa. chay: chảy ra dính giấy
export const KeoDua: React.FC<{chay?: boolean}> = ({chay}) => <g>{chay ? <path d="M -40 12 Q -54 40 -20 44 Q 6 56 34 42 Q 56 34 40 10 Z" fill="#e6c9a0" stroke={V} strokeWidth={3} /> : null}<P d="M -34 -8 L -68 -26 L -62 0 L -70 24 L -34 10 Z M 34 -8 L 68 -26 L 62 0 L 70 24 L 34 10 Z" f="#dff0dc" n={4} /><R x={-38} y={-20} w={76} h={40} f="#f6f3e4" r={9} n={4} /><path d="M -22 -18 V 18 M 22 -18 V 18" stroke="#4f9a5a" strokeWidth={8} /><ellipse cx={0} cy={0} rx={13} ry={12} fill="#8a5a34" stroke={V} strokeWidth={2.5} /><path d="M -6 -3 a 7 7 0 0 1 11 0" stroke="#fbfaf5" strokeWidth={4} fill="none" /></g>;
// Cận kẹo trong lòng bàn tay ngửa của Thư. dua: tay người lớn đưa tới đặt vào
export const CanKeo: React.FC<{chay?: boolean; dua?: boolean; nen?: string; toi?: boolean}> = ({chay, dua, nen = '#c9b892', toi}) => {
  const f = useCurrentFrame(), p = dua ? tienDo(f, 0, 20) : 1, r = dua ? tienDo(f, 26, 44) : 0;
  return (
    <>
      <Svg><rect width={1920} height={1080} fill={nen} /><circle cx={960} cy={560} r={720} fill="#fff" opacity={0.12} />
        <P d="M 690 1200 L 730 800 H 1190 L 1230 1200 Z" f={AO_THU} n={11} />
        <P d="M 700 820 Q 620 640 690 520 Q 720 470 790 500 Q 860 440 960 448 Q 1060 440 1130 500 Q 1200 470 1230 520 Q 1300 640 1220 820 Q 960 930 700 820 Z" f={DA_THU} n={11} /><path d="M 800 560 Q 960 520 1120 566 M 790 690 Q 930 760 1120 700" stroke="#d7a57c" strokeWidth={9} fill="none" strokeLinecap="round" /></Svg>
      <Svg><g transform={`translate(${960 + 260 * (1 - p)} ${640 - 420 * (1 - p)}) rotate(${-10 + 20 * (1 - p)}) scale(3.1)`}><KeoDua chay={chay} /></g></Svg>
      {dua && r < 1 ? <TayTronCan x={1130 + 260 * (1 - p) + 420 * r} y={500 - 420 * (1 - p) - 420 * r} s={0.82} xoay={34} da="#f5d5b8" mauTay="#5c6a3c" seed="vu-keo" /> : null}
      {toi ? <Svg><rect width={1920} height={1080} fill="#24404c" opacity={0.42} /></Svg> : null}
    </>
  );
};
// Quét bột tìm dấu tay: chổi lông quét quanh thành bát, rồi đèn pin soi; không hiện dấu nào
export const CanQuetBot: React.FC<{soi?: number}> = ({soi = 80}) => {
  const f = useCurrentFrame(), q = f < soi, a = Math.sin(f / 7), l = tienDo(f, soi, soi + 14);
  return (
    <>
      <Svg><NenGachQuan /><ellipse cx={920} cy={930} rx={300} ry={34} fill="rgba(60,40,20,0.35)" /><g transform="translate(920 930) scale(4)"><BatPho day={0} ry={44} /></g>
        {Array.from({length: 60}, (_, i) => { const t = interpolate(f, [i * 0.9, i * 0.9 + 10], [0, 1], clamp); return <circle key={i} cx={560 + random(`bx-${i}`) * 720} cy={620 + random(`by-${i}`) * 290} r={5 + random(`br-${i}`) * 9} fill="#4a4a52" opacity={0.3 * t} />; })}
        {l > 0 ? <g style={{mixBlendMode: 'screen'}}><path d={`M 1700 260 L 560 ${620 + 40 * Math.sin(f / 16)} L 900 ${1000 + 40 * Math.sin(f / 16)} Z`} fill="#fff3c8" opacity={0.5 * l} /><ellipse cx={820 + 60 * Math.sin(f / 16)} cy={760} rx={260} ry={190} fill="#fff6d8" opacity={0.45 * l} /></g> : null}
        {q ? <g transform={`translate(${920 + 260 * a} ${690 + 40 * Math.cos(f / 5)}) rotate(${-24 + 14 * a})`}><P d="M -14 -190 H 14 L 18 -60 H -18 Z" f="#8a5a34" n={7} /><R x={-26} y={-70} w={52} h={34} f="#c9cfd3" n={6} /><P d="M -28 -38 Q -74 40 -30 92 Q 0 116 30 92 Q 74 40 28 -38 Z" f="#efe6d2" n={7} /><path d="M -18 -20 Q -36 40 -14 88 M 6 -20 Q 8 40 4 96 M 22 -10 Q 34 40 22 84" stroke="#b9ab8c" strokeWidth={5} fill="none" /></g>
          : <g transform="translate(1690 240) rotate(62)"><R x={-34} y={-30} w={68} h={170} f="#2f3540" r={10} n={7} /><R x={-50} y={120} w={100} h={54} f="#4a5160" r={10} n={7} /><ellipse cx={0} cy={176} rx={46} ry={12} fill="#fff3c8" /></g>}
      </Svg>
      <TayTronCan x={q ? 900 + 260 * a : 1730} y={q ? 500 + 40 * Math.cos(f / 5) : 210} s={0.66} xoay={q ? 10 : 40} da="#f5d5b8" mauTay="#5c6a3c" seed="vu-choi" />
    </>
  );
};
// Sơ đồ nhà nhìn từ trên, vẽ tay bằng bút chì: nhà ống, con hẻm cụt, cái quán (nét đỏ) không có chỗ mà nằm
export const SoDoNha: React.FC<{hem?: number; quan?: number}> = ({hem = 20, quan = 70}) => {
  const f = useCurrentFrame(), a = tienDo(f, 0, 24), b = tienDo(f, hem, hem + 20), c = tienDo(f, quan, quan + 30);
  const T: React.FC<{x: number; y: number; co?: number; f?: string; children: React.ReactNode}> = ({x, y, co = 44, f: m = '#2b3a5a', children}) => <text x={x} y={y} textAnchor="middle" fontFamily={CHU} fontWeight={700} fontSize={co} fill={m}>{children}</text>;
  return (
    <Svg>
      <rect width={1920} height={1080} fill="#7e6a50" /><g transform="rotate(-1.5 960 540)"><R x={130} y={90} w={1660} h={900} f="#f4eedc" n={8} r={6} />{Array.from({length: 13}, (_, i) => <path key={i} d={`M 136 ${160 + i * 64} H 1784`} stroke="#c9d6df" strokeWidth={3} />)}
        <g opacity={a}><rect x={240} y={380} width={920} height={300} fill="#e7dcc0" stroke="#2b3a5a" strokeWidth={10} /><path d="M 640 380 V 680 M 900 380 V 680 M 1020 380 V 680 M 900 530 H 1160" stroke="#2b3a5a" strokeWidth={7} /><T x={440} y={545}>GIAN NGOÀI</T><T x={770} y={545}>BẾP</T><T x={1092} y={470} co={34}>KHO</T><T x={1092} y={620} co={34}>WC</T><T x={180} y={760} co={36}>NGÕ</T></g>
        <g opacity={b}><path d="M 1170 200 V 880 M 1250 200 V 880" stroke="#2b3a5a" strokeWidth={9} /><g transform="translate(1222 800) rotate(-90)"><T x={0} y={0} co={34}>HẺM CỤT</T></g><rect x={1260} y={200} width={420} height={680} fill="#d8cdb0" stroke="#2b3a5a" strokeWidth={9} /><T x={1470} y={810} co={36}>NHÀ KHÁC</T></g>
        <g opacity={c}><rect x={1020} y={392} width={640} height={130} fill="#d2201c" opacity={0.16} /><rect x={1020} y={392} width={640} height={130} fill="none" stroke="#d2201c" strokeWidth={10} strokeDasharray="26 16" strokeDashoffset={-f * 0.6} /><T x={1440} y={478} co={56} f="#d2201c">QUÁN PHỞ ?</T></g>
      </g>
    </Svg>
  );
};
// Cận nồi: múc nửa muôi nước dùng trong veo rót vào bát con
export const CanMuc: React.FC = () => {
  const f = useCurrentFrame(), p = tienDo(f, 6, 34), r = tienDo(f, 36, 46), x = 620 + 640 * p, y = 520 - 250 * Math.sin(p * Math.PI * 0.75) - 30 * p;
  return (
    <>
      <Svg><NenGachQuan />
        <P d="M 140 560 H 1000 L 960 1160 H 180 Z" f="#9aa3ab" n={9} /><ellipse cx={570} cy={560} rx={430} ry={104} fill="#c9d0d5" stroke={V} strokeWidth={9} /><ellipse cx={570} cy={566} rx={380} ry={82} fill="#d9a95e" />{Array.from({length: 12}, (_, i) => <ellipse key={i} cx={300 + random(`mo-${i}`) * 540} cy={520 + random(`mm-${i}`) * 90} rx={18 + (i % 3) * 9} ry={7 + (i % 3) * 3} fill="#f6d692" stroke="#fff3cf" strokeWidth={3} opacity={0.85} />)}
        <g transform="translate(1400 930) scale(2.2)"><BatPho day={0} /><ellipse cx={0} cy={-82} rx={76 * r} ry={18 * r} fill="#dba860" /></g>
        {r > 0 && f < 66 ? <path d={`M ${x + 20} ${y + 70} Q 1400 ${y + 120} 1400 730`} stroke="#e3b160" strokeWidth={24} strokeLinecap="round" fill="none" opacity={0.9} /> : null}
        <g transform={`translate(${x} ${y}) rotate(${26 * r})`}><path d="M 60 -10 L 260 -330" stroke={V} strokeWidth={34} strokeLinecap="round" /><path d="M 60 -10 L 260 -330" stroke="#c9d0d5" strokeWidth={20} strokeLinecap="round" /><P d="M -120 -20 Q -110 100 0 102 Q 110 100 120 -20 Z" f="#c9d0d5" n={8} /><ellipse cx={0} cy={-20} rx={120} ry={32} fill="#dba860" stroke={V} strokeWidth={8} /></g>
      </Svg>
      <HoiNuoc x={570} y={540} cao={520} day={0.4} s={1.6} />
      <TayTronCan x={x + 250} y={y - 300} s={0.72} xoay={-34} da="#f5d5b8" mauTay="#5c6a3c" tuDuoi seed="vu-muc" />
    </>
  );
};
// Cái bát con cạn đặt xuống quầy, trước ghế thứ tư (dat: khung chạm quầy). Nhìn từ phía khách, thấy mép ghế đỏ
export const CanBatCon: React.FC<{dat?: number; so?: string}> = ({dat = 8, so}) => {
  const f = useCurrentFrame(), p = interpolate(f, [dat - 8, dat], [0, 1], {...clamp, easing: roi}), k = f - dat, r = tienDo(f, dat + 14, dat + 30);
  return (
    <>
      <Svg><NenGachQuan /><ellipse cx={960} cy={820} rx={190 * p} ry={22 * p} fill="rgba(60,40,20,0.35)" /><g transform={`translate(960 ${820 - 520 * (1 - p)}) rotate(${k > 0 && k < 14 ? Math.sin(k * 1.5) * 2.5 * (1 - k / 14) : 0}) scale(2.2)`}><BatPho day={0} ry={38} /></g>
        {k > 0 && k < 16 ? <path d={`M 680 800 l -${30 + k * 3} -14 M 1240 800 l ${30 + k * 3} -14`} stroke="#8a5a34" strokeWidth={9} strokeLinecap="round" opacity={1 - k / 16} /> : null}
        <g transform="translate(960 1220) scale(5)"><GheTiHon /></g>{so ? <text x={960} y={1070} textAnchor="middle" fontFamily={CHU} fontWeight={700} fontSize={84} fill="#ffe9b0" stroke={V} strokeWidth={14} paintOrder="stroke">{so}</text> : null}
      </Svg>
      {r < 1 ? <TayTronCan x={1190 + 260 * r} y={720 - 520 * (1 - p) - 160 * r} s={0.72} xoay={-30} da="#f5d5b8" mauTay="#5c6a3c" tuDuoi seed="vu-dat" /> : null}
    </>
  );
};
// KHUNG NGÓN TAY LÊN MÔI (5.7 và 9.3, cùng một góc): anh Vũ nửa người, ngón trỏ đặt lên môi. lanh: bản trong quán sương, ướt sũng
export const NgonTayMoi: React.FC<{tu?: number; dai?: number; lanh?: boolean; nhay?: boolean}> = ({tu = 20, dai = 16, lanh, nhay}) => {
  const f = useCurrentFrame(), p = tienDo(f, tu, tu + dai), S = 2.9, mx = 960, yGoc = 620 - tinhHinh(DOAN['ld003-vu'], 'dung').face * S;
  const hx = 1330 + (1010 - 1330) * p, hy = 1240 + (905 - 1240) * p, da = lanh ? '#dfe3dc' : '#f5d5b8', ao = '#5c6a3c';
  return (
    <>
      <Svg><NenGachQuan lanh={lanh} /></Svg>
      <NguoiPhang x={mx} y={yGoc} s={S} vai={lanh ? {...DOAN['ld003-vu-uot'], da, maHong: false} : 'ld003-vu'} seed="vu-moi" bieu={lanh ? [[0, 'buon']] : [[0, 'vui']]} tayT={6} tayP={6} anTay={{P: 0}} noi={[]} />
      {lanh ? <><Svg><GiotNguoi x={mx} y={620} s={S} /></Svg></> : null}
      {nhay && f > tu + dai + 8 && f < tu + dai + 20 ? <Svg><ellipse cx={mx + 104} cy={612} rx={62} ry={40} fill={da} /><path d={`M ${mx + 58} 616 Q ${mx + 104} 582 ${mx + 150} 616`} stroke={V} strokeWidth={14} fill="none" strokeLinecap="round" /></Svg> : null}
      <Svg>
        <path d={`M 1210 1010 L 1400 1200 L ${hx + 40} ${hy + 60}`} stroke={V} strokeWidth={130} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={`M 1210 1010 L 1400 1200 L ${hx + 40} ${hy + 60}`} stroke={ao} strokeWidth={108} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={`M ${hx + 190} ${hy + 180} L ${hx + 40} ${hy + 50}`} stroke={da} strokeWidth={92} strokeLinecap="round" />
        <rect x={hx - 72} y={hy - 176} width={54} height={190} rx={27} fill={da} stroke={V} strokeWidth={10} transform={`rotate(-8 ${hx} ${hy})`} />
        <circle cx={hx} cy={hy + 20} r={88} fill={da} stroke={V} strokeWidth={10} /><path d={`M ${hx - 30} ${hy - 34} q 34 -22 66 2 M ${hx - 44} ${hy + 6} q 40 -18 74 6`} stroke={V} strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.6} />
        {lanh ? [0, 1, 2].map((i) => { const t = ((f + i * 17) % 50) / 50; return <path key={i} transform={`translate(${hx - 60 + i * 56} ${hy + 60 + 260 * t * t}) scale(1.6)`} d="M 0 -13 Q 9 2 0 8 Q -9 2 0 -13 Z" fill="#cfe6ee" stroke="#5f8796" strokeWidth={2.5} opacity={1 - t} />; }) : null}
      </Svg>
    </>
  );
};
// Nhìn thẳng lên trần: trần vôi, vết ố, bóng đèn tắt. giot: khung giọt bắt đầu rơi về phía máy (undefined: không có giọt nào)
export const TranNha: React.FC<{dem?: boolean; giot?: boolean}> = ({dem = true, giot}) => {
  const f = useCurrentFrame(), t = (f % 34) / 34;
  return (
    <Svg>
      <rect width={1920} height={1080} fill={dem ? '#3c4658' : '#d5ccb4'} />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M ${i * 480} 0 V 1080`} stroke={dem ? '#2c3444' : '#b3a98c'} strokeWidth={7} />)}<path d="M 0 360 H 1920 M 0 760 H 1920" stroke={dem ? '#2c3444' : '#b3a98c'} strokeWidth={7} />
      <path d="M 820 420 Q 900 330 1040 370 Q 1190 350 1200 480 Q 1270 600 1130 660 Q 980 720 870 640 Q 740 560 820 420 Z" fill={dem ? '#343d4c' : '#b9a67c'} stroke={dem ? '#2a3240' : '#9c8a60'} strokeWidth={6} /><path d="M 880 450 Q 1010 400 1120 470 Q 1180 560 1080 610 Q 960 650 890 580 Q 830 520 880 450 Z" fill="none" stroke={dem ? '#2a3240' : '#9c8a60'} strokeWidth={5} />
      <g transform="translate(400 250)"><circle r={70} fill={dem ? '#4a5568' : '#efe6d2'} stroke={V} strokeWidth={7} /><circle r={34} fill={dem ? '#5c6879' : '#fff6dc'} stroke={V} strokeWidth={5} /></g>
      {giot ? <path transform={`translate(1010 ${520 + 40 * t}) scale(${0.6 + 5 * t * t})`} d="M 0 -20 Q 14 0 0 11 Q -14 0 0 -20 Z" fill="#bfdbe4" stroke="#5f8796" strokeWidth={3} opacity={t > 0.9 ? 0 : 1} /> : null}
    </Svg>
  );
};

// ================================================================ chương 6
// Hai mặt đồng hồ cạnh nhau: trái lúc đặt bát, phải đúng một ngày một đêm sau
const MatNho: React.FC<{x: number; gio: number; nhan: string; duoi: string; mo?: number; do?: boolean}> = ({x, gio, nhan, duoi, mo = 1, do: d}) => {
  const k = (g: number, l: number) => `M 0 0 L ${Math.sin((g * Math.PI) / 180) * l} ${-Math.cos((g * Math.PI) / 180) * l}`;
  return <g transform={`translate(${x} 520)`} opacity={mo}><circle r={286} fill="#7a4e2c" stroke={V} strokeWidth={9} /><circle r={250} fill="#f3ead4" stroke={V} strokeWidth={8} />{Array.from({length: 12}, (_, i) => <path key={i} d="M 0 -226 V -196" stroke={V} strokeWidth={12} transform={`rotate(${i * 30})`} />)}<path d={k((gio % 12) * 30, 128)} stroke={V} strokeWidth={24} strokeLinecap="round" /><path d={k((gio % 1) * 360, 190)} stroke={V} strokeWidth={14} strokeLinecap="round" /><circle r={17} fill="#c23b30" /><text y={-330} textAnchor="middle" fontFamily={CHU} fontWeight={700} fontSize={62} fill="#ffe9b0">{nhan}</text><text y={384} textAnchor="middle" fontFamily={CHU} fontWeight={700} fontSize={58} fill={d ? '#ff8f7c' : '#f1efe8'}>{duoi}</text></g>;
};
export const HaiDongHo: React.FC<{gio: number; ten: string; hoi?: boolean; tu?: number; trua?: string}> = ({gio, ten, hoi, tu = 40, trua = 'TRƯA'}) => {
  const f = useCurrentFrame(), p = tienDo(f, tu, tu + 12);
  return <Svg><rect width={1920} height={1080} fill="#232838" /><MatNho x={520} gio={gio} nhan={ten} duoi={`${gio} GIỜ ${trua} HÔM TRƯỚC`} /><path d="M 850 520 H 1060 M 1020 480 L 1066 520 L 1020 560" stroke="#ffe9b0" strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={p} /><MatNho x={1400} gio={gio} nhan="MỘT NGÀY MỘT ĐÊM" duoi={hoi ? `${gio} GIỜ ${trua} NAY ?` : `${gio} GIỜ ${trua} HÔM SAU`} mo={p} do /></Svg>;
};
// Tờ giấy niêm phong dán ngang hai mép cửa kho, ướt nhũn, bong một nửa, nước đọng thành giọt
export const GiayNiem: React.FC = () => {
  const f = useCurrentFrame(), l = Math.sin(f / 24) * 2;
  return (
    <Svg>
      <rect width={1920} height={1080} fill="#8a5a34" /><rect x={-20} y={0} width={1080} height={1080} fill={REU} stroke={V} strokeWidth={9} /><rect x={120} y={-40} width={760} height={1200} fill={REU_TOI} stroke={V} strokeWidth={6} /><circle cx={968} cy={880} r={52} fill="#b08a3e" stroke={V} strokeWidth={8} />
      <g transform="translate(1180 470)"><R x={-30} y={-150} w={400} h={300} f="#efe8d2" n={7} /><g transform={`rotate(${-13 + l})`}><P d="M -30 -150 L -560 -110 Q -640 -60 -600 20 Q -590 120 -520 170 Q -260 190 -30 150 Z" f="#e3dabd" n={7} /><path d="M -560 -110 Q -500 -20 -520 170 Q -600 120 -600 20 Q -640 -60 -560 -110 Z" fill="#c9bd98" stroke={V} strokeWidth={5} /><text x={-268} y={-10} textAnchor="middle" fontFamily={CHU} fontWeight={700} fontSize={76} fill="#b3332a" opacity={0.75}>NIÊM</text><path d="M -460 60 H -90 M -440 100 H -130" stroke="#6f7c96" strokeWidth={7} opacity={0.5} /></g><text x={150} y={-10} textAnchor="middle" fontFamily={CHU} fontWeight={700} fontSize={76} fill="#b3332a" opacity={0.8}>PHONG</text><circle cx={240} cy={90} r={48} fill="none" stroke="#b3332a" strokeWidth={9} opacity={0.7} /></g>
      {[0, 1, 2, 3, 4].map((i) => { const t = ((f + i * 23) % 92) / 92, x = 640 + i * 118, y0 = 718 - i * 24; return <path key={i} transform={`translate(${x} ${y0 + (t > 0.6 ? 420 * ((t - 0.6) / 0.4) ** 2 : 0)}) scale(${2.2 * Math.min(1, t * 2)})`} d="M 0 -13 Q 9 2 0 8 Q -9 2 0 -13 Z" fill="#cfe6ee" stroke="#5f8796" strokeWidth={2.5} />; })}
    </Svg>
  );
};
// Minh họa cắt giấy: khách ăn cạn thì cái bóng đứng sau đi, khách ngồi lại. doi: khung bắt đầu đổi chỗ
export const DoiCho: React.FC<{doi?: number; nam?: number; hien?: number}> = ({doi = 70, nam, hien = 0}) => {
  const f = useCurrentFrame(), p = tienDo(f, doi, doi + 40);
  const Nguoi: React.FC<{f: string}> = ({f: m}) => <g><P d="M -70 0 Q -84 -150 0 -160 Q 84 -150 70 0 Z" f={m} n={8} /><circle cx={0} cy={-224} r={66} fill={m} stroke={V} strokeWidth={8} /></g>;
  const Ghe = ({k}: {k: number}) => <g transform="scale(3.2)"><GheTiHon chan={k !== 4} /></g>;
  return (
    <Svg><rect width={1920} height={1080} fill="#e9dcbb" /><rect y={820} width={1920} height={260} fill="#c9b488" /><path d="M 0 820 H 1920" stroke={V} strokeWidth={7} />
      {nam === undefined ? (
        <g><g transform={`translate(${960 + 900 * p} ${800 - 40 * Math.abs(Math.sin(p * 12))}) scale(1.25)`} opacity={1 - 0.8 * p}><CaiBong seed="dc" mo={0.95} nuoc={p < 0.1} /></g><g transform="translate(960 880)"><Ghe k={0} /></g><g transform="translate(960 742)"><Nguoi f={p > 0.5 ? '#8b9794' : '#d98f5c'} />{p > 0.5 ? <path d="M -30 -226 a 10 12 0 1 0 1 0 M 30 -226 a 10 12 0 1 0 1 0" fill="#171a1c" stroke="#171a1c" strokeWidth={12} /> : null}</g><g transform="translate(700 900) scale(1.1)"><BatPho day={0} /></g></g>
      ) : Array.from({length: 5}, (_, i) => { const co = i < nam || (hien > 0 && f >= hien), x = 300 + i * 330; return <g key={i}><g transform={`translate(${x} 900)`}><Ghe k={i} /></g>{co ? <g transform={`translate(${x} 762)`}><Nguoi f={i < nam ? '#8b9794' : '#c23b30'} /></g> : <g transform={`translate(${x} 800)`}><text y={-120} textAnchor="middle" fontFamily={CHU} fontWeight={700} fontSize={150} fill="#c23b30" opacity={0.55 + 0.45 * Math.sin(f / 7)}>?</text></g>}</g>; })}
    </Svg>
  );
};
// Mặt sông đêm: cái mũ bảo hộ trôi đi
export const SongMu: React.FC = () => {
  const f = useCurrentFrame(), x = 620 + f * 3.2;
  return (
    <Svg><rect width={1920} height={1080} fill="#1c2638" /><path d="M -100 250 H 2020 V 300 H -100 Z" fill="#3c4456" stroke={V} strokeWidth={7} /><path d="M 300 300 V 560 M 1500 300 V 560" stroke="#3c4456" strokeWidth={90} /><circle cx={1360} cy={190} r={56} fill="#e8dfbb" opacity={0.8} />
      <rect y={470} width={1920} height={610} fill="#2a4152" />{Array.from({length: 9}, (_, i) => <path key={i} d={Array.from({length: 22}, (_, k) => `${k ? 'L' : 'M'} ${k * 100 - 60} ${500 + i * 64 + Math.sin(k * 0.9 + f / 10 + i) * 12}`).join(' ')} fill="none" stroke="#7d9fb3" strokeWidth={7 - i * 0.2} strokeDasharray={`${120 + i * 20} ${90 + i * 14}`} strokeDashoffset={-f * (4 + i)} opacity={0.55} />)}
      <g transform={`translate(${x} ${720 + Math.sin(f / 9) * 16}) rotate(${-16 + Math.sin(f / 12) * 9}) scale(1.5)`}><P d="M -110 20 Q -104 -92 0 -96 Q 104 -92 110 20 Z" f="#e0b03c" n={7} /><R x={-140} y={10} w={280} h={26} f="#c9972c" r={12} n={7} /><path d="M -26 -92 V 8 M 26 -92 V 8" stroke="#c9972c" strokeWidth={10} /></g><path d={`M ${x - 190} 776 Q ${x} 820 ${x + 190} 776 V 860 H ${x - 190} Z`} fill="#2a4152" opacity={0.85} /></Svg>
  );
};
// Sáu bát mì, mỗi ngày một bát; gục: bát thứ tư có giọt nước mắt
export const SauBatMi: React.FC<{buoc?: number}> = ({buoc = 16}) => {
  const f = useCurrentFrame();
  return <Svg><NenBan />{Array.from({length: 6}, (_, i) => { const p = tienDo(f, i * buoc, i * buoc + 8); return p > 0 ? <g key={i} transform={`translate(${390 + (i % 3) * 570} ${510 + Math.floor(i / 3) * 440}) scale(${1.9 * (0.8 + 0.2 * p)})`} opacity={p}><P d="M -100 -92 Q -92 -12 -38 -8 H 38 Q 92 -12 100 -92 Z" f="#c9d6da" /><ellipse cx={0} cy={-92} rx={100} ry={28} fill="#e0a94e" stroke={V} strokeWidth={4} />{[-1, 0, 1].map((k) => <path key={k} d={`M -74 ${-92 + k * 11} q 12 -10 24 0 t 24 0 t 24 0 t 24 0 t 24 0 t 24 0`} stroke="#f6e08a" strokeWidth={7} fill="none" strokeLinecap="round" />)}<text y={-34} textAnchor="middle" fontFamily={CHU} fontWeight={700} fontSize={42} fill="#b3332a">{i + 1}</text></g> : null; })}</Svg>;
};
// Chia đôi khung: trái là nhà ngày trước, phải là quán. anh: hai nửa nội dung vẽ trong ô 900 x 1000, gốc giữa ô
export const ChiaNha: React.FC<{trai: React.ReactNode; phai: React.ReactNode; tu?: number}> = ({trai, phai, tu = 24}) => {
  const f = useCurrentFrame(), p = tienDo(f, tu, tu + 12), id = useId().replace(/:/g, '');
  return (
    <Svg><rect width={1920} height={1080} fill="#14131b" />
      {[[40, trai, '#e9d3a6', 1], [980, phai, '#e3bd5c', p]].map(([x, n, m, o], i) => <g key={i} opacity={o as number}><clipPath id={`${id}-${i}`}><rect x={x as number} y={40} width={900} height={1000} rx={14} /></clipPath><g clipPath={`url(#${id}-${i})`}><rect x={x as number} y={40} width={900} height={1000} fill={m as string} /><circle cx={(x as number) + 450} cy={520} r={420} fill="#fff" opacity={0.18} /><g transform={`translate(${(x as number) + 450} 540)`}>{n as React.ReactNode}</g></g><rect x={x as number} y={40} width={900} height={1000} rx={14} fill="none" stroke={i ? '#ffc24a' : '#c99a5c'} strokeWidth={12} /><text x={(x as number) + 450} y={130} textAnchor="middle" fontFamily={CHU} fontWeight={700} fontSize={54} fill={i ? '#ffd978' : '#f6e6c4'} stroke={V} strokeWidth={14} paintOrder="stroke">{i ? 'TRONG QUÁN' : 'Ở NHÀ'}</text></g>)}
    </Svg>
  );
};
export const TayVetBong: React.FC<{ao: string}> = ({ao}) => <g transform="scale(2.5)"><P d="M -70 240 L -54 60 H 54 L 70 240 Z" f={ao} n={5} /><circle r={78} fill={DA_BO} stroke={V} strokeWidth={5} /><VetBong s={0.9} /></g>;
// Sợi chỉ đỏ chăng ngang cửa kho, treo chuông nhỏ. Gốc giữa cửa, ngang nắm cửa. rung: chuông lắc
export const ChiDo: React.FC<{rung?: boolean}> = ({rung}) => { const f = useCurrentFrame(), a = rung ? Math.sin(f / 2.4) * 22 : Math.sin(f / 26) * 3; return <g><path d="M -128 -8 Q 0 26 128 -8" stroke={V} strokeWidth={9} fill="none" /><path d="M -128 -8 Q 0 26 128 -8" stroke="#d2201c" strokeWidth={5} fill="none" /><g transform={`translate(0 10) rotate(${a})`}><P d="M 0 0 V 10 M -16 38 Q -16 10 0 10 Q 16 10 16 38 Z" f="#d0a03c" n={3.5} /><circle cx={0} cy={41} r={5} fill="#7a5520" stroke={V} strokeWidth={2} /></g></g>; };
// Cận nền gạch: sợi chỉ đỏ cuộn gọn, cái chuông đặt ngay ngắn bên cạnh
export const ChiDuoiDat: React.FC = () => <Svg><rect width={1920} height={1080} fill="#4d5566" />{Array.from({length: 4}, (_, j) => Array.from({length: 6}, (_, i) => ((i + j) % 2 ? <rect key={`${i}-${j}`} x={i * 360 - 60} y={j * 300 - 40} width={360} height={300} fill="#434a5a" /> : null)))}<path d="M 560 620 Q 620 500 760 540 Q 900 580 820 690 Q 720 770 610 710 Q 540 660 640 600 Q 760 560 790 640 Q 780 710 690 690 M 820 690 Q 900 720 1000 680" stroke={V} strokeWidth={22} fill="none" strokeLinecap="round" /><path d="M 560 620 Q 620 500 760 540 Q 900 580 820 690 Q 720 770 610 710 Q 540 660 640 600 Q 760 560 790 640 Q 780 710 690 690 M 820 690 Q 900 720 1000 680" stroke="#d2201c" strokeWidth={13} fill="none" strokeLinecap="round" /><ellipse cx={1180} cy={770} rx={170} ry={30} fill="rgba(0,0,0,0.35)" /><g transform="translate(1180 560) scale(5)"><P d="M -5 -14 a 8 8 0 1 1 10 0 M -30 34 Q -30 -12 0 -12 Q 30 -12 30 34 Z" f="#d0a03c" n={3.5} /><R x={-35} y={32} w={70} h={9} f="#b98a2e" r={4} n={3} /><path d="M -16 2 Q -20 14 -18 26" stroke="#f0d890" strokeWidth={5} strokeLinecap="round" fill="none" /></g></Svg>;
// Cái bát sạch trơn cầm trong tay, đồ cầm
export const BatCam: React.FC<{day?: number}> = ({day = 0}) => <g transform="translate(0 26) scale(0.62)"><BatPho day={day} ry={34} /></g>;

// ================================================================ chương 7: áo hoa, hình nhân
const hoa = (n: number, w: number, h: number, seed: string, r = 1) => Array.from({length: n}, (_, i) => { const x = (random(`${seed}x${i}`) - 0.5) * w, y = (random(`${seed}y${i}`) - 0.5) * h; return <g key={i} transform={`translate(${x} ${y}) scale(${r})`}>{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={0} cy={-6} rx={4} ry={6} fill={i % 3 ? '#b8747c' : '#8c86a8'} transform={`rotate(${a})`} opacity={0.75} />)}<circle r={3} fill="#e8cf8a" /></g>; });
export const VAI_HOA = '#d9bfae';
export const AoHoa: React.FC = () => { const id = useId().replace(/:/g, ''), d = 'M -40 -6 L -112 22 L -164 128 L -112 154 L -92 110 L -96 300 H 96 L 92 110 L 112 154 L 164 128 L 112 22 L 40 -6 Q 0 30 -40 -6 Z'; return <g><clipPath id={id}><path d={d} /></clipPath><P d={d} f={VAI_HOA} n={6} /><g clipPath={`url(#${id})`}><g transform="translate(0 150)">{hoa(34, 330, 330, 'ah', 1.6)}</g></g><path d="M 0 12 V 300" stroke={V} strokeWidth={4} />{[60, 120, 180, 240].map((y) => <circle key={y} cx={0} cy={y} r={6} fill="#fbfaf5" stroke={V} strokeWidth={2.5} />)}</g>; };
// Hình nhân vải hoa: gốc giữa đáy khi ngồi, cao 300. cham: chấm đỏ; mieng 0..1: đường rách có răng; uot: vải sẫm; phong: căng phồng; ngoeo: đầu ngoẹo (độ); ngam: miệng nhai (khung)
export const HinhNhan: React.FC<{cham?: boolean; mieng?: number; rang?: number; uot?: number; phong?: number; ngoeo?: number; nhai?: boolean; day?: boolean}> = ({cham, mieng = 0, rang = mieng, uot = 0, phong = 0, ngoeo = 12, nhai, day = true}) => {
  const f = useCurrentFrame(), id = useId().replace(/:/g, ''), b = 1 + 0.35 * phong, n = nhai ? Math.abs(Math.sin(f / 2.6)) : 0, mo = mieng * (0.7 + 0.5 * n);
  const tron = (a: string, c: string, t: number) => { const h = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)); const A = h(a), C = h(c); return `rgb(${A.map((v, i) => Math.round(v + (C[i] - v) * t)).join(',')})`; };
  const vai = tron(VAI_HOA, '#86665f', uot);
  const khau = (d: string) => <path d={d} stroke="#4a3430" strokeWidth={3.5} strokeDasharray="9 7" fill="none" strokeLinecap="round" />;
  const than = `M ${-58 * b} -10 Q ${-84 * b} -70 ${-50 * b} -140 Q 0 -158 ${50 * b} -140 Q ${84 * b} -70 ${58 * b} -10 Q 0 6 ${-58 * b} -10 Z`;
  return (
    <g>
      <P d={`M -30 -12 Q ${-66 * b} -26 ${-84 * b} 2 Q -84 22 -58 20 Q -30 18 -16 -2 Z M 30 -12 Q ${66 * b} -26 ${84 * b} 2 Q 84 22 58 20 Q 30 18 16 -2 Z`} f={vai} n={5} />
      <P d={`M ${-48 * b} -132 Q ${-110 * b} -104 ${-128 * b} -42 Q -128 -20 ${-108 * b} -24 Q ${-80 * b} -72 ${-44 * b} -92 Z`} f={vai} n={5} /><P d={`M ${48 * b} -132 Q ${92 * b} -122 ${98 * b} -84 Q 96 -66 ${78 * b} -72 Q ${66 * b} -90 ${44 * b} -94 Z`} f={vai} n={5} />
      <clipPath id={`${id}t`}><path d={than} /></clipPath><P d={than} f={vai} n={5} /><g clipPath={`url(#${id}t)`}><g transform="translate(0 -74)" opacity={1 - uot * 0.4}>{hoa(16, 170 * b, 150, 'ht', 1.2)}</g></g>{khau('M 4 -146 Q -6 -80 2 -2')}
      <g transform={`translate(3 -146) rotate(${ngoeo})`}>
        {day ? <path d="M -30 -2 q 15 9 30 1 t 30 2" stroke="#d2201c" strokeWidth={6} fill="none" strokeLinecap="round" /> : null}
        <clipPath id={`${id}d`}><ellipse cx={0} cy={-66} rx={64 * b} ry={62 * (1 + 0.2 * phong)} /></clipPath><ellipse cx={0} cy={-66} rx={64 * b} ry={62 * (1 + 0.2 * phong)} fill={vai} stroke={V} strokeWidth={5} /><g clipPath={`url(#${id}d)`}><g transform="translate(0 -84)" opacity={(1 - uot * 0.4) * 0.8}>{hoa(11, 150 * b, 110, 'hd', 1.1)}</g></g>{khau(`M ${-50 * b} -104 Q 0 -134 ${50 * b} -104`)}
        {cham && mieng < 0.05 ? <><circle cx={0} cy={-42} r={11} fill="#8f1a18" /><circle cx={4} cy={-38} r={15} fill="#8f1a18" opacity={0.3} /></> : null}
        {mieng > 0.02 ? (
          <g transform="translate(0 -44)"><path d={`M ${-56 * mieng * b} ${-8 * mieng} Q 0 ${-14 - 8 * mo} ${56 * mieng * b} ${-8 * mieng} Q ${30 * mieng} ${10 + 46 * mo} 0 ${8 + 48 * mo} Q ${-30 * mieng} ${10 + 46 * mo} ${-56 * mieng * b} ${-8 * mieng} Z`} fill="#3a0c10" stroke="#8f1a18" strokeWidth={6} strokeLinejoin="round" />
            {Array.from({length: 11}, (_, i) => { const k = Math.max(0, Math.min(1, rang * 11 - i * 0.7)), x = (-46 + i * 9.2) * mieng * b, yt = -12 - 5 * mo + Math.abs(i - 5) * 0.7; return k > 0 ? <g key={i}><path d={`M ${x - 5} ${yt} L ${x} ${yt + (14 + (i % 3) * 5) * k} L ${x + 5} ${yt} Z`} fill="#fbfaf2" stroke={V} strokeWidth={1.6} /><path d={`M ${x - 5} ${6 + 44 * mo - Math.abs(i - 5) * 6.5} L ${x} ${6 + 44 * mo - Math.abs(i - 5) * 6.5 - (13 + (i % 2) * 5) * k} L ${x + 5} ${6 + 44 * mo - Math.abs(i - 5) * 6.5} Z`} fill="#fbfaf2" stroke={V} strokeWidth={1.6} /></g> : null; })}</g>
        ) : null}
      </g>
    </g>
  );
};
export const HinhNhanCam: React.FC<{cham?: boolean}> = ({cham}) => <g transform="translate(0 64) scale(0.5)"><HinhNhan cham={cham} /></g>;
// Khâu tay trên vải hoa. dam: khung kim đâm, tay giật ra. tho: bàn tay mẹ (ướt, nhăn) đưa ra rồi rụt về
export const KhauVaiHoa: React.FC<{dam?: number; tho?: boolean}> = ({dam, tho}) => {
  const f = useCurrentFrame(), x = 560 + Math.min(700, f * 3.2 * (dam !== undefined && f > dam ? dam / f : 1)), g = dam === undefined ? 0 : tienDo(f, dam, dam + 5) * (1 - 0.5 * tienDo(f, dam + 20, dam + 40)), m = tho ? tienDo(f, 8, 38) - tienDo(f, 58, 84) : 0, l = Math.sin(f / 5) * 26 * (1 - Math.min(1, g * 2));
  return (
    <>
      <Svg><rect width={1920} height={1080} fill={VAI_HOA} /><g transform="translate(960 540)">{hoa(46, 1900, 1060, 'kv', 5)}</g><path d="M 0 600 Q 960 560 1920 600" stroke="#8f6f60" strokeWidth={9} fill="none" /><path d="M 0 618 Q 960 578 1920 618" stroke="#000" strokeWidth={14} opacity={0.12} fill="none" />
        {Array.from({length: 22}, (_, i) => 240 + i * 62).filter((a) => a < x - 20).map((a, i) => <path key={a} d={`M ${a} ${648 + (i % 3) * 9} l 34 ${(i % 2) * 14 - 8}`} stroke="#4a3430" strokeWidth={11} strokeLinecap="round" />)}
        <path d={`M ${x - 30} 650 Q ${x + 30} 560 ${x + 120} ${500 + l}`} stroke="#4a3430" strokeWidth={6} fill="none" /><g transform={`translate(${x + 120} ${500 + l}) rotate(34)`}><path d="M -84 0 H 74" stroke={V} strokeWidth={14} strokeLinecap="round" /><path d="M -84 0 H 74" stroke="#d6dbe0" strokeWidth={7} strokeLinecap="round" /></g>
        {g > 0 ? <path d={`M ${x + 60} 390 l -40 -50 M ${x + 120} 360 l 0 -66 M ${x + 180} 390 l 44 -46`} stroke="#c23b30" strokeWidth={12} strokeLinecap="round" opacity={g} /> : null}</Svg>
      <TayTronCan x={x + 220 + 120 * g} y={460 + l - 190 * g} s={0.66} xoay={-40} da={DA_THU} mauTay={AO_THU} tuDuoi seed="thu-khau" /><TayTronCan x={300} y={850 + 60 * g} s={0.7} xoay={30} da={DA_THU} mauTay={AO_THU} tuDuoi seed="thu-giu" />
      {tho ? <TayTronCan x={1900 - 560 * m} y={240 + 150 * m} s={0.86} xoay={72} da="#dcc4b0" mauTay="#b9b3a6" seed="me-dua"><TayNhanNet /></TayTronCan> : null}
    </>
  );
};
// Nếp nhăn vì ngâm nước, vẽ trong hệ của TayTronCan (không dùng được vì nằm dưới bàn tay) nên để trống; dùng CanTayNhan cho khung cận
const TayNhanNet: React.FC = () => <g />;
// Cận hai bàn tay xòe của mẹ, đầu ngón nhăn lại. mot: chỉ một bàn (tay trái Thư ở 9.10), vet: mảng da sáng trên mu
export const CanTayNhan: React.FC<{mot?: boolean; da?: string; tay?: string; vet?: boolean; nen?: string; giot?: boolean}> = ({mot, da = '#e3d2c2', tay = '#b9b3a6', vet, nen = '#4d5566', giot = true}) => {
  const f = useCurrentFrame();
  const Ban: React.FC<{x: number; b: 1 | -1}> = ({x, b}) => (
    <g transform={`translate(${x} ${640 + Math.sin(f / 18 + b) * 6}) scale(${b * (mot ? 1.3 : 1)} ${mot ? 1.3 : 1}) rotate(6)`}>
      <P d="M -120 560 L -104 170 H 104 L 120 560 Z" f={tay} n={10} />
      {[[-96, -150, -14, 190], [-34, -212, -4, 230], [34, -206, 5, 226], [94, -150, 14, 190]].map(([cx, cy, g, h]) => <g key={cx} transform={`translate(${cx} ${cy}) rotate(${g})`}><rect x={-34} y={-10} width={68} height={h} rx={34} fill={da} stroke={V} strokeWidth={10} /><path d="M -18 22 q 8 -9 18 0 t 18 0 M -20 40 q 9 -9 20 0 t 18 0 M -18 58 q 8 -8 18 0 t 16 0 M -14 8 q 12 -8 26 0" stroke="#a08e80" strokeWidth={5} fill="none" strokeLinecap="round" /></g>)}
      <g transform="translate(140 60) rotate(48)"><rect x={-36} y={-150} width={72} height={190} rx={36} fill={da} stroke={V} strokeWidth={10} /><path d="M -18 -118 q 9 -9 18 0 t 18 0 M -18 -98 q 9 -9 18 0 t 18 0" stroke="#a08e80" strokeWidth={5} fill="none" /></g>
      <path d="M -128 20 Q -134 190 0 196 Q 134 190 130 20 Q 60 -20 0 -16 Q -60 -20 -128 20 Z" fill={da} stroke={V} strokeWidth={10} /><path d="M -110 18 Q 0 -10 112 18 L 104 60 H -104 Z" fill={da} />
      {vet ? <g transform="translate(-4 86)"><path d="M -74 -48 Q -36 -94 22 -74 Q 80 -60 64 -10 Q 72 36 14 40 Q -40 58 -70 16 Q -98 -14 -74 -48 Z" fill="#fff3e2" stroke="#cfa98c" strokeWidth={6} /><path d="M -46 -32 Q -12 -48 16 -36 M -36 4 Q 0 -10 36 2" fill="none" stroke="#dcbfa4" strokeWidth={6} strokeLinecap="round" /></g> : <path d="M -80 80 Q 0 120 84 70 M -60 130 Q 10 150 70 122" stroke="#b7a392" strokeWidth={6} fill="none" strokeLinecap="round" />}
      {giot ? [0, 1, 2].map((i) => { const t = ((f + i * 19) % 56) / 56; return <path key={i} transform={`translate(${-90 + i * 92} ${-160 + i * 10 + 620 * t * t}) scale(2)`} d="M 0 -13 Q 9 2 0 8 Q -9 2 0 -13 Z" fill="#cfe6ee" stroke="#5f8796" strokeWidth={2.5} opacity={1 - t} />; }) : null}
    </g>
  );
  return <Svg><rect width={1920} height={1080} fill={nen} /><circle cx={960} cy={560} r={700} fill="#fff" opacity={0.07} />{mot ? <Ban x={960} b={1} /> : <><Ban x={600} b={1} /><Ban x={1320} b={-1} /></>}</Svg>;
};
// Cận bát úp ngược, lòng bàn tay Thư hứng bên dưới: không rơi ra gì
export const DocBat: React.FC = () => { const f = useCurrentFrame(), p = tienDo(f, 4, 22), x = Math.sin(f / 3) * (f > 26 && f < 60 ? 12 : 0); return <><Svg><rect width={1920} height={1080} fill="#4d5566" /><circle cx={960} cy={420} r={640} fill="#ffe9b0" opacity={0.12} /><P d="M 700 1200 L 740 960 H 1180 L 1220 1200 Z" f={AO_THU} n={11} /><P d="M 690 960 Q 620 850 690 770 Q 960 720 1230 770 Q 1300 850 1230 960 Q 960 1030 690 960 Z" f={DA_THU} n={11} /><path d="M 790 850 Q 960 900 1130 850" stroke="#d7a57c" strokeWidth={9} fill="none" /><g transform={`translate(${960 + x} 360) rotate(${180 * p}) translate(0 130) scale(2.6)`}><BatPho day={0} ry={34} /></g></Svg><TayTronCan x={1250 + x} y={320} s={0.72} xoay={-64} da={DA_THU} mauTay={AO_THU} tuDuoi seed="thu-doc" /></>; };
// Cận bát sạch bong, bóng đèn soi trong lòng bát
export const BatSoi: React.FC = () => { const f = useCurrentFrame(); return <Svg><rect width={1920} height={1080} fill="#4d5566" /><ellipse cx={960} cy={560} rx={720} ry={470} fill="#fbfaf5" stroke={V} strokeWidth={12} /><ellipse cx={960} cy={560} rx={640} ry={404} fill="none" stroke="#4a7aa8" strokeWidth={12} /><ellipse cx={960} cy={590} rx={430} ry={260} fill="#e6e3d8" /><g opacity={0.8}><circle cx={1010 + Math.sin(f / 20) * 14} cy={570} r={92} fill="#ffe08a" /><circle cx={1010 + Math.sin(f / 20) * 14} cy={570} r={48} fill="#fff8dc" /><path d={`M ${1010 + Math.sin(f / 20) * 14} 478 V 380`} stroke="#8d8779" strokeWidth={10} /></g><path d="M 420 420 Q 560 250 800 190" stroke="#fff" strokeWidth={26} strokeLinecap="round" fill="none" /></Svg>; };
// Dấu chân ướt trên nền, đi từ phải sang trái tới gót người
export const DauChan: React.FC<{x0: number; x1: number; y: number; n?: number; buoc?: number}> = ({x0, x1, y, n = 8, buoc = 12}) => { const f = useCurrentFrame(); return <Svg>{Array.from({length: n}, (_, i) => { const o = tienDo(f, i * buoc, i * buoc + 5); return <g key={i} transform={`translate(${x0 + ((x1 - x0) * i) / (n - 1)} ${y + (i % 2) * 34}) rotate(${x1 > x0 ? 84 : -84}) scale(1.15 0.9)`} opacity={0.75 * o}><path d="M 0 30 Q -20 26 -15 0 Q -22 -24 -4 -32 Q 18 -32 17 -8 Q 18 22 0 30 Z" fill="#7fa6b2" stroke="#557a88" strokeWidth={3} />{[-12, -3, 6, 14].map((a) => <circle key={a} cx={a} cy={-41 + Math.abs(a) * 0.4} r={4.6} fill="#7fa6b2" stroke="#557a88" strokeWidth={2} />)}</g>; })}</Svg>; };
// Chậu nước giặt đặt đất
export const ChauGiat: React.FC = () => { const f = useCurrentFrame(); return <g><ellipse cx={0} cy={6} rx={170} ry={18} fill="rgba(0,0,0,0.3)" /><P d="M -160 -110 L -124 0 H 124 L 160 -110 Z" f="#c2554a" n={6} /><ellipse cx={0} cy={-110} rx={160} ry={34} fill="#a9cbd8" stroke={V} strokeWidth={6} /><ellipse cx={0} cy={-108} rx={40 + (f % 60) * 1.6} ry={8 + (f % 60) * 0.34} fill="none" stroke="#eef8fa" strokeWidth={4} opacity={1 - (f % 60) / 60} /></g>; };
export const XoUp: React.FC<{mau?: string}> = ({mau = '#5f86a8'}) => <g><ellipse cx={0} cy={4} rx={84} ry={11} fill="rgba(0,0,0,0.3)" /><P d="M -50 -122 H 50 L 70 0 H -70 Z" f={mau} n={5} /><ellipse cx={0} cy={-122} rx={50} ry={11} fill={mau} stroke={V} strokeWidth={5} /></g>;
// Khóa van nước: tay anh Khải vặn chặt
export const KhoaVan: React.FC = () => { const f = useCurrentFrame(), g = Math.min(1, f / 50) * 200; return <><Svg><rect width={1920} height={1080} fill="#b7ad92" /><path d="M -50 620 H 1970" stroke={V} strokeWidth={130} /><path d="M -50 620 H 1970" stroke="#8d9aa0" strokeWidth={108} /><path d="M -50 592 H 1970" stroke="#fff" strokeWidth={14} opacity={0.35} /><R x={790} y={520} w={340} h={200} f="#b08a3e" n={10} r={16} /><R x={930} y={330} w={60} h={200} f="#b08a3e" n={9} /><g transform={`translate(960 320) scale(1 0.5) rotate(${g})`}>{[0, 45, 90, 135].map((a) => <path key={a} d="M -190 0 H 190" stroke={V} strokeWidth={50} transform={`rotate(${a})`} strokeLinecap="round" />)}{[0, 45, 90, 135].map((a) => <path key={a} d="M -190 0 H 190" stroke="#c23b30" strokeWidth={32} transform={`rotate(${a})`} strokeLinecap="round" />)}<circle r={196} fill="none" stroke={V} strokeWidth={46} /><circle r={196} fill="none" stroke="#c23b30" strokeWidth={28} /></g></Svg><TayTronCan x={1120 + Math.sin(f / 8) * 60} y={290 + Math.cos(f / 8) * 24} s={0.95} xoay={-46} da={DA_THU} mauTay="#7d8f9c" seed="khai-van" /></>; };
// Nước mưa dâng sát bậc cửa: nhìn thấp ngang ngưỡng cửa
export const BacCua: React.FC<{cao?: number}> = ({cao = 660}) => { const f = useCurrentFrame(), y = interpolate(f, [0, 110], [860, cao], clamp); return <Svg><rect width={1920} height={1080} fill="#5c6a7c" /><rect y={330} width={1920} height={300} fill="#48566a" />{Array.from({length: 70}, (_, i) => <path key={i} d={`M ${random(`mx-${i}`) * 1960} ${((random(`my-${i}`) * 900 + f * 44) % 900) - 60} l -14 70`} stroke="#c3d2de" strokeWidth={5} strokeLinecap="round" opacity={0.6} />)}<path d={`${Array.from({length: 22}, (_, k) => `${k ? 'L' : 'M'} ${k * 100 - 60} ${y - 90 + Math.sin(k + f / 8) * 8}`).join(' ')} V 1100 H -60 Z`} fill="#8a9c9c" />{Array.from({length: 12}, (_, i) => { const t = ((f + i * 9) % 30) / 30; return <ellipse key={i} cx={random(`bx-${i}`) * 1900} cy={y - 60 + random(`by-${i}`) * 60} rx={60 * t} ry={14 * t} fill="none" stroke="#eaf2f2" strokeWidth={5} opacity={1 - t} />; })}<path d="M -60 760 H 1980 V 860 H -60 Z" fill="#b9ad98" stroke={V} strokeWidth={9} /><rect x={-60} y={856} width={2040} height={300} fill="#9a8a72" stroke={V} strokeWidth={8} /></Svg>; };
// Nhồi hình nhân: bụng còn hở, từng thứ bỏ vào: tóc ướt, cỏ khô, lá bùa, bông gòn
export const NhoiHinhNhan: React.FC<{buoc?: number}> = ({buoc = 26}) => {
  const f = useCurrentFrame(), k = Math.floor(f / buoc) % 4, t = (f % buoc) / buoc, y = 250 + 420 * roi(Math.min(1, t * 1.25));
  const vat = [<path key="t" d="M -70 -20 q 30 -40 66 0 t 70 -6 M -66 4 q 34 -36 66 2 t 66 -4 M -58 24 q 30 -30 60 2 t 58 -6" stroke="#1d1b24" strokeWidth={13} fill="none" strokeLinecap="round" />, <g key="c">{[-40, -24, -8, 8, 24, 40].map((a) => <path key={a} d={`M ${a} 40 Q ${a * 1.4} -10 ${a * 2.2} -66`} stroke="#b79a4a" strokeWidth={9} fill="none" strokeLinecap="round" />)}<R x={-46} y={16} w={92} h={16} f="#8a6a34" r={6} n={4} /></g>, <g key="b" transform="rotate(8)"><R x={-34} y={-58} w={68} h={112} f="#e6c34a" n={6} /><path d="M 0 -44 V 40 M -18 -28 H 18 M -20 -4 q 20 14 40 0 M -16 24 H 18" stroke="#c2201c" strokeWidth={7} fill="none" /></g>, <P key="g" d="M -70 10 Q -90 -30 -50 -44 Q -30 -76 10 -56 Q 54 -70 64 -30 Q 96 0 60 26 Q 30 50 -10 36 Q -56 46 -70 10 Z" f="#fbfaf4" n={6} />][k];
  return <><Svg><NenBan mau="#8a6a4c" /><g transform="translate(960 1090) scale(2.9)"><HinhNhan day={false} /><path d="M -14 -112 Q -40 -70 -10 -30 Q 4 -20 18 -32 Q 40 -70 16 -112 Z" fill="#fbfaf4" stroke={V} strokeWidth={4} /></g><g transform={`translate(960 ${y}) scale(1.7)`} opacity={t > 0.85 ? (1 - t) / 0.15 : 1}>{vat}</g></Svg><TayTronCan x={1150} y={Math.min(560, y - 70)} s={0.84} xoay={-32} da={DOAN['ld003-ong-nhan'].da} mauTay="#6e5138" tuDuoi seed="nhan-nhoi" /></>;
};
// Cắt một lọn tóc ướt
export const CatToc: React.FC = () => { const f = useCurrentFrame(), c = f % 34 < 17 ? 1 - (f % 17) / 17 : 0.1, roiT = tienDo(f, 34, 70); return <><Svg><rect width={1920} height={1080} fill="#4d5566" /><path d="M -50 -50 H 900 Q 820 260 860 560 Q 800 700 760 540 Q 700 760 640 560 Q 560 720 520 500 Q 420 640 380 420 Q 200 300 -50 320 Z" fill="#1d1b24" stroke={V} strokeWidth={9} /><path d="M 120 0 Q 320 160 420 380 M 380 0 Q 520 220 560 480 M 620 0 Q 700 240 690 520" stroke="#4c4a58" strokeWidth={12} fill="none" /><path transform={`translate(${60 * roiT} ${460 * roiT}) rotate(${20 * roiT} 820 640)`} d="M 780 540 Q 800 700 850 560 Q 870 680 830 760 Q 780 720 780 540 Z" fill="#1d1b24" stroke={V} strokeWidth={7} />{[[700, 640], [560, 600], [420, 520]].map(([x, y], i) => { const t = ((f + i * 17) % 50) / 50; return <path key={x} transform={`translate(${x} ${y + 420 * t * t}) scale(2.2)`} d="M 0 -13 Q 9 2 0 8 Q -9 2 0 -13 Z" fill="#cfe6ee" stroke="#5f8796" strokeWidth={2.5} opacity={1 - t} />; })}<g transform="translate(1040 560)">{[1, -1].map((b) => <g key={b} transform={`rotate(${b * 22 * c})`}><P d={`M 0 ${-10 * b} L -330 ${-4 * b} L 0 ${16 * b} Z`} f="#c9d0d5" n={7} /><path d={`M 0 0 L 170 ${b * 60}`} stroke={V} strokeWidth={30} /><circle cx={230} cy={b * 84} r={62} fill="none" stroke={V} strokeWidth={34} /><circle cx={230} cy={b * 84} r={62} fill="none" stroke="#8a5a34" strokeWidth={18} /></g>)}<circle r={16} fill="#555960" stroke={V} strokeWidth={5} /></g></Svg><TayTronCan x={1330} y={580} s={0.94} xoay={-70} da={DOAN['ld003-ong-nhan'].da} mauTay="#6e5138" tuDuoi seed="nhan-cat" /></>; };
// Ngón tay Thư ấn lên mặt vải, nhấc ra để lại một chấm đỏ. an: khung chạm; nhac: khung nhấc
export const AnTay: React.FC<{an?: number; nhac?: number}> = ({an = 40, nhac = 120}) => { const f = useCurrentFrame(), p = tienDo(f, 8, an) * (1 - tienDo(f, nhac, nhac + 24)), l = tienDo(f, an, nhac + 60); return <><Svg><rect width={1920} height={1080} fill="#8a6a4c" /><ellipse cx={960} cy={600} rx={760} ry={640} fill={VAI_HOA} stroke={V} strokeWidth={12} /><g transform="translate(960 460)">{hoa(22, 1240, 760, 'at', 5)}</g><path d="M 380 250 Q 960 -10 1540 250" stroke="#4a3430" strokeWidth={14} strokeDasharray="38 28" fill="none" />{l > 0 ? <><circle cx={960} cy={760} r={34 + 62 * l} fill="#8f1a18" opacity={0.35} /><circle cx={960} cy={760} r={26 + 34 * l} fill="#8f1a18" /></> : null}</Svg><Svg><g transform={`translate(${560 + 330 * p} ${330 + 330 * p}) rotate(-38)`}><rect x={-40} y={-10} width={80} height={210} rx={40} fill={DA_THU} stroke={V} strokeWidth={10} transform="translate(60 40) rotate(-12)" /></g></Svg><TayTronCan x={500 + 330 * p} y={260 + 330 * p} s={0.95} xoay={-44} da={DA_THU} mauTay={AO_THU} seed="thu-an" /><TayTronCan x={330 + 330 * p} y={190 + 330 * p} s={0.9} xoay={-60} da={DOAN['ld003-ong-nhan'].da} mauTay="#6e5138" seed="nhan-cam" /></>; };
// Nhìn cận hình nhân, dùng cho mọi bước. s phóng; y đáy
export const CanHinhNhan: React.FC<React.ComponentProps<typeof HinhNhan> & {s?: number; y?: number; nen?: 'ban' | 'quan' | 'toi'; truoc?: React.ReactNode}> = ({s = 2.9, y = 1010, nen = 'ban', truoc, ...p}) => <Svg>{nen === 'ban' ? <NenBan mau="#8a6a4c" /> : nen === 'toi' ? <><rect width={1920} height={1080} fill="#1c1a22" /><circle cx={960} cy={560} r={620} fill="#3a2f36" opacity={0.8} /></> : <NenGachQuan lanh />}<g transform={`translate(960 ${y}) scale(${s})`}><HinhNhan {...p} /></g>{truoc}</Svg>;

// ================================================================ chương 7.9 và 8: tủ quần áo khách, cửa, nước
// Tủ quần áo ở gian ngoài, gốc giữa đáy, rộng 420, cao 640. mo 0..1 hai cánh; khe: vệt sáng lọt ra; giat: cánh giật từng hồi; bat: khung cánh bật tung
export const TuKhach: React.FC<{mo?: number; khe?: boolean; giat?: boolean; bat?: number; sap?: number}> = ({mo = 0, khe, giat, bat, sap}) => {
  const f = useCurrentFrame(), id = useId().replace(/:/g, '');
  let m = mo;
  if (bat !== undefined) m = interpolate(f, [bat, bat + 5, bat + 9, bat + 14], [0.05, 1.1, 0.92, 1], clamp);
  if (sap !== undefined) m *= 1 - interpolate(f, [sap, sap + 5], [0, 1], clamp);
  if (giat) m = 0.16 * Math.max(0, Math.sin(f / 3)) * (f % 40 < 22 ? 1 : 0.2);
  const canh = (b: 1 | -1) => { const w = 196, x0 = b * 200, x1 = x0 - b * w * Math.cos(m * 2.1), d = 46 * Math.sin(Math.min(1.5, m * 2.1)); return <g key={b}><P d={`M ${x0} -600 L ${x1} ${-600 - d} L ${x1} ${-26 + d} L ${x0} -26 Z`} f="#8f5f38" n={6} /><P d={`M ${x0 + (x1 - x0) * 0.14} -566 L ${x0 + (x1 - x0) * 0.86} ${-566 - d * 0.7} L ${x0 + (x1 - x0) * 0.86} ${-330 + d * 0.1} L ${x0 + (x1 - x0) * 0.14} -330 Z M ${x0 + (x1 - x0) * 0.14} -290 L ${x0 + (x1 - x0) * 0.86} -290 L ${x0 + (x1 - x0) * 0.86} ${-60 + d * 0.7} L ${x0 + (x1 - x0) * 0.14} -60 Z`} f="#7a4e2c" n={4} /><circle cx={x0 + (x1 - x0) * 0.9} cy={-310} r={9} fill="#d0a03c" stroke={V} strokeWidth={3} /></g>; };
  return (
    <g>
      <ellipse cx={0} cy={4} rx={236} ry={16} fill="rgba(0,0,0,0.3)" /><R x={-226} y={-640} w={452} h={640} f="#7a4e2c" n={6} r={6} /><R x={-240} y={-660} w={480} h={34} f="#a06c40" n={6} r={6} />
      <clipPath id={id}><rect x={-200} y={-604} width={400} height={580} /></clipPath><rect x={-200} y={-604} width={400} height={580} fill="#e3bd5c" stroke={V} strokeWidth={5} />
      {m > 0.03 ? <g clipPath={`url(#${id})`}>{Array.from({length: 9}, (_, j) => <path key={j} d={`M -200 ${-590 + j * 44} H 200 ${[0, 1, 2, 3, 4].map((i) => `M ${-180 + i * 96 + (j % 2) * 48} ${-590 + j * 44} v 44`).join(' ')}`} stroke="#c79c3f" strokeWidth={3} fill="none" />)}<R x={-20} y={-560} w={170} h={64} f="#c23b30" r={5} /><text x={65} y={-514} textAnchor="middle" fontFamily={CHU} fontWeight={700} fontSize={42} fill="#ffe08a">PHỞ</text><rect x={-200} y={-200} width={400} height={180} fill="#9db39a" /><R x={-210} y={-236} w={420} h={110} f="#8f5a36" n={4} /><R x={-214} y={-250} w={428} h={18} f="#efe3c8" n={4} /><g transform="translate(146 -248) scale(0.42)"><BatPho /></g>{[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${-152 + i * 76} -44) scale(1.35)`}><GheTiHon chan={i !== 4} /></g>)}<circle cx={-90} cy={-540} r={26} fill="#ffc23a" stroke="#4a3420" strokeWidth={4} />{[0, 1, 2].map((i) => { const t = ((f + i * 20) % 60) / 60; return <ellipse key={i} cx={146 + Math.sin(f / 12 + i) * 8} cy={-300 - 130 * t} rx={18 + 24 * t} ry={14 + 18 * t} fill="#fff" opacity={0.5 * Math.sin(t * Math.PI)} />; })}</g> : null}
      {canh(-1)}{canh(1)}
      {khe ? <g style={{mixBlendMode: 'screen'}}><rect x={-6} y={-600} width={12} height={574} fill="#ffe08a" /><path d="M -200 -20 H 200 L 330 110 H -330 Z" fill="#ffc24a" opacity={0.5} /><rect x={-200} y={-32} width={400} height={12} fill="#ffe08a" /></g> : null}
    </g>
  );
};
// Mảng sáng vàng hắt ra khi cửa tủ, cửa bếp mở
export const kheSang = (x: number, y: number, w: number): Them => lopMay(() => <Svg><g transform={`translate(${x} ${y})`}><KheSang w={w} /></g></Svg>);
// Như trên nhưng gắn vào tường của dàn (sau lưng người, không trượt khỏi cửa khi máy phóng)
export const vatKhe = (x: number, y: number, w: number): VatLon => ({C: () => <KheSang w={w} />, x, y, tuong: true});
// Vòi nước rung bần bật rồi phun nước dùng đục nóng
export const VoiPhun: React.FC<{phun?: number}> = ({phun = 40}) => {
  const f = useCurrentFrame(), p = f >= phun, r = Math.sin(f * 1.9) * (p ? 5 : 9), b = interpolate(f, [phun, phun + 60], [0, 1], clamp);
  return (
    <>
      <Svg><rect width={1920} height={1080} fill="#4f5d66" />{Array.from({length: 6}, (_, j) => <path key={j} d={`M 0 ${j * 130} H 1920 ${Array.from({length: 15}, (_, i) => `M ${i * 138} ${j * 130} v 130`).join(' ')}`} stroke="#3c474f" strokeWidth={5} />)}
        <P d="M 200 780 H 1720 L 1640 1160 H 280 Z" f="#c9d0d5" n={9} /><ellipse cx={960} cy={780} rx={760} ry={90} fill="#aab3b9" stroke={V} strokeWidth={9} /><ellipse cx={960} cy={790} rx={700 * Math.max(0.15, b)} ry={74 * Math.max(0.15, b)} fill="#c9a05a" opacity={b > 0 ? 1 : 0} />
        {p ? <g><path d={`M 1010 400 Q ${1010 + r} 600 ${1000 + r * 2} 800`} stroke="#8a6430" strokeWidth={118} strokeLinecap="round" fill="none" /><path d={`M 1010 400 Q ${1010 + r} 600 ${1000 + r * 2} 800`} stroke="#d0a458" strokeWidth={98} strokeLinecap="round" fill="none" strokeDasharray="90 12" strokeDashoffset={-f * 34} />{Array.from({length: 16}, (_, i) => { const t = ((f + i * 5) % 22) / 22, v = (i % 2 ? 1 : -1) * (80 + random(`vp-${i}`) * 420); return <circle key={i} cx={1000 + v * t} cy={780 - 300 * t * (1 - t) * 2.4 - 30} r={10 + (i % 3) * 7} fill="#dcb066" stroke="#8a6430" strokeWidth={4} opacity={1 - t * 0.6} />; })}</g> : null}
        <g transform={`translate(${r} ${r * 0.6})`}><P d="M 700 190 H 1060 Q 1120 190 1120 270 V 400 H 900 V 330 H 700 Z" f="#b9c1c8" n={10} /><R x={840} y={90} w={70} h={104} f="#b9c1c8" n={9} /><R x={760} y={50} w={230} h={52} f="#c23b30" n={9} r={22} /></g>
        {b > 0.9 ? <path d={`M 300 830 q -20 120 ${Math.sin(f / 5) * 8} 260 M 620 860 q 10 120 -6 240 M 1500 840 q 20 120 4 260`} stroke="#d0a458" strokeWidth={40} fill="none" strokeLinecap="round" /> : null}</Svg>
      {p ? <HoiNuoc x={1000} y={760} cao={760} day={0.6} s={2.4} tu={phun} /> : null}
    </>
  );
};
// Vòng gạo muối rắc trên nền, tâm gốc. vo: khung nước cuốn mất một góc
export const VongGao: React.FC<{vo?: number}> = ({vo}) => { const f = useCurrentFrame(), k = vo === undefined ? 0 : tienDo(f, vo, vo + 40); return <g>{Array.from({length: 130}, (_, i) => { const a = (i / 130) * Math.PI * 2, r = 1 + (random(`vg-${i}`) - 0.5) * 0.09, hut = a > 0.1 && a < 1.5 ? k : 0; return <ellipse key={i} cx={Math.cos(a) * 330 * r + hut * (120 + 80 * random(`vh-${i}`))} cy={Math.sin(a) * 74 * r + hut * 40} rx={6.5} ry={4} fill={i % 3 ? '#fbfaf4' : '#e6dcc0'} stroke="#8d8577" strokeWidth={1.5} opacity={1 - hut} />; })}</g>; };
// Còng số tám khóa cổ tay mẹ vào thanh giường
export const CanCong: React.FC = () => { const f = useCurrentFrame(), p = tienDo(f, 14, 26), g = f > 60 ? Math.sin(f / 2.2) * 10 : 0; return <><Svg><rect width={1920} height={1080} fill="#58606a" /><rect y={620} width={1920} height={220} fill="#c9d2dc" stroke={V} strokeWidth={8} /><path d="M 1330 -40 V 1120" stroke={V} strokeWidth={92} /><path d="M 1330 -40 V 1120" stroke="#7c8894" strokeWidth={70} /><path d="M 1312 -40 V 1120" stroke="#fff" strokeWidth={12} opacity={0.3} /></Svg><TayTronCan x={760 + g} y={600} s={1.05} xoay={-96} da="#dcc4b0" mauTay="#b9b3a6" seed="me-cong" /><Svg><g transform={`translate(${g * 0.6} 0)`}><path d="M 830 560 Q 1010 760 1190 600" stroke={V} strokeWidth={30} fill="none" /><path d="M 830 560 Q 1010 760 1190 600" stroke="#c9d0d5" strokeWidth={17} fill="none" strokeDasharray="30 8" /></g><path d={`M 1230 ${590 - 60 * (1 - p)} a 104 78 0 1 1 198 10`} stroke={V} strokeWidth={42} fill="none" /><path d={`M 1230 ${590 - 60 * (1 - p)} a 104 78 0 1 1 198 10`} stroke="#c9d0d5" strokeWidth={26} fill="none" /><path d="M 1230 600 a 104 78 0 0 0 198 0" stroke={V} strokeWidth={42} fill="none" /><path d="M 1230 600 a 104 78 0 0 0 198 0" stroke="#c9d0d5" strokeWidth={26} fill="none" /><ellipse cx={690 + g} cy={590} rx={52} ry={142} fill="none" stroke={V} strokeWidth={42} /><ellipse cx={690 + g} cy={590} rx={52} ry={142} fill="none" stroke="#c9d0d5" strokeWidth={26} /></Svg><TayTronCan x={1570 + 200 * tienDo(f, 34, 54)} y={520 - 60 * (1 - p)} s={0.95} xoay={-84} da={DOAN['ld003-hien'].da} mauTay="#8a8f86" tuDuoi seed="hien-cong" /></>; };
// Cửa buồng khép: ánh sáng dưới khe có bóng hai bàn chân ướt đứng lại. den: khung hai bàn chân tới nơi
export const CuaBuong: React.FC<{den?: number}> = ({den = 60}) => { const f = useCurrentFrame(), p = tienDo(f, 0, den); return <Svg><rect width={1920} height={1080} fill="#3c4450" /><R x={380} y={-60} w={1160} h={900} f="#5c4630" n={10} /><R x={450} y={-60} w={1020} h={860} f="#7a5c3c" n={8} /><R x={540} y={60} w={840} h={300} f="#694e32" n={6} /><R x={540} y={430} w={840} h={290} f="#694e32" n={6} /><circle cx={1400} cy={400} r={34} fill="#b08a3e" stroke={V} strokeWidth={7} /><rect x={450} y={800} width={1020} height={36} fill="#b9d3dc" /><rect y={836} width={1920} height={260} fill="#4d4436" /><path d="M 450 836 H 1470 L 1640 1080 H 280 Z" fill="#b9d3dc" opacity={0.26} />{[-70, 70].map((b) => <g key={b} transform={`translate(${300 + 660 * p + b} 0)`}><ellipse cx={0} cy={822} rx={48} ry={17} fill="#c6cfc8" stroke={V} strokeWidth={6} /><path d="M -44 836 H 44 L 70 1080 H -86 Z" fill="#15171d" opacity={0.6} /></g>)}<path d={`M ${300 + 660 * p - 150} 846 Q ${300 + 660 * p} ${880 + 40 * tienDo(f, den, den + 80)} ${300 + 660 * p + 160} 846 Z`} fill="#8fb4bc" opacity={0.85} /></Svg>; };
// Ngăn kéo đựng cúc áo, mở ra thấy quán phở tí hon sáng đèn
export const NganKeo: React.FC = () => { const f = useCurrentFrame(), p = tienDo(f, 0, 16); return <Svg><rect width={1920} height={1080} fill="#5e4630" /><R x={220} y={90} w={1480} h={300} f="#7a5c3c" n={9} /><rect x={300} y={390} width={1320} height={560 * p} fill="#e3bd5c" stroke={V} strokeWidth={10} />{p > 0.6 ? <g><circle cx={960} cy={600} r={420} fill="#ffe08a" opacity={0.35} />{Array.from({length: 44}, (_, i) => <g key={i} transform={`translate(${340 + random(`cx-${i}`) * 1240} ${850 + random(`cy-${i}`) * 80})`}><circle r={26} fill={['#c23b30', '#fbfaf5', '#5f86a8', '#e0b03c', '#7a9a72'][i % 5]} stroke={V} strokeWidth={5} /><circle cx={-7} r={4} fill={V} /><circle cx={7} r={4} fill={V} /></g>)}<g transform="translate(960 880) scale(1.15)"><QuanPhoDoChoi nguoi={false} /></g></g> : null}<g transform={`translate(0 ${560 * p})`}><R x={260} y={350} w={1400} h={170} f="#8f6b44" n={10} /><R x={860} y={410} w={200} h={40} f="#d0a03c" n={8} r={18} /></g></Svg>; };
// Cửa mở ra sập lại: khung cận một cánh cửa, sau cửa là ánh vàng, quầy và cái bát. mau: màu cánh; nhip: số khung một lần đập
export const CuaDap: React.FC<{mau?: string; nhip?: number; lech?: number}> = ({mau = '#8f5f38', nhip = 22, lech = 0}) => { const f = useCurrentFrame(), t = ((f + lech) % nhip) / nhip, m = t < 0.6 ? Math.sin((t / 0.6) * 1.57) : t < 0.72 ? 1 - (t - 0.6) / 0.12 : 0, r = t >= 0.72 && t < 0.86 ? Math.sin(f * 2) * 8 : 0, w = 640 * (1 - 0.86 * m); return <Svg><g transform={`translate(${r} ${r * 0.5})`}><rect x={-40} y={-40} width={2000} height={1160} fill="#4d5566" /><R x={580} y={40} w={760} h={1100} f="#5e4630" n={10} /><rect x={640} y={100} width={640} height={1000} fill="#e3bd5c" /><g>{[0, 1, 2, 3, 4].map((j) => <path key={j} d={`M 640 ${150 + j * 90} H 1280`} stroke="#c79c3f" strokeWidth={6} />)}<rect x={640} y={640} width={640} height={30} fill="#efe3c8" stroke={V} strokeWidth={6} /><rect x={640} y={670} width={640} height={190} fill="#8f5a36" stroke={V} strokeWidth={6} /><g transform="translate(1060 640) scale(1.1)"><BatPho /></g>{[0, 1, 2].map((i) => <g key={i} transform={`translate(${740 + i * 190} 1060) scale(4)`}><GheTiHon /></g>)}</g><path d={`M 640 100 L ${640 + w} ${100 - 60 * m} V ${1100 + 60 * m} L 640 1100 Z`} fill={mau} stroke={V} strokeWidth={10} /><path d={`M ${640 + w * 0.14} 170 L ${640 + w * 0.86} ${170 - 40 * m} V 540 H ${640 + w * 0.14} Z M ${640 + w * 0.14} 620 H ${640 + w * 0.86} V 1060 H ${640 + w * 0.14} Z`} fill="#000" opacity={0.16} /><circle cx={640 + w * 0.9} cy={590} r={24} fill="#d0a03c" stroke={V} strokeWidth={6} />{m > 0.2 ? <ellipse cx={900} cy={560} rx={500} ry={400} fill="#fff3d0" opacity={0.28 * m} /> : null}{t >= 0.72 && t < 0.9 ? <path d="M 500 300 l -110 -60 M 500 560 l -140 0 M 500 820 l -110 60 M 1420 300 l 110 -60 M 1420 560 l 140 0 M 1420 820 l 110 60" stroke="#ffe9b0" strokeWidth={14} strokeLinecap="round" /> : null}</g></Svg>; };
// Chuông đồng nứt trong tay ông Nhẫn, nước ngập cổ chân phía dưới
export const ChuongNut: React.FC = () => { const f = useCurrentFrame(), a = Math.sin(f / 3) * 14; return <><Svg><rect width={1920} height={1080} fill="#4d5566" /><circle cx={960} cy={520} r={620} fill="#ffc24a" opacity={0.1} /><g transform={`translate(960 260) rotate(${a})`}><R x={-34} y={-60} w={68} h={170} f="#8a5a34" n={9} r={18} /><P d="M -210 520 Q -200 130 0 120 Q 200 130 210 520 Z" f="#c9972c" n={11} /><R x={-244} y={508} w={488} h={50} f="#a87c22" n={10} r={18} /><path d="M -110 220 Q -150 320 -146 440" stroke="#f0d890" strokeWidth={22} fill="none" strokeLinecap="round" /><path d="M 40 122 L 70 210 L 34 280 L 92 360 L 52 430 L 96 552" stroke={V} strokeWidth={15} fill="none" strokeLinejoin="round" /><circle cx={-a * 4} cy={590} r={40} fill="#7a5520" stroke={V} strokeWidth={8} /></g></Svg><TayTronCan x={960 - a * 1.2} y={250} s={1} xoay={a * 0.5} da={DOAN['ld003-ong-nhan'].da} mauTay="#6e5138" seed="nhan-chuong" /></>; };

// ================================================================ chương 9
// Quả cà chua chín trong tay bà bán rau
export const CaChua: React.FC = () => <g><circle cx={0} cy={4} r={30} fill="#d9402f" stroke={V} strokeWidth={4} /><path d="M -14 -12 Q -20 0 -16 12" stroke="#f3a08e" strokeWidth={6} fill="none" strokeLinecap="round" /><P d="M 0 -24 L -16 -32 L -5 -20 L -12 -10 L 0 -18 L 12 -10 L 5 -20 L 16 -32 Z" f="#4f9a4a" n={3} /></g>;
// Bát của ghế thứ năm: cận, bát vơi dần, hình nhân vục mặt. day: mốc lượng phở; liem: khung liếm sạch
export const HinhNhanAn: React.FC<{day: [number, number][]; mieng?: boolean; dung?: boolean; liem?: number}> = ({day, mieng, dung, liem}) => {
  const f = useCurrentFrame(), d = day.length > 1 ? interpolate(f, day.map((x) => x[0]), day.map((x) => x[1]), clamp) : day[0][1], con = mieng && (liem === undefined || f < liem), l = liem === undefined ? 0 : tienDo(f, liem - 12, liem) * (1 - 0.7 * tienDo(f, liem + 50, liem + 70));
  const nhai = !dung || l > 0.1, cui = dung ? 190 + 440 * l : 590 + 60 * Math.sin(f / 3);
  return <><Svg><NenGachQuan lanh /><g transform={`translate(960 ${1000 + cui * 0.5}) translate(0 -700) scale(3)`}><g transform="translate(0 150)"><HinhNhan mieng={1} ngoeo={dung ? -4 : Math.sin(f / 4) * 6} nhai={nhai && !dung} cham uot={0.12} /></g></g><rect x={-200} y={800} width={2320} height={500} fill="#b9c0b4" /><path d="M -200 800 H 2120" stroke={V} strokeWidth={8} /><ellipse cx={960} cy={1010} rx={330} ry={30} fill="rgba(40,40,30,0.35)" /><g transform={`translate(960 1010) rotate(${nhai ? Math.sin(f / 2) * 1.5 : 0}) scale(3.1)`}><BatPho day={Math.max(0, d)} mieng={con} ry={46} /></g>{nhai && !dung ? Array.from({length: 12}, (_, i) => { const t = ((f + i * 4) % 20) / 20, v = (i % 2 ? 1 : -1) * (120 + random(`hb-${i}`) * 420); return <circle key={i} cx={960 + v * t} cy={720 - 360 * t * (1 - t) + 160 * t} r={7 + (i % 3) * 5} fill={i % 4 ? '#d9a95e' : '#4f9a4a'} stroke={V} strokeWidth={3} opacity={1 - t} />; }) : null}</Svg></>;
};
// Răng mọc ra: cận khuôn mặt vải, đường rách dài dần rồi răng chen chúc
export const CanMieng: React.FC<{rach?: [number, number]; rang?: [number, number]; ngang?: [number, number]}> = ({rach = [0, 100], rang = [999, 1000], ngang}) => { const f = useCurrentFrame(), m = tienDo(f, rach[0], rach[1]), r = interpolate(f, rang, [0, 1], clamp), n = ngang ? tienDo(f, ngang[0], ngang[1]) : 0; return <Svg><rect width={1920} height={1080} fill="#2a3338" /><circle cx={960} cy={560} r={720} fill="#55645f" opacity={0.6} /><g transform={`translate(960 ${1980 - 60 * n}) scale(7.2)`}><HinhNhan cham mieng={Math.max(m, 0)} rang={r} ngoeo={8 - 8 * n} /></g></Svg>; };
// Hình nhân phồng lên từng nấc rồi nổ. nac: 3 khung bắt đầu phồng; no: khung nổ. Gốc giữa mặt ghế (dùng trong svg)
export const HinhNhanPhinh: React.FC<{nac?: number[]; no?: number; co?: [number, number]}> = ({nac = [], no, co = [0.62, 2.0]}) => { const f = useCurrentFrame(), k = nac.length ? nac.reduce((a, t) => a + tienDo(f, t, t + 14), 0) / nac.length : 1, s = co[0] + (co[1] - co[0]) * k, r = Math.sin(f * 1.4) * 1.6 * k; if (no !== undefined && f >= no) return null; return <g transform={`translate(${r} 0) scale(${s * (1 + 0.02 * Math.sin(f / 3))} ${s})`}><HinhNhan mieng={0.9} ngoeo={2} uot={0.22 + 0.3 * k} phong={0.2 + 0.8 * k} /></g>; };
// Nổ tung: bông gòn ướt, cỏ khô, vải vụn bắn ra khắp khung từ (x, y)
export const NoBong: React.FC<{x?: number; y?: number; tu?: number; dinh?: boolean}> = ({x = 960, y = 600, tu = 0, dinh}) => { const f = useCurrentFrame() - tu; if (f < 0) return null; const l = interpolate(f, [0, 7], [1, 0], clamp); return <Svg>{l > 0 ? <rect width={1920} height={1080} fill="#fff" opacity={l * 0.9} /> : null}{Array.from({length: 110}, (_, i) => { const a = random(`na-${i}`) * Math.PI * 2, v = 14 + random(`nv-${i}`) * 46, t = Math.min(f, dinh && i % 3 === 0 ? 16 : 999), px = x + Math.cos(a) * v * t * (1 - Math.min(0.5, t / 160)), py = y + Math.sin(a) * v * t * 0.8 + 0.16 * t * t, r = 12 + random(`nr-${i}`) * 34, k = i % 5; return <g key={i} transform={`translate(${px} ${py}) rotate(${t * 9 * (i % 2 ? 1 : -1) + i * 40})`}>{k < 3 ? <path d={`M ${-r} 4 Q ${-r * 1.1} ${-r * 0.7} ${-r * 0.2} ${-r * 0.7} Q ${r * 0.6} ${-r} ${r} ${-r * 0.1} Q ${r * 0.9} ${r * 0.7} ${r * 0.1} ${r * 0.6} Q ${-r * 0.7} ${r * 0.8} ${-r} 4 Z`} fill="#eeece2" stroke={V} strokeWidth={3.5} /> : k === 3 ? <path d={`M ${-r} 0 L ${r} 6`} stroke="#b79a4a" strokeWidth={7} strokeLinecap="round" /> : <path d={`M ${-r} ${-r * 0.5} L ${r * 0.6} ${-r * 0.8} L ${r} ${r * 0.5} L ${-r * 0.4} ${r * 0.7} Z`} fill={i % 2 ? '#a98478' : '#b8747c'} stroke={V} strokeWidth={3.5} />}</g>; })}</Svg>; };
// Cửa lùi xa: hành lang quán kéo dài hun hút, Thư chạy quay lưng, cánh cửa nhỏ dần. nuoc: y mặt nước
export const CuaLuiXa: React.FC<{tu?: number; dai?: number; nuoc?: number; me?: boolean}> = ({dai = 120, nuoc = 860, me}) => { const f = useCurrentFrame(), k = 1 - 0.62 * tienDo(f, 0, dai), w = 240 * k, h = 520 * k, cx = 960, cy = 470, x0 = cx - w, x1 = cx + w, y0 = cy - h * 0.62, y1 = cy + h * 0.4; return <><Svg><rect x={-40} y={-40} width={2000} height={1160} fill="#12100f" /><path d={`M -300 -300 L ${x0} ${y0} V ${y1} L -300 1300 Z`} fill="#8d7a44" stroke={V} strokeWidth={6} /><path d={`M 2220 -300 L ${x1} ${y0} V ${y1} L 2220 1300 Z`} fill="#7d6c3c" stroke={V} strokeWidth={6} /><path d={`M -300 -300 L ${x0} ${y0} H ${x1} L 2220 -300 Z`} fill="#4a412c" /><path d={`M -300 1300 L ${x0} ${y1} H ${x1} L 2220 1300 Z`} fill="#5d6d64" />{[0.12, 0.28, 0.46, 0.66, 0.86].map((t) => { const q = (t + (f / 130)) % 1, e = q * q; return <path key={t} d={`M ${x0 + (-300 - x0) * e} ${y0 + (-300 - y0) * e} V ${y1 + (1300 - y1) * e} H ${x1 + (2220 - x1) * e} V ${y0 + (-300 - y0) * e} Z`} fill="none" stroke="#2c2618" strokeWidth={4 + 10 * e} opacity={0.6} />; })}<rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill="#2b2a24" stroke={V} strokeWidth={6} /><rect x={cx - w * 0.34} y={y1 - h * 0.78} width={w * 0.68} height={h * 0.78} fill="#b9c7c4" stroke="#8a5a34" strokeWidth={16 * k + 4} /><circle cx={cx} cy={y1 - h * 0.4} r={h * 0.9} fill="#cfe3e2" opacity={0.12} /></Svg><NguoiPhang x={960} y={1120} s={1.35} vai="ld003-thu" lung seed="chay" tayT={[[0, 20], [8, 60], [16, 20], [24, 60], [32, 20], [40, 60], [48, 20], [400, 20]]} tayP={[[0, 60], [8, 20], [16, 60], [24, 20], [32, 60], [40, 20], [48, 60], [400, 60]]} />{me ? null : null}<NuocDang cao={nuoc} /><VoiRoi so={14} /></>; };
// Tay bố nắm tay trái Thư (nhìn từ sau lưng hai người): bàn tay to có mảng da sáng úp lên bàn tay nhỏ
export const TayNam: React.FC = () => { const f = useCurrentFrame(), p = tienDo(f, 0, 26); return <><Svg><rect width={1920} height={1080} fill="#46565c" /><circle cx={960} cy={520} r={640} fill="#ffc24a" opacity={0.12} /></Svg><TayTronCan x={1010} y={620} s={0.82} xoay={-120} da={DA_THU} mauTay={AO_THU} tuDuoi seed="thu-nam" /><TayTronCan x={840 - 420 * (1 - p)} y={570 - 120 * (1 - p)} s={1.22} xoay={-74} da={DA_BO} mauTay="#8fb0cf" seed="bo-nam" /><Svg><g transform={`translate(${840 - 420 * (1 - p)} ${570 - 120 * (1 - p)}) rotate(14)`}><VetBong s={1.35} /></g><g transform={`translate(${940 - 420 * (1 - p)} ${640 - 120 * (1 - p)})`}>{[-46, 0, 46].map((a) => <rect key={a} x={-20 + a * 0.5} y={-24 + a} width={118} height={48} rx={24} fill={DA_BO} stroke={V} strokeWidth={9} transform={`rotate(12 ${a} ${a})`} />)}</g></Svg></>; };
// Bàn tay bố lật qua lật lại, nước nhỏ từ đầu ngón
export const BoNhinTay: React.FC = () => <CanTayNhan mot da={DA_BO} tay="#8fb0cf" vet nen="#46565c" />;
// Lộ mặt bố: mũ và tóc mái che mắt nhấc lên, mờ đi (tu: khung bắt đầu). Đặt sau quầy như DauBep
export const BoLoMat: React.FC<{tu?: number; dai?: number; che?: React.ReactNode; noi?: [number, number][]; bieu?: [number, import('../../../hoat-hinh/phang/bieu-cam').BieuCam][]; tayP?: number | Moc; tayT?: number | Moc; cam?: React.ReactNode; x?: number; y?: number; s?: number; nhin?: number; nhinY?: number | Moc}> = ({tu, dai = 70, che, noi = [], bieu = [[0, 'thuong']], tayP = 46, tayT = 30, cam, x = 800, y = 812, s = 1.2, nhin = 0, nhinY = 0}) => { const f = useCurrentFrame(), k = tu === undefined ? 1 : tienDo(f, tu, tu + dai), v = DOAN['ld003-bo-bep']; return <div style={{position: 'absolute', inset: 0}}><NguoiPhang x={x} y={y} s={s} vai="ld003-bo-bep" seed="bep" bieu={bieu} noi={noi} tayT={tayT} tayP={tayP} cam={cam ? {P: cam} : undefined} nhin={[[0, nhin]]} nhinY={nhinY} /><svg width={1} height={1} style={{position: 'absolute', left: x, top: y + tinhHinh(v, 'dung').face * s, overflow: 'visible', opacity: 1 - tienDo(k, 0.6, 1)}}><g transform={`translate(0 ${-150 * k}) scale(${s})`}>{che}</g></svg></div>; };
export const MuoiCam: React.FC = () => <g><path d="M 0 30 V -96" stroke={V} strokeWidth={13} strokeLinecap="round" /><path d="M 0 30 V -96" stroke="#c9d0d5" strokeWidth={7} strokeLinecap="round" /><P d="M -34 -96 Q -32 -138 0 -140 Q 32 -138 34 -96 Q 0 -84 -34 -96 Z" f="#c9d0d5" n={4} /></g>;
// Úp muôi lên miệng nồi
export const UpMuoi: React.FC = () => { const f = useCurrentFrame(), p = tienDo(f, 10, 60), r = tienDo(f, 78, 100); return <><Svg><NenGachQuan lanh /><P d="M 380 640 H 1380 L 1330 1180 H 430 Z" f="#9aa3ab" n={10} /><ellipse cx={880} cy={640} rx={500} ry={112} fill="#c9d0d5" stroke={V} strokeWidth={10} /><ellipse cx={880} cy={648} rx={440} ry={88} fill="#9a8a6a" /><g transform={`translate(880 ${620 - 300 * (1 - p)}) rotate(${-150 * (1 - p)})`}><path d="M 130 -20 L 620 -150" stroke={V} strokeWidth={42} strokeLinecap="round" /><path d="M 130 -20 L 620 -150" stroke="#c9d0d5" strokeWidth={26} strokeLinecap="round" /><P d="M -200 30 Q -180 -150 0 -156 Q 180 -150 200 30 Q 0 70 -200 30 Z" f="#c9d0d5" n={10} /><path d="M -120 -30 Q -100 -96 -30 -114" stroke="#fff" strokeWidth={20} opacity={0.6} fill="none" strokeLinecap="round" /></g></Svg><TayTronCan x={1440 + 120 * r} y={p < 1 ? 330 - 0 * p + 150 * p : 480 - 260 * r} s={0.95} xoay={-60} da={DA_BO} mauTay="#8fb0cf" tuDuoi seed="bo-up" /><Svg><g transform={`translate(${1440 + 120 * r} ${p < 1 ? 330 + 150 * p : 480 - 260 * r})`}><VetBong s={1} /></g></Svg></>; };

// ================================================================ chương 10
// Mộ anh Vũ: bia đá ghi tên, bát hương, viên kẹo dừa đặt xuống (dat)
export const MoVu: React.FC<{dat?: number}> = ({dat}) => { const f = useCurrentFrame(), p = dat === undefined ? 1 : tienDo(f, dat, dat + 24), r = dat === undefined ? 1 : tienDo(f, dat + 30, dat + 50); return <><Svg><rect width={1920} height={1080} fill="#b9c8b0" /><rect y={640} width={1920} height={440} fill="#8fa27a" /><path d="M 0 640 H 1920" stroke={V} strokeWidth={5} opacity={0.5} />{Array.from({length: 26}, (_, i) => <path key={i} d={`M ${i * 78} 660 q -8 -34 -18 -46 M ${i * 78} 660 q 6 -36 16 -50`} stroke="#5f7a4e" strokeWidth={7} fill="none" strokeLinecap="round" />)}<P d="M 600 860 V 300 Q 600 150 960 140 Q 1320 150 1320 300 V 860 Z" f="#9aa0a4" n={10} /><P d="M 660 820 V 320 Q 660 210 960 200 Q 1260 210 1260 320 V 820 Z" f="#b3b9bc" n={6} /><text x={960} y={560} textAnchor="middle" fontFamily={CHU} fontWeight={700} fontSize={230} fill="#3a3f46">VŨ</text><path d="M 820 640 H 1100" stroke="#3a3f46" strokeWidth={9} /><P d="M 440 860 H 1480 L 1540 960 H 380 Z" f="#a8adb0" n={9} /><g transform="translate(720 930)"><P d="M -80 -90 Q -86 0 -40 4 H 40 Q 86 0 80 -90 Z" f="#b98a2e" n={7} />{[-26, 0, 26].map((a, i) => <g key={a}><path d={`M ${a} -90 L ${a * 1.5} -260`} stroke="#8f3a2c" strokeWidth={8} /><circle cx={a * 1.5} cy={-262} r={7} fill="#ff7a3c" /><path d={`M ${a * 1.5} -270 q ${14 * Math.sin(f / 14 + i)} -70 0 -130 q ${-16 * Math.sin(f / 14 + i)} -60 0 -120`} stroke="#eef0ec" strokeWidth={7} fill="none" opacity={0.6} /></g>)}</g><g transform={`translate(${1130} ${910 - 420 * (1 - p)}) rotate(-8) scale(1.7)`}><KeoDua /></g></Svg>{r < 1 ? <TayTronCan x={1250} y={830 - 420 * (1 - p) - 520 * r} s={0.72} xoay={-30} da={DA_THU} mauTay={AO_THU} tuDuoi seed="thu-keo" /> : null}</>; };
// Bốn bộ hồ sơ bìa giấy đóng dấu ĐỘT TỬ, lần lượt
export const BonHoSo: React.FC<{buoc?: number}> = ({buoc = 16}) => { const f = useCurrentFrame(); return <Svg><NenBan mau="#7e6a50" />{Array.from({length: 4}, (_, i) => { const p = tienDo(f, i * buoc, i * buoc + 8), d = interpolate(f, [60 + i * 10, 65 + i * 10], [0, 1], clamp); return p > 0 ? <g key={i} transform={`translate(${340 + i * 415} ${560 + 60 * (1 - p)}) rotate(${[-5, 3, -2, 5][i]})`} opacity={p}><R x={-180} y={-260} w={360} h={520} f="#c9a878" n={8} r={6} /><R x={-140} y={-210} w={280} h={120} f="#f3ead4" n={5} /><text y={-134} textAnchor="middle" fontFamily={CHU} fontWeight={700} fontSize={52} fill="#3a332e">HỒ SƠ {i + 1}</text><path d="M -180 60 H 180 M 0 60 q -40 -40 -50 0 q 10 30 50 0 q 40 -40 50 0 q -10 30 -50 0" stroke="#8a5a34" strokeWidth={8} fill="none" />{d > 0 ? <g transform={`rotate(-14) scale(${2 - d})`} opacity={d}><rect x={-150} y={110} width={300} height={96} fill="none" stroke="#c2201c" strokeWidth={11} rx={8} /><text y={182} textAnchor="middle" fontFamily={CHU} fontWeight={700} fontSize={66} fill="#c2201c">ĐỘT TỬ</text></g> : null}</g> : null; })}</Svg>; };
// Bàn thờ bố ở gian ngoài: gốc giữa đáy; khung ảnh có mặt bố vẽ bằng nhân vật (đặt qua lớp AnhBo)
export const BanThoBo: React.FC<{com?: boolean}> = ({com}) => { const f = useCurrentFrame(); return <g><R x={-210} y={-300} w={26} h={300} f="#5e3020" /><R x={184} y={-300} w={26} h={300} f="#5e3020" /><R x={-250} y={-330} w={500} h={40} f="#8a3f2a" n={5} /><path d="M -190 -290 Q 0 -230 190 -290" fill="#8a3f2a" stroke={V} strokeWidth={4} /><g transform="translate(-130 -330)"><P d="M -34 -40 Q -38 0 -18 2 H 18 Q 38 0 34 -40 Z" f="#b98a2e" />{[-10, 0, 10].map((a) => <path key={a} d={`M ${a} -40 L ${a * 1.5} -108`} stroke="#8f3a2c" strokeWidth={4} />)}<path d={`M 0 -112 q ${10 * Math.sin(f / 15)} -40 0 -80 q ${-10 * Math.sin(f / 15)} -30 0 -66`} stroke="#fff" strokeWidth={4} fill="none" opacity={0.6} /></g>{com ? <g transform="translate(140 -330) scale(0.5)"><P d="M -78 -60 Q -66 6 -30 8 H 30 Q 66 6 78 -60 Z" f="#fbfaf5" n={6} /><path d="M -70 -60 Q -40 -104 0 -100 Q 46 -104 70 -60 Z" fill="#fff" stroke={V} strokeWidth={6} /><path d="M -60 -120 L 90 -90 M -56 -106 L 92 -78" stroke="#8a5a34" strokeWidth={7} /></g> : <g transform="translate(140 -330)"><circle cx={-18} cy={-18} r={20} fill="#e0a03c" stroke={V} strokeWidth={4} /><circle cx={18} cy={-18} r={20} fill="#e0a03c" stroke={V} strokeWidth={4} /><circle cx={0} cy={-48} r={20} fill="#e0a03c" stroke={V} strokeWidth={4} /></g>}</g>; };
// Ảnh thờ bố: (x, y) giữa đáy khung; s cỡ. Khung 150 x 190
export const AnhBo: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => <div style={{position: 'absolute', left: x - 75 * s, top: y - 190 * s, width: 150 * s, height: 190 * s, background: '#cfd8dc', border: `${10 * s}px solid #3a2418`, boxSizing: 'border-box', overflow: 'hidden', boxShadow: `0 0 0 ${3 * s}px ${V}`}}><NguoiPhang x={65 * s} y={(88 - tinhHinh(DOAN['ld003-bo'], 'dung').face * 0.5) * s} s={0.5 * s} vai="ld003-bo" seed="anh" bieu={[[0, 'nheNhom']]} /></div>;
// Tờ lịch lật nhanh, năm tháng trôi
export const LichLat: React.FC<{chu?: string}> = ({chu = 'HƠN HAI MƯƠI NĂM'}) => { const f = useCurrentFrame(), n = Math.floor(f / 5), t = (f % 5) / 5; return <Svg><rect width={1920} height={1080} fill="#d9cfb4" /><g transform="translate(960 180)"><R x={-330} y={-30} w={660} h={760} f="#f7f0dc" n={9} /><R x={-330} y={-90} w={660} h={130} f="#b3332a" n={9} /><text y={420} textAnchor="middle" fontFamily={CHU} fontWeight={700} fontSize={360} fill="#3a332e">{(n * 7) % 30 + 1}</text><g transform={`translate(0 40) scale(1 ${1 - 1.7 * t}) skewX(${12 * t})`}><R x={-330} y={0} w={660} h={690} f="#efe6cc" n={8} /></g></g><text x={960} y={1030} textAnchor="middle" fontFamily={CHU} fontWeight={700} fontSize={74} fill="#8a3f2a" opacity={tienDo(f, 20, 34)}>{chu}</text></Svg>; };
// Rổ rau và cọng rau rơi (roi: khung)
export const RoRau: React.FC = () => <g><ellipse cx={0} cy={4} rx={130} ry={14} fill="rgba(0,0,0,0.3)" /><P d="M -120 -70 Q -104 0 -70 2 H 70 Q 104 0 120 -70 Z" f="#c9a45c" n={5} /><ellipse cx={0} cy={-70} rx={120} ry={26} fill="#a8823e" stroke={V} strokeWidth={5} />{Array.from({length: 15}, (_, i) => <path key={i} d={`M ${-84 + i * 12} -66 q ${(i % 3) * 10 - 10} -34 ${26 - (i % 4) * 16} -52`} stroke={i % 2 ? '#4f8a3f' : '#6da654'} strokeWidth={13} fill="none" strokeLinecap="round" />)}</g>;
export const CongRau: React.FC = () => <g><path d="M 0 -20 Q 4 30 -6 80" stroke={V} strokeWidth={13} strokeLinecap="round" fill="none" /><path d="M 0 -20 Q 4 30 -6 80" stroke="#6da654" strokeWidth={8} strokeLinecap="round" fill="none" /><P d="M 0 -18 Q -40 -30 -34 -66 Q -4 -62 0 -18 Z M 2 -10 Q 40 -24 38 -58 Q 8 -52 2 -10 Z" f="#4f8a3f" n={3.5} /></g>;
export const CanRauRoi: React.FC = () => { const f = useCurrentFrame(), p = interpolate(f, [8, 30], [0, 1], {...clamp, easing: roi}); return <><Svg><rect width={1920} height={1080} fill="#b9a78c" />{Array.from({length: 4}, (_, j) => Array.from({length: 6}, (_, i) => ((i + j) % 2 ? <rect key={`${i}-${j}`} x={i * 360 - 60} y={j * 300 - 40} width={360} height={300} fill="#a58f74" /> : null)))}<ellipse cx={960} cy={860} rx={60 + 110 * p} ry={16 + 14 * p} fill="rgba(0,0,0,0.25)" /><g transform={`translate(960 ${330 + 440 * p}) rotate(${80 * p}) scale(2.4)`}><CongRau /></g></Svg><TayTronCan x={990} y={240} s={0.82} xoay={0} da={DA_THU} mauTay="#efe0b4" seed="rau-roi" /></>; };
// Bát cơm chừa lại một miếng cuối (mẹ già)
export const BatComChua: React.FC = () => <><Svg><NenBan /><ellipse cx={960} cy={900} rx={380} ry={44} fill="rgba(0,0,0,0.3)" /><g transform="translate(960 900) scale(4.2)"><P d="M -100 -92 Q -92 -12 -38 -8 H 38 Q 92 -12 100 -92 Z" f="#fbfaf5" /><path d="M -90 -62 Q 0 -38 90 -62" fill="none" stroke="#c2554a" strokeWidth={5} /><ellipse cx={0} cy={-92} rx={100} ry={40} fill="#eceadf" stroke={V} strokeWidth={4} /><path d="M -34 -78 Q -28 -100 0 -98 Q 30 -100 34 -80 Q 16 -70 0 -72 Q -18 -68 -34 -78 Z" fill="#fff" stroke={V} strokeWidth={3} /></g><g transform="translate(1440 900) rotate(-8)"><path d="M -60 -420 L -20 60 M 0 -420 L 20 60" stroke={V} strokeWidth={26} strokeLinecap="round" /><path d="M -60 -420 L -20 60 M 0 -420 L 20 60" stroke="#b98148" strokeWidth={16} strokeLinecap="round" /></g></Svg></>;
// Khung góc bình: nền tối ấm, bát còn một miếng cuối, muôi úp trên nồi; chu: dòng chữ đang nói
export const GocBinh: React.FC<{chu: string[]; hoi?: boolean}> = ({chu, hoi}) => { const f = useCurrentFrame(), k = tienDo(f, 4, 20); return <><Svg><rect width={1920} height={1080} fill="#1d1a22" /><circle cx={560} cy={620} r={720} fill="#5a3a24" opacity={0.55} /><circle cx={560} cy={620} r={440} fill="#8a5a34" opacity={0.4} /><rect x={-60} y={850} width={2040} height={300} fill="#5e3d24" stroke={V} strokeWidth={8} /><path d="M -60 872 H 1980" stroke="#8a5a34" strokeWidth={8} /><g transform="translate(300 850)"><P d="M -170 -240 H 170 L 152 -6 Q 0 12 -152 -6 Z" f="#9aa3ab" n={7} /><ellipse cx={0} cy={-240} rx={172} ry={30} fill="#c9d0d5" stroke={V} strokeWidth={7} /><ellipse cx={0} cy={-236} rx={146} ry={20} fill="#6f5a3a" /><path d="M 60 -262 L 300 -330" stroke={V} strokeWidth={26} strokeLinecap="round" /><path d="M 60 -262 L 300 -330" stroke="#c9d0d5" strokeWidth={14} strokeLinecap="round" /><P d="M -92 -230 Q -84 -314 0 -318 Q 84 -314 92 -230 Q 0 -212 -92 -230 Z" f="#c9d0d5" n={6} /></g><g transform="translate(720 860) scale(1.9)"><BatPho day={0.03} mieng ry={44} /></g></Svg><HoiNuoc x={720} y={680} cao={360} day={0.22} s={0.8} /><div style={{position: 'absolute', left: 1010, top: 130, fontFamily: CHU, fontWeight: 700, color: '#ffc24a', fontSize: 58, letterSpacing: 4, borderBottom: '6px solid #c23b30', paddingBottom: 12}}>GÓC BÌNH</div><div style={{position: 'absolute', left: 1010, top: 270, width: 840, fontFamily: CHU, fontWeight: 700, color: '#f6ecd6', fontSize: 66, lineHeight: 1.28, opacity: k, transform: `translateY(${16 * (1 - k)}px)`}}>{chu.map((c) => <div key={c}>{c}</div>)}</div></>; };
