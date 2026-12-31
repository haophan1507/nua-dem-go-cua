// Đồ riêng của chương 6 hm001 (điện chính ban ngày, chuyện Hắc Mẫu, hồi ức ba năm trước, các mảnh ghép).
import React from 'react';
import {AbsoluteFill, interpolate, random, useCurrentFrame} from 'remotion';
import {clamp, ease, theoMoc, type Moc} from '../../../hoat-hinh/dong';
import {NguoiPhang, type BieuCam} from '../../../hoat-hinh/phang/NguoiPhang';
import {VIEN} from '../../../hoat-hinh/phang/toc';
import {ChuT, Dat, Svg, nay} from './do-ch01';
import {HacMau, HomCongDuc, ThungPhiToc} from './do-hm001';
import {CuaCan, TayDai} from './do-ch03';
import {Nen, TienXap, V} from './do-ch04';

const PHONT = 'Arial, "Segoe UI", sans-serif';
const TRAC = 'hm001-trac', GH = 'hm001-quy-giao-hang';
const len = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], {...clamp, easing: ease});

// ================================================================ bao tải, hòm công đức
export const BaoTai: React.FC<{buoc?: boolean; s?: number}> = ({buoc, s = 1}) => (
  <g transform={`scale(${s})`}>
    <path d={buoc ? 'M -30 -190 Q -120 -150 -112 -50 Q -110 0 -70 0 H 70 Q 110 0 112 -50 Q 120 -150 30 -190 Z' : 'M -84 -176 Q -124 -100 -112 -40 Q -108 0 -70 0 H 70 Q 108 0 112 -40 Q 124 -100 84 -176 Z'} fill="#c9a870" {...V} />
    {buoc ? <><path d="M -30 -190 Q -56 -236 -20 -226 Q 0 -246 20 -226 Q 56 -236 30 -190 Z" fill="#b8955c" {...V} /><path d="M -34 -190 H 34" stroke="#8a2a20" strokeWidth={13} strokeLinecap="round" /></> : <><ellipse cx={0} cy={-176} rx={86} ry={20} fill="#7d6238" {...V} />{[-44, -10, 30].map((x, i) => <circle key={x} cx={x} cy={-180 - (i % 2) * 6} r={15} fill="#e9c25a" {...V} strokeWidth={4} />)}</>}
    <path d="M -80 -110 l 18 18 M -58 -118 l 18 18 M 40 -60 l 18 18 M 60 -72 l 18 18" stroke="#a5814a" strokeWidth={5} strokeLinecap="round" /><ChuT x={0} y={-52} s={46} f="#6b4a22">GẠO</ChuT>
  </g>
);
const Xu: React.FC<{x0: number; y0: number; x1: number; y1: number; n?: number; s?: number; T?: number}> = ({x0, y0, x1, y1, n = 16, s = 1, T = 18}) => {
  const f = useCurrentFrame();
  return <Svg>{Array.from({length: n}, (_, i) => { const t = ((f + (i * T) / n) % T) / T, x = x0 + (x1 - x0) * t + (random(`xx${i}`) - 0.5) * 70 * s, y = y0 + (y1 - y0) * t * t; return i % 4 === 3
    ? <rect key={i} x={x - 26 * s} y={y - 14 * s} width={52 * s} height={28 * s} fill="#9fc7a0" {...V} strokeWidth={4} transform={`rotate(${f * 9 + i * 40} ${x} ${y})`} />
    : <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><ellipse rx={Math.abs(Math.cos(f / 3 + i)) * 13 + 4} ry={17} fill="#e9c25a" {...V} strokeWidth={4} /></g>; })}</Svg>;
};
// Trác ôm hòm dốc ngược trên miệng bao. x: chỗ Trác đứng
export const DocHom: React.FC<{x?: number; y?: number; dung?: number; bieu?: [number, BieuCam][]; nhin?: Moc}> = ({x = 1180, y = 1010, dung = 1e9, bieu = [[0, 'vui']], nhin = [[0, 0.7]]}) => {
  const f = useCurrentFrame(), l = f < dung ? Math.sin(f * 1.1) * 9 : 0;
  return (
    <>
      <Dat x={x + 250} y={y} s={1.1}><BaoTai /></Dat>
      {f < dung ? <Xu x0={x + 236} y0={y - 430} x1={x + 250} y1={y - 205} /> : null}
      <NguoiPhang x={x} y={y} s={1.1} vai={TRAC} seed="trac" quay={0.5} nhin={theoMoc(f, nhin)} bieu={bieu} tayT={100} tayP={122} />
      <Dat x={x + 170} y={y - 560 + l} s={0.86} xoay={152 + l * 0.4}><HomCongDuc /></Dat>
    </>
  );
};
export const CanBao: React.FC = () => (
  <Nen mau="#7a4a34"><Svg><path d="M 0 860 H 1920" stroke="#5a3322" strokeWidth={10} /><rect x={-20} y={860} width={1960} height={240} fill="#5e3826" /><ellipse cx={960} cy={1040} rx={620} ry={40} fill="#000" opacity={0.25} /><g transform="translate(960 1060) scale(3.6)"><BaoTai /></g></Svg>
    <Xu x0={960} y0={-120} x1={960} y1={430} n={22} s={2.4} T={16} />
    <Svg><path d="M 652 432 Q 960 540 1268 432 L 1290 520 Q 960 640 630 520 Z" fill="#c9a870" {...V} strokeWidth={14} /></Svg></Nen>
);
// ba đứa trẻ bị phạt úp mặt vào tường
export const BePhat: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Nen mau="#e2d6b4">
      <Svg><rect x={-20} y={780} width={1960} height={320} fill="#a9805a" /><path d="M 0 780 H 1920" {...V} strokeWidth={8} /><rect x={-20} y={560} width={1960} height={220} fill="#9cb98f" /><path d="M 0 560 H 1920" {...V} /><g transform="translate(960 200)"><rect x={-330} y={-90} width={660} height={180} rx={12} fill="#fffdf4" {...V} strokeWidth={8} /><ChuT x={0} y={34} s={96} f="#c22a22">PHẠT ĐỨNG</ChuT></g></Svg>
      {[440, 960, 1480].map((x, i) => <NguoiPhang key={x} x={x + (i === 1 ? Math.sin(f / 5) * 4 : 0)} y={940} s={i === 1 ? 1.25 : 1.05} vai={['dv-be-trai', 'dv-be-gai', 'dv-be-trai'][i]} seed={`b${i}`} lung tayT={-14} tayP={-14} cui={0.3} />)}
    </Nen>
  );
};

