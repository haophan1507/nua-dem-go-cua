// Đồ và động tác riêng của chương 7 hm001: chợ đêm Đông Môn (ba cái sạp, đám đông), ghế nhựa, cổ áo, đồng xu, sổ nợ, lá bài son.
// Thời gian là khung hình tính từ đầu nhịp.
import React from 'react';
import {AbsoluteFill, Easing, interpolate, random, useCurrentFrame} from 'remotion';
import {chuTay} from '../../../hoat-hinh/GiayViet';
import {clamp, ease, theoMoc} from '../../../hoat-hinh/dong';
import type {AnhSang} from '../../../hoat-hinh/phang/anh-sang';
import {NguoiPhang, viTriTay} from '../../../hoat-hinh/phang/NguoiPhang';
import type {DanCanh, Them} from '../../../hoat-hinh/phang/nhip';
import {VIEN} from '../../../hoat-hinh/phang/toc';
import {DOAN, MA_VAI, NHOM_VAI} from '../../../hoat-hinh/phang/vai';
import {KHANG, QUY, TIEU} from './chung';
import {ChuT, Dat, Dep, NotNhac, Svg, lop, nay} from './do-ch01';
import {BongTay, LaBaiSon, LoaKeo} from './do-hm001';
import {LaBai} from './do-ch02';

const V = {stroke: VIEN, strokeWidth: 5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
export const BA_DAU = 'dv-ba-ban-hang-cho', TL = 'hm001-tu-lanh', VS = 'hm001-ve-si', GH2 = 'hm001-giao-hang-khac';
if (!DOAN[GH2]) { MA_VAI.push(GH2); NHOM_VAI[GH2] = 'hm001'; }
DOAN[GH2] = {...DOAN['hm001-quy-giao-hang'], ten: 'Cậu giao hàng khác (ba năm nữa)', da: '#eec4a0', toc: '#3a2a22', kieuToc: 'ngan'};

// ---------------------------------------------------------------- chợ
const AM: AnhSang = {nen: '#f3e6d2', mau: '#ffd58a', huong: [0, -1], manh: 0.6, khuat: 0.22, phan: 0.28}; // đèn chợ
export const LANH: AnhSang = {nen: '#d2dcee', mau: '#a9d0f5', huong: [-0.5, -1], khuat: 0.34, phan: 0.34}; // mặt "hắn"
const NGUOI_CHO = ['hm001-khach-1', 'hm001-di-2', 'dv-nong-dan-vo', 'hm001-khach-3', 'dv-shipper', 'hm001-di-3', 'dv-sinh-vien-nam', 'dv-be-trai', 'dv-ba-cu', 'hm001-khach-2'];
// người đi chợ qua lại phía sau; nhin: mọi người đứng lại nhìn về một chỗ
export const DamDong: React.FC<{n?: number; pha?: number; nhin?: number; sang?: number; bo?: [number, number]}> = ({n = 9, pha = 0, nhin, sang = 0.66, bo}) => {
  const f = useCurrentFrame() + pha * 37;
  return <div style={{position: 'absolute', inset: 0, filter: `brightness(${sang}) saturate(.8)`}}>{Array.from({length: n}, (_, i) => {
    const b = i % 2 ? 1 : -1, v = nhin === undefined ? 2.1 + random(`dv${i}`) * 1.4 : 0, L = 2240, x0 = (i * L) / n + 60 + pha * 53;
    const x = ((((x0 + b * v * f) % L) + L) % L) - 160;
    if (bo && x > bo[0] && x < bo[1]) return null;
    const q = nhin === undefined ? b * 0.8 : x < nhin ? 0.7 : -0.7;
    return <NguoiPhang key={i} x={v ? [[0, x], [1, x + b * v]] : x} y={852 + (i % 3) * 14} s={0.74} vai={NGUOI_CHO[i % NGUOI_CHO.length]} seed={`dd${i}`} quay={q} nhin={q} bieu={[[0, nhin === undefined ? (['thuong', 'vui', 'met', 'cuoiTuoi'] as const)[i % 4] : 'nghiNgo']]} tayT={v ? 20 + Math.sin(f / 6 + i) * 20 : 10} tayP={v ? 20 - Math.sin(f / 6 + i) * 20 : 10} anhSang={null} vienSang="rgba(0,0,0,0)" />;
  })}</div>;
};
const Sam: React.FC = () => <><AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(34,26,70,.62), rgba(60,34,74,.42) 60%, rgba(40,24,40,.5))'}} />
  <Svg>{Array.from({length: 15}, (_, i) => { const x = 60 + i * 130, y = 250 + Math.abs(Math.sin((i * Math.PI) / 7.5)) * 46 - (i % 2) * 6; return <g key={i}><circle cx={x} cy={y} r={54} fill="#ffcf6a" opacity={0.16} /><circle cx={x} cy={y} r={13} fill="#ffe9a8" {...V} strokeWidth={4} /></g>; })}<path d={`M -20 ${220} ${Array.from({length: 15}, (_, i) => `L ${60 + i * 130} ${236 + Math.abs(Math.sin((i * Math.PI) / 7.5)) * 46 - (i % 2) * 6}`).join(' ')} L 1940 220`} fill="none" stroke={VIEN} strokeWidth={4} /></Svg></>;
export const cho = (nguoi: DanCanh['nguoi'] = {}, vat?: DanCanh['vat'], dam: React.ComponentProps<typeof DamDong> | null = {}, sau?: React.ReactNode): DanCanh => ({
  nen: 'cho-dem', gio: 'chieu', y: 1010, s: 1.05, mayTinh: true, nguoi, vat, anhSang: AM, sau: <><Sam />{dam ? <DamDong {...dam} /> : null}{sau}</>,
});
// sạp chung: gốc giữa chân sạp, mặt quầy ở y -170, mái ở -560
const Sap: React.FC<{w: number; ten: string; mau: string; mau2?: string; mai?: boolean; children?: React.ReactNode}> = ({w, ten, mau, mau2 = '#fbf1dc', mai = true, children}) => {
  const n = Math.round(w / 62), b = w / n;
  return <g>
    {(mai ? [-w / 2 + 16, w / 2 - 28] : []).map((x) => <rect key={x} x={x} y={-540} width={14} height={540} fill="#b98a4e" {...V} strokeWidth={4} />)}
    <rect x={-w / 2} y={-158} width={w} height={158} fill="#a5683c" {...V} /><path d={`M ${-w / 2} -106 H ${w / 2} M ${-w / 2} -54 H ${w / 2}`} stroke={VIEN} strokeWidth={3} opacity={0.4} />
    <rect x={-w / 2 - 14} y={-176} width={w + 28} height={24} rx={5} fill="#d09a5c" {...V} />
    <g transform="translate(0 -176)">{children}</g>
    {Array.from({length: mai ? n : 0}, (_, i) => <path key={i} d={`M ${-w / 2 + 18 + i * (b - 36 / n)} -604 L ${-w / 2 + 18 + (i + 1) * (b - 36 / n)} -604 L ${-w / 2 - 22 + (i + 1) * (b + 44 / n)} -520 q ${-(b + 44 / n) / 2} 40 ${-(b + 44 / n)} 0 Z`} fill={i % 2 ? mau2 : mau} {...V} strokeWidth={4} />)}
    <g transform={`translate(0 ${mai ? -450 : -80})`}><rect x={-ten.length * 15 - 24} y={-32} width={ten.length * 30 + 48} height={62} rx={8} fill="#fffaf0" {...V} /><ChuT x={0} y={15} s={42} f={mau}>{ten}</ChuT></g>
  </g>;
};
const Trung: React.FC<{x: number; y: number}> = ({x, y}) => <ellipse cx={x} cy={y} rx={17} ry={21} fill="#f3d9b4" {...V} strokeWidth={4} />;
export const SapTrung: React.FC<{thieu?: number}> = ({thieu = 0}) => <Sap w={430} ten="TRỨNG GÀ" mau="#d08a1f">
  {[0, 1, 2].map((h) => <g key={h}>{Array.from({length: 9 - h}, (_, i) => (h === 2 && i >= 7 - thieu ? null : <Trung key={i} x={(i - (8 - h) / 2) * 42} y={-22 - h * 28} />))}</g>)}
