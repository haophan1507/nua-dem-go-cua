// Đồ dùng chung cho chương 9 và 10 hm001: bậc cửa điện nhìn từ sân (cửa mở), xe nhìn ngang, Diệu cụt tay phải.
//   nền hm001-bac-cua         cửa điện mở, trong điện sáng nến, tượng đã xoay mặt
//   nền hm001-bac-cua-truoc   như trên nhưng tượng còn quay lưng, trong điện tối và có cái giường của nó
import React from 'react';
import {AbsoluteFill, interpolate, random, useCurrentFrame} from 'remotion';
import {clamp, ease, theoMoc, type Moc} from '../../../hoat-hinh/dong';
import {NguoiPhang, type BieuCam} from '../../../hoat-hinh/phang/NguoiPhang';
import {BOI_CANH} from '../../../hoat-hinh/phang/canh/ds-canh';
import type {BoiCanh} from '../../../hoat-hinh/phang/canh/kieu';
import {Cot, San, TranGo, TuongTrong} from '../../../hoat-hinh/phang/canh/khoi/nha';
import {QuangSang} from '../../../hoat-hinh/phang/canh/khoi/den';
import {Hcn, Ke, Tron} from '../../../hoat-hinh/phang/canh/khoi/ve';
import {DOAN, MA_VAI, NHOM_VAI, type VaiPhang} from '../../../hoat-hinh/phang/vai';
import {VIEN} from '../../../hoat-hinh/phang/toc';
import './nen-hm001';
import './vai-hm001';
import type {Them} from '../../../hoat-hinh/phang/nhip';
import {ChuT, Svg, lop, nay, type PropsNguoi} from './do-ch01';
import {HomCongDuc, VongNhuaDo} from './do-hm001';
import {DiNho, dangNhay} from './do-ch05';
import {MatHac} from './mat-hac';

