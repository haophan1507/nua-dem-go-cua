// Đồ riêng chương 10 hm001. Thời gian trong component là khung hình tính từ đầu nhịp.
import React from 'react';
import {AbsoluteFill, interpolate, random, useCurrentFrame} from 'remotion';
import {chuTay} from '../../../hoat-hinh/GiayViet';
import {clamp, ease, theoMoc, type Moc} from '../../../hoat-hinh/dong';
import {NguoiPhang} from '../../../hoat-hinh/phang/NguoiPhang';
import {DOAN} from '../../../hoat-hinh/phang/vai';
import type {Tg, Them} from '../../../hoat-hinh/phang/nhip';
import {VIEN} from '../../../hoat-hinh/phang/toc';
import {BinhCuuHoa} from './do-hm001';
import {Bong, ChuT, Dat, Nay, Svg, lop, nay} from './do-ch01';
import {V, themVai} from './do-ch09';

const PH = 'Arial, "Segoe UI", sans-serif';
themVai('hm001-ong-tieu-trai', {...DOAN['hm001-ong-tieu-khong-kinh'], ten: 'Ông Tiêu trong trại tạm giam', kieuToc: 'ngan', ao: {kieu: 'thun', mau: '#6f8199', phu: '#6f8199'}, quan: {mau: '#5b6a80'}});
themVai('hm001-khang-vest-do', {...DOAN['hm001-khang-vest'], ten: 'Khang mặc vest, đỏ mặt', da: '#f2917f'});
const lam = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], {...clamp, easing: ease});
export const Nen: React.FC<{m: string}> = ({m}) => <AbsoluteFill style={{background: m}} />;

// ---------------------------------------------------------------- tay áo thò vào khung: từ (0,0) là lòng bàn tay, cánh tay chạy về phía (dx, dy)
export const TayTo: React.FC<{x: number; y: number; dx: number; dy: number; mau: string; da?: string; r?: number}> = ({x, y, dx, dy, mau, da = '#f3d2b2', r = 62}) => (
  <g transform={`translate(${x} ${y})`}><path d={`M 0 0 L ${dx} ${dy}`} stroke={VIEN} strokeWidth={r * 1.75} strokeLinecap="round" /><path d={`M 0 0 L ${dx} ${dy}`} stroke={mau} strokeWidth={r * 1.75 - 16} strokeLinecap="round" /><circle r={r} fill={da} {...V} strokeWidth={8} /></g>
);
// ---------------------------------------------------------------- 10.2: phong bì với hai tờ giấy; sổ và địa chỉ kho
const TO_KY: React.FC<{ten: string; giun?: boolean}> = ({ten, giun}) => (
  <g><rect x={-240} y={-310} width={480} height={620} rx={8} fill="#fbf8ee" {...V} strokeWidth={7} /><ChuT x={0} y={-230} s={44}>GIẤY VAY NỢ</ChuT>
    <path d="M -180 -170 H 180 M -180 -120 H 180 M -180 -70 H 120" stroke="#b9b3a4" strokeWidth={13} strokeLinecap="round" /><text x={-190} y={40} fontFamily={PH} fontWeight={800} fontSize={38} fill={VIEN}>Ký tên:</text>
    {giun ? <path d="M -130 130 q 30 -60 58 -8 t 58 -4 q 26 -46 52 0 t 58 -8 q 18 -20 40 -4" fill="none" stroke="#1f3f8a" strokeWidth={14} strokeLinecap="round" /> : <text x={0} y={146} textAnchor="middle" fontFamily={chuTay} fontWeight={700} fontSize={104} fill="#1f3f8a">Diệu</text>}
    <path d="M -180 176 H 180" stroke={VIEN} strokeWidth={4} strokeDasharray="12 9" /><ChuT x={0} y={246} s={40} f="#7a3a34">{ten}</ChuT></g>
);
export const HaiToGiay: React.FC = () => {
  const f = useCurrentFrame(), a = lam(f, 4, 26), b = lam(f, 34, 56);
  return <><Nen m="#8b7a5c" /><Svg>
    <rect x={560} y={300} width={800} height={820} rx={14} fill="#8f0c20" {...V} strokeWidth={8} />
    <g transform={`translate(${960 - 330 * a} ${620 - 130 * a}) rotate(${-7 * a}) scale(${0.7 + 0.3 * a})`}><TO_KY ten="Lâm Quý" giun /></g>
    <g transform={`translate(${960 + 330 * b} ${620 - 130 * b}) rotate(${7 * b}) scale(${0.7 + 0.3 * b})`}><TO_KY ten="Diệu" /></g>
    <path d="M 560 760 V 1100 H 1360 V 760 L 960 1010 Z" fill="#c8102e" {...V} strokeWidth={8} />
  </Svg></>;
};
export const SoVaKho: React.FC = () => {
  const f = useCurrentFrame(), a = lam(f, 0, 14), b = lam(f, 50, 66);
  return <><Nen m="#8b7a5c" /><Svg>
    <g transform={`translate(${620} ${-500 + 1030 * a}) rotate(-6)`}><rect x={-270} y={-360} width={540} height={720} rx={24} fill="#2f4a6e" {...V} strokeWidth={8} /><rect x={-210} y={-310} width={450} height={620} rx={8} fill="#f6f1e2" {...V} />{[-240, -120, 0, 120, 240].map((y) => <circle key={y} cx={-240} cy={y} r={20} fill="#c9ccd2" {...V} />)}<ChuT x={16} y={-220} s={54}>SỔ TRỰC</ChuT>{[-140, -70, 0, 70, 140, 210].map((y, i) => <path key={y} d={`M -160 ${y} H ${[190, 130, 200, 90, 180, 120][i]}`} stroke="#3a5f9a" strokeWidth={11} strokeLinecap="round" opacity={0.75} />)}</g>
    <g transform={`translate(${2400 - 1090 * b} 560) rotate(5)`}><rect x={-340} y={-270} width={680} height={540} rx={10} fill="#fff3b8" {...V} strokeWidth={8} /><ChuT x={0} y={-180} s={56} f="#c22a22">KHO TƯỢNG CỔ</ChuT>
      <path d="M -260 60 H 260 M -120 -110 V 210 M 130 -110 V 210 M -260 160 L 260 -40" stroke="#b9a05a" strokeWidth={18} strokeLinecap="round" /><path d="M 60 20 C -10 -60 10 -130 60 -130 C 110 -130 130 -60 60 20 Z" fill="#d0262e" {...V} strokeWidth={6} /><circle cx={60} cy={-80} r={17} fill="#fff" /></g>
  </Svg></>;
};
export const GioTat: React.FC<{y0?: number; y1?: number}> = ({y0 = 260, y1 = 900}) => {
  const f = useCurrentFrame();
  return <Svg>{Array.from({length: 9}, (_, i) => { const x = 2100 - ((f * 46 + random(`g${i}`) * 2400) % 2500); return <path key={i} d={`M ${x} ${y0 + (y1 - y0) * random(`gy${i}`)} h ${160 + random(`gw${i}`) * 180}`} stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.6} />; })}</Svg>;
};