</Sap>;
export const SapDep: React.FC<{mai?: boolean}> = ({mai}) => <Sap w={430} ten="DÉP NHỰA" mau="#2f7f9c" mai={mai}>
  {[-150, -30, 90].map((x, i) => <g key={x} transform={`translate(${x + 20} -4)`}><Dep /><g transform="translate(18 -30)"><Dep /></g>{i === 1 ? <g transform="translate(-6 -58)"><Dep /></g> : null}</g>)}
</Sap>;
const Mieng: React.FC<{x: number; y: number; r?: number}> = ({x, y, r = 0}) => <g transform={`translate(${x} ${y}) rotate(${r})`}><rect x={-20} y={-18} width={40} height={36} rx={6} fill="#a8692c" {...V} strokeWidth={4} /><path d="M -10 -8 H 8 M -8 4 H 10" stroke="#6b3d16" strokeWidth={4} strokeLinecap="round" /></g>;
const Khoi: React.FC<{x: number; y: number; s?: number; mau?: string}> = ({x, y, s = 1, mau = '#b9d36a'}) => { const f = useCurrentFrame(); return <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke={mau} strokeWidth={11} strokeLinecap="round">{[-34, 0, 34].map((d, i) => { const w = Math.sin(f / 7 + i) * 14; return <path key={d} opacity={0.45 + 0.3 * Math.sin(f / 9 + i * 2)} d={`M ${d} 0 q ${18 + w} -26 0 -52 t 0 -52`} />; })}</g>; };
export const SapDau: React.FC = () => <Sap w={460} ten="ĐẬU PHỤ THỐI" mau="#5c7a35">
  <path d="M -190 -34 H 10 L -20 0 H -160 Z" fill="#3a3a42" {...V} />{[-150, -104, -58, -14].map((x, i) => <Mieng key={x} x={x} y={-40} r={i * 7 - 10} />)}<Khoi x={-90} y={-70} />
  {[80, 170].map((x) => <g key={x}><ellipse cx={x} cy={-6} rx={46} ry={11} fill="#f4f1ea" {...V} strokeWidth={4} /><Mieng x={x - 14} y={-26} r={-6} /><Mieng x={x + 18} y={-24} r={9} /></g>)}
</Sap>;
export const DiaDau: React.FC = () => <g><ellipse cx={0} cy={0} rx={48} ry={13} fill="#f4f1ea" {...V} strokeWidth={4} /><Mieng x={-18} y={-20} r={-7} /><Mieng x={18} y={-19} r={8} /><Khoi x={0} y={-46} s={0.55} /></g>;
export const GheDo: React.FC = () => <g><path d="M -44 -92 L -56 0 M 44 -92 L 56 0" stroke={VIEN} strokeWidth={24} /><path d="M -44 -92 L -56 0 M 44 -92 L 56 0" stroke="#c2343a" strokeWidth={14} /><rect x={-62} y={-112} width={124} height={26} rx={9} fill="#e0464c" {...V} /></g>;
export const DT: React.FC = () => <g transform="translate(0 -24) scale(.9)"><rect x={-26} y={-48} width={52} height={96} rx={9} fill="#22252e" {...V} strokeWidth={4} /><rect x={-19} y={-38} width={38} height={72} rx={3} fill="#bfe6ff" /></g>;