// ================================================================ lời Trác kể
export const BaiViTay: React.FC = () => { // bàn tay tổ sư (tay tượng đồng) vặn cổ Trác
  const f = useCurrentFrame(), k = len(f, 30, 60);
  return (
    <Nen mau="#3a2440"><Svg><circle cx={960} cy={420} r={520} fill="#5a3a5c" /></Svg>
      <div style={{position: 'absolute', inset: 0, transform: `rotate(${Math.sin(f / 4) * 5 * k}deg)`, transformOrigin: '960px 700px'}}><NguoiPhang x={960} y={1300} s={1.9} vai={TRAC} seed="trac" quay={k * Math.sin(f / 5) * 1.0} bieu={[[0, 'so'], [30, 'coNen']]} tayT={60} tayP={60} /></div>
      <Svg>{[-1, 1].map((b) => <g key={b} transform={`translate(${960 + b * (420 - 165 * k)} ${620 + 250 * k + b * Math.sin(f / 4) * 40 * k})`}><path d={`M ${b * 20} -20 Q ${b * 420} -260 ${b * 900} -560`} stroke={VIEN} strokeWidth={170} fill="none" /><path d={`M ${b * 20} -20 Q ${b * 420} -260 ${b * 900} -560`} stroke="#c39c45" strokeWidth={150} fill="none" /><circle r={104} fill="#c39c45" {...V} strokeWidth={9} /><path d={`M ${-b * 40} -50 q ${-b * 60} 10 ${-b * 40} 40 M ${-b * 46} 0 q ${-b * 56} 14 ${-b * 34} 42`} stroke="#8c6c2a" strokeWidth={12} fill="none" strokeLinecap="round" /></g>)}</Svg></Nen>
  );
};
export const LaBanRoi: React.FC = () => <g transform="translate(0 -14)"><ellipse cx={0} cy={0} rx={44} ry={16} fill="#8a5a34" {...V} /><ellipse cx={0} cy={-3} rx={26} ry={9} fill="#fff6d8" {...V} strokeWidth={3} /><path d="M -14 -1 L 14 -6" stroke="#c22a22" strokeWidth={5} /></g>;
export const TuongPhu: React.FC = () => <g><rect x={-130} y={-60} width={260} height={60} fill="#6b3620" {...V} /><path d="M -120 -60 Q -150 -240 -70 -330 Q -60 -420 0 -426 Q 60 -420 70 -330 Q 150 -240 120 -60 Q 90 -84 60 -60 Q 30 -84 0 -60 Q -30 -84 -60 -60 Q -90 -84 -120 -60 Z" fill="#a3242f" {...V} /><path d="M -40 -300 Q -60 -180 -70 -90 M 36 -300 Q 60 -180 66 -90 M 0 -330 V -90" stroke="#7a1520" strokeWidth={7} fill="none" /></g>;
export const TuVang: React.FC = () => <g transform="scale(1.6)"><rect x={-108} y={-46} width={216} height={92} rx={6} fill="#fff6d8" {...V} /><ChuT x={0} y={-10} s={26} f="#c22a22">MIỄN NHẬN</ChuT><ChuT x={0} y={24} s={26} f="#1b1414">NHÀ HỌ TIÊU</ChuT></g>;