export const V = {stroke: VIEN, strokeWidth: 5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
export const themVai = (ma: string, v: VaiPhang) => { if (!DOAN[ma]) MA_VAI.push(ma); DOAN[ma] = v; NHOM_VAI[ma] = 'hm001'; };

// ---------------------------------------------------------------- bậc cửa điện
const TuongNho: React.FC<{x: number; s: number; mat: boolean}> = ({x, s, mat}) => (
  <g transform={`translate(${x} 736) scale(${s})`}>
    <rect x={-150} y={-70} width={300} height={70} fill="#4a2f1f" stroke={VIEN} strokeWidth={5} />
    <path d="M -120 -70 Q -130 -214 -60 -274 H 60 Q 130 -214 120 -70 Z" fill="#a8842f" stroke={VIEN} strokeWidth={5} />
    <circle cx={0} cy={-324} r={62} fill="#b8923b" stroke={VIEN} strokeWidth={5} /><circle cx={0} cy={-386} r={28} fill="#8c6c2a" stroke={VIEN} strokeWidth={5} />
    {mat ? <><path d="M -34 -328 q 12 -8 24 0 M 10 -328 q 12 -8 24 0 M -18 -292 q 18 8 36 0" fill="none" stroke="#3a2a14" strokeWidth={7} strokeLinecap="round" /><path d="M -40 -292 Q -30 -204 0 -194 Q 30 -204 40 -292 Q 0 -266 -40 -292 Z" fill="#e6dcc0" stroke={VIEN} strokeWidth={4} /></>
      : <path d="M 0 -264 V -84 M -60 -244 Q -80 -154 -74 -74 M 60 -244 Q 80 -154 74 -74" fill="none" stroke="#6f5520" strokeWidth={6} />}
  </g>
);
const bacCua = (truoc: boolean): BoiCanh => ({
  ten: `hm001: bậc cửa điện nhìn từ sân, cửa mở, ${truoc ? 'tượng quay lưng, có giường' : 'tượng đã xoay mặt'}`,
  trong: false, san: 790, diem: {bac: [960, 832], giua: [960, 1030]},
  Sau: () => {
    const San = BOI_CANH['hm001-san-quan'].Sau;
    return (
      <g>
        <San />
        {/* hòm công đức đang ở trong điện: phủ lại mảng hiên bên phải */}
        <Hcn x={1300} y={652} w={236} h={138} f="#b9503c" khongVien /><Hcn x={1468} y={645} w={44} h={145} f="#8a2a20" khongVien /><Hcn x={1300} y={790} w={260} h={70} f="#9a9488" khongVien /><Ke d="M 1300 790 H 1560" />
        {/* cửa mở toang */}
        <Hcn x={742} y={444} w={436} h={346} f="#2a1c18" />
        <rect x={746} y={448} width={428} height={340} fill={truoc ? '#241a26' : '#6b3f26'} />
        <rect x={746} y={716} width={428} height={72} fill={truoc ? '#1c1520' : '#4e2e1c'} />
        <g opacity={truoc ? 0.45 : 1}><TuongNho x={960} s={0.62} mat={!truoc} /><TuongNho x={808} s={0.44} mat={!truoc} /><TuongNho x={1112} s={0.44} mat={!truoc} /></g>
        {/* bậc thềm đá */}
        <Hcn x={640} y={790} w={640} h={42} f="#b3ab9c" /><Hcn x={590} y={832} w={740} h={50} f="#a39b8c" />
        <Ke d="M 640 806 H 1280 M 590 850 H 1330" o={0.25} />
        {[-1, 1].map((b) => <g key={b}><Hcn x={960 + b * 420 - 34} y={760} w={68} h={122} f="#8f887b" /><Tron cx={960 + b * 420} cy={742} r={30} f="#a39b8c" /></g>)}
      </g>
    );
  },
  Quang: () => <g>{truoc ? <QuangSang x={800} y={640} r={150} lua muc={0.5} seed="bc1" /> : <><QuangSang x={960} y={640} r={420} lua muc={0.9} seed="bc1" /><QuangSang x={960} y={840} r={520} muc={0.5} seed="bc2" /></>}</g>,
});
Object.assign(BOI_CANH, {'hm001-bac-cua': bacCua(false), 'hm001-bac-cua-truoc': bacCua(true)});

// ---------------------------------------------------------------- xe nhìn ngang, quay đầu sang phải (lat: sang trái). Gốc giữa hai bánh, sát đất
// sau, truoc: người ngồi ghế sau, ghế lái (vẽ bằng NguoiPhang trong khung cửa sổ); kinh: kính đóng (sẫm)
export const XeNgang: React.FC<{x: number; y: number; s?: number; lat?: boolean; mau?: string; sau?: PropsNguoi; truoc?: PropsNguoi; kinh?: number; quay?: boolean; moCua?: number; trong?: React.ReactNode}> = ({x, y, s = 1, lat, mau = '#23242e', sau, truoc, kinh = 0, quay = true, moCua = 0, trong}) => {
  const f = useCurrentFrame(), nhun = quay ? Math.sin(f / 2.2) * 2.4 : 0, k = lat ? -1 : 1;
  const CS = 'M -316 -286 Q -266 -440 -190 -446 H -26 V -286 Z', CT = 'M 6 -286 V -446 H 162 Q 230 -436 292 -286 Z';
  const g = (n: React.ReactNode) => <Svg><g transform={`translate(${x} ${y + nhun}) scale(${k * s} ${s})`}>{n}</g></Svg>;
  const id = React.useId().replace(/:/g, '');
  const ng = (p: PropsNguoi | undefined, dx: number) => (p ? <NguoiPhang s={0.7 * s} {...p} x={x + k * dx * s} y={y + nhun - 150 * s} /> : null);
  return (
    <>
      <Svg><ellipse cx={x} cy={y + 4} rx={560 * s} ry={22 * s} fill="#000" opacity={0.3} /></Svg>
      {g(<path d="M -330 -276 Q -270 -454 -190 -460 H 170 Q 246 -452 310 -276 Z" fill="#14141b" />)}
      <svg width={0} height={0} style={{position: 'absolute'}}><clipPath id={id}><path transform={`translate(${x} ${y + nhun}) scale(${k * s} ${s})`} d="M -330 -240 Q -270 -454 -190 -460 H 170 Q 246 -452 310 -240 Z" /></clipPath></svg>
      <div style={{position: 'absolute', inset: 0, clipPath: `url(#${id})`}}>{trong}{ng(sau, -140)}{ng(truoc, 116)}</div>
      {g(<>
        {kinh ? <><path d={CS} fill="#10131c" opacity={kinh} /><path d={CT} fill="#10131c" opacity={kinh} /><path d="M -250 -310 L -190 -430 M -214 -310 L -160 -420 M 60 -310 L 110 -430" stroke="#fff" strokeWidth={8} opacity={0.18} strokeLinecap="round" /></> : null}
        <path fillRule="evenodd" d={`M -524 -84 V -226 Q -516 -262 -440 -270 L -356 -284 Q -290 -470 -200 -480 H 174 Q 256 -472 334 -286 L 470 -264 Q 534 -250 534 -190 V -84 Q 534 -66 510 -66 H -500 Q -524 -66 -524 -84 Z ${CS} ${CT}`} fill={mau} {...V} strokeWidth={6} />
        <path d="M -10 -286 V -72 M -316 -286 Q -330 -170 -262 -72 M 292 -286 Q 300 -180 262 -72" fill="none" stroke={VIEN} strokeWidth={4} opacity={0.6} />
        <path d="M -500 -160 H 512" stroke="#fff" strokeWidth={5} opacity={0.14} /><path d="M -86 -236 h 44 M 208 -236 h 44" stroke="#c9ccd2" strokeWidth={11} strokeLinecap="round" />
        <path d="M 534 -214 h -44 v 40 h 44 Z" fill="#ffe7a8" {...V} strokeWidth={4} /><path d="M -524 -222 h 30 v 44 h -30 Z" fill="#c2262e" {...V} strokeWidth={4} />
        {moCua ? <g transform={`translate(-14 0) scale(${-moCua} 1) translate(14 0)`}><path d={`M -14 -286 V -72 H -262 Q -330 -170 -316 -286 Z ${CS}`} fill={mau} fillRule="evenodd" {...V} strokeWidth={6} /></g> : null}
        {[-330, 330].map((a) => <g key={a} transform={`translate(${a} -74)`}><circle r={78} fill="#17161b" {...V} strokeWidth={6} /><circle r={40} fill="#b9bcc4" {...V} strokeWidth={4} /><path transform={`rotate(${quay ? f * 17 : 0})`} d="M -36 0 H 36 M 0 -36 V 36" stroke={VIEN} strokeWidth={6} /></g>)}
      </>)}
    </>
  );
};

// ---------------------------------------------------------------- Diệu của ba năm trước: cụt tay phải (bên trái màn hình), không vòng
themVai('hm001-dieu-cut', {...DOAN['hm001-dieu'], ten: 'Diệu cụt tay phải (hồn, ba năm trước)', phuThan: ['theDeo']});
// chạy từ x0 tới x1 (khung f0..f1); mỏm vai ngắn vẽ theo đúng độ ngả và nhún của NguoiPhang khi chạy
export const DieuCut: React.FC<{duong: [number, number][]; y: number; s?: number; chay?: boolean} & Omit<PropsNguoi, 'x' | 'y' | 's' | 'chay'>> = ({duong, y, s = 1, chay = true, ...p}) => {
  const f = useCurrentFrame(), k = (t: number) => theoMoc(t, duong, (v) => v), x = k(f), dx = k(f + 1) - k(f - 1);
  const b = Math.min(1, Math.abs(dx) / 4), he = chay ? b : 0, pha = f * (0.42 + 0.18 * he), nh = -Math.abs(Math.sin(pha)) * (10 + 8 * he) * b, nga = he * 8 * (dx >= 0 ? 1 : -1);
  return (
    <>
      <Svg><g transform={`translate(${x} ${y}) scale(${s}) rotate(${nga}) translate(${-54} ${-206 + nh})`}><path d="M 14 -14 L -14 -2 Q -26 12 -12 22 L 16 20 Z" fill="#f1eee6" {...V} /></g></Svg>
      <NguoiPhang seed="dieu" vai="hm001-dieu-cut" ma={0.22} {...p} x={[[f - 1, k(f - 1)], [f, x], [f + 1, k(f + 1)]]} y={y} s={s} anTay={{T: 0}} chay={chay ? [[0, 9999]] : []} />
    </>
  );
};

// ======================================================================== đồ của chương 9 (thời gian là khung hình tính từ đầu nhịp)
const lam = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], {...clamp, easing: ease});
const DEN = '#4a3f5c', TIM = '#4b1f52';
const tron2 = (d: string, w: number, c: string, k?: number | string) => <g key={k} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke={VIEN} strokeWidth={w + 10} /><path d={d} stroke={c} strokeWidth={w} /></g>;