// ---------------------------------------------------------------- mở chợ
// bốn khung truyện tranh hiện lần lượt theo lời kể: dầu sôi, dao băm, loa rao, trẻ khóc
export const BonTieng: React.FC<{moc: [number, number, number, number]}> = ({moc}) => {
  const f = useCurrentFrame(), chop = Math.abs(Math.sin(f / 3.2));
  const o = (i: number, nen: string, con: React.ReactNode) => { const k = interpolate(f, [moc[i], moc[i] + 7], [i % 2 ? 1080 : -1080, 0], {...clamp, easing: ease}); return <div key={i} style={{position: 'absolute', left: i * 480, top: 0, width: 480, height: 1080, overflow: 'hidden', background: nen, boxShadow: `inset 0 0 0 7px ${VIEN}`, transform: `translateY(${k}px)`}}>{con}</div>; };
  return <AbsoluteFill style={{background: '#2a1d3a'}}>
    {o(0, '#e8a33c', <Svg><g transform="translate(240 600)"><path d="M -190 -20 Q -170 150 0 150 Q 170 150 190 -20 Z" fill="#33333b" {...V} strokeWidth={7} /><ellipse cx={0} cy={-20} rx={190} ry={48} fill="#f5c94a" {...V} strokeWidth={7} />{Array.from({length: 9}, (_, i) => { const t = ((f + i * 5) % 18) / 18; return <circle key={i} cx={-150 + ((i * 71) % 300)} cy={-20 - t * 60} r={7 + (i % 3) * 5} fill="#fff1b0" {...V} strokeWidth={3} opacity={1 - t} />; })}{[-90, 0, 90].map((x, i) => <g key={x} transform={`scale(1.7)`}><Mieng x={x * 0.62} y={-16 - Math.abs(Math.sin(f / 5 + i)) * 14} r={Math.sin(f / 6 + i) * 14} /></g>)}</g><ChuT x={240} y={330} s={82} f="#fff" vien={VIEN}>XÈO XÈO</ChuT></Svg>)}
    {o(1, '#5fa05a', <Svg><g transform="translate(240 720)"><rect x={-190} y={0} width={380} height={56} rx={12} fill="#c98d50" {...V} strokeWidth={7} />{Array.from({length: 8}, (_, i) => <rect key={i} x={-140 + i * 34} y={-22 - (i % 2) * 8} width={26} height={24} rx={5} fill={i % 2 ? '#e8efc9' : '#f26a4a'} {...V} strokeWidth={4} />)}<g transform={`translate(20 ${-30 - chop * 190}) rotate(${-chop * 14})`}><rect x={-120} y={-150} width={210} height={150} rx={10} fill="#dfe6ee" {...V} strokeWidth={7} /><rect x={86} y={-140} width={130} height={38} rx={14} fill="#6b3f22" {...V} strokeWidth={7} /></g></g><ChuT x={240} y={330} s={82} f="#fff" vien={VIEN}>CỘP CỘP</ChuT></Svg>)}
    {o(2, '#c8424a', <Svg><g transform={`translate(220 640) rotate(${Math.sin(f / 3) * 3})`}><path d="M -110 -42 L 60 -150 V 150 L -110 42 Z" fill="#f4f1ea" {...V} strokeWidth={7} /><ellipse cx={62} cy={0} rx={34} ry={150} fill="#b9bdc8" {...V} strokeWidth={7} /><rect x={-150} y={-44} width={44} height={88} rx={10} fill="#3a3d4a" {...V} strokeWidth={7} /><path d="M -60 44 L -40 170 H -4 L -14 74" fill="#3a3d4a" {...V} strokeWidth={7} />{[0, 1, 2].map((i) => <path key={i} d={`M ${120 + i * 38} ${-70 - i * 26} Q ${160 + i * 46} 0 ${120 + i * 38} ${70 + i * 26}`} fill="none" stroke="#ffe27a" strokeWidth={14} strokeLinecap="round" opacity={(Math.floor(f / 4) + i) % 3 ? 1 : 0.25} />)}</g><ChuT x={240} y={330} s={70} f="#fff" vien={VIEN}>HẠ GIÁ ĐÂY!</ChuT></Svg>)}
    {o(3, '#4f79b8', <><NguoiPhang x={240} y={1330} s={2.1} vai="dv-be-gai-5-tuoi" seed="be" quay={0} bieu={[[0, 'khoc']]} noi={[[0, 400]]} tayT={120 + Math.sin(f / 4) * 20} tayP={120 - Math.sin(f / 4) * 20} anhSang={null} /><Svg><ChuT x={240} y={330} s={82} f="#fff" vien={VIEN}>OAAA!!!</ChuT></Svg></>)}
  </AbsoluteFill>;
};
// bức tường sau quán: Quý cưỡi trên tường kéo Khang, hai chân Khang quẫy
export const TreoTuong: React.FC = () => {
  const f = useCurrentFrame(), k = interpolate(f, [4, 22, 30, 46], [0, 0.45, 0.4, 1], {...clamp, easing: ease}), keo = Math.sin(f / 3) * 5;
  return <><NguoiPhang x={1180} y={640} s={1.05} vai={QUY} seed="quy" quay={-0.6} nhin={-0.8} nhinY={0.5} bieu={[[0, 'gian']]} tayT={70} tayP={30} cui={0.15 + Math.sin(f / 5) * 0.06} />
    <NguoiPhang x={900 + keo * (k < 0.9 ? 1 : 0)} y={940 - k * 330} s={1.05} vai={KHANG} seed="khang" quay={0.5} nhin={0.6} bieu={[[0, 'soLang'], [30, 'kinhHai']]} tayT={150} tayP={80} />
    <Svg><rect x={-20} y={610} width={1960} height={480} fill="#a86e4c" {...V} strokeWidth={7} />{Array.from({length: 6}, (_, h) => <path key={h} d={`M 0 ${690 + h * 70} H 1920 ${Array.from({length: 13}, (_, i) => `M ${i * 160 + (h % 2) * 80} ${690 + h * 70} v -70`).join(' ')}`} stroke="#7d4b31" strokeWidth={6} fill="none" />)}<rect x={-20} y={586} width={1960} height={34} rx={6} fill="#c98d63" {...V} strokeWidth={7} /></Svg></>;
};
// đèn rọi theo Khang, hai người cầm đèn lồng đi kèm
export const RuocDen: React.FC<{x: number; y: number}> = ({x, y}) => { const f = useCurrentFrame(), r = 430 + Math.sin(f / 7) * 14; return <AbsoluteFill style={{background: `radial-gradient(ellipse ${r}px ${r * 1.1}px at ${x}px ${y}px, rgba(255,250,220,.5) 0%, rgba(255,246,200,.18) 62%, rgba(14,10,34,.62) 100%)`}} />; };
export const DenLong: React.FC = () => { const f = useCurrentFrame(); return <g transform={`rotate(${Math.sin(f / 8) * 7})`}><path d="M 0 0 V 40" {...V} /><ellipse cx={0} cy={86} rx={42} ry={48} fill="#e2453c" {...V} /><path d="M -18 44 Q -34 86 -18 128 M 18 44 Q 34 86 18 128" fill="none" stroke="#ffcf6a" strokeWidth={5} /><path d="M 0 134 V 172" stroke="#ffcf6a" strokeWidth={9} /></g>; };
export const DauBay: React.FC<{x: number; y: number; tu?: number}> = ({x, y, tu = 0}) => { const f = useCurrentFrame() - tu; if (f < 0) return null; return <Svg>{Array.from({length: 12}, (_, i) => { const vx = (random(`bx${i}`) - 0.5) * 34, vy = -22 - random(`by${i}`) * 16; return <Mieng key={i} x={x + vx * f} y={Math.min(1030, y + vy * f + 0.95 * f * f)} r={f * (vx > 0 ? 9 : -9)} />; })}</Svg>; };
export const DauTrenDau: React.FC<{x: number; y: number}> = ({x, y}) => <Svg><g transform={`translate(${x} ${y})`}><Mieng x={-22} y={0} r={-8} /><Mieng x={26} y={-6} r={14} /><Khoi x={0} y={-30} s={0.7} /></g></Svg>;
export const TanhMui: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => <Svg><Khoi x={x} y={y} s={s} /></Svg>;