// ---------------------------------------------------------------- 10.3: đơn xin chuyển phòng, tang vật, năm hào, giấy dán hòm
export const DonXin: React.FC = () => {
  const f = useCurrentFrame(), w = (a: number, b: number) => 900 * interpolate(f, [a, b], [0, 1], clamp);
  return <><Nen m="#5b6a72" /><Svg><g transform="rotate(-2 960 540)"><rect x={420} y={70} width={1080} height={1060} rx={8} fill="#fbf8ee" {...V} strokeWidth={8} /><ChuT x={960} y={210} s={64}>ĐƠN XIN CHUYỂN PHÒNG</ChuT><path d="M 560 250 H 1360" {...V} />
    <text x={510} y={380} fontFamily={PH} fontWeight={700} fontSize={50} fill={VIEN}>Lần thứ: 7</text><text x={510} y={490} fontFamily={PH} fontWeight={700} fontSize={50} fill={VIEN}>Nguyện vọng:</text>
    <clipPath id="dx1"><rect x={500} y={510} width={w(6, 34)} height={130} /></clipPath><clipPath id="dx2"><rect x={500} y={640} width={w(30, 56)} height={130} /></clipPath>
    <text clipPath="url(#dx1)" x={520} y={600} fontFamily={chuTay} fontWeight={700} fontSize={86} fill="#1f3f8a">phòng nào có người</text><text clipPath="url(#dx2)" x={520} y={720} fontFamily={chuTay} fontWeight={700} fontSize={86} fill="#1f3f8a">ngáy thật to</text>
    <path d="M 510 624 H 1410 M 510 744 H 1410" stroke="#b9b3a4" strokeWidth={4} /></g></Svg></>;
};
export const TangVat: React.FC = () => {
  const f = useCurrentFrame(), k = lam(f, 34, 42);
  return <><Nen m="#7d8a94" /><Svg><path d="M 0 880 H 1920 V 1080 H 0 Z" fill="#5d6870" {...V} />
    <g>{[[-250, 0], [0, 0], [250, 0], [-125, -96], [125, -96], [0, -192]].map(([x, y], i) => <g key={i} transform={`translate(${960 + x} ${840 + y})`}><path d="M -116 40 L -92 0 H 132 L 112 40 Z" fill="#8fbf8a" {...V} /><rect x={-116} y={-50} width={226} height={90} rx={6} fill="#c8e2b8" {...V} /><rect x={-30} y={-50} width={54} height={90} fill="#e9c25a" {...V} strokeWidth={4} /></g>)}</g>
    <path d="M 480 960 Q 470 560 640 470 H 1290 Q 1440 560 1440 960 Z" fill="#cfe6f2" opacity={0.42} {...V} strokeWidth={7} /><path d="M 620 476 H 1310" stroke="#d0262e" strokeWidth={26} strokeLinecap="round" />
    {f >= 34 ? <g transform={`translate(960 720) rotate(-12) scale(${2.1 - 1.1 * k})`} opacity={k}><rect x={-330} y={-92} width={660} height={184} rx={18} fill="rgba(255,253,244,.88)" stroke="#c22a22" strokeWidth={16} /><ChuT x={0} y={36} s={98} f="#c22a22">TANG VẬT</ChuT></g> : null}
  </Svg></>;
};
export const NamHao: React.FC = () => {
  const f = useCurrentFrame();
  return <><Nen m="#a8704a" /><Svg><path d="M 0 860 H 1920 V 1080 H 0 Z" fill="#8c5636" />
    <TayTo x={960} y={830} dx={-1050} dy={420} mau="#262833" r={150} /><path d="M 830 760 Q 960 850 1100 760" fill="none" stroke="#c99a78" strokeWidth={9} strokeLinecap="round" />
    {[[-92, 4], [96, 6], [2, 22], [-48, -52], [54, -50]].map(([dx, dy], i) => { const a = 6 + i * 12, k = lam(f, a, a + 7); return f < a ? null : <g key={i} transform={`translate(${960 + dx} ${240 + (560 + dy - 240 + 210) * k})`}><ellipse cx={0} cy={9} rx={62} ry={40} fill="#8a8f98" {...V} /><ellipse cx={0} cy={0} rx={62} ry={40} fill="#d5d9e0" {...V} /><ChuT x={0} y={15} s={42} f="#5a606b">1</ChuT></g>; })}
    <TayTo x={1130 + (f % 12 < 6 ? 8 : 0)} y={230} dx={900} dy={-300} mau="#7b7f87" da="#d9a77f" r={96} />
    {f >= 6 ? <ChuT x={430} y={330} s={130} f="#fff6d8" vien={VIEN}>{`${Math.min(5, 1 + Math.floor((f - 6) / 12))} hào`}</ChuT> : null}
  </Svg></>;
};
export const GiayDanHom: React.FC<{s?: number}> = ({s = 1}) => <g transform={`scale(${s}) rotate(-3)`}><rect x={-84} y={-58} width={168} height={116} fill="#fff3b8" {...V} strokeWidth={4} /><path d="M -30 -64 h 60 v 16 h -60 Z" fill="#cfd8dc" opacity={0.85} /><ChuT x={0} y={-6} s={27} f="#c22a22">HÒM NÀY</ChuT><ChuT x={0} y={34} s={20} f="#c22a22">ĐÃ CÓ NGƯỜI</ChuT></g>;