// ---- nền điện không có tượng, để tượng xoay được
BOI_CANH['hm001-dien-trong'] = {...BOI_CANH['hm001-dien-chinh'], ten: 'hm001: điện chính, chưa vẽ tượng (để tượng xoay)', Sau: () => (
  <g><TuongTrong y1={790} mau="#a8704a" mauToi="#8c5636" seed="hm-dc" /><TranGo y={90} />{[150, 640, 1280, 1770].map((x) => <Cot key={x} x={x} y0={90} y1={790} w={60} />)}
    {[395, 1525].map((x) => <g key={x}><Hcn x={x - 56} y={190} w={112} h={440} f="#8a2a20" /><Ke d={`M ${x} 230 v 60 m -24 30 h 48 m -30 40 v 70 m -20 50 h 40 m -22 40 v 50`} w={9} f="#e9c25a" o={1} /></g>)}
    <San y={790} kieu="go" />{[250, 1670].map((x) => <g key={x} transform={`translate(${x} 820)`}><Hcn x={-30} y={-170} w={60} h={170} f="#4e3320" /><Hcn x={-10} y={-250} w={20} h={80} f="#c2362e" /><ellipse cx={0} cy={-268} rx={9} ry={18} fill="#ffcf5a" /></g>)}</g>
)};
const TuongXoay1: React.FC<{x: number; s: number; tu: number; den: number}> = ({x, s, tu, den}) => {
  const f = useCurrentFrame(), k = interpolate(f, [tu, den], [0, 1], clamp), g = Math.cos(k * Math.PI), mat = k > 0.5, sx = Math.max(0.12, Math.abs(g)), r = k > 0 && k < 1 ? Math.sin(f * 2.3) * 2.5 : 0;
  return (
    <g transform={`translate(${x + r} 770) scale(${s})`}>
      <Hcn x={-130} y={-70} w={260} h={70} r={8} f="#4e3320" /><Hcn x={-150} y={-96} w={300} h={30} r={6} f="#8a5a34" />
      <g transform={`scale(${0.55 + 0.45 * sx} 1)`}><path d="M -120 -96 Q -130 -240 -60 -300 H 60 Q 130 -240 120 -96 Z" fill="#b08a3a" {...V} strokeWidth={4} /></g>
      <circle cy={-350} r={62} fill="#c39c45" {...V} strokeWidth={4} /><circle cy={-412} r={28} fill="#8c6c2a" {...V} strokeWidth={4} />
      {mat ? <g transform={`translate(${(1 - sx) * 54} 0) scale(${sx} 1)`}><path d="M -34 -354 q 12 -8 24 0 M 10 -354 q 12 -8 24 0 M -18 -316 q 18 8 36 0" fill="none" stroke="#3a2a14" strokeWidth={6} strokeLinecap="round" /><path d="M -40 -318 Q -30 -230 0 -220 Q 30 -230 40 -318 Q 0 -292 -40 -318 Z" fill="#e6dcc0" {...V} strokeWidth={4} /><path d="M -60 -290 L 0 -200 L 60 -290" fill="none" stroke="#8c6c2a" strokeWidth={5} /></g>
        : <g transform={`translate(${-(1 - sx) * 54} 0) scale(${sx} 1)`}><path d="M 0 -290 V -110 M -60 -270 Q -80 -180 -74 -100 M 60 -270 Q 80 -180 74 -100 M -44 -340 Q 0 -318 44 -340" fill="none" stroke="#8c6c2a" strokeWidth={5} opacity={0.85} /></g>}
      {k > 0 && k < 1 ? [0, 1, 2, 3].map((i) => { const t = ((f + i * 5) % 20) / 20; return <circle key={i} cx={(i - 1.5) * 90 + (i - 1.5) * 40 * t} cy={-96 - 40 * t} r={12 * (1 - t)} fill="#d8c8a8" opacity={0.7} />; }) : null}
    </g>
  );
};
export const BaTuongXoay: React.FC<{tu?: number; den?: number}> = ({tu = 1e6, den = 1e6 + 1}) => <Svg><TuongXoay1 x={960} s={1.05} tu={tu} den={den} /><TuongXoay1 x={440} s={0.82} tu={tu + 8} den={den + 8} /><TuongXoay1 x={1480} s={0.82} tu={tu + 14} den={den + 14} /></Svg>;

// ---- Hắc Mẫu có nét mặt; bàn tay phải dưới (bên trái màn hình) đeo vòng nhựa đỏ. gio 0 dịu .. 1 dữ (tay giương cao, móc)
export const Hac: React.FC<{x: number | Moc; y: number | Moc; s?: number; bieu?: [number, BieuCam][]; du?: number | Moc; mo?: number | Moc; quay?: number; cui?: number | Moc; nga?: number; vong?: boolean; moc?: number | Moc; ha?: number | Moc; moMat?: number | Moc; co?: number | Moc; coLech?: number; hienHinh?: number}> = ({hienHinh = 0, moc = 0, ha = 0, moMat = 1, co = 0, coLech = 0, x, y, s = 1, bieu = [[0, 'thuong']], du = 0, mo = 1, quay = 0, cui = 0, nga = 0, vong = true}) => {
  const f = useCurrentFrame(), k = (v: number | Moc) => (typeof v === 'number' ? v : theoMoc(f, v)), X = k(x), Y = k(y), d = k(du), rung = d * Math.sin(f * 1.9) * 5;
  const tay = (b: number, ex: number, ey: number, hx: number, hy: number, i: number) => {
    const l = Math.sin(f / (d > 0.4 ? 6 : 30) + i * 1.3) * (7 + 16 * d), H = [b * (hx + 44 * d), hy + l - 60 * d], ngon = d > 0.3;
    return <g key={`${b}${i}`}>{tron2(`M ${b * 48} -236 Q ${b * (ex + 40 * d)} ${ey - 40 * d} ${H[0]} ${H[1]}`, 24, TIM)}
      {ngon ? [-0.7, -0.2, 0.3, 0.8].map((a) => <path key={a} d={`M ${H[0]} ${H[1]} l ${Math.sin(a + b * 0.4) * 40} ${-Math.cos(a) * 40}`} stroke={VIEN} strokeWidth={13} strokeLinecap="round" />) : null}
      <circle cx={H[0]} cy={H[1]} r={17} fill={d > 0.5 ? '#2e2740' : DEN} {...V} />{vong && b < 0 && i === 1 ? <g transform={`translate(${H[0] + 8} ${H[1] + 26}) rotate(-24) scale(.8)`}><VongNhuaDo /></g> : <circle cx={H[0]} cy={H[1] + 2} r={21} fill="none" stroke="#e3b43c" strokeWidth={4} />}</g>;
  };
  const o = k(mo); if (o <= 0.01) return null;
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o, transformOrigin: `${X}px ${Y}px`, rotate: `${nga}deg`, translate: `${rung}px 0`}}>
      <Svg><g transform={`translate(${X} ${Y}) scale(${s})`}>
        {d > 0.3 ? <path d={`M ${Array.from({length: 24}, (_, i) => { const a = (i / 24) * Math.PI * 2, r = (i % 2 ? 250 : 190) + 14 * Math.sin(f / 3 + i); return `${Math.cos(a) * r} ${-320 + Math.sin(a) * r}`; }).join(' L ')} Z`} fill="#1a1024" opacity={0.75 * d} /> : null}
        <circle cy={-330} r={170} fill="none" stroke={d > 0.5 ? '#c22a22' : '#e3b43c'} strokeWidth={8} opacity={0.6} />{[-1, 1].map((b) => tay(b, 190, -330, 190, -410, 0))}{[-1, 1].map((b) => tay(b, 200, -170, 226, -236, 1))}</g></Svg>
      <NguoiPhang x={X} y={Y} s={s} vai="hm001-hac-mau" seed="hac" bieu={bieu} quay={quay} cui={k(cui)} tayT={38 + 60 * d} tayP={38 + 60 * d} coDai={k(co)} coLech={coLech} matRieng={f < hienHinh ? undefined : <MatHac moc={k(moc)} ha={k(ha)} mo={k(moMat)} />} />
      {k(cui) < 0.05 ? <Svg><g transform={`translate(${X + coLech * s} ${Y - k(co) * s}) scale(${s})`}><path d="M -56 -418 L -44 -468 L -20 -438 L 0 -486 L 20 -438 L 44 -468 L 56 -418 Q 0 -440 -56 -418 Z" fill="#e3b43c" {...V} /><circle cy={-448} r={8} fill="#c8102e" {...V} strokeWidth={3} /></g></Svg> : null}
    </div>
  );
};