// ---------------------------------------------------------------- ông Tiêu tới
export const TachDam: React.FC = () => {
  const f = useCurrentFrame(), k = interpolate(f, [2, 34], [0, 1], {...clamp, easing: ease}), z = interpolate(f, [0, 62], [0.62, 1.12], {...clamp, easing: Easing.linear});
  return <><div style={{position: 'absolute', inset: 0, transformOrigin: '960px 1010px', transform: `translateY(${(1.12 - z) * -330}px) scale(${z})`}}><NguoiPhang x={960} y={1010} s={1.1} vai={TIEU} seed="tieu" quay={0} nhin={0} bieu={[[0, 'thuong']]} tayT={14 + Math.sin(f / 5) * 9} tayP={14 - Math.sin(f / 5) * 9} /></div>
    {[0, 1, 2, 3, 4, 5].map((i) => { const b = i % 2 ? 1 : -1, h = Math.floor(i / 2), x = 960 + b * (130 + h * 150 + k * (250 + h * 60)); return <NguoiPhang key={i} x={[[f - 1, x - b * 0.01], [f, x]]} y={960 + h * 30} s={0.98 + h * 0.05} vai={NGUOI_CHO[(i * 3 + 1) % NGUOI_CHO.length]} seed={`td${i}`} quay={-b * 0.7} nhin={-b} bieu={[[0, i % 3 ? 'soLang' : 'dai']]} tayT={b < 0 ? 20 : 70} tayP={b < 0 ? 70 : 20} />; })}</>;
};
// tay áo đen thò từ góc dưới phải, giống hệt tay vuốt phong bì ở chương 1
const TayTieu: React.FC<{x: number; y: number}> = ({x, y}) => <g transform={`translate(${x} ${y})`}><path d="M 20 30 Q 190 240 330 420 L 520 760" stroke={VIEN} strokeWidth={124} strokeLinecap="round" fill="none" /><path d="M 20 30 Q 190 240 330 420 L 520 760" stroke="#1b1b22" strokeWidth={108} strokeLinecap="round" fill="none" /><path d="M 50 70 L 84 112" stroke="#f4f1ea" strokeWidth={116} /><circle r={66} fill="#f0d2b4" {...V} strokeWidth={7} /></g>;
export const LauGhe: React.FC = () => {
  const f = useCurrentFrame(), x = 960 + Math.sin(f / 5.5) * 300, y = 452 + Math.cos(f / 11) * 26;
  return <AbsoluteFill style={{background: '#4a3550'}}><Svg>
    <path d="M 0 930 H 1920 V 1080 H 0 Z" fill="#5d4a4c" />
    <path d="M 560 560 L 470 1100 M 1360 560 L 1450 1100" stroke={VIEN} strokeWidth={112} /><path d="M 560 560 L 470 1100 M 1360 560 L 1450 1100" stroke="#b92e35" strokeWidth={96} />
    <path d="M 470 400 Q 960 330 1450 400 L 1530 570 Q 960 660 390 570 Z" fill="#e0464c" {...V} strokeWidth={9} /><path d="M 390 570 Q 960 660 1530 570 V 640 Q 960 730 390 640 Z" fill="#b92e35" {...V} strokeWidth={9} />
    {[[620, 470], [820, 520], [1090, 430], [1270, 510], [960, 560]].map(([a, b], i) => <ellipse key={i} cx={a} cy={b} rx={26} ry={12} fill="#7a2226" opacity={interpolate(f, [8 + i * 7, 14 + i * 7], [0.8, 0], clamp)} />)}
    <path transform={`translate(${x} ${y})`} d={`M -130 20 Q -90 -60 0 -50 Q 110 -60 130 10 L 100 70 Q 40 ${50 + Math.sin(f / 3) * 14} 0 76 Q -60 50 -110 76 Z`} fill="#fbfaf4" {...V} strokeWidth={7} />
    <TayTieu x={x} y={y - 6} />
    {f > 34 ? [[700, 380], [1240, 400]].map(([a, b], i) => <path key={i} transform={`translate(${a} ${b}) scale(${nay(f, 34 + i * 5)})`} d="M 0 -42 Q 6 -6 42 0 Q 6 6 0 42 Q -6 6 -42 0 Q -6 -6 0 -42 Z" fill="#fff6c8" {...V} />) : null}
  </Svg></AbsoluteFill>;
};
// cổ áo Khang, vuốt từ trái sang phải đúng đường tay ở chương 1
export const VuotCo: React.FC<{vuot: [number, number]}> = ({vuot}) => {
  const f = useCurrentFrame(), b = interpolate(f, vuot, [0, 1], {...clamp, easing: ease}), hx = 560 + b * 800, l = 1 - b;
  return <AbsoluteFill style={{background: '#5b4468'}}><Svg>
    <path d="M 760 -20 H 1160 V 420 H 760 Z" fill="#fbe0c8" {...V} strokeWidth={8} /><path d="M 760 150 Q 960 290 1160 150 V -20 H 760 Z" fill="#fbe0c8" {...V} strokeWidth={8} /><path d="M 790 250 Q 960 340 1130 250" fill="none" stroke="#e0b596" strokeWidth={10} />
    <path d="M 180 1100 Q 200 520 560 400 Q 760 360 780 372 Q 960 520 1140 372 Q 1160 360 1360 400 Q 1720 520 1740 1100 Z" fill="#dd3b36" {...V} strokeWidth={9} />
    <path d="M 960 500 V 1100" stroke="#a82722" strokeWidth={8} opacity={0.5} />
    <path d="M 780 362 Q 700 372 560 404 L 690 560 Q 820 540 960 486 Q 840 440 780 362 Z" fill="#ee6a60" {...V} strokeWidth={8} />
    <g transform={`rotate(${l * -24} 1140 400) translate(0 ${l * -44})`}><path d="M 1140 362 Q 1220 372 1360 404 L 1230 560 Q 1100 540 960 486 Q 1080 440 1140 362 Z" fill="#ee6a60" {...V} strokeWidth={8} />{l > 0.1 ? <path d="M 1120 430 L 1200 500 M 1180 410 L 1260 470" stroke="#c9b9a0" strokeWidth={8} strokeLinecap="round" /> : null}</g>
    <TayTieu x={hx} y={404} />
  </Svg><AbsoluteFill style={{background: 'rgba(70,100,170,.2)'}} /></AbsoluteFill>;
};
// biển tên: gạch chữ ÔNG TIÊU, thay bằng HẮN
export const theTen = (gach: number, doi: number): Them => lop(({at}) => {
  const f = useCurrentFrame(), a = at(gach), b = at(doi), k = interpolate(f, [a, a + 9], [0, 1], clamp);
  return <Svg><g transform={`translate(960 930) scale(${nay(f, 4)})`}><rect x={-270} y={-66} width={540} height={128} rx={14} fill="#fffdf4" {...V} strokeWidth={7} />{f < b ? <><ChuT x={0} y={26} s={76} f="#1b1414">ÔNG TIÊU</ChuT><path d={`M -225 6 L ${-225 + 450 * k} ${6 - 14 * k}`} stroke="#c22a22" strokeWidth={k > 0 ? 16 : 0} strokeLinecap="round" /></> : <g transform={`scale(${nay(f, b)})`}><ChuT x={0} y={34} s={98} f="#c22a22">HẮN</ChuT></g>}</g></Svg>;
}, 'man');
// tờ điều khoản, từng dòng gõ ra đều đều
export const DieuKhoan: React.FC<{dong: [number, string, string?][]}> = ({dong}) => { const f = useCurrentFrame(); return <AbsoluteFill style={{background: '#2b2a3c'}}><Svg><g transform="rotate(-1.5 960 540)"><rect x={360} y={70} width={1200} height={1100} fill="#fbf8ee" {...V} strokeWidth={8} /><ChuT x={960} y={210} s={82} f="#2b2a3c">ĐIỀU KHOẢN</ChuT><path d="M 460 260 H 1460" stroke="#2b2a3c" strokeWidth={6} />{dong.map(([t, c, m], i) => { const n = Math.floor(interpolate(f, [t, t + c.length * 0.9], [0, c.length], clamp)); return <g key={i}><circle cx={500} cy={390 + i * 190} r={34} fill={f >= t ? '#2b2a3c' : '#d8d2c0'} /><ChuT x={500} y={405 + i * 190} s={42} f="#fff">{i + 1}</ChuT><text x={570} y={414 + i * 190} fontFamily={chuTay} fontWeight={700} fontSize={74} fill={m ?? '#1d1a17'}>{c.slice(0, n)}</text></g>; })}</g></Svg></AbsoluteFill>; };
// nhà đứng tên: hai người trong khung, ông Tiêu lùi ra, còn mỗi Khang và cái bóng
export const NhaDung: React.FC = () => {
  const f = useCurrentFrame(), lui = interpolate(f, [34, 56], [0, 1], {...clamp, easing: ease}), k = interpolate(f, [44, 90], [0, 1], {...clamp, easing: ease});
  return <AbsoluteFill style={{background: '#3a2f4e'}}><Svg><path d="M 300 420 L 960 90 L 1620 420 V 1100 H 300 Z" fill="#e9dcc0" {...V} strokeWidth={9} /><path d="M 230 450 L 960 70 L 1690 450" fill="none" stroke={VIEN} strokeWidth={44} strokeLinejoin="round" /><path d="M 230 450 L 960 70 L 1690 450" fill="none" stroke="#a83a32" strokeWidth={28} strokeLinejoin="round" /></Svg>
    <div style={{opacity: k}}><Svg><g transform={`translate(1190 1010) scale(${0.9 + k * 0.5})`}><BongTay /></g></Svg></div>
    <NguoiPhang x={[[34, 700], [56, 90]]} y={1010} s={1.25} vai={TIEU} seed="tieu" quay={lui > 0 && lui < 1 ? -0.7 : 0} bieu={[[0, 'thuong']]} anhSang={LANH} />
    <NguoiPhang x={1190} y={1010} s={1.25} vai={KHANG} seed="khang" quay={0} nhin={lui > 0.2 ? -0.8 : 0} bieu={[[0, 'vui'], [40, 'soLang'], [72, 'hoangSo']]} anhSang={null} />
    <Svg><g transform="translate(960 330)"><rect x={-300} y={-50} width={600} height={98} rx={12} fill="#7a1722" {...V} strokeWidth={7} /><ChuT x={0} y={24} s={66} f="#ffe27a">NHÀ HỌ TIÊU</ChuT></g></Svg></AbsoluteFill>;
};
// Khang ngồi giữa chợ, loa quây kín, cái bóng vẫn vươn tới
export const LoaVay: React.FC = () => {
  const f = useCurrentFrame(), k = interpolate(f, [30, 86], [0, 1], {...clamp, easing: ease});
  return <><Svg><g transform={`translate(960 ${1040}) scale(${0.7 + k * 0.95})`} opacity={k}><BongTay /></g></Svg>
    <NguoiPhang x={960} y={1010} s={1.1} vai={KHANG} seed="khang" tu="bet" quay={0} nhin={0} nhinY={theoMoc(f, [[40, 0], [60, -0.8]])} bieu={[[0, 'soLang'], [50, 'hoangSo']]} run={[[56, 400]]} tayMat={{T: 0.9, P: 0.9}} />
    {[[430, 1010, 1.15], [680, 1030, 0.95], [1240, 1030, 0.95], [1490, 1010, 1.15]].map(([x, y, s], i) => <Svg key={i}><g transform={`translate(${x + Math.sin(f * 1.4 + i) * 4} ${y}) scale(${s * (1 + Math.abs(Math.sin(f / 5)) * 0.03)})`}><LoaKeo /></g></Svg>)}<NotNhac x={430} y={640} n={4} /><NotNhac x={1490} y={640} n={4} /></>;
};