// ================================================================ Hắc Mẫu
// tranh cũ: nữ thần sáu tay, đẹp và dịu dàng
export const TranhHacMau: React.FC<{hien?: [number, number]; rung?: boolean}> = ({hien = [0, 18]}) => {
  const f = useCurrentFrame(), k = len(f, hien[0], hien[1]);
  return (
    <Nen mau="#2a1f1a">
      <Svg><g transform="rotate(-1 960 540)"><rect x={430} y={20} width={1060} height={1040} fill="#d9c08a" {...V} strokeWidth={10} /><rect x={480} y={70} width={960} height={940} fill="#e8d3a0" stroke="#8a2a20" strokeWidth={8} />{[[480, 70, 0], [1440, 70, 90], [1440, 1010, 180], [480, 1010, 270]].map(([x, y, a]) => <path key={a} transform={`translate(${x} ${y}) rotate(${a})`} d="M 16 90 V 16 H 90 M 40 90 V 40 H 90" fill="none" stroke="#8a2a20" strokeWidth={7} />)}<path d="M 700 880 Q 960 790 1220 880 Q 1180 960 960 960 Q 740 960 700 880 Z" fill="#c98a9c" {...V} /><path d="M 760 880 Q 820 800 880 890 M 1160 880 Q 1100 800 1040 890" fill="#e3b0bd" {...V} /></g></Svg>
      <AbsoluteFill style={{opacity: k}}><HacMau x={960} y={905} s={1.5} /></AbsoluteFill>
    </Nen>
  );
};
export const NuotTen: React.FC = () => { // cái tên bị nuốt vào bụng
  const f = useCurrentFrame(), k = len(f, 18, 40);
  return <Svg><g transform={`translate(${1180 - 270 * k} ${330 + 440 * k}) scale(${1 - 0.8 * k})`} opacity={k >= 1 ? 0 : 1}><rect x={-190} y={-70} width={380} height={130} rx={30} fill="#fffdf4" {...V} strokeWidth={7} /><ChuT x={0} y={22} s={64} f="#4b1f52">Hắc Mẫu</ChuT></g></Svg>;
};
export const MuaTien: React.FC<{n?: number}> = ({n = 34}) => { const f = useCurrentFrame(); return <Svg>{Array.from({length: n}, (_, i) => { const x = random(`mt${i}`) * 1920, y = ((f * (9 + random(`mv${i}`) * 7) + random(`my${i}`) * 1200) % 1240) - 80; return <g key={i} transform={`translate(${x} ${y}) rotate(${Math.sin(f / 9 + i) * 34}) scale(${0.8 + random(`ms${i}`) * 0.5})`}><TienXap /></g>; })}</Svg>; };
// ba tờ lịch năm; ô cuối là một người
export const LichBaNam: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Nen mau="#3c2a34"><Svg>{[0, 1, 2, 3].map((i) => { const x = 330 + i * 420, t = i * 9, nop = i === 3; return f < t ? null : <g key={i} transform={`translate(${x} 540) scale(${nay(f, t) * (nop ? 1.12 : 1)})`}>
      <rect x={-160} y={-220} width={320} height={440} rx={14} fill={nop ? '#2a1626' : '#fffdf4'} {...V} strokeWidth={8} /><rect x={-160} y={-220} width={320} height={96} rx={14} fill={nop ? '#4b1f52' : '#c22a22'} {...V} strokeWidth={8} /><ChuT x={0} y={-154} s={50} f="#fff">{nop ? 'NỘP' : `NĂM ${i + 1}`}</ChuT>
      {nop ? <g fill="#cfd4de" opacity={0.9}><circle cx={0} cy={-20} r={54} /><path d="M -70 160 Q -70 46 0 46 Q 70 46 70 160 Z" /></g> : <g><circle cx={0} cy={50} r={74} fill="#ffe7a0" {...V} /><path d="M -110 170 H 110" stroke="#b9b3a4" strokeWidth={8} /></g>}
    </g>; })}</Svg></Nen>
  );
};
// tờ giấy có ngày sinh và chữ ký (chữ ký ở đây viết ngay ngắn, chưa để lộ con giun)
export const GiayNhan: React.FC<{goi?: number}> = ({goi = 1e9}) => {
  const f = useCurrentFrame(), a = len(f, 24, 44), b = len(f, 52, 72);
  return (
    <Nen mau="#40242f"><Svg><g transform="rotate(-2 960 540)"><rect x={500} y={70} width={920} height={960} fill="#f3e6c4" {...V} strokeWidth={9} /><path d="M 590 210 H 1330 M 590 280 H 1330 M 590 350 H 1120" stroke="#b9a884" strokeWidth={14} strokeLinecap="round" />
      <text x={590} y={510} fontFamily={PHONT} fontWeight={800} fontSize={52} fill={VIEN}>Ngày giờ sinh</text><rect x={590} y={540} width={740} height={96} fill="#fffdf4" {...V} /><path d="M 630 600 h 90 m 40 0 h 130 m 40 0 h 90 m 40 0 h 130" stroke="#1f3f8a" strokeWidth={15} strokeLinecap="round" strokeDasharray={700} strokeDashoffset={700 * (1 - a)} />
      <text x={590} y={740} fontFamily={PHONT} fontWeight={800} fontSize={52} fill={VIEN}>Ký tên</text><rect x={590} y={770} width={740} height={170} fill="#fffdf4" {...V} /><path d="M 700 880 C 740 780 790 780 780 860 S 860 900 900 830 S 980 900 1050 840 L 1220 830" fill="none" stroke="#1f3f8a" strokeWidth={13} strokeLinecap="round" strokeDasharray={900} strokeDashoffset={900 * (1 - b)} />
    </g></Svg>
      {f >= goi ? <TayDai x0={2050} y0={760} x1={1330} y1={690} s={2.4} kieu="ngua" xoay={190} ra={[[goi, 0], [goi + 16, 1]]} /> : null}</Nen>
  );
};
// ngưỡng cửa: bên trái ngoài sáng, bên phải trong tối; người nộp là một dáng trơn
const DangNguoi: React.FC<{x: number; y: number; s?: number; mau?: string; xoay?: number; troi?: boolean; buoc?: number}> = ({x, y, s = 1, mau = '#d9d2c4', xoay = 0, troi, buoc = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${xoay}) scale(${s})`}><path d={`M -26 -100 L ${-26 - buoc * 34} 0 M 26 -100 L ${26 + buoc * 40} ${-buoc * 14}`} stroke={VIEN} strokeWidth={44} strokeLinecap="round" /><path d={`M -26 -100 L ${-26 - buoc * 34} 0 M 26 -100 L ${26 + buoc * 40} ${-buoc * 14}`} stroke={mau} strokeWidth={32} strokeLinecap="round" /><path d="M -58 -80 Q -72 -250 0 -254 Q 72 -250 58 -80 Z" fill={mau} {...V} /><circle cx={0} cy={-330} r={88} fill={mau} {...V} />{troi ? <path d="M -62 -200 Q 0 -180 62 -200 M -64 -160 Q 0 -140 64 -160 M -62 -120 Q 0 -100 62 -120" stroke="#a5702c" strokeWidth={15} fill="none" strokeLinecap="round" /> : null}</g>
);
export const Nguong: React.FC<{kieu: 'buoc' | 'doi' | 'cung'}> = ({kieu}) => {
  const f = useCurrentFrame(), k = len(f, 10, 78), v = len(f, 0, 16), r = interpolate(f, [16, 34], [0, 1], clamp);
  return (
    <Nen mau="#d9c79c"><Svg>
      <rect x={-20} y={820} width={1960} height={280} fill="#a9805a" /><path d="M 0 820 H 1920" {...V} strokeWidth={8} />
      <rect x={1060} y={90} width={620} height={750} fill="#5e2620" {...V} strokeWidth={10} /><rect x={1120} y={150} width={500} height={690} fill="#0b0910" {...V} />
      <radialGradient id="ng-am"><stop offset={0} stopColor="#f0b45a" stopOpacity={0.7} /><stop offset={1} stopColor="#f0b45a" stopOpacity={0} /></radialGradient><ellipse cx={1370} cy={560} rx={240} ry={320} fill="url(#ng-am)" />
      {kieu === 'cung' ? [1010, 960, 910, 1740, 1790].map((x, i) => f < i * 8 ? null : <g key={x} transform={`translate(${x} 830) scale(${nay(f, i * 8)})`}><rect x={-11} y={-110} width={22} height={110} fill="#c8102e" {...V} strokeWidth={4} /><path transform={`translate(0 -132) scale(1 ${1 + Math.sin(f / 3 + i) * 0.15})`} d="M 0 -30 Q 16 0 0 18 Q -16 0 0 -30 Z" fill="#ffd257" {...V} strokeWidth={3} /></g>) : null}
      {kieu === 'buoc' ? <DangNguoi x={620 + 740 * k} y={900 - 10 * Math.abs(Math.sin(f / 6))} s={1.35} buoc={Math.abs(Math.sin(f / 9))} mau="#cfc6b4" /> : null}
      {kieu === 'doi' ? <><DangNguoi x={460 + 460 * v - 330 * r} y={900} s={1.2} mau="#8f8573" buoc={0.7} /><DangNguoi x={260 + 460 * v - 660 * r} y={345 + 520 * r - 160 * Math.sin(Math.PI * r)} s={1.1} xoay={90 - 360 * r} troi /></> : null}
      <rect x={1030} y={820} width={680} height={52} rx={8} fill="#8a2a20" {...V} strokeWidth={8} />
      {kieu === 'doi' && f >= 16 ? <g transform={`translate(1370 400) scale(${nay(f, 16) * 1.1})`}><ChuT x={0} y={30} s={100} f="#ff5a4a" vien="#1b1414">BẬT RA!</ChuT></g> : null}
      {kieu === 'cung' ? <g transform="translate(1370 60)"><rect x={-280} y={-46} width={560} height={104} rx={10} fill="#1d3a6a" {...V} strokeWidth={7} /><ChuT x={0} y={26} s={62} f="#f2d27a">BÍCH VÂN QUÁN</ChuT></g> : null}
    </Svg></Nen>
  );
};
export const TrangHan: React.FC = () => {
  const f = useCurrentFrame(), g = interpolate(f, [0, 34], [-60, 0], clamp);
  return <Nen mau="#141a34"><Svg>{Array.from({length: 26}, (_, i) => <circle key={i} cx={random(`s${i}`) * 1920} cy={random(`t${i}`) * 700} r={3} fill="#fff" opacity={0.6} />)}<circle cx={620} cy={470} r={290} fill="#ffeeb0" {...V} strokeWidth={9} /><circle cx={540} cy={400} r={44} fill="#f0dc94" /><circle cx={720} cy={560} r={64} fill="#f0dc94" />
    <g transform="translate(1360 470)"><circle r={250} fill="#fffdf4" {...V} strokeWidth={12} />{Array.from({length: 12}, (_, i) => <path key={i} transform={`rotate(${i * 30})`} d="M 0 -216 v 28" {...V} strokeWidth={9} />)}<path transform={`rotate(${g})`} d="M 0 0 V -180" {...V} strokeWidth={14} /><path transform={`rotate(${g / 12})`} d="M 0 0 V -120" {...V} strokeWidth={20} /><circle r={14} fill="#c22a22" /></g>
    {f >= 34 ? <g transform={`translate(960 910) scale(${nay(f, 34)})`}><ChuT x={0} y={40} s={130} f="#ff6a5a" vien="#1b1414">HẾT HẠN</ChuT></g> : null}</Svg></Nen>;
};
// bàn tay lớn úp lấy cả căn nhà
export const LayNha: React.FC = () => {
  const f = useCurrentFrame(), k = len(f, 14, 46), l = f > 46 ? len(f, 48, 74) : 0;
  return (
    <Nen mau="#1b2140"><Svg><circle cx={1560} cy={210} r={100} fill="#ffeeb0" {...V} /><rect x={-20} y={860} width={1960} height={240} fill="#2f4a3c" /><path d="M 0 860 H 1920" {...V} strokeWidth={8} />
      <g transform={`translate(960 ${866 - 170 * l}) rotate(${Math.sin(f / 3) * 2.5 * (k > 0.9 ? 1 : 0)})`}><rect x={-330} y={-280} width={660} height={280} fill="#f4f1e8" {...V} strokeWidth={8} /><rect x={-170} y={-400} width={340} height={400} fill="#fbf9f2" {...V} strokeWidth={8} /><rect x={-200} y={-430} width={400} height={36} fill="#cfc8b8" {...V} /><rect x={-50} y={-140} width={100} height={140} fill="#5b3a2a" {...V} />{[-260, -90, 90, 260].map((x) => <rect key={x} x={x - 34} y={-230} width={68} height={70} fill="#ffdf8a" {...V} />)}</g>
      <g transform={`translate(960 ${-640 + 640 * k - 170 * l})`}><path d="M -110 -260 L -90 250 H 90 L 110 -260 Z" fill="#4b1f52" {...V} strokeWidth={10} /><path d="M -108 170 H 108" stroke="#e3b43c" strokeWidth={26} />{[-330, -170, 170, 330].map((x) => <g key={x}><path d={`M ${x * 0.42} 360 Q ${x} 350 ${x} 560`} fill="none" stroke={VIEN} strokeWidth={92} strokeLinecap="round" /><path d={`M ${x * 0.42} 360 Q ${x} 350 ${x} 560`} fill="none" stroke="#4a3f5c" strokeWidth={74} strokeLinecap="round" /></g>)}<ellipse cx={0} cy={330} rx={210} ry={120} fill="#4a3f5c" {...V} strokeWidth={10} /></g>
    </Svg></Nen>
  );
};
// cánh cửa nhà họ Tiêu ban đêm bị gõ dồn. muc 1..3
export const GoCua: React.FC<{muc: 1 | 2 | 3}> = ({muc}) => {
  const f = useCurrentFrame(), T = [22, 13, 7][muc - 1], p = f % T, r = p < 5 ? (1 - p / 5) * [5, 12, 24][muc - 1] : 0;
  const cho: [number, number][] = [[760, 420], [1160, 560], [840, 740], [1120, 330], [960, 540], [1180, 800]];
  return (
    <Nen mau={['#2b2f4c', '#262440', '#241a34'][muc - 1]}><Svg>
      <g transform={`translate(${(Math.floor(f / T) % 2 ? 1 : -1) * r} 0)`}><rect x={560} y={60} width={800} height={1060} fill="#4a2c22" {...V} strokeWidth={10} /><rect x={610} y={110} width={340} height={1000} fill="#6b3f2c" {...V} /><rect x={970} y={110} width={340} height={1000} fill="#6b3f2c" {...V} />{[660, 1020].map((x) => <g key={x}><rect x={x} y={180} width={240} height={330} fill="#7d4c36" {...V} /><rect x={x} y={600} width={240} height={360} fill="#7d4c36" {...V} /></g>)}<circle cx={920} cy={590} r={20} fill="#e3b43c" {...V} /><circle cx={1000} cy={590} r={20} fill="#e3b43c" {...V} /></g>
      {cho.slice(0, [1, 3, 6][muc - 1]).map(([x, y], i) => { const q = (f + i * 3) % T; return q > 6 ? null : <g key={i} fill="none" stroke="#fff6d8" strokeWidth={9} opacity={1 - q / 7}><circle cx={x} cy={y} r={30 + q * 14} /><circle cx={x} cy={y} r={60 + q * 18} /></g>; })}
      <g transform={`translate(${muc === 2 ? 1620 : 300} 330) scale(${1 + (p < 4 ? 0.12 : 0)}) rotate(${muc === 2 ? 7 : -7})`}><ChuT x={0} y={0} s={[96, 124, 158][muc - 1]} f={['#fff6d8', '#ffc27a', '#ff6a5a'][muc - 1]} vien="#1b1414">{['cốc', 'CỘC', 'RẦM'][muc - 1]}</ChuT></g>
      {muc === 3 ? <g transform={`translate(1640 760) rotate(${Math.sin(f / 2) * 3})`}><rect x={-120} y={-200} width={240} height={380} rx={16} fill="#2a2a32" {...V} strokeWidth={8} /><circle cx={0} cy={-90} r={62} fill="#55585f" {...V} /><circle cx={0} cy={80} r={82 + (f % 6) * 2} fill="#55585f" {...V} />{[0, 1].map((i) => <path key={i} d={`M ${-150 - i * 44} -60 q -30 60 0 120`} fill="none" stroke="#9fd0e2" strokeWidth={10} strokeLinecap="round" strokeDasharray="14 18" />)}</g> : null}
    </Svg></Nen>
  );
};
// sáu cánh tay, mỗi tay một kiểu áo của một người khác nhau, lần lượt hiện. Lặng, không đùa
const AO: [string, string, 'tron' | 'soc' | 'bong' | 'khuy' | 'vien' | 'len'][] = [['#c9d6e2', '#5f7fa8', 'soc'], ['#2f3a5c', '#f4f1ea', 'khuy'], ['#e6b8c4', '#c2506a', 'bong'], ['#f28a2e', '#fff6d8', 'vien'], ['#7f8f5a', '#5f6f3e', 'len'], ['#f4f1ea', '#b9b3a4', 'tron']];
export const SauTay: React.FC<{T?: number}> = ({T = 4.4}) => {
  const f = useCurrentFrame(), H: [number, number, number, number][] = [[-250, -330, -600, -400], [250, -330, 600, -400], [-330, -160, -700, -60], [330, -160, 700, -60], [-250, 40, -560, 270], [250, 40, 560, 270]];
  return (
    <Nen mau="#120d18"><Svg><radialGradient id="st"><stop offset={0} stopColor="#4a3560" /><stop offset={1} stopColor="#120d18" stopOpacity={0} /></radialGradient><ellipse cx={960} cy={560} rx={860} ry={560} fill="url(#st)" />
      <g transform="translate(960 640)">
        {H.map(([mx, my, x, y], i) => { const t = i * T, k = len(f, t, t + 9), [m, n, kieu] = AO[i], d = `M ${Math.sign(x) * 90} -110 Q ${mx} ${my} ${x} ${y + Math.sin(f / 26 + i) * 8}`; return k <= 0 ? null : (
          <g key={i} opacity={k} fill="none" strokeLinecap="round"><path d={d} stroke={VIEN} strokeWidth={104} /><path d={d} stroke={m} strokeWidth={88} />
            {kieu === 'soc' || kieu === 'len' ? <path d={d} stroke={n} strokeWidth={88} strokeLinecap="butt" strokeDasharray={kieu === 'soc' ? '12 34' : '7 13'} /> : kieu === 'bong' ? <path d={d} stroke={n} strokeWidth={22} strokeDasharray="1 62" /> : kieu === 'vien' ? <path d={d} stroke={n} strokeWidth={16} /> : null}
            <circle cx={x} cy={y + Math.sin(f / 26 + i) * 8} r={50} fill={kieu === 'khuy' ? n : m} {...V} strokeWidth={8} /><circle cx={x + Math.sign(x) * 34} cy={y + Math.sign(y) * 10 + Math.sin(f / 26 + i) * 8} r={44} fill={['#f3d2b2', '#e0b48c', '#f6ddc6', '#d9a77f', '#caa07c', '#eec4a0'][i]} {...V} strokeWidth={8} /></g>
        ); })}
        <path d="M -150 460 Q -190 -40 -90 -170 Q 0 -210 90 -170 Q 190 -40 150 460 Z" fill="#241530" {...V} strokeWidth={9} /><circle cx={0} cy={-310} r={150} fill="#241530" {...V} strokeWidth={9} /><path d="M -96 -430 L -76 -520 L -34 -466 L 0 -548 L 34 -466 L 76 -520 L 96 -430 Q 0 -470 -96 -430 Z" fill="#8c6c2a" {...V} strokeWidth={8} />
      </g></Svg></Nen>
  );
};

// ================================================================ hồi ức giao hàng
export const TayPhai: React.FC = () => { // nhìn xuống bàn tay phải của mình
  const f = useCurrentFrame(), k = len(f, 0, 12);
  return <Nen mau="#7a4a34"><Svg><path d="M 0 240 H 1920 M 0 560 H 1920 M 0 880 H 1920" stroke="#5e3826" strokeWidth={9} /><g transform={`translate(${1010} ${620 + 160 * (1 - k)}) rotate(${-8 + Math.sin(f / 5) * 1.5}) scale(1.2)`}>
    <path d="M 420 560 Q 300 330 90 120" stroke={VIEN} strokeWidth={250} fill="none" /><path d="M 420 560 Q 300 330 90 120" stroke="#262833" strokeWidth={230} fill="none" /><path d="M 226 330 L 90 440" stroke="#4a4d5c" strokeWidth={10} />
    {[[-250, -40, -20], [-190, -190, 0], [-70, -260, 0], [50, -230, 0]].map(([x, y], i) => <g key={i} strokeLinecap="round"><path d={`M 0 30 L ${x} ${y}`} stroke={VIEN} strokeWidth={98} /><path d={`M 0 30 L ${x} ${y}`} stroke="#f3d2b2" strokeWidth={82} /></g>)}<g strokeLinecap="round"><path d="M 40 60 L 190 -60" stroke={VIEN} strokeWidth={98} /><path d="M 40 60 L 190 -60" stroke="#f3d2b2" strokeWidth={82} /></g>
    <ellipse cx={0} cy={50} rx={160} ry={140} fill="#f3d2b2" {...V} strokeWidth={8} /><ellipse cx={0} cy={48} rx={150} ry={130} fill="#f3d2b2" /><path d="M -110 30 Q -20 -30 100 0 M -100 90 Q 0 20 60 130" stroke="#d9a987" strokeWidth={9} fill="none" strokeLinecap="round" />
  </g></Svg></Nen>;
};
export const MangThung: React.FC<{duong: [number, number][]; bieu?: [number, BieuCam][]; y?: number; dung?: boolean; mot?: boolean}> = ({duong, bieu = [[0, 'vui']], y = 1010, dung, mot}) => {
  const f = useCurrentFrame(), x = theoMoc(f, duong), n = dung ? 0 : Math.abs(Math.sin(f / 5)) * 12, dang = f < duong[duong.length - 1][0];
  return <><NguoiPhang x={duong.map(([a, b]) => [a, b] as [number, number])} y={y} s={1.05} vai={GH} seed="quy" quay={0.4} nhin={0.6} tayT={mot ? 20 : 158} tayP={158} bieu={bieu} /><Dat x={x} y={y - 428 - (dang ? n : 0)} s={0.92} xoay={-3}><ThungPhiToc /></Dat></>;
};
export const SoTu: React.FC = () => <g><rect x={-150} y={-470} width={300} height={470} rx={8} fill="#a56a3c" {...V} strokeWidth={6} /><path d="M 0 -460 V -10" {...V} /><circle cx={-20} cy={-230} r={9} fill="#e3b43c" {...V} strokeWidth={3} /><circle cx={20} cy={-230} r={9} fill="#e3b43c" {...V} strokeWidth={3} /></g>;
export const PhieuNhanThay: React.FC<{tien?: number}> = ({tien = 90}) => {
  const f = useCurrentFrame(), k = len(f, 0, 12);
  return (
    <Nen mau="#5a4030"><Svg>
      <g transform={`translate(0 ${(1 - k) * 700}) rotate(2 960 540)`}><path d="M 960 1200 L 1420 760" stroke={VIEN} strokeWidth={0} /><rect x={510} y={90} width={900} height={900} fill="#fbf8ee" {...V} strokeWidth={9} /><ChuT x={960} y={230} s={82}>PHIẾU NHẬN THAY</ChuT><path d="M 590 270 H 1330" {...V} strokeWidth={7} /><text x={600} y={400} fontFamily={PHONT} fontWeight={800} fontSize={50} fill={VIEN}>Ngày giờ sinh:</text><path d="M 980 404 H 1330" {...V} strokeDasharray="12 10" /><path d="M 600 480 H 1330 M 600 540 H 1250" stroke="#d8d2c2" strokeWidth={7} strokeLinecap="round" /><rect x={760} y={620} width={560} height={270} rx={10} fill="#fffdf4" {...V} /><text x={790} y={690} fontFamily={PHONT} fontWeight={800} fontSize={48} fill={VIEN}>Ký tên</text></g>
      {f >= tien ? <g transform={`translate(1560 760) rotate(-9) scale(${nay(f, tien) * 2.1})`}><TienXap /><g transform="translate(0 74)"><rect x={-74} y={-28} width={148} height={54} rx={10} fill="#fff6d8" {...V} strokeWidth={4} /><ChuT x={0} y={12} s={34} f="#c22a22">200 tệ</ChuT></g></g> : null}
      <g transform={`translate(${250} ${880 + (1 - k) * 500})`}><path d="M -300 300 L 260 -60" stroke={VIEN} strokeWidth={150} /><path d="M -300 300 L 260 -60" stroke="#1b1b22" strokeWidth={132} /><path d="M 200 -22 L 260 -60" stroke="#f4f1ea" strokeWidth={134} /><circle cx={300} cy={-84} r={70} fill="#eec9a8" {...V} strokeWidth={8} /></g>
    </Svg></Nen>
  );
};
export const NhanDan: React.FC<{x: number; y: number; s?: number; tu?: number}> = ({x, y, s = 1, tu = 10}) => { const f = useCurrentFrame(); if (f < tu) return null; const k = interpolate(f, [tu, tu + 5], [2.6, 1], clamp); return <Svg><g transform={`translate(${x} ${y}) rotate(-7) scale(${s * k})`} opacity={interpolate(f, [tu, tu + 3], [0, 1], clamp)}><rect x={-96} y={-38} width={192} height={76} rx={8} fill="#f28a2e" {...V} /><ChuT x={0} y={13} s={36} f="#fff">PHI TỐC</ChuT></g></Svg>; };

// ================================================================ mảnh ghép (6.5)
export const ManhGhep: React.FC = () => { // bốn mảnh ghép lần lượt sập vào khung; nét vẽ bên trong là các manh mối
  const f = useCurrentFrame(), M: [number, number, string, React.ReactNode][] = [
    [-240, -170, '#f3d9a0', <g key="a" transform="scale(1.25)"><path d="M -90 10 q 24 -40 46 -6 t 46 -2 q 20 -34 40 0 t 44 -4" fill="none" stroke="#1f3f8a" strokeWidth={12} strokeLinecap="round" /></g>],
    [240, -170, '#e6b98c', <g key="b" transform="translate(-6 120) scale(.62)"><ThungPhiToc /></g>],
    [-240, 170, '#bcd6e2', <g key="c"><rect x={-78} y={-96} width={156} height={192} rx={12} fill="#2f4a6e" {...V} /><rect x={-54} y={-70} width={108} height={48} rx={6} fill="#f6f1e2" {...V} strokeWidth={4} /></g>],
    [240, 170, '#cfe0c2', <g key="d"><path d="M -110 0 Q -40 -70 60 -50 Q 120 -30 110 14 Q 40 54 -40 42 Q -100 34 -110 0 Z" fill="#d98a4a" {...V} strokeWidth={7} /></g>]];
  return (
    <Nen mau="#33283a"><Svg><g transform="translate(960 520)"><rect x={-500} y={-360} width={1000} height={720} rx={16} fill="#241b2a" {...V} strokeWidth={14} />
      {M.map(([x, y, m, n], i) => { const t = 8 + i * 22, k = len(f, t, t + 10); return <g key={i} transform={`translate(${x + (x < 0 ? -900 : 900) * (1 - k)} ${y + (y < 0 ? -300 : 300) * (1 - k)}) rotate(${(1 - k) * 60})`}><path d="M -230 -160 H 230 V 160 H -230 Z" fill={m} {...V} strokeWidth={8} />{n}</g>; })}
      {[0, 1, 2, 3].map((i) => { const t = 18 + i * 22, q = f - t; return q < 0 || q > 8 ? null : <circle key={i} cx={M[i][0]} cy={M[i][1]} r={130 + q * 20} fill="none" stroke="#fff6d8" strokeWidth={10} opacity={1 - q / 9} />; })}
      <circle cx={0} cy={0} r={54} fill="#fff6d8" {...V} strokeWidth={8} opacity={len(f, 88, 96)} /><g opacity={len(f, 88, 96)}><ChuT x={0} y={30} s={84} f="#c22a22">!</ChuT></g>
    </g></Svg></Nen>
  );
};
export const TaiKhoan: React.FC = () => { // ứng dụng giao hàng: tài khoản của người khác, rồi đăng xuất
  const f = useCurrentFrame(), t = f > 66;
  return (
    <Nen mau="#5a4030"><Svg><g transform="translate(960 560)"><rect x={-300} y={-500} width={600} height={1160} rx={60} fill="#1c1b22" {...V} strokeWidth={10} /><rect x={-262} y={-440} width={524} height={1060} rx={26} fill="#fff6ea" /><rect x={-262} y={-440} width={524} height={130} rx={26} fill="#f28a2e" /><ChuT x={0} y={-352} s={62} f="#fff">PHI TỐC</ChuT>
      <circle cx={0} cy={-150} r={96} fill="#cfd4de" {...V} strokeWidth={7} /><circle cx={0} cy={-176} r={36} fill="#5d6472" /><path d="M -62 -84 Q 0 -160 62 -84" fill="#5d6472" /><ChuT x={0} y={20} s={44}>Tài khoản:</ChuT><ChuT x={0} y={84} s={52} f="#c22a22">người khác</ChuT>
      <rect x={-200} y={160} width={400} height={110} rx={24} fill={t ? '#8f949e' : '#4f9a5a'} {...V} strokeWidth={6} /><ChuT x={0} y={234} s={48} f="#fff">{t ? 'ĐÃ NGHỈ' : 'ĐANG GIAO'}</ChuT></g></Svg></Nen>
  );
};
export const HangThayThi: React.FC = () => { // cuộc thi: ai cũng điền và ký, chồng bài cao dần
  const f = useCurrentFrame();
  return (
    <Nen mau="#e8dfc8"><Svg><rect x={-20} y={800} width={1960} height={300} fill="#a9805a" /><path d="M 0 800 H 1920" {...V} strokeWidth={8} /><g transform="translate(960 130)"><rect x={-560} y={-76} width={1120} height={140} rx={12} fill="#c22a22" {...V} strokeWidth={8} /><ChuT x={0} y={24} s={78} f="#fff6d8">TUYỂN THỢ TRỪ TÀ</ChuT></g></Svg>
      {['dv-dao-si', 'hm001-linh-muc', 'hm001-phap-su', 'dv-thay-cung'].map((v, i) => <NguoiPhang key={v} x={230 + i * 300} y={960} s={0.92} vai={v} seed={v} quay={0.3} nhinY={0.7} cui={0.2} tayP={44 + Math.sin(f / 2.4 + i) * 8} cam={{P: 'butBi', T: <g transform="translate(0 -20)"><rect x={-44} y={-56} width={88} height={112} fill="#fbf8ee" {...V} strokeWidth={4} /><path d="M -30 -34 H 30 M -30 -14 H 20" stroke="#b9b3a4" strokeWidth={5} /><path d="M -26 26 q 12 -16 22 0 t 26 -4" fill="none" stroke="#1f3f8a" strokeWidth={5} /></g>}} tayT={66} bieu={[[0, 'coNen']]} />)}
      <Svg>{Array.from({length: 16}, (_, i) => f < 10 + i * 6 ? null : <g key={i} transform={`translate(${1600 + (random(`cb${i}`) - 0.5) * 34} ${950 - i * 27}) rotate(${(random(`cr${i}`) - 0.5) * 6})`}><path d="M -140 0 L -110 -26 H 130 L 110 0 Z" fill="#fbf8ee" {...V} strokeWidth={5} /></g>)}</Svg></Nen>
  );
};
// hai chữ ký trượt lại, chồng khít
export const KhopChuKy: React.FC<{giu?: number}> = ({giu = 34}) => {
  const f = useCurrentFrame(), k = len(f, 8, giu);
  const p = `M ${Array.from({length: 61}, (_, i) => { const t = i / 60; return `${-330 + t * 660} ${Math.sin(t * 24) * (46 - 18 * t) + Math.sin(t * 9) * 16}`; }).join(' L ')}`;
  const to = (b: number, c: string, chu: string, m: string) => <g transform={`translate(${960 + b * 430 * (1 - k)} ${540 + b * 190 * (1 - k)})`}><rect x={-440} y={-210} width={880} height={400} rx={12} fill={m} {...V} strokeWidth={8} opacity={b > 0 ? 1 - 0.45 * k : 1} /><text x={-400} y={-140} fontFamily={PHONT} fontWeight={800} fontSize={46} fill={VIEN} opacity={1 - k}>{chu}</text><path d={p} fill="none" stroke={c} strokeWidth={17} strokeLinecap="round" strokeLinejoin="round" /></g>;
  return <Nen mau="#2a2230"><Svg>{to(-1, '#1f3f8a', 'Ba năm trước', '#e9d9ac')}{to(1, '#1f3f8a', 'Bài thi', '#fbf8ee')}{f > giu ? <g transform={`translate(960 870) scale(${nay(f, giu)})`}><ChuT x={0} y={30} s={110} f="#ff6a5a" vien="#1b1414">MỘT NGƯỜI</ChuT></g> : null}</Svg></Nen>;
};
// đúng khung chương 3: năm bàn tay ngửa đón
const NAM: [number, number, number, number][] = [[520, 640, -60, 180], [700, 470, -30, 205], [960, 400, 0, -90], [1220, 470, -30, -25], [1400, 640, -60, 0]];
export const NamTayDon: React.FC = () => <CuaCan am={[[0, 0], [20, 1]]}>{NAM.map(([x, y, c, g], i) => <TayDai key={i} x0={860 + i * 50} y0={620} x1={x} y1={y} s={1.5} cong={c + 60} kieu="ngua" xoay={g} pha={i * 1.4} />)}<NguoiPhang x={960} y={1250} s={1.25} vai="hm001-quy-ao-thun" seed="quy" lung /></CuaCan>;
export const TraThe: React.FC = () => <CuaCan><TayDai x0={900} y0={520} x1={1010} y1={690} s={2.2} cong={-20} the={0} ra={[[0, 0.55], [18, 1]]} /></CuaCan>;
// con gà được sờ nắn trước ngày giỗ
export const NanGa: React.FC = () => {
  const f = useCurrentFrame(), b = Math.sin(f / 4) * 14;
  return (
    <Nen mau="#e6d3a4"><Svg><rect x={-20} y={820} width={1960} height={280} fill="#b98a5a" /><path d="M 0 820 H 1920" {...V} strokeWidth={8} />
      <g transform="translate(1500 330)"><rect x={-190} y={-210} width={380} height={440} rx={14} fill="#fffdf4" {...V} strokeWidth={8} /><rect x={-190} y={-210} width={380} height={96} rx={14} fill="#c22a22" {...V} strokeWidth={8} /><ChuT x={0} y={-142} s={56} f="#fff">NGÀY MAI</ChuT><ChuT x={0} y={90} s={150}>GIỖ</ChuT></g>
      <g transform="translate(860 830)"><path d="M -60 -20 V 20 M 40 -20 V 20" stroke="#e39a2e" strokeWidth={20} strokeLinecap="round" /><path d={`M -250 -250 Q -350 -330 -330 -180 Q -300 0 ${-20} 0 Q 200 0 210 -200 Q 220 -330 170 -400 Q 90 -440 60 -330 Q 0 -230 -120 -240 Z`} fill="#c9682e" {...V} strokeWidth={9} /><path d="M -140 -160 Q -40 -60 60 -160 Q 20 -40 -70 -50 Q -140 -70 -140 -160 Z" fill="#a34f1f" {...V} /><path d="M 90 -420 Q 80 -480 112 -450 Q 126 -500 146 -448 Q 186 -470 172 -410 Z" fill="#d0262e" {...V} /><path d="M 196 -360 L 262 -338 L 200 -318 Z" fill="#e3b43c" {...V} /><ellipse cx={150} cy={-360} rx={19} ry={22} fill="#fff" {...V} strokeWidth={4} /><circle cx={154 + (f % 40 < 20 ? 6 : -6)} cy={-358} r={8} fill={VIEN} /></g>
      {[-1, 1].map((d) => <g key={d} transform={`translate(${800 + d * (270 + b)} ${640 + d * 20})`}><path d={`M 0 0 L ${d * 1300} -297`} stroke={VIEN} strokeWidth={132} /><path d={`M 0 0 L ${d * 1300} -297`} stroke="#1b1b22" strokeWidth={114} /><path d={`M ${d * 40} -9 L ${d * 96} -22`} stroke="#f4f1ea" strokeWidth={116} /><circle r={72} fill="#f0d2b4" {...V} strokeWidth={8} /></g>)}
    </Svg></Nen>
  );
};

// ================================================================ Trác dạy trấn quỷ; điện thoại
export const DanVaoKhong: React.FC = () => { // lá bùa dán vào khoảng không rồi rơi
  const f = useCurrentFrame() % 46, k = len(f, 0, 12), r = interpolate(f, [18, 42], [0, 1], clamp);
  return <Svg><g transform={`translate(${1290 + 78 * k + Math.sin(r * 9) * 40} ${620 - 190 * k + r * r * 520}) rotate(${Math.sin(r * 8) * 34})`}><rect x={-42} y={-80} width={84} height={160} fill="#f4c531" {...V} /><path d="M 0 -58 V -30 M -22 -26 H 22 M -18 -4 q 18 20 36 0 M 0 14 V 56 M -18 40 l 18 18 l 18 -18" stroke="#c2262e" strokeWidth={7} fill="none" strokeLinecap="round" /></g>{f >= 12 && f < 18 ? <g transform="translate(1368 430) scale(.7)"><path d="M -100 -40 L -140 -60 M 100 -40 L 140 -60 M -90 60 L -130 84 M 90 60 L 130 84" stroke="#fff6d8" strokeWidth={10} strokeLinecap="round" /></g> : null}</Svg>;
};
export const MaiNhan: React.FC<{vay?: boolean}> = ({vay}) => { // nó quay lưng, mải cúi về một phía; sau lưng có người vẫy mà nó không thấy (gieo M11)
  const f = useCurrentFrame();
  return (
    <Nen mau="#17111e"><Svg><radialGradient id="mn"><stop offset={0} stopColor="#f0b45a" stopOpacity={0.75} /><stop offset={1} stopColor="#f0b45a" stopOpacity={0} /></radialGradient><ellipse cx={1330} cy={620} rx={560} ry={520} fill="url(#mn)" /><rect x={-20} y={950} width={1960} height={150} fill="#0d0912" /></Svg>
      <HacMau x={1150} y={990} s={1.35} />
      <Svg><g transform="translate(1590 990)"><path d="M -46 -60 Q -58 -190 0 -194 Q 58 -190 46 -60 L 34 0 H -34 Z" fill="#cfc6b4" {...V} strokeWidth={6} /><circle cx={0} cy={-258} r={74} fill="#cfc6b4" {...V} strokeWidth={6} /></g></Svg>
      {vay ? <NguoiPhang x={460} y={990} s={1.1} vai="hm001-khach-1" seed="vay" quay={0.4} tayT={130 + Math.sin(f / 2.5) * 24} tayP={130 - Math.sin(f / 2.5) * 24} bieu={[[0, 'haHoc']]} /> : null}
      {vay ? <Svg>{[0, 1, 2].map((i) => <path key={i} d={`M ${640 + i * 46} ${560 - i * 12} q 26 40 0 80`} fill="none" stroke="#fff6d8" strokeWidth={9} strokeLinecap="round" opacity={(f / 6) % 3 > i ? 0.9 : 0.2} />)}</Svg> : null}</Nen>
  );
};
export const ManDienThoai: React.FC<{kieu: 'goi' | 'nghe' | 'tat' | 'ngung'}> = ({kieu}) => {
  const f = useCurrentFrame(), l = kieu === 'goi' ? Math.sin(f * 2.2) * 9 : 0;
  return (
    <Nen mau="#5a3426"><Svg><path d="M 0 300 H 1920 M 0 700 H 1920" stroke="#462619" strokeWidth={9} />
      <g transform={`translate(${960 + l} 560)`}><rect x={-310} y={-520} width={620} height={1200} rx={64} fill="#17161b" {...V} strokeWidth={11} /><rect x={-270} y={-460} width={540} height={1100} rx={28} fill={kieu === 'tat' ? '#0b0a0e' : kieu === 'ngung' ? '#23262e' : '#20443f'} />
        {kieu === 'goi' ? <><circle cx={0} cy={-210} r={104} fill="#8fa3a0" {...V} strokeWidth={7} /><ChuT x={0} y={-160} s={150} f="#20443f">?</ChuT><ChuT x={0} y={10} s={76} f="#fff">Số lạ</ChuT><ChuT x={0} y={76} s={40} f="#bcd6d0">đang gọi đến…</ChuT><g transform={`translate(0 260) scale(${1 + 0.08 * Math.sin(f / 2)})`}><circle cx={-130} r={64} fill="#c22a22" {...V} strokeWidth={6} /><circle cx={130} r={64} fill="#4f9a5a" {...V} strokeWidth={6} /></g></> : null}
        {kieu === 'nghe' ? <><ChuT x={0} y={-300} s={66} f="#fff">Số lạ</ChuT><path d={`M -240 0 ${Array.from({length: 48}, (_, i) => `L ${-240 + i * 10.2} ${Math.sin(i * 1.7 + f / 2) * 74 * Math.abs(Math.sin(i / 7 + f / 11)) * (0.4 + 0.6 * random(`sa${i}-${Math.floor(f / 3)}`))}`).join(' ')}`} fill="none" stroke="#9fe0dc" strokeWidth={8} strokeLinejoin="round" />{[0, 1, 2].map((i) => { const t = ((f + i * 16) % 48) / 48; return <circle key={i} cx={-150 + i * 150} cy={560 - t * 460} r={12 + i * 5} fill="none" stroke="#bfeceb" strokeWidth={5} opacity={1 - t} />; })}</> : null}
        {kieu === 'tat' ? <path d="M -230 -420 L -60 -420 L -250 60 Z" fill="#fff" opacity={0.08} /> : null}
        {kieu === 'ngung' ? <><circle cx={0} cy={-190} r={96} fill="none" stroke="#c22a22" strokeWidth={26} /><path d="M -66 -124 L 66 -256" stroke="#c22a22" strokeWidth={26} /><ChuT x={0} y={20} s={50} f="#fff">Số máy này</ChuT><ChuT x={0} y={90} s={50} f="#fff">đã ngừng sử dụng</ChuT></> : null}
      </g></Svg></Nen>
  );
};
export const GonNuoc: React.FC = () => { const f = useCurrentFrame(); return <g>{[0, 1, 2, 3].map((i) => { const t = ((f + i * 15) % 60) / 60; return <ellipse key={i} cx={0} cy={0} rx={60 + t * 520} ry={(60 + t * 520) * 0.62} fill="none" stroke="#9fd6e6" strokeWidth={9 * (1 - t) + 2} opacity={0.8 * (1 - t)} />; })}</g>; };
// tay bên kia của Khang nắm vạt áo (thân nghiêng che mất tay này), run nhẹ. x: chỗ Khang đứng, y 1010, s 1.1
export const NamVat: React.FC<{x: number; mau: string}> = ({x, mau}) => { const f = useCurrentFrame(), l = Math.sin(f * 1.7) * 1.6; const p = `M ${x - 80} 838 L ${x - 54 + l} 918`; return <Svg><path d={p} stroke={VIEN} strokeWidth={36} strokeLinecap="round" /><path d={p} stroke={mau} strokeWidth={26} strokeLinecap="round" /><circle cx={x - 52 + l} cy={924} r={16} fill="#fbdfc8" {...V} />{[-52, 52].map((b) => <path key={b} d={`M ${x + b - 14} 916 l -10 -26 M ${x + b + 4} 912 l 2 -28 M ${x + b + 18} 920 l 14 -22`} stroke="#8f211d" strokeWidth={4.5} strokeLinecap="round" />)}</Svg>; };