// ---- cánh tay từ trần thả xuống, nắm mép chăn. xuong: 0 trên trần .. 1 chạm chăn; k: chăn (cùng số với DAN_GIUONG)
export const TayTran: React.FC<{xuong: number | Moc; k: number | Moc; vong?: boolean; giat?: boolean}> = ({xuong, k, vong = true, giat}) => {
  const f = useCurrentFrame(), v = (m: number | Moc) => (typeof m === 'number' ? m : theoMoc(f, m)), p = v(xuong), a = 960 + (250 - 336 * v(k)) * 1.25;
  const D: [number, number, number][] = [[560, 8, 790], [760, 40, 772], [980, 80, 770], [1160, 0, 842], [1330, 0, 896]];
  const ve = (x0: number, dx: number, y1: number, i: number, c: boolean) => { const l = Math.sin(f / 22 + i) * 8, g = giat ? Math.sin(f * 0.7 + i) * 6 : 0, Y = -80 + (y1 + 80) * p, X = x0 + (a + dx - x0) * p + g + (1 - p) * l * 2; return <g key={i}>{tron2(`M ${x0} -80 C ${x0 + (c ? 90 : 0) + l} ${Y * 0.45} ${X + (x0 - X) * 0.35 + l} ${Y * 0.7} ${X} ${Y}`, 30, DEN)}<circle cx={X} cy={Y} r={24} fill={DEN} {...V} />{c ? <g transform={`translate(${X + 10} ${Y - 34}) scale(1.05)`}><VongNhuaDo /></g> : <ellipse cx={X + 2} cy={Y - 32} rx={24} ry={8} fill="none" stroke="#e3b43c" strokeWidth={7} />}</g>; };
  return <Svg>{D.map(([x0, dx, y1], i) => ve(x0, dx, y1, i, false))}{vong ? ve(1500, 150, 760, 6, true) : null}</Svg>;
};
// ---- cận mép chăn: năm tay kéo sang trái, tay vòng đỏ giằng sang phải
export const GiangChan: React.FC<{mot?: boolean; thua?: number}> = ({mot, thua = 1e6}) => {
  const f = useCurrentFrame(), l = mot ? 0 : Math.sin(f / 3.2) * 12 + Math.sin(f / 9) * 22, th = lam(f, thua, thua + 14), x = 900 + l - 420 * th;
  return <><AbsoluteFill style={{background: '#33233a'}} /><Svg><path d={`M ${x} 60 Q ${x - 60} 540 ${x} 1100 H 2000 V 60 Z`} fill="#a85c3c" {...V} strokeWidth={9} />{[260, 560, 860].map((d) => <path key={d} d={`M ${x + d} 60 Q ${x + d - 40} 540 ${x + d} 1100`} stroke="#d9a670" strokeWidth={26} fill="none" />)}<path d={`M ${x} 60 Q ${x - 60} 540 ${x} 1100`} stroke={VIEN} strokeWidth={86} fill="none" /><path d={`M ${x} 60 Q ${x - 60} 540 ${x} 1100`} stroke="#d9c6a4" strokeWidth={70} fill="none" />
    {mot ? null : [150, 340, 530, 720, 910].map((y, i) => <g key={y}>{tron2(`M -60 ${y - 60 + i * 20} Q 400 ${y - 90 + 12 * Math.sin(f / 4 + i)} ${x - 40} ${y}`, 74, DEN)}<ellipse cx={x - 170} cy={y - 14} rx={14} ry={46} fill="none" stroke="#e3b43c" strokeWidth={14} />{[-34, -11, 12, 35].map((d) => <g key={d}>{tron2(`M ${x - 40} ${y + d * 0.8} H ${x + 34}`, 18, DEN)}</g>)}</g>)}
    <g transform={`translate(${th * 500} ${-th * 320})`}>{tron2(`M 2000 330 Q 1500 420 ${x + 150 - (mot ? 0 : 6 * Math.sin(f))} 560`, 88, '#5a4d70')}<path d={`M 1760 372 Q 1500 430 ${x + 330} 512 M 1700 410 Q 1520 470 ${x + 380} 530`} fill="none" stroke="#7fa8b8" strokeWidth={8} opacity={mot ? 0 : 0.7 + 0.3 * Math.sin(f / 3)} />
      {[-46, -16, 14, 44].map((d) => <g key={d}>{tron2(`M ${x + 130} ${560 + d} H ${x - 26}`, 24, '#5a4d70')}</g>)}<circle cx={x + 150} cy={560} r={74} fill="#5a4d70" {...V} strokeWidth={8} /><g transform={`translate(${x + 292} 520) rotate(-14)`}><rect x={-30} y={-76} width={60} height={152} rx={28} fill="#d0262e" {...V} strokeWidth={8} /><path d="M -12 -54 V 40" stroke="#ff9a9a" strokeWidth={9} strokeLinecap="round" /></g></g>
  </Svg></>;
};
// ---- khung xám câm lặng, và lúc im lặng vỡ như kính
export const XAM = (mo = 1): Them => lop(() => <><AbsoluteFill style={{background: '#808080', mixBlendMode: 'saturation', opacity: 0.92 * mo}} /><AbsoluteFill style={{background: 'rgba(14,16,30,.18)', opacity: mo}} /></>);
export const VoKinh: React.FC<{x?: number; y?: number; no: number}> = ({x = 960, y = 520, no}) => {
  const f = useCurrentFrame(), n = 14, R = [0, 260, 620, 1500], goc = (i: number) => (i / n) * Math.PI * 2 + (random(`vk${i % n}`) - 0.5) * 0.3, p = (i: number, j: number) => { const a = goc(i) + (j % 2) * 0.12, r = R[j] * (0.85 + 0.3 * random(`vr${i % n}${j}`)); return [x + Math.cos(a) * r, y + Math.sin(a) * r]; };
  const k = lam(f, 0, no * 0.7);
  if (f < no) return <Svg>{Array.from({length: n}, (_, i) => { const q = [1, 2, 3].map((j) => p(i, j)); return <g key={i}><path d={`M ${x} ${y} L ${q.map((a) => a.join(' ')).join(' L ')}`} fill="none" stroke="#fff" strokeWidth={7} opacity={0.9} pathLength={1} strokeDasharray={`${k} 2`} />{k > 0.35 ? <path d={`M ${p(i, 1).join(' ')} L ${p(i + 1, 1).join(' ')}`} stroke="#fff" strokeWidth={5} opacity={0.8} /> : null}{k > 0.7 ? <path d={`M ${p(i, 2).join(' ')} L ${p(i + 1, 2).join(' ')}`} stroke="#fff" strokeWidth={5} opacity={0.8} /> : null}</g>; })}</Svg>;
  const t = f - no;
  return <><AbsoluteFill style={{background: '#fff6d8', opacity: interpolate(t, [0, 7], [0.75, 0], clamp)}} /><Svg>{t > 34 ? null : Array.from({length: n * 3}, (_, m) => { const i = m % n, j = Math.floor(m / n), a = p(i, j), b = p(i, j + 1), c = p(i + 1, j + 1), d = p(i + 1, j), cx = (a[0] + b[0] + c[0] + d[0]) / 4, cy = (a[1] + b[1] + c[1] + d[1]) / 4, g = Math.atan2(cy - y, cx - x), v = 26 + 40 * random(`vv${m}`); return <path key={m} transform={`translate(${Math.cos(g) * v * t} ${Math.sin(g) * v * t + t * t * 1.4}) rotate(${(random(`vq${m}`) - 0.5) * 16 * t} ${cx} ${cy}) `} d={`M ${a.join(' ')} L ${b.join(' ')} L ${c.join(' ')} L ${d.join(' ')} Z`} fill="#cfd8e4" stroke="#fff" strokeWidth={5} opacity={0.62 * (1 - t / 34)} />; })}</Svg></>;
};
// ---- vòng sóng âm, chữ hét kéo dài
export const SongAm: React.FC<{x: number; y: number; huong?: number; mau?: string; co?: number}> = ({x, y, huong = 0, mau = '#ffe27a', co = 1}) => { const f = useCurrentFrame(); return <Svg>{[0, 1, 2, 3].map((i) => { const t = ((f + i * 7) % 28) / 28, r = (80 + 620 * t) * co, a = 0.62; return <path key={i} transform={`translate(${x} ${y}) rotate(${huong})`} d={`M ${Math.cos(a) * r} ${-Math.sin(a) * r} A ${r} ${r} 0 0 1 ${Math.cos(a) * r} ${Math.sin(a) * r}`} fill="none" stroke={mau} strokeWidth={22 * (1 - t) + 4} strokeLinecap="round" opacity={0.85 * (1 - t)} />; })}</Svg>; };
export const HetA: React.FC<{x: number; y: number; n?: number; toc?: number; co?: number}> = ({x, y, n = 9, toc = 16, co = 80}) => { const f = useCurrentFrame(); return <Svg>{Array.from({length: n}, (_, i) => { const t = f - i * 2.2; return t < 0 ? null : <g key={i} transform={`translate(${x + (i * 128 + Math.max(0, t) * toc)} ${y - i * 26 + Math.sin(f / 3 + i) * 14}) rotate(${Math.sin(f / 4 + i) * 10}) scale(${(0.7 + i * 0.12) * nay(t, 0)})`}><ChuT x={0} y={0} s={co} f="#ffe27a" vien={VIEN}>A</ChuT></g>; })}</Svg>; };