// ---------------------------------------------------------------- trứng vỡ, đồng xu
export const TrungVo: React.FC = () => {
  const f = useCurrentFrame(), run = Math.sin(f * 1.9) * 5;
  const qua = (x: number, t: number, k: number) => { const g = f - t, y = 470 + Math.max(0, g) ** 2 * 1.5, cham = y >= 930; return cham ? <g key={k} transform={`translate(${x} 940) scale(${nay(f, t + 18)})`}><path d="M -130 10 Q -120 -30 -50 -22 Q 0 -44 70 -24 Q 150 -10 126 20 Q 40 52 -50 38 Q -120 40 -130 10 Z" fill="#fdfbf2" {...V} strokeWidth={6} /><circle cx={6} cy={-2} r={36} fill="#ffb52e" {...V} strokeWidth={6} /><path d="M -96 -30 l 20 -40 l 26 18 l 24 -26 l 14 44 Z M 60 -30 l 24 -34 l 20 22 l 26 -14 l -8 40 Z" fill="#f3d9b4" {...V} strokeWidth={6} /></g> : <ellipse key={k} transform={`translate(${x} ${y}) rotate(${Math.max(0, g) * 9})`} rx={52} ry={64} fill="#f3d9b4" {...V} strokeWidth={7} />; };
  return <AbsoluteFill style={{background: '#4a3550'}}><Svg>
    <path d="M 0 860 H 1920 V 1080 H 0 Z" fill="#6a5660" />
    <g transform={`translate(${run * 0.6} 0)`}><rect x={-20} y={560} width={1220} height={330} fill="#a5683c" {...V} strokeWidth={8} /><rect x={-20} y={524} width={1250} height={54} rx={8} fill="#d09a5c" {...V} strokeWidth={8} />{[0, 1].map((h) => Array.from({length: 7 - h}, (_, i) => <ellipse key={`${h}${i}`} cx={110 + i * 112 + h * 56} cy={462 - h * 86} rx={52} ry={64} fill="#f3d9b4" {...V} strokeWidth={7} />))}
      <path d="M 1040 -40 Q 1120 260 1050 500" stroke={VIEN} strokeWidth={118} fill="none" strokeLinecap="round" /><path d="M 1040 -40 Q 1120 260 1050 500" stroke="#fbe0c8" strokeWidth={102} fill="none" strokeLinecap="round" /><g>{[0, 1, 2, 3].map((i) => <rect key={i} x={966 + i * 44} y={500} width={42} height={96} rx={21} fill="#fbe0c8" {...V} strokeWidth={6} />)}</g></g>
    {qua(1330, 16, 0)}{qua(1600, 34, 1)}
  </Svg></AbsoluteFill>;
};
const Xu: React.FC<{s?: number}> = ({s = 1}) => <g transform={`scale(${s})`}><circle r={60} fill="#e9c25a" {...V} strokeWidth={7} /><circle r={45} fill="none" stroke="#b08a2a" strokeWidth={5} /><ChuT x={0} y={22} s={64} f="#8a6a1a">1</ChuT></g>;
// đồng xu rơi khỏi tay run, nhặt lên lại rơi
export const XuRoi: React.FC = () => {
  const f = useCurrentFrame(), y = theoMoc(f, [[0, 300], [9, 880], [14, 800], [19, 880], [30, 880], [40, 430], [48, 880], [52, 820], [56, 880]]), x = theoMoc(f, [[0, 900], [19, 1010], [30, 1010], [40, 960], [56, 1120]]);
  const ty = theoMoc(f, [[0, 250], [12, 250], [27, 830], [40, 380], [70, 380]]), tx = theoMoc(f, [[0, 900], [12, 900], [27, 1010], [40, 960]]), r = Math.sin(f * 2.1) * 9, dungXu = y > 860;
  return <AbsoluteFill style={{background: '#5d4a55'}}><Svg><path d="M 0 700 H 1920 V 1080 H 0 Z" fill="#7a6870" /><path d="M 0 700 H 1920 M 300 700 L 60 1080 M 900 700 L 860 1080 M 1500 700 L 1700 1080" stroke={VIEN} strokeWidth={5} opacity={0.45} />
    <ellipse cx={x} cy={944} rx={64} ry={14} fill="#000" opacity={0.25} /><g transform={`translate(${x} ${y}) rotate(${f * 14}) scale(1 ${dungXu ? 0.75 : 1})`}><Xu /></g>
    <g transform={`translate(${tx + r} ${ty + r * 0.6})`}><path d="M 0 -30 Q -60 -300 -190 -900" stroke={VIEN} strokeWidth={128} fill="none" /><path d="M 0 -30 Q -60 -300 -190 -900" stroke="#fbe0c8" strokeWidth={112} fill="none" />{[-52, -16, 20, 54].map((d, i) => <rect key={d} x={d - 18} y={-30} width={38} height={i === 0 || i === 3 ? 74 : 92} rx={19} fill="#fbe0c8" {...V} strokeWidth={6} />)}<rect x={-74} y={-80} width={150} height={74} rx={34} fill="#fbe0c8" /></g>
    {[-1, 1].map((b) => <path key={b} d={`M ${tx + b * 120} ${ty - 70} q ${b * 22} 24 0 48 q ${b * -22} 24 0 48`} fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.8} />)}
  </Svg></AbsoluteFill>;
};