// ---------------------------------------------------------------- 10.4: cô Bình mặc váy, tô son
const HOA: [number, number][] = [[-44, -110], [10, -74], [52, -40], [-62, -36], [30, -118], [-20, -36]];
// vay 0..1: váy tròng lên; khuy: số khuy đã cài; son 0..1; lem 0..1
export const CoBinh: React.FC<{vay?: number; khuy?: number; son?: number; lem?: number}> = ({vay = 1, khuy = 3, son = 1, lem = 0}) => (
  <g>
    <BinhCuuHoa />
    {vay > 0 ? <g transform={`translate(0 ${-40 * (1 - vay)})`} opacity={Math.min(1, vay * 3)}>
      <path d="M -52 -176 Q 0 -160 52 -176 L 104 -6 Q 0 26 -104 -6 Z" fill="#ff8fb4" {...V} />
      {HOA.map(([x, y]) => <g key={`${x}${y}`}>{[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={x + Math.cos(i * 1.256) * 9} cy={y + Math.sin(i * 1.256) * 9} r={6} fill="#fff6d8" />)}<circle cx={x} cy={y} r={5} fill="#f2a31f" /></g>)}
      <path d="M -52 -176 Q 0 -160 52 -176" fill="none" stroke="#c9436e" strokeWidth={10} />
      <path d="M 0 -166 V -86" stroke="#c9436e" strokeWidth={3} />
      {[-148, -124, -100].slice(0, khuy).map((y) => <circle key={y} cx={0} cy={y} r={7} fill="#fff" {...V} strokeWidth={2.5} />)}
    </g> : null}
    {son > 0 ? <g opacity={son}><path d="M 52 -118 q 14 -16 18 -1 q 4 -15 18 1 q -8 21 -18 23 q -10 -2 -18 -23 Z" fill="#c8102e" stroke={VIEN} strokeWidth={2.5} />{[-1, 1].map((b) => <ellipse key={b} cx={b * 30} cy={-204} rx={11} ry={7} fill="#ff9db8" opacity={0.85} />)}</g> : null}
    {lem > 0 ? <path d="M 84 -112 q 22 -6 30 10 q -12 12 -30 2 Z" fill="#e0405a" opacity={lem * 0.85} /> : null}
  </g>
);
// cận: tay Khang cài từng khuy
export const CaiKhuy: React.FC = () => {
  const f = useCurrentFrame(), n = f < 24 ? 0 : f < 44 ? 1 : f < 64 ? 2 : 3, y = [-148, -124, -100][Math.min(2, n)];
  return <><Nen m="#8fa0a3" /><Svg><path d="M 0 900 H 1920 V 1080 H 0 Z" fill="#74777a" /><g transform="translate(960 1130) scale(3.7)"><CoBinh vay={lam(f, 0, 12)} khuy={n} son={0} /></g>
    {[-1, 1].map((b) => <TayTo key={b} x={960 + b * (66 + 10 * Math.sin(f / 2.5))} y={1130 + (n > 2 ? -60 : y + 4) * 3.7} dx={b * 900} dy={500} mau="#2a3356" da="#fbe0c8" r={60} />)}</Svg></>;
};
// cận: tô son lên vòi; đoạn sau lem, lấy khăn chấm
export const ToSon: React.FC<{cham?: boolean}> = ({cham}) => {
  const f = useCurrentFrame(), tx = 960 - 420, ty = 1080 + 180;
  const lx = tx + 72 * 6, ly = ty - 108 * 6;
  const w = Math.sin(f / 5) * 40;
  return <><Nen m="#8fa0a3" /><Svg><g transform={`translate(${tx} ${ty}) scale(6)`}><CoBinh son={cham ? 1 : lam(f, 8, 50)} lem={cham ? 1 - lam(f, 14, 48) : lam(f, 44, 52)} /></g>
    {cham ? <><g transform={`translate(${lx + 130 + w * 0.8} ${ly - 10 + (f % 16 < 8 ? 0 : 16)})`}><path d="M -70 -50 L 40 -74 L 86 30 L -40 66 Z" fill="#fff" {...V} strokeWidth={6} /><path d="M -46 -8 q 16 -18 30 0 t 26 4" stroke="#e0405a" strokeWidth={14} fill="none" opacity={0.7} strokeLinecap="round" /></g><TayTo x={lx + 215 + w * 0.8} y={ly - 6} dx={900} dy={320} mau="#2a3356" da="#fbe0c8" r={74} /></>
      : <><g transform={`translate(${lx + 34 + w} ${ly - 4}) rotate(-62)`}><rect x={-26} y={0} width={52} height={56} fill="#c8102e" {...V} strokeWidth={6} /><path d="M -26 0 L 26 -30 V 0 Z" fill="#e0405a" {...V} strokeWidth={6} /><rect x={-34} y={54} width={68} height={110} rx={8} fill="#e3b43c" {...V} strokeWidth={6} /></g><TayTo x={lx + 190 + w} y={ly + 76} dx={900} dy={420} mau="#2a3356" da="#fbe0c8" r={74} /></>}
  </Svg></>;
};
// bóng trên tường: Khang chải mượt đang quỳ, đúng hai tay, và cô Bình mặc váy. so: mốc hiện số đếm trên từng tay
export const BongCauHon: React.FC<{dem: number[]}> = ({dem}) => {
  const f = useCurrentFrame(), l = Math.sin(f / 15) * 8, tay: [number, number][] = [[-168, -110], [158, -214 + l]];
  const n = dem.filter((d) => f >= d).length, i = (n - 1) % 2;
  return <>
    <Svg o={0.72}><g transform="translate(580 800) scale(1.18)"><Bong gay /></g>
      <g transform="translate(1010 870) scale(1.22)" fill="#14121c" stroke="#14121c" strokeLinecap="round" strokeLinejoin="round">
        <path d="M -98 -396 Q -104 -496 0 -500 Q 104 -496 98 -396 Q 92 -306 0 -304 Q -92 -306 -98 -396 Z" stroke="none" /><path d="M -92 -308 Q 0 -336 92 -308 L 122 -60 L 90 0 H -100 L -122 -60 Z" stroke="none" />
        <path d={`M -66 -270 Q -150 -200 ${tay[0][0]} ${tay[0][1]}`} fill="none" strokeWidth={36} /><path d={`M 66 -270 Q 110 -220 ${tay[1][0]} ${tay[1][1]}`} fill="none" strokeWidth={36} />{tay.map(([x, y]) => <circle key={x} cx={x} cy={y} r={27} stroke="none" />)}
      </g>
      <g transform="translate(1390 880) scale(1.22)" fill="#14121c"><path d="M -40 -226 Q -40 -250 -20 -252 V -270 L -42 -296 H 18 L 20 -252 Q 84 -250 78 -160 L 92 -150 Q 90 -128 70 -122 Q 56 -130 58 -150 L 62 -180 Q 64 -224 44 -226 L 52 -176 L 104 -4 H -104 L -52 -176 Z" stroke="#14121c" strokeWidth={8} strokeLinejoin="round" /></g>
    </Svg>
    {n ? <Svg><g transform={`translate(${1010 + tay[i][0] * 1.22} ${870 + tay[i][1] * 1.22}) scale(${nay(f, dem[n - 1])})`}><circle r={52} fill="#fff6d8" {...V} strokeWidth={6} /><ChuT x={0} y={24} s={68} f="#c22a22">{i + 1}</ChuT></g></Svg> : null}
  </>;
};
// so sánh hai bên: tròn và đỏ
export const SoSanh: React.FC<{do?: boolean}> = ({do: do_}) => {
  const f = useCurrentFrame();
  return <><Nen m="#ffe3a8" /><Svg><path d="M 960 0 H 1920 V 1080 H 960 Z" fill="#ffc9d6" /><path d="M 960 0 V 1080" stroke={VIEN} strokeWidth={10} /></Svg>
    <NguoiPhang x={480} y={1060} s={1.85} vai={do_ && f > 20 ? 'hm001-khang-vest-do' : 'hm001-khang-vest'} seed="ss" bieu={[[0, do_ ? 'soLang' : 'vui']]} nhin={do_ ? [[0, 0], [14, 0], [22, 1]] : 0} />
    <Dat x={1440} y={1000} s={3.1}><CoBinh /></Dat>
    <Svg>{do_ ? [[370, 590], [596, 590], [1348, 368], [1534, 368]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`} opacity={f > 22 ? 1 : 0}><path d="M -26 14 L -8 -14 M -2 14 L 16 -14 M 22 14 L 40 -14" stroke="#c22a22" strokeWidth={8} strokeLinecap="round" /></g>)
      : null}
      {do_ ? null : [[480, 800, 330, 200], [1440, 760, 400, 300]].map(([x, y, rx, ry], i) => { const t = lam(f, 6 + i * 20, 24 + i * 20), P = Array.from({length: 49}, (_, j) => { const a = -1.9 + (j / 48) * 6.4 * t; return `${x + Math.cos(a) * rx} ${y + Math.sin(a) * ry}`; }); return t > 0 ? <path key={i} d={`M ${P.join(' L ')}`} fill="none" stroke="#c22a22" strokeWidth={14} strokeLinecap="round" /> : null; })}</Svg></>;
};
// ảnh cưới trong khung
export const AnhCuoi: React.FC = () => {
  const f = useCurrentFrame();
  return <><Nen m="#8a2a48" /><Svg>{Array.from({length: 16}, (_, i) => { const t = ((f + i * 13) % 110) / 110; return <path key={i} transform={`translate(${random(`c${i}`) * 1920} ${-40 + t * 1160}) rotate(${f * 4 + i * 40})`} d="M -14 -8 h 28 v 16 h -28 Z" fill={['#ffe27a', '#ff9dbb', '#fff6d8'][i % 3]} />; })}
    <rect x={430} y={60} width={1060} height={940} rx={18} fill="#e3b43c" {...V} strokeWidth={10} /><rect x={490} y={120} width={940} height={820} fill="#fff1e4" {...V} strokeWidth={6} /><path d="M 960 560 C 640 340 760 120 960 290 C 1160 120 1280 340 960 560 Z" fill="#ffc2cf" /></Svg>
    <NguoiPhang x={800} y={930} s={1.45} vai="hm001-khang-vest" seed="ac" bieu={[[0, 'cuoiTuoi']]} tayP={52} quay={0.2} /><Dat x={1170} y={925} s={1.75}><CoBinh /></Dat>
    <Svg><g transform="translate(1030 770)">{[[-22, 0], [22, 4], [0, -24]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={24} fill={['#ff5d86', '#fff6d8', '#ffb347'][i]} {...V} strokeWidth={4} />)}</g><rect x={690} y={900} width={540} height={92} rx={12} fill="#c8102e" {...V} strokeWidth={6} /><ChuT x={960} y={966} s={60} f="#ffe27a">ĐẸP ĐÔI</ChuT></Svg></>;
};
// áp suất: đồng hồ đo của "vợ"
export const ApSuat: React.FC = () => {
  const f = useCurrentFrame(), g = -110 + 150 * lam(f, 10, 36) + Math.sin(f / 3) * 5;
  return <Svg><g transform="translate(1420 330)"><circle r={210} fill="#fbf8ee" {...V} strokeWidth={14} />{[['#d0262e', -120, -50], ['#5fa04c', -50, 50], ['#e3b43c', 50, 120]].map(([c, a, b]) => { const p = (d: number) => `${Math.sin((d as number) * Math.PI / 180) * 160} ${-Math.cos((d as number) * Math.PI / 180) * 160}`; return <path key={c} d={`M ${p(a as number)} A 160 160 0 0 1 ${p(b as number)}`} fill="none" stroke={c as string} strokeWidth={34} />; })}<g transform={`rotate(${g})`}><path d="M -10 20 L 0 -140 L 10 20 Z" fill={VIEN} /></g><circle r={20} fill={VIEN} /><ChuT x={0} y={118} s={46}>ÁP SUẤT</ChuT></g></Svg>;
};
// năm nàng tiên: năm ngón tay có mặt
export const NamNangTien: React.FC = () => {
  const f = useCurrentFrame(), N: [number, number, number][] = [[-250, -30, -52], [-150, -250, -17], [-30, -300, -3], [90, -270, 10], [196, -190, 26]];
  return <><Nen m="#3a4a78" /><Svg>{Array.from({length: 20}, (_, i) => <circle key={i} cx={random(`x${i}`) * 1920} cy={random(`y${i}`) * 1080} r={4 + 3 * Math.sin(f / 9 + i)} fill="#ffe9a8" />)}
    <path d="M 960 900 L 1000 1300" stroke={VIEN} strokeWidth={250} /><path d="M 960 940 L 1000 1300" stroke="#262833" strokeWidth={232} />
    {N.map(([x, y, r], i) => { const a = 4 + i * 6, l = Math.sin(f / 8 + i) * 4; return <g key={i} transform={`translate(${960 + x * 0.55} ${780 + (i ? -60 : 10)}) rotate(${r + l})`}><rect x={-52} y={i ? -330 + Math.abs(i - 2) * 26 : -250} width={104} height={i ? 380 : 300} rx={52} fill="#f3d2b2" {...V} strokeWidth={8} />
      {f >= a ? <g transform={`translate(0 ${i ? -262 + Math.abs(i - 2) * 26 : -184}) scale(${nay(f, a)})`}><circle cx={-19} cy={0} r={7} fill={VIEN} /><circle cx={19} cy={0} r={7} fill={VIEN} /><path d="M -14 18 Q 0 32 14 18" fill="none" stroke={VIEN} strokeWidth={6} strokeLinecap="round" /><path d="M -42 -52 L -30 -98 L -12 -66 L 0 -108 L 12 -66 L 30 -98 L 42 -52 Z" fill={['#ffe27a', '#ff9dbb', '#8fd0ea', '#b9e29a', '#d9b3ff'][i]} {...V} strokeWidth={5} /></g> : null}</g>; })}
    <path d="M 770 760 Q 760 960 900 980 H 1050 Q 1140 960 1130 760 Q 1110 660 960 660 Q 800 660 770 760 Z" fill="#f3d2b2" {...V} strokeWidth={8} /><path d="M 806 700 Q 960 640 1096 700 L 1090 780 H 812 Z" fill="#f3d2b2" /></Svg></>;
};

// ---------------------------------------------------------------- tin nhắn, màn hình điện thoại
export const TinNhan: React.FC<{ten: string; dong: [number, string][]; nen?: string}> = ({ten, dong, nen = '#3a4a5c'}) => {
  const f = useCurrentFrame();
  return <><Nen m={nen} /><Svg><g transform="rotate(-3 960 540)"><rect x={560} y={-60} width={800} height={1240} rx={80} fill="#17181d" {...V} strokeWidth={8} /><rect x={596} y={20} width={728} height={1100} rx={30} fill="#eef2f6" /><rect x={596} y={20} width={728} height={150} fill="#3a86c8" /><ChuT x={960} y={118} s={62} f="#fff">{ten}</ChuT>
    {dong.map(([t, c], i) => { if (f < t) return null; const y0 = 220 + dong.slice(0, i).reduce((a, d) => a + d[1].split('|').length * 74 + 66, 0), d = c.split('|'); return <g key={i} transform={`translate(630 ${y0}) scale(${nay(f, t)})`}><rect width={650} height={d.length * 74 + 36} rx={34} fill="#fff" {...V} strokeWidth={5} />{d.map((x, j) => <text key={j} x={34} y={72 + j * 74} fontFamily={PH} fontWeight={700} fontSize={50} fill={VIEN}>{x}</text>)}</g>; })}</g></Svg></>;
};

// ---------------------------------------------------------------- 10.5: bảng giá, sổ nợ bài, lá bài giấu tay áo
export const BangGia: React.FC = () => {
  const f = useCurrentFrame();
  return <><Nen m="#a8704a" /><Svg><path d="M 700 0 L 640 170 M 1220 0 L 1280 170" stroke={VIEN} strokeWidth={14} /><rect x={420} y={160} width={1080} height={760} rx={16} fill="#5e3d24" {...V} strokeWidth={10} /><rect x={460} y={200} width={1000} height={680} rx={8} fill="#fff3d4" {...V} /><ChuT x={960} y={320} s={68} f="#8a2a20">TỤNG KINH ĐẦU THAI</ChuT><path d="M 540 360 H 1380" {...V} />
    <ChuT x={960} y={510} s={104}>8.888 tệ</ChuT>{f > 18 ? <path d={`M 690 480 L ${690 + 540 * lam(f, 18, 26)} ${480 - 20 * lam(f, 18, 26)}`} stroke="#d0262e" strokeWidth={18} strokeLinecap="round" /> : null}
    {f > 32 ? <g transform={`translate(960 700) rotate(-4) scale(${nay(f, 32)})`}><rect x={-420} y={-100} width={840} height={190} rx={24} fill="#ffd93b" {...V} strokeWidth={8} /><ChuT x={0} y={-16} s={60} f="#c22a22">GIÁ NGƯỜI QUEN</ChuT><ChuT x={0} y={62} s={64}>8.880 tệ</ChuT></g> : null}</Svg></>;
};
export const ThungTien: React.FC<{s?: number}> = ({s = 1}) => <g transform={`scale(${s})`}>{[[-76, -168, -12], [-20, -190, 4], [44, -176, 14], [88, -158, -6]].map(([x, y, r]) => <g key={x} transform={`translate(${x} ${y}) rotate(${r})`}><rect x={-46} y={-30} width={92} height={60} rx={4} fill="#ffe08a" {...V} strokeWidth={4} /><circle r={16} fill="none" stroke="#c22a22" strokeWidth={5} /></g>)}<rect x={-140} y={-160} width={280} height={160} fill="#bf8f58" {...V} /><path d="M -140 -106 H 140 M -140 -54 H 140" stroke={VIEN} strokeWidth={3} opacity={0.5} /><rect x={-104} y={-122} width={208} height={62} fill="#fff3d4" {...V} strokeWidth={3} /><ChuT x={0} y={-78} s={36} f="#c22a22">ÂM PHỦ</ChuT></g>;
export const LaBai: React.FC<{c?: string; m?: string; up?: boolean}> = ({c = 'A♥', m = '#c8102e', up}) => <g><rect x={-37} y={-52} width={74} height={104} rx={8} fill={up ? '#3f5a9a' : '#fbf8ee'} {...V} strokeWidth={4} />{up ? <rect x={-26} y={-41} width={52} height={82} rx={4} fill="none" stroke="#dfe6f5" strokeWidth={4} /> : <ChuT x={0} y={16} s={40} f={m}>{c}</ChuT>}</g>;
export const GiauBai: React.FC = () => {
  const f = useCurrentFrame(), k = lam(f, 16, 40);
  return <><Nen m="#8f8a70" /><Svg><path d="M 0 820 H 1920 V 1080 H 0 Z" fill="#6d5a44" {...V} />
    {[0, 1, 2].map((i) => <g key={i} transform={`translate(${430 + i * 190} 900) rotate(${-6 + i * 5}) scale(2.2)`}><LaBai up /></g>)}
    <g transform={`translate(${900 + 420 * k} ${620 - 70 * k}) rotate(${70 + 8 * k}) scale(2.3)`}><LaBai c="A♥" /></g>
    {/* tay nhựa phủ lên lá bài: ống tay xanh, vòng đỏ, bàn tay */}
    <path d="M 1010 600 L 1270 540" stroke={VIEN} strokeWidth={104} strokeLinecap="round" /><path d="M 1010 600 L 1270 540" stroke="#f8f6f1" strokeWidth={90} strokeLinecap="round" /><path d="M 1240 420 L 2000 240 L 2040 590 L 1290 680 Z" fill="#7fb3c9" {...V} strokeWidth={8} /><ellipse cx={1266} cy={550} rx={40} ry={131} transform="rotate(-10 1266 550)" fill="#4f8097" {...V} strokeWidth={8} />
    <g transform="translate(1140 570) rotate(-13)"><rect x={-22} y={-62} width={44} height={124} rx={20} fill="#d0262e" {...V} strokeWidth={6} /></g>
    <circle cx={985 + 10 * Math.sin(f / 6)} cy={606} r={74} fill="#f8f6f1" {...V} strokeWidth={8} /></Svg></>;
};

// ---------------------------------------------------------------- 10.6: chữ khò, màn đêm trong phòng trọ
export const TOI_PHONG = (m = 0.62): Them => lop(() => <AbsoluteFill style={{background: `rgba(16,20,52,${m})`, mixBlendMode: 'multiply'}} />);
export const Khoo: React.FC<{x: number; y: number; dx?: number; dy?: number; T?: number; tu?: number; co?: number}> = ({x, y, dx = 1, dy = -1, T = 33, tu = 0, co = 70}) => {
  const f = useCurrentFrame() - tu;
  return <Svg>{[0, 1, 2, 3].map((i) => { const g = f - i * T; if (g < 0 || g > T * 2.4) return null; const t = g / (T * 2.4); return <g key={i} transform={`translate(${x + dx * 330 * t} ${y + dy * 230 * t}) rotate(${-8 + (i % 2) * 14}) scale(${(0.5 + t * 0.9) * nay(g, 0)})`} opacity={1 - t ** 4}><ChuT x={0} y={0} s={co} f="#fff6d8" vien={VIEN}>{i % 2 ? 'phì…' : 'KHÒ…'}</ChuT></g>; })}</Svg>;
};
// quầng trăng rọi qua cửa sổ
export const CuaSoDem: React.FC = () => <Svg><rect x={1408} y={246} width={186} height={210} fill="#2a4a8c" opacity={0.78} /><circle cx={1540} cy={300} r={20} fill="#f6ecc4" /><path d="M 1412 470 H 1590 L 1240 1080 H 820 Z" fill="#bcd8f0" opacity={0.22} /></Svg>;

// ---------------------------------------------------------------- 10.8: cánh cửa lúc nửa đêm
export const CuaNuaDem: React.FC<{mo: Moc; go?: number[]; bong?: boolean}> = ({mo, go = [], bong}) => {
  const f = useCurrentFrame(), k = theoMoc(f, mo), rung = go.reduce((a, g) => a + (f >= g && f < g + 8 ? Math.sin((f - g) * 2.4) * 5 * (1 - (f - g) / 8) : 0), 0);
  return <><Nen m="linear-gradient(#0f1733, #2a3766)" /><Svg>
    <defs><radialGradient id="cnd"><stop offset={0} stopColor="#ffd98a" stopOpacity={0.75} /><stop offset={1} stopColor="#ffd98a" stopOpacity={0} /></radialGradient></defs>
    {Array.from({length: 40}, (_, i) => <circle key={i} cx={random(`nx${i}`) * 1920} cy={random(`ny${i}`) * 620} r={1.6 + random(`nr${i}`) * 2.6} fill="#fff4cf" opacity={0.55 + 0.45 * Math.sin(f / 20 + i * 2)} />)}
    <circle cx={1530} cy={220} r={150} fill="#f6ecc4" opacity={0.12} /><circle cx={1530} cy={220} r={92} fill="#f6ecc4" /><circle cx={1506} cy={200} r={14} fill="#e4d6a4" /><circle cx={1556} cy={244} r={20} fill="#e4d6a4" />
    <path d="M 0 880 Q 500 850 960 872 T 1920 868 V 1080 H 0 Z" fill="#1c2544" {...V} />
    <path d="M 700 880 H 1220 L 1320 1080 H 600 Z" fill="#33406a" {...V} />
    <circle cx={960} cy={640} r={560} fill="url(#cnd)" opacity={0.25 + 0.75 * k} /><path d="M 806 880 H 1114 L 1330 1080 H 590 Z" fill="#ffd98a" opacity={0.55 * k} />
    <rect x={742} y={250} width={436} height={640} rx={10} fill="#4a3326" {...V} strokeWidth={8} /><rect x={782} y={290} width={356} height={600} fill="#ffdf9a" {...V} />
    {bong ? <g transform="translate(900 890) scale(.92)" fill="#6a4a30">{[[0, 0, 1], [120, 0, 0.94]].map(([x, , s]) => <g key={x} transform={`translate(${x} 0) scale(${s})`}><circle cx={0} cy={-300} r={72} /><path d="M -56 -240 H 56 L 70 0 H -70 Z" /></g>)}</g> : null}
    <g transform={`translate(${782 + rung} 290) scale(${1 - 0.78 * k} 1) skewY(${-9 * k})`}><rect width={356} height={600} fill="#8a4a2c" {...V} strokeWidth={7} /><rect x={44} y={44} width={268} height={220} rx={8} fill="#a05c38" {...V} /><rect x={44} y={310} width={268} height={240} rx={8} fill="#a05c38" {...V} /><circle cx={318} cy={300} r={16} fill="#e9c25a" {...V} /></g>
    <g><path d="M 1250 330 V 372" stroke={VIEN} strokeWidth={6} /><path d="M 1214 372 H 1286 L 1274 460 H 1226 Z" fill="#ffd58a" {...V} /><circle cx={1250} cy={416} r={150} fill="url(#cnd)" opacity={0.75 + 0.1 * Math.sin(f / 7)} /></g>
  </Svg></>;
};
export const OBinhLuan: React.FC = () => {
  const f = useCurrentFrame(), c = 'Mình sẽ gọi cho…', n = Math.max(0, Math.min(c.length, Math.floor((f - 8) / 1.8)));
  return <><Nen m="linear-gradient(#24305a, #3a4a7c)" /><Svg><rect x={360} y={360} width={1200} height={340} rx={50} fill="#fffdf4" {...V} strokeWidth={9} /><circle cx={490} cy={530} r={70} fill="#ff9dbb" {...V} strokeWidth={7} /><circle cx={490} cy={512} r={26} fill="#fff" /><path d="M 446 574 Q 490 528 534 574" fill="#fff" /><text x={600} y={556} fontFamily={chuTay} fontWeight={700} fontSize={90} fill={VIEN}>{c.slice(0, n)}{Math.floor(f / 8) % 2 ? '|' : ''}</text></Svg></>;
};
export const chuDong = (ds: [Tg, string, number, number, string?][]): Them => lop(({at}) => <>{ds.map(([t, c, y, s, m]) => <Nay key={c} tu={at(t)} x={960} y={y}><ChuT x={0} y={0} s={s} f={m ?? '#fff6d8'} vien={VIEN}>{c}</ChuT></Nay>)}</>, 'man');
// ---------------------------------------------------------------- 10.1: tờ giấy của Diệu; 10.8: một ô cửa còn sáng
export const GiayDieu: React.FC<{viet?: boolean}> = ({viet}) => {
  const f = useCurrentFrame(), k = (a: number, b: number) => interpolate(f, [a, b], [0, 1], clamp), x = viet ? 0 : 1500 * (1 - lam(f, 4, 24));
  const ngoi: [number, number] = viet ? (f < 20 ? [900 + 300 * k(3, 19), 560] : [880 + 260 * k(23, 38), 830]) : [0, 0];
  return <><Nen m="#8b7a5c" /><Svg><g transform={`translate(${-x} 0) rotate(-2 960 540)`}><rect x={440} y={50} width={1040} height={1100} rx={8} fill="#fbf8ee" {...V} strokeWidth={8} /><ChuT x={960} y={180} s={84}>GIẤY VAY NỢ</ChuT><ChuT x={960} y={250} s={42} f="#7a3a34">Nhà họ Tiêu</ChuT>
    <path d="M 540 320 H 1380 M 540 380 H 1380 M 540 440 H 1160" stroke="#b9b3a4" strokeWidth={14} strokeLinecap="round" />
    <text x={530} y={575} fontFamily={PH} fontWeight={800} fontSize={48} fill={VIEN}>Ngày giờ sinh:</text><path d="M 890 590 H 1390" {...V} strokeDasharray="12 9" /><text x={530} y={840} fontFamily={PH} fontWeight={800} fontSize={48} fill={VIEN}>Ký tên:</text><path d="M 740 860 H 1390" {...V} strokeDasharray="12 9" />
    {viet ? <><clipPath id="gd1"><rect x={890} y={480} width={520 * k(2, 20)} height={130} /></clipPath><clipPath id="gd2"><rect x={860} y={690} width={460 * k(22, 40)} height={210} /></clipPath><text clipPath="url(#gd1)" x={900} y={570} fontFamily={chuTay} fontWeight={700} fontSize={68} fill="#1f3f8a">rằm, giờ Tý</text><text clipPath="url(#gd2)" x={890} y={840} fontFamily={chuTay} fontWeight={700} fontSize={136} fill="#1f3f8a">Diệu</text></> : null}</g>
    {viet ? <><g transform={`translate(${ngoi[0]} ${ngoi[1] + 6 * Math.sin(f)}) rotate(38)`}><path d="M 0 0 L 14 -46 H -14 Z" fill="#f3d2b2" {...V} /><rect x={-14} y={-250} width={28} height={206} fill="#3a5f9a" {...V} /></g><TayTo x={ngoi[0] + 116} y={ngoi[1] - 60} dx={760} dy={560} mau="#f1eee6" r={76} /></> : <TayTo x={500 - x} y={680} dx={-900} dy={260} mau="#262833" r={84} />}
  </Svg></>;
};
export const MotOCua: React.FC = () => {
  const f = useCurrentFrame();
  return <><Nen m="linear-gradient(#0f1733, #26325f)" /><Svg>{Array.from({length: 30}, (_, i) => <circle key={i} cx={random(`mx${i}`) * 1920} cy={random(`my${i}`) * 560} r={1.6 + random(`mr${i}`) * 2.4} fill="#fff4cf" opacity={0.5 + 0.4 * Math.sin(f / 18 + i * 2)} />)}
    {[0, 1, 2, 3, 4].map((n) => { const x = -20 + n * 400, h = [430, 520, 460, 560, 400][n]; return <g key={n}><rect x={x} y={1080 - h} width={390} height={h} fill={['#1f2748', '#252c50', '#1d2544', '#232a4d', '#202849'][n]} {...V} />{[0, 1, 2, 3, 4, 5].map((w) => { const s = n === 2 && w === 2; return <rect key={w} x={x + 60 + (w % 2) * 160} y={1130 - h + Math.floor(w / 2) * 130} width={110} height={88} rx={6} fill={s ? '#ffd98a' : '#141a33'} {...V} />; })}</g>; })}
    <g transform="translate(895 838)"><circle r={24} cy={-28} fill="#5a3d26" /><path d="M -34 0 Q -30 -20 0 -20 Q 30 -20 34 0 Z" fill="#5a3d26" /><rect x={34} y={-44 + 2 * Math.sin(f / 6)} width={12} height={22} rx={3} fill="#bfe4ff" /></g><circle cx={895} cy={800} r={105} fill="#ffd98a" opacity={0.12 + 0.03 * Math.sin(f / 9)} />
  </Svg></>;
};
export const BinhMinh: Them = lop(({at}) => { const f = useCurrentFrame(), k = interpolate(f, [at(0.4), at(4.2)], [0, 1], clamp); return <AbsoluteFill style={{background: 'linear-gradient(#ffb070, #ffe0a0 60%, #ffb070)', mixBlendMode: 'overlay', opacity: 0.6 * k}} />; });
themVai('hm001-manocanh-tinh', {...DOAN['hm001-manocanh-moi'], ten: 'Ma nơ canh mới lúc chưa ai chui vào (không vòng)', phuThan: undefined});
export const ChanDap: React.FC<{x: number; y: number; w: number; tu?: number}> = ({x, y, w, tu}) => {
  const f = useCurrentFrame(), k = tu === undefined ? 1 : lam(f, tu, tu + 18), W = w * k;
  return k < 0.02 ? null : <Svg><path d={`M ${x + w - W} ${y - 146} Q ${x + w - W * 0.5} ${y - 172 + 4 * Math.sin(f / 22)} ${x + w} ${y - 130} V ${y + 14} H ${x + w - W} Q ${x + w - W - 16} ${y - 30} ${x + w - W} ${y - 146} Z`} fill="#5f7fb0" {...V} /><path d={`M ${x + w - W + 8} ${y - 144} Q ${x + w - W - 6} ${y - 30} ${x + w - W + 8} ${y + 10}`} stroke="#dfe6f5" strokeWidth={14} fill="none" /></Svg>;
};
// cận hai bàn tay Diệu: tay trái xoay cái vòng nhựa đỏ ở cổ tay phải
export const XoayVong: React.FC = () => {
  const f = useCurrentFrame(), l = Math.sin(f / 7), r = l * 26;
  return <><Nen m="linear-gradient(#232a4e, #39406a)" /><Svg><path d="M 0 860 Q 500 720 960 770 T 1920 860 V 1080 H 0 Z" fill="#2f3348" {...V} strokeWidth={8} />
    <path d="M -60 420 L 760 640" stroke={VIEN} strokeWidth={156} strokeLinecap="round" /><path d="M -60 420 L 760 640" stroke="#f3d2b2" strokeWidth={138} strokeLinecap="round" /><path d="M -60 330 L 330 420 L 300 610 L -60 560 Z" fill="#f1eee6" {...V} strokeWidth={8} /><circle cx={840} cy={662} r={104} fill="#f3d2b2" {...V} strokeWidth={8} />
    <g transform={`translate(650 611) rotate(${15 + l * 4})`}><rect x={-32} y={-98} width={64} height={196} rx={30} fill="#d0262e" {...V} strokeWidth={8} />{[-2, -1, 0, 1, 2].map((i) => { const y = i * 46 + r; return Math.abs(y) < 82 ? <circle key={i} cx={0} cy={y} r={8} fill="#ff8f8f" /> : null; })}<path d="M -14 -76 V 60" stroke="#fff" strokeWidth={8} opacity={0.45} strokeLinecap="round" /></g>
    <TayTo x={700} y={486 + r * 0.8} dx={1300} dy={-330} mau="#f1eee6" r={80} /><path d={`M 660 ${530 + r * 0.8} Q 646 ${562 + r * 0.8} 660 ${586 + r * 0.8}`} stroke={VIEN} strokeWidth={46} strokeLinecap="round" fill="none" /><path d={`M 660 ${530 + r * 0.8} Q 646 ${562 + r * 0.8} 660 ${586 + r * 0.8}`} stroke="#f3d2b2" strokeWidth={30} strokeLinecap="round" fill="none" />
  </Svg></>;
};