// ---- các dì gào trong đầu Khang; dì nấp trong ngõ
export const BayDau: React.FC = () => {
  const f = useCurrentFrame(), d = dangNhay(0, false), r = Math.sin(f * 1.7) * 5;
  return <><AbsoluteFill style={{background: 'radial-gradient(#d0475a, #7a1730)'}} /><Svg><g transform={`translate(${r} ${-r})`}>{Array.from({length: 20}, (_, i) => { const h = Math.floor(i / 7), c = i % 7; return [h, c, i]; }).sort((a, b) => b[0] - a[0]).map(([h, c, i]) => <DiNho key={i} i={i} x={960 + (c - 3) * (300 - h * 30) + (h % 2) * 110} y={1170 - h * 150} s={1 - h * 0.17} d={{...d, tT: 120, tP: 130}} mieng={0.6 + 0.4 * Math.abs(Math.sin(f / 4 + i))} coQuat={false} />)}</g>
    <g transform={`translate(960 250) rotate(-3) scale(${nay(f, 4) * (1 + 0.03 * Math.sin(f * 1.3))})`}>{f >= 4 ? <ChuT x={0} y={0} s={190} f="#ffe27a" vien={VIEN}>BẢY ĐÂU?!</ChuT> : null}</g></Svg></>;
};
export const NgoToi: React.FC = () => {
  const f = useCurrentFrame(), d = dangNhay(0, false);
  return <><AbsoluteFill style={{background: 'linear-gradient(#10152c, #1c2546)'}} /><Svg>{Array.from({length: 9}, (_, i) => { const h = Math.floor(i / 3); return <g key={i} opacity={1}>{<DiNho i={i} x={960 + ((i % 3) - 1) * (210 - h * 20) + (h % 2) * 60} y={1010 - (2 - h) * 100 + (f > 34 ? -Math.abs(Math.sin((f - 34) / 5 + i)) * 12 : 0)} s={0.62 + h * 0.13} d={{...d, tP: 40, tT: 20}} coQuat />}</g>; })}
    <rect x={-60} y={-60} width={2040} height={1240} fill="#0c1026" opacity={0.42} />
    {Array.from({length: 9}, (_, i) => { const h = Math.floor(i / 3), s = 0.62 + h * 0.13, x = 960 + ((i % 3) - 1) * (210 - h * 20) + (h % 2) * 60, y = 1010 - (2 - h) * 100 - 288 * s; return h < 2 || (f + i * 13) % 50 < 4 ? null : <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><ellipse cx={-37} rx={15} ry={19} fill="#fff" /><ellipse cx={37} rx={15} ry={19} fill="#fff" /><circle cx={-33 + 6 * Math.sin(f / 14)} r={8} fill={VIEN} /><circle cx={41 + 6 * Math.sin(f / 14)} r={8} fill={VIEN} /></g>; })}
    <path d="M -60 -60 H 560 L 600 1140 H -60 Z" fill="#3a3148" {...V} strokeWidth={8} /><path d="M 1980 -60 H 1360 L 1320 1140 H 1980 Z" fill="#332c44" {...V} strokeWidth={8} />{[140, 360, 580, 800].map((y) => <path key={y} d={`M 0 ${y} H ${566 + y * 0.03} M 1920 ${y + 60} H ${1356 - y * 0.03}`} stroke={VIEN} strokeWidth={4} opacity={0.35} />)}
    <g transform="translate(300 330)"><rect x={-120} y={-64} width={240} height={112} rx={10} fill="#3b6ea5" {...V} /><ChuT x={0} y={20} s={64} f="#fff">NGÕ 7</ChuT></g></Svg></>;
};
// ---- đám khách Kim Đỉnh: đầu người chen nhau, x0..x1
const AO_K = ['#6d4f9c', '#d6a21f', '#3f8a6a', '#c8434f', '#3f78b8', '#e07b3a', '#d9628f'];
export const DamDong: React.FC<{x0?: number; x1?: number; y?: number; s?: number; hang?: number; gam?: boolean; cam?: boolean; chay?: boolean; mieng?: boolean}> = ({x0 = 0, x1 = 1920, y = 1090, s = 0.62, hang = 3, gam, cam, mieng = true}) => {
  const f = useCurrentFrame();
  return <Svg>{Array.from({length: hang}, (_, q) => hang - 1 - q).flatMap((h) => { const S = s * (1 - h * 0.13), b = 190 * S, n = Math.floor((x1 - x0) / b); return Array.from({length: n}, (_, i) => {
    const r = random(`dd${h}-${i}`), X = x0 + (i + 0.5 + (h % 2) * 0.5) * b, Y = y - h * 150 * s - Math.abs(Math.sin(f / (gam ? 4 : 8) + r * 9)) * (gam ? 44 : 14) * S, da = ['#f5d5b8', '#eec4a0', '#d9a77f'][i % 3], toc = ['#1d1b24', '#4a332a', '#2a242a', '#8a5a34'][(i + h) % 4], tay = gam ? r > 0.2 : r > 0.55, g = Math.sin(f / 7 + r * 8) * 14;
    return <g key={`${h}${i}`} transform={`translate(${X} ${Y}) scale(${S})`} style={cam ? {filter: 'saturate(.35)'} : undefined}><path d="M -76 60 Q -80 -96 0 -102 Q 80 -96 76 60 Z" fill={AO_K[(i * 3 + h) % 7]} {...V} />{tay ? tron2(`M 58 -70 Q 104 -130 ${84 + g} -290`, 27, AO_K[(i * 3 + h) % 7]) : null}{tay ? <circle cx={84 + g} cy={-300} r={18} fill={da} {...V} /> : null}
      <circle cx={0} cy={-184} r={94} fill={da} {...V} /><path d={i % 2 ? 'M -96 -170 Q -106 -286 0 -288 Q 106 -286 96 -170 Q 70 -236 0 -238 Q -70 -236 -96 -170 Z' : 'M -100 -110 Q -116 -290 0 -290 Q 116 -290 100 -110 Q 92 -220 20 -238 Q -80 -230 -100 -110 Z'} fill={toc} {...V} /><circle cx={-32} cy={-178} r={9} fill={VIEN} /><circle cx={32} cy={-178} r={9} fill={VIEN} />{mieng ? <ellipse cx={0} cy={-134} rx={22} ry={8 + 16 * Math.abs(Math.sin(f / 5 + r * 7))} fill="#7a1f22" {...V} strokeWidth={4} /> : <path d="M -18 -138 Q 0 -122 18 -138" fill="none" {...V} />}</g>; }); })}</Svg>;
};
// ---- vữa rơi, tro tàn
export const VuaRoi: React.FC<{tu?: number; n?: number}> = ({tu = 0, n = 16}) => { const f = useCurrentFrame() - tu; return f < 0 ? null : <Svg>{Array.from({length: n}, (_, i) => { const t = f - random(`vt${i}`) * 26, x = 160 + random(`vx${i}`) * 1600, c = 26 + random(`vc${i}`) * 60; return t < 0 ? null : <path key={i} transform={`translate(${x} ${Math.min(1030 - random(`ve${i}`) * 120, -40 + t * t * 1.5)}) rotate(${Math.min(t, 26) * (6 + i)})`} d={`M ${-c} ${-c * 0.4} L ${c * 0.2} ${-c * 0.7} L ${c} 0 L ${c * 0.3} ${c * 0.6} L ${-c * 0.7} ${c * 0.4} Z`} fill="#cbbba6" {...V} />; })}</Svg>; };
export const TroTan: React.FC<{tu: number; x?: number; y?: number; w?: number; h?: number}> = ({tu, x = 960, y = 850, w = 760, h = 260}) => { const f = useCurrentFrame(); return <Svg>{Array.from({length: 90}, (_, i) => { const X = random(`tx${i}`), t = f - tu - (1 - X) * 34; if (t < 0) return null; const k = Math.min(1, t / 46); return <circle key={i} cx={x + (X - 0.5) * w + Math.sin(t / 9 + i) * 26 + t * 1.4} cy={y + (random(`ty${i}`) - 0.5) * h - t * (1.6 + 3 * random(`tz${i}`))} r={(6 + 12 * random(`tr${i}`)) * (1 - k * 0.7)} fill={i % 3 ? '#8f8a86' : '#c9a06a'} opacity={1 - k} />; })}</Svg>; };
// phần còn lại của đồ vật khi tan từ phải sang trái
export const Tan: React.FC<{tu: number; den: number; x0: number; x1: number; children: React.ReactNode}> = ({tu, den, x0, x1, children}) => { const f = useCurrentFrame(), id = React.useId().replace(/:/g, ''), k = interpolate(f, [tu, den], [0, 1], clamp), x = x1 + 60 - (x1 - x0 + 120) * k; return <g><clipPath id={id}><path d={`M ${x0 - 300} -900 H ${x} ${Array.from({length: 18}, (_, i) => `L ${x + (i % 2 ? 26 : -26)} ${-900 + i * 70}`).join(' ')} V 400 H ${x0 - 300} Z`} /></clipPath><g clipPath={`url(#${id})`}>{children}</g></g>; };