// ---------------------------------------------------------------- tính nhẩm, chuyển tiền
export const PhepTinh: React.FC = () => { const f = useCurrentFrame(); return <Svg>{([['3 năm', 330, 300, 0], ['+ 1 bà thần', 390, 470, 6], ['× 6 tay', 1530, 270, 12], ['− 2 quả trứng', 1540, 440, 18], ['= ???', 1520, 620, 28]] as const).map(([c, x, y, t]) => <g key={c} transform={`translate(${x} ${y + Math.sin(f / 9 + x) * 8}) scale(${f < t ? 0 : nay(f, t)}) rotate(${Math.sin(x) * 5})`}><ChuT x={0} y={0} s={76} f="#ffe27a" vien={VIEN}>{c}</ChuT></g>)}</Svg>; };
export const ThungNhe: React.FC = () => <g><rect x={-118} y={-150} width={236} height={150} rx={8} fill="#cf9f63" {...V} strokeWidth={6} /><path d="M -118 -104 H 118 M -22 -150 V -104 H 22 V -150" fill="none" stroke={VIEN} strokeWidth={4} /><ChuT x={0} y={-36} s={40} f="#7a4a20">HỎA TỐC</ChuT></g>;
export const KyNhan: React.FC = () => {
  const f = useCurrentFrame(), k = interpolate(f, [26, 56], [0, 1], clamp), px = 760 + k * 420, py = 800 + Math.sin(k * 26) * 34;
  return <AbsoluteFill style={{background: '#3c4660'}}><Svg><g transform="rotate(-2 960 540)"><rect x={500} y={90} width={920} height={1050} fill="#fbf8ee" {...V} strokeWidth={8} /><ChuT x={960} y={220} s={70} f="#2b2a3c">PHIẾU GIAO HÀNG</ChuT><path d="M 600 320 H 1320 M 600 390 H 1200 M 600 460 H 1280" stroke="#b9b3a4" strokeWidth={14} strokeLinecap="round" /><path d="M 700 860 H 1260" stroke={VIEN} strokeWidth={6} /><ChuT x={960} y={930} s={40} f="#8a8272">Người nhận hộ</ChuT>
    <path d="M 760 800 q 40 -90 70 0 t 70 0 t 70 0 t 70 0 t 70 0 t 70 0" fill="none" stroke="#c8102e" strokeWidth={k > 0 ? 13 : 0} strokeLinecap="round" pathLength={1} strokeDasharray={`${k} 1`} /></g>
    {[0, 1].map((i) => <g key={i} transform={`translate(${330 + i * 60} ${330 + i * 190}) rotate(${-9 + i * 13}) scale(${f < 5 + i * 7 ? 0 : nay(f, 5 + i * 7)})`}><rect x={-190} y={-88} width={380} height={176} rx={10} fill="#f2a7a0" {...V} strokeWidth={7} /><ChuT x={0} y={30} s={88} f="#a3242f">100 TỆ</ChuT></g>)}
    {f > 18 ? <g transform={`translate(${px} ${py})`}><path d="M 0 0 L 110 -190" stroke={VIEN} strokeWidth={36} strokeLinecap="round" /><path d="M 12 -20 L 110 -190" stroke="#3a7ad0" strokeWidth={24} strokeLinecap="round" /><path d="M 100 -80 Q 330 120 520 420" stroke={VIEN} strokeWidth={122} strokeLinecap="round" fill="none" /><path d="M 100 -80 Q 330 120 520 420" stroke="#eec4a0" strokeWidth={106} strokeLinecap="round" fill="none" /><circle cx={84} cy={-90} r={62} fill="#eec4a0" {...V} strokeWidth={7} /></g> : null}
  </Svg></AbsoluteFill>;
};
const MayTo: React.FC<{children?: React.ReactNode; rung?: boolean; nen?: string}> = ({children, rung, nen = '#3a2f4e'}) => { const f = useCurrentFrame(), r = rung && f < 30 ? Math.sin(f * 2.6) * 4 : 0; return <AbsoluteFill style={{background: nen}}><Svg><g transform={`rotate(${r} 960 540)`}><rect x={620} y={-60} width={680} height={1240} rx={70} fill="#22252e" {...V} strokeWidth={10} /><rect x={656} y={10} width={608} height={1120} rx={30} fill="#f3f7fb" />{children}</g>{rung && f < 34 ? [-1, 1].map((b) => <path key={b} d={`M ${960 + b * 400} 320 q ${b * 40} 60 0 120 t 0 120 M ${960 + b * 470} 360 q ${b * 34} 45 0 90 t 0 90`} fill="none" stroke="#ffe27a" strokeWidth={14} strokeLinecap="round" />) : null}</Svg></AbsoluteFill>; };
export const TienVe: React.FC = () => { const f = useCurrentFrame(); return <MayTo rung><rect x={656} y={10} width={608} height={130} rx={30} fill="#3a9a5a" /><ChuT x={960} y={98} s={54} f="#fff">NGÂN HÀNG</ChuT><g transform={`translate(960 460) scale(${nay(f, 4)})`}><circle cy={-120} r={74} fill="#3a9a5a" {...V} strokeWidth={7} /><path d="M -32 -120 L -8 -92 L 38 -150" fill="none" stroke="#fff" strokeWidth={18} strokeLinecap="round" /><ChuT x={0} y={70} s={46} f="#5a6472">Tiền vào</ChuT><ChuT x={0} y={164} s={86} f="#2a7a44">+3.000.000</ChuT><ChuT x={0} y={240} s={50} f="#1d1a17">ba trăm vạn tệ</ChuT></g></MayTo>; };
export const TinNhan: React.FC = () => { const f = useCurrentFrame(); return <MayTo><rect x={656} y={10} width={608} height={150} rx={30} fill="#5a4a8a" /><ChuT x={960} y={104} s={50} f="#fff">Đạo trưởng Trác</ChuT>{f > 8 ? <g transform={`translate(990 430) scale(${nay(f, 8)})`}><path d="M -250 -120 H 220 Q 250 -120 250 -90 V 90 Q 250 120 220 120 H -220 Q -250 120 -250 90 Z M 210 118 L 262 160 L 160 120" fill="#c9f0b8" {...V} strokeWidth={6} />{[-60, 0, 60].map((y, i) => <path key={y} d={`M -200 ${y} q 14 -18 28 0 t 28 0 t 28 0 t 28 0 t 28 0 t 28 0 t 28 0 ${i < 2 ? 't 28 0 t 28 0 t 28 0 t 28 0' : ''}`} fill="none" stroke="#4a5a4a" strokeWidth={9} strokeLinecap="round" />)}</g> : null}{f > 26 ? <ChuT x={1120} y={640} s={40} f="#7a8490">Đã gửi</ChuT> : null}</MayTo>; };
// tiền cho vay của hắn: buộc dây, Quý đi được mấy bước thì cọc tiền bị kéo về
export const DayTien: React.FC = () => {
  const f = useCurrentFrame(), tx = theoMoc(f, [[0, 840], [46, 1130], [56, 1130], [84, 560]]), mo = interpolate(f, [56, 92], [1, 0.12], clamp), tay = theoMoc(f, [[0, 74], [52, 74], [62, 96], [70, 74], [78, 96]]), [hx, hy] = viTriTay({vai: TIEU, x: 330, y: 1010, s: 1.45}, 'P', tay);
  return <AbsoluteFill style={{background: 'radial-gradient(ellipse at 30% 60%, #3b3f63, #14121f)'}}><Svg><path d="M 0 960 H 1920" stroke="#55557a" strokeWidth={6} /></Svg>
    <div style={{opacity: mo}}><NguoiPhang x={[[0, 760], [92, 1620]]} y={960} s={1.05} vai={QUY} seed="quy" quay={0.7} bieu={[[0, 'cuoiToe'], [54, 'thuong']]} tayT={30} tayP={40} anhSang={null} /></div>
    <NguoiPhang x={330} y={1010} s={1.45} vai={TIEU} seed="tieu" quay={0.5} nhin={0.7} bieu={[[0, 'thuong'], [56, 'nheNhom']]} tayP={tay} tayT={12} anhSang={LANH} />
    <Svg><path d={`M ${hx} ${hy} Q ${(hx + tx) / 2} ${f < 56 ? 910 : 800} ${tx} 846`} fill="none" stroke="#ffe27a" strokeWidth={7} /><g transform={`translate(${tx} 880)`}>{[0, 1, 2].map((i) => <rect key={i} x={-92 + i * 5} y={-28 - i * 32} width={184} height={34} rx={5} fill="#f2a7a0" {...V} strokeWidth={5} />)}<rect x={-20} y={-94} width={36} height={102} fill="#fbf8ee" {...V} strokeWidth={5} /></g></Svg>
  </AbsoluteFill>;
};

// ---------------------------------------------------------------- trả nợ
export const SoNo: React.FC<{dong: [number, string, string][]; san?: number}> = ({dong, san = 0}) => { const f = useCurrentFrame(); return <AbsoluteFill style={{background: '#6b4530'}}><Svg><g transform="rotate(1 960 540)"><rect x={330} y={50} width={1260} height={1120} fill="#f7efd8" {...V} strokeWidth={8} /><ChuT x={960} y={180} s={84} f="#a3242f">SỔ NỢ</ChuT><path d="M 420 220 H 1500" stroke={VIEN} strokeWidth={5} />
  {dong.map(([t, c, p], i) => { const y = 330 + i * 150, k = i < san ? 1 : interpolate(f, [t, t + 9], [0, 1], clamp); return <g key={c}><text x={420} y={y} fontFamily={chuTay} fontWeight={700} fontSize={72} fill={k === 1 ? '#8a8272' : '#1d1a17'}>{c}</text><path d={`M 420 ${y + 34} H 1500`} stroke="#d3c39a" strokeWidth={5} />{k > 0 ? <path d={`M 405 ${y - 22} L ${405 + 800 * k} ${y - 30}`} stroke="#c22a22" strokeWidth={13} strokeLinecap="round" /> : null}{k === 1 ? <g transform={`translate(1380 ${y - 24}) rotate(-8) scale(${i < san ? 1 : nay(f, t + 7)})`}><rect x={-120} y={-46} width={240} height={88} rx={10} fill="none" stroke="#2a7a44" strokeWidth={9} /><ChuT x={0} y={20} s={54} f="#2a7a44">{p}</ChuT></g> : null}</g>; })}</g></Svg></AbsoluteFill>; };