// ---- bao tải; bóng sáu tay trườn; năm nắm tay bị ghì
export const BaoTai: React.FC = () => <g><path d="M -92 0 Q -120 -90 -60 -150 Q -30 -176 -24 -196 H 24 Q 30 -176 60 -150 Q 120 -90 92 0 Z" fill="#b8935a" {...V} /><path d="M -30 -190 Q 0 -230 34 -192 Q 0 -178 -30 -190 Z" fill="#a07c46" {...V} /><path d="M -34 -170 Q 0 -156 34 -170" stroke="#6b4a24" strokeWidth={9} fill="none" /><g transform="translate(0 -72)"><circle r={36} fill="#ffd93b" {...V} /><rect x={-11} y={-11} width={22} height={22} fill="#b8935a" {...V} strokeWidth={3} /></g></g>;
export const BongSau: React.FC<{x: number | Moc; y: number | Moc; s?: number; mo?: number; thu?: number | Moc}> = ({x, y, s = 1, mo = 0.82, thu = 1}) => {
  const f = useCurrentFrame(), v = (m: number | Moc) => (typeof m === 'number' ? m : theoMoc(f, m)), q = v(thu);
  return <Svg o={mo}><g transform={`translate(${v(x)} ${v(y)}) scale(${s * q} ${s * (0.5 + 0.5 * q)})`} fill="#07050d" stroke="#07050d" strokeLinecap="round">
    {[-1, 1].flatMap((b) => [0, 1, 2].map((i) => { const l = Math.sin(f / 5 + i * 1.7 + b) * 34; return <g key={`${b}${i}`}><path d={`M ${b * 40} ${-20 + i * 8} Q ${b * (150 + i * 30) + l} ${-120 + i * 70} ${b * (270 - i * 16) + l} ${-60 + i * 80}`} fill="none" strokeWidth={30} /><circle cx={b * (270 - i * 16) + l} cy={-60 + i * 80} r={26} /></g>; }))}
    <ellipse cx={0} cy={0} rx={130} ry={66} stroke="none" /><circle cx={0} cy={-58} r={64} stroke="none" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M ${-60 + i * 40} 40 q ${Math.sin(f / 6 + i) * 40} 70 ${Math.sin(f / 5 + i) * 60} 150`} fill="none" strokeWidth={24} opacity={0.6} />)}
    {[[0, -84], [-26, -62], [26, -64], [1, -40]].map(([a, b]) => <ellipse key={b} cx={a} cy={b} rx={9} ry={6} fill="#e3b43c" stroke="none" />)}</g></Svg>;
};
export const GhiTay: React.FC = () => {
  const f = useCurrentFrame(), k = lam(f, 0, 16), r = Math.sin(f * 1.6) * 7;
  return <><AbsoluteFill style={{background: 'radial-gradient(#5a3524, #2a1812)'}} /><Svg><path d="M 0 880 H 1920 M 0 990 H 1920" stroke={VIEN} strokeWidth={5} opacity={0.4} />
    {[-2, -1, 0, 1, 2].map((i) => { const x = 960 + i * (190 - 78 * k) + r * (i % 2 ? 1 : -1), y = 420 - (2 - Math.abs(i)) * 34 + 60 * (1 - k); return <g key={i}>{tron2(`M ${960 + i * 150} 1160 Q ${960 + i * (230 - 110 * k)} 800 ${x} ${y}`, 92, DEN)}{[-0.75, -0.25, 0.25, 0.75].map((a) => <g key={a}>{tron2(`M ${x} ${y} l ${Math.sin(a) * 104} ${-Math.cos(a) * 104 + Math.sin(f / 2 + a * 5 + i) * 10}`, 24, DEN)}</g>)}<circle cx={x} cy={y} r={62} fill={DEN} {...V} strokeWidth={8} /><ellipse cx={x} cy={y + 78} rx={56} ry={16} fill="none" stroke="#e3b43c" strokeWidth={14} /></g>; })}
    {tron2(`M 2000 ${900 - 60 * k} Q ${1700 - 100 * k} ${560 + 90 * k} ${1500 - 220 * k} 640 Q 960 ${760 + r} ${1300 - 640 * k} ${640 + r}`, 104, '#6a5c82')}<circle cx={1300 - 650 * k} cy={634 + r} r={78} fill="#6a5c82" {...V} strokeWidth={8} /><g transform={`translate(${1300 - 500 * k} ${684 + r}) rotate(14)`}><rect x={-32} y={-84} width={64} height={168} rx={30} fill="#d0262e" {...V} strokeWidth={8} /><path d="M -12 -58 V 44" stroke="#ff9a9a" strokeWidth={9} strokeLinecap="round" /></g></Svg></>;
};
// ---- hòm dán bùa; giat: các khung hòm giật
export const LaBua: React.FC<{s?: number}> = ({s = 1}) => <g transform={`scale(${s})`}><rect x={-34} y={-60} width={68} height={130} rx={4} fill="#ffd93b" {...V} strokeWidth={4} /><path d="M -16 -42 H 16 M 0 -42 V -12 M -18 -12 H 18 M -14 6 Q 18 6 0 24 Q -20 38 14 48" fill="none" stroke="#c8102e" strokeWidth={7} strokeLinecap="round" /></g>;
export const HomBua: React.FC<{b1?: number; b2?: number; giat?: number[]}> = ({b1 = 1e9, b2 = 1e9, giat = []}) => { const f = useCurrentFrame(), g = giat.reduce((a, t) => a + (f >= t && f < t + 10 ? Math.sin((f - t) * 1.5) * (1 - (f - t) / 10) : 0), 0); const la = (t: number, x: number, r: number) => (f < t ? null : <g transform={`translate(${x} -196) rotate(${r}) scale(${interpolate(f, [t, t + 5], [2, 1], clamp)})`}><LaBua s={0.8} /></g>); return <g transform={`translate(0 ${-Math.abs(g) * 34}) rotate(${g * 7})`}><HomCongDuc />{la(b1, -22, -7)}{la(b2, 30, 9)}</g>; };
export const LanKhoi: React.FC<{x: number; y: number; n?: number; tu?: number; mot?: boolean}> = ({x, y, n = 5, tu = 0, mot}) => { const f = useCurrentFrame() - tu; return <Svg>{Array.from({length: n}, (_, i) => { const t = f - i * 7; if (t < 0) return null; const P = Array.from({length: 26}, (_, j) => { const q = Math.max(0, t - j * 1.6), a = q / 17 + i * 0.5, len = Math.min(1, q / (mot ? 32 : 70)); return `${x + (mot ? 120 * len : Math.sin(a) * 620 * len)} ${y - (mot ? 150 * len + Math.sin(q / 9) * 18 : 560 * len + Math.cos(a * 1.2) * 90 * len)}`; }); const o = mot ? 0.9 : interpolate(t, [80, 118], [0.85, 0], clamp); return <g key={i} opacity={o} fill="none" strokeLinecap="round"><path d={`M ${P.join(' L ')}`} stroke="#cfd8ea" strokeWidth={30} opacity={0.35} /><path d={`M ${P.join(' L ')}`} stroke="#eef3ff" strokeWidth={13} /></g>; })}</Svg>; };
// ---- bàn tay phải của Diệu nắm lại rồi mở ra. nam: mốc 0 mở .. 1 nắm
// mỗi ngón là một nét duy nhất: c = 1 duỗi thẳng, về 0 thì co tới gốc ngón, âm thì gập xuống đè lên lòng bàn tay. vong = 1: cận cổ tay
export const BanTayDieu: React.FC<{nam: Moc; vong?: number}> = ({nam, vong = 0}) => {
  const f = useCurrentFrame(), k = theoMoc(f, nam), c = 1 - 1.62 * k, DA = '#f3d2b2', N: [number, number, number][] = [[-87, -84, -0.5], [-29, -112, -0.16], [29, -112, 0.12], [87, -84, 0.42]];
  const ngon = N.map(([x, y, a], i) => { const L = (150 - Math.abs(i - 1.4) * 14) * c, g = a * Math.max(0, c); return tron2(`M ${x} ${y} L ${x + Math.sin(g) * L} ${y - Math.cos(g) * L}`, 48, DA, i); });
  return <><AbsoluteFill style={{background: 'radial-gradient(#4a5784, #1f2748)'}} /><Svg><g transform={`translate(960 ${640 - vong * 340}) scale(${1.5 + vong * 0.8})`}>{tron2('M 0 520 V 60', 104, DA)}<path d="M -92 330 H 92 V 560 H -92 Z" fill="#f1eee6" {...V} strokeWidth={7} />
    {c > 0 ? ngon : null}<ellipse cx={0} cy={-8} rx={122} ry={112} fill={DA} {...V} strokeWidth={7} />
    <path d="M -70 -20 Q 0 24 70 -14 M -60 34 Q -10 60 40 40" fill="none" stroke="#c99a78" strokeWidth={7} strokeLinecap="round" opacity={Math.max(0, 1 - k * 2.2)} />{c > 0 ? null : ngon}
    {tron2(`M 92 46 Q ${186 - 116 * k} ${10 + 56 * k} ${206 - 200 * k} ${-60 + 98 * k}`, 50, DA)}<circle cx={84} cy={48} r={29} fill={DA} />
    <g transform="translate(0 172)"><rect x={-84} y={-26} width={168} height={52} rx={24} fill="#d0262e" {...V} strokeWidth={7} /><path d="M -60 -8 H 40" stroke="#ff9a9a" strokeWidth={9} strokeLinecap="round" /></g></g></Svg></>;
};
// ---- cửa kính xe nhìn từ trong ra: ngoài kia xa xa đám đông; vet: khung hiện vết bàn tay ở mặt trong; bong: bóng sáu tay hiện mờ sau lưng
export const KinhXe: React.FC<{vet?: number; bong?: number; tieu?: boolean; bieu?: [number, BieuCam][]}> = ({vet, bong, tieu = true, bieu = [[0, 'thuong']]}) => {
  const f = useCurrentFrame(), v = vet === undefined ? 0 : lam(f, vet, vet + 16), b = bong === undefined ? 0 : lam(f, bong, bong + 40);
  const G = 'M 250 90 H 1640 Q 1740 90 1750 190 L 1770 760 Q 1770 800 1720 800 H 200 Q 150 800 150 760 L 160 190 Q 170 90 250 90 Z';
  return <><AbsoluteFill style={{background: 'linear-gradient(#141b3c, #2a3560)'}} /><Svg><rect x={0} y={640} width={1920} height={200} fill="#4b4a58" />{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={120 + i * 290} y={420 - (i % 3) * 50} width={270} height={240 + (i % 3) * 50} fill="#2b3357" {...V} strokeWidth={3} />)}{[330, 1560].map((x) => <circle key={x} cx={x} cy={420} r={90} fill="#ffe7a8" opacity={0.25} />)}</Svg>
    <DamDong x0={420} x1={1560} y={690} s={0.2} hang={2} gam cam />
    <Svg><path d="M 0 0 H 1920 V 1080 H 0 Z" fill="#0d1430" opacity={0.35} />{tieu ? <g opacity={0.34}><ellipse cx={660} cy={470} rx={190} ry={176} fill="#c9b39c" /><path d="M 476 440 Q 470 270 660 270 Q 850 270 844 440 Q 780 370 660 366 Q 540 370 476 440 Z" fill="#16161e" /><path d="M 520 480 h 96 v 56 h -96 Z M 704 480 h 96 v 56 h -96 Z M 616 500 H 704" fill="none" stroke="#e3c04a" strokeWidth={8} /><path d={bieu[0][1] === 'thuong' ? 'M 620 590 H 700' : 'M 624 610 Q 660 560 696 610'} stroke="#2a1c1c" strokeWidth={9} fill="none" strokeLinecap="round" /><path d="M 430 800 Q 450 640 660 640 Q 870 640 890 800 Z" fill="#1c1c26" /></g> : null}</Svg>
    {b > 0 ? <BongSau x={1240} y={470} s={1.35} mo={0.62 * b} /> : null}
    <Svg><path d="M 300 160 L 480 700 M 400 150 L 540 560" stroke="#fff" strokeWidth={16} opacity={0.1} strokeLinecap="round" />
      {v > 0 ? <g transform="translate(1060 480) rotate(8) scale(1.25)" opacity={v}><ellipse cx={0} cy={20} rx={190} ry={200} fill="#dfe8f2" opacity={0.28} /><g fill="#0f1836" opacity={0.86}><ellipse cx={0} cy={60} rx={70} ry={66} />{[[-62, -66, -16], [-22, -92, -5], [22, -90, 6], [60, -62, 17]].map(([x, y, r]) => <rect key={x} x={-17} y={-56} width={34} height={112} rx={17} transform={`translate(${x} ${y + 20}) rotate(${r})`} />)}<rect x={-17} y={-50} width={34} height={96} rx={17} transform="translate(92 40) rotate(58)" /></g>{[-40, 6, 48].map((x, i) => <path key={x} d={`M ${x} 124 v ${(40 + i * 34) * lam(f, (vet ?? 0) + 14, (vet ?? 0) + 60)}`} stroke="#0f1836" strokeWidth={9} opacity={0.7} strokeLinecap="round" />)}</g> : null}
      <path fillRule="evenodd" d={`M -60 -60 H 1980 V 1140 H -60 Z ${G}`} fill="#23222b" /><path d={G} fill="none" {...V} strokeWidth={12} /><path d="M 1240 900 H 1560" stroke="#8a8f98" strokeWidth={34} strokeLinecap="round" /><path d="M 0 860 H 1920" stroke={VIEN} strokeWidth={6} opacity={0.6} /></Svg></>;
};