export const SoDienThoai: React.FC = () => { const f = useCurrentFrame(); return <Svg>{['Chủ trọ', 'Sửa xe', 'Mì gói', 'Anh Lưu', 'Bác Tạ'].map((c, i) => { const b = i % 2 ? 1 : -1, x = 960 + b * (520 + (i % 3) * 40), y = 250 + i * 118, n = Math.floor(interpolate(f, [2 + i * 9, 14 + i * 9], [0, 11], clamp)); return f < i * 9 ? null : <g key={c} transform={`translate(${x} ${y}) scale(${nay(f, i * 9)})`}><rect x={-210} y={-50} width={420} height={100} rx={18} fill="#fffdf4" {...V} /><ChuT x={0} y={-6} s={36} f="#a3242f">{c}</ChuT><ChuT x={0} y={36} s={36} f="#1d1a17">{'1•• •••• ••••'.slice(0, n + 2)}</ChuT></g>; })}</Svg>; };
// Quý nhấc khỏi mặt đất, từng cục nợ đứt dây rơi xuống
export const NheNguoi: React.FC = () => {
  const f = useCurrentFrame(), len = theoMoc(f, [[8, 0], [18, 26], [26, 26], [36, 70], [44, 70], [56, 130]]) + Math.sin(f / 9) * 6;
  return <><Svg><ellipse cx={960} cy={1012} rx={110 - len * 0.3} ry={15} fill="#000" opacity={0.3} /></Svg><NguoiPhang x={960} y={1010 - len} s={1.05} vai={QUY} seed="quy" quay={0} nhin={0} nhinY={-0.4} bieu={[[0, 'met'], [18, 'vui'], [44, 'cuoiTuoi']]} tayT={30 + len * 0.4} tayP={30 + len * 0.4} anhSang={AM} />
    <Svg>{[-1, 1, 0].map((b, i) => { const t = 10 + i * 17, g = Math.max(0, f - t), y = Math.min(975, 930 - (g ? 0 : len) + g * g * 1.2), x = 960 + b * 170 + (b === 0 ? 390 : 0); return <g key={i}>{g ? null : <path d={`M 960 ${900 - len} L ${x} ${y - 40}`} stroke={VIEN} strokeWidth={6} />}<g transform={`translate(${x} ${y}) rotate(${g ? b * 8 : 0})`}><rect x={-58} y={-40} width={116} height={80} rx={10} fill="#5a5f70" {...V} strokeWidth={6} /><ChuT x={0} y={18} s={50} f="#fff">NỢ</ChuT></g></g>; })}</Svg></>;
};
export const HaiDauDay: React.FC<{noi: [number, number][]}> = ({noi}) => { const f = useCurrentFrame(); return <AbsoluteFill style={{background: '#7a5a3a'}}><Svg><path d="M 1040 0 H 1920 V 1080 H 880 Z" fill="#43345e" /></Svg>
  <NguoiPhang x={470} y={1300} s={1.75} vai="dv-ba-chu-tro" seed="ct" quay={0.4} nhin={0.6} bieu={[[0, 'kinhHai']]} noi={noi} moHoi={[[0, 400]]} tayT={40 + Math.sin(f / 3) * 25} tayP={118} cam={{P: <DT />}} run={[[0, 26]]} anhSang={null} />
  <NguoiPhang x={1420} y={1300} s={1.75} vai={QUY} seed="quy" quay={-0.4} nhin={-0.5} bieu={[[0, 'vui'], [30, 'dai']]} tayT={118} cam={{T: <DT />}} anhSang={null} />
  <Svg><path d="M 1040 -10 L 880 1090" stroke={VIEN} strokeWidth={16} /></Svg></AbsoluteFill>; };
// ba câu dặn: ba bong bóng khóa kín; câu cuối nứt khi `nut`
export const BaCau: React.FC<{nut?: number}> = ({nut = 1e9}) => { const f = useCurrentFrame(), vo = f >= nut; return <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, #4a3d6e, #17131f)'}}><Svg>{[0, 1, 2].map((i) => { const x = 400 + i * 560, r = i === 2 && f >= nut - 24 ? Math.sin(f * 2.3) * 5 : 0; return <g key={i} transform={`translate(${x} ${480 + Math.sin(f / 13 + i) * 10}) rotate(${r}) scale(${nut < 1e9 ? 1 : nay(f, 3 + i * 9)})`}><path d="M -210 -130 Q -210 -170 -170 -170 H 170 Q 210 -170 210 -130 V 90 Q 210 130 170 130 H 20 L -50 210 L -60 130 H -170 Q -210 130 -210 90 Z" fill={i === 2 && vo ? '#f0a89c' : '#fffdf4'} {...V} strokeWidth={8} /><path d="M -44 -34 V -66 Q -44 -108 0 -108 Q 44 -108 44 -66 V -34" fill="none" stroke={VIEN} strokeWidth={20} /><rect x={-66} y={-38} width={132} height={104} rx={14} fill="#e3b43c" {...V} strokeWidth={7} /><ChuT x={0} y={38} s={70} f="#1b1414">{i + 1}</ChuT>{i === 2 && vo ? <path d="M 60 -170 L 20 -90 L 96 -40 L 40 30 L 110 80 L 80 130" fill="none" stroke={VIEN} strokeWidth={12} strokeLinejoin="round" /> : null}</g>; })}{nut < 1e9 && f >= 34 ? <g transform={`translate(1520 800) scale(${nay(f, 34)})`}><ChuT x={0} y={0} s={70} f="#ffb3a8" vien={VIEN}>dễ nhất</ChuT></g> : null}</Svg></AbsoluteFill>; };

// ---------------------------------------------------------------- lá bài son
// lật lá bài úp lên, dòng son lộ dần từ trái sang; giu: đã lật xong, đứng im
export const LatSon: React.FC<{giu?: boolean; s?: number}> = ({giu, s = 4.3}) => {
  const f = useCurrentFrame(), k = giu ? 1 : interpolate(f, [24, 38], [0, 1], {...clamp, easing: ease}), a = giu ? 1 : interpolate(f, [52, 76], [0, 1], clamp), b = giu ? 1 : interpolate(f, [80, 104], [0, 1], clamp), nua = Math.cos(k * Math.PI);
  return <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, #5a3a2a, #1c1210)'}}><Svg>{[180, 470, 760, 1010].map((y) => <path key={y} d={`M 0 ${y} H 1920`} stroke="#1a0f0c" strokeWidth={7} opacity={0.6} />)}</Svg>
    <Dat x={960} y={540}><g transform={`scale(${Math.max(0.02, Math.abs(nua)) * s} ${s})`}>{nua > 0 ? <g transform="scale(2.74)"><LaBai up /></g> : <g><rect x={-74} y={-104} width={148} height={208} rx={13} fill="#fbf8ee" {...V} /><rect x={-60} y={-90} width={120} height={180} rx={7} fill="none" stroke="#3f5a9a" strokeWidth={5} /><rect x={-50} y={-80} width={100} height={160} rx={4} fill="none" stroke="#3f5a9a" strokeWidth={2} strokeDasharray="6 6" /><defs><clipPath id="lo-son"><path transform="rotate(-8)" d={`M -90 -40 H ${-90 + 180 * a} V 8 H -90 Z M -90 8 H ${-90 + 180 * b} V 60 H -90 Z`} /></clipPath></defs><g clipPath={giu ? undefined : 'url(#lo-son)'}><LaBaiSon /></g></g>}</g></Dat></AbsoluteFill>;
};
