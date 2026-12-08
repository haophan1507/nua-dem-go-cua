// Bàn tay cận cảnh nét phẳng: cùng màu viền với nhân vật, to khoảng 650 px ở s = 1 trên khung 1920x1080
// (từ đầu ngón giữa tới gấu tay áo). Dùng cho cảnh cận tay: ngón út cong của Đồng, nhẫn ngọc của ông Tần, hai tay nắm nhau.
//
// Hệ tọa độ bàn tay (s = 1): gốc ở giữa lòng bàn tay, ngón hướng lên (y âm), cổ tay và tay áo hướng xuống.
// Cách vẽ: ngón tay là hai đoạn nét tròn; ngón co lại thì ngắn đi (nhìn từ mu bàn tay thấy khớp nhô lên).
// Viền vẽ trước cho cả bàn tay, ruột vẽ sau, nên bàn tay là một khối liền và khe giữa các ngón là nét viền.
import React from 'react';
import {random, useCurrentFrame} from 'remotion';
import {theoMoc, type Moc} from '../dong';
import {VIEN} from './toc';

export type DangTay = 'xoe' | 'cham' | 'nam' | 'cam' | 'chi' | 'ut';
type Ngon = [number, number, number]; // [độ dài (0..1), góc xòe (độ, 0 là thẳng lên, dương sang phải), co đầu ngón vào giữa (độ)]
type Dang = {cai: Ngon; ngon: [Ngon, Ngon, Ngon, Ngon]}; // ngón cái, rồi trỏ, giữa, nhẫn, út (từ trái sang phải)

const DANG: Record<DangTay, Dang> = {
  xoe: {cai: [1, -62, -8], ngon: [[1, -14, 6], [1, -4, 4], [1, 6, 4], [0.95, 18, 6]]}, // bàn tay xòe, ngửa
  cham: {cai: [0.9, -38, 10], ngon: [[0.98, -3, 12], [1, 0, 12], [0.98, 3, 12], [0.9, 6, 12]]}, // các ngón khép, hơi chúc xuống như sắp chạm
  nam: {cai: [0.55, 68, 0], ngon: [[0.3, -4, 0], [0.3, -1, 0], [0.3, 2, 0], [0.3, 5, 0]]}, // nắm đấm, ngón cái bắt chéo
  cam: {cai: [0.8, -20, 25], ngon: [[0.62, -8, 60], [0.66, -3, 60], [0.62, 3, 60], [0.55, 8, 60]]}, // ôm vòng quanh đồ cầm
  chi: {cai: [0.7, -30, 20], ngon: [[1.05, -4, 0], [0.3, 0, 0], [0.3, 2, 0], [0.3, 5, 0]]}, // chỉ ngón trỏ
  ut: {cai: [0.55, 68, 0], ngon: [[0.3, -4, 0], [0.3, -1, 0], [0.3, 2, 0], [1, 12, 0]]}, // chỉ chìa ngón út (cho cảnh nắm ngón út)
};
const DAI = [175, 195, 180, 140]; // độ dài ngón trỏ, giữa, nhẫn, út
const BASE_X = [-72, -24, 24, 72];
const BASE_Y = -84;
const NGON_W = 42, CAI_W = 54, VIEN_W = 10;

// Dáng theo mốc: đổi dáng thì ngón khép mở mềm trong 8 khung (cùng cách NguoiPhang đổi biểu cảm)
const noiDang = (frame: number, ds: [number, DangTay][]): Dang => {
  let a = DANG[ds[0][1]], b = a, t = 1;
  ds.forEach(([f, d], j) => {
    if (j && frame >= f) { a = DANG[ds[j - 1][1]]; b = DANG[d]; t = theoMoc(frame, [[f, 0], [f + 8, 1]]); }
  });
  const m = (u: number, v: number) => u + (v - u) * t;
  const n = (p: Ngon, q: Ngon): Ngon => [m(p[0], q[0]), m(p[1], q[1]), m(p[2], q[2])];
  return {cai: n(a.cai, b.cai), ngon: a.ngon.map((p, i) => n(p, b.ngon[i])) as Dang['ngon']};
};

const huong = (deg: number): [number, number] => [Math.sin((deg * Math.PI) / 180), -Math.cos((deg * Math.PI) / 180)];

// Một ngón: hai đoạn từ gốc (bx, by), trả về đường gấp khúc và dữ liệu để đặt nhẫn
const ngonTay = (bx: number, by: number, dai: number, [k, sp, bd]: Ngon, dau: number) => {
  const l1 = dai * k * 0.55, l2 = dai * k * 0.45;
  const [d1x, d1y] = huong(sp);
  const p1: [number, number] = [bx + d1x * l1, by + d1y * l1];
  const [d2x, d2y] = huong(sp + bd * (bx < 0 ? 1 : -1) + dau);
  const p2: [number, number] = [p1[0] + d2x * l2, p1[1] + d2y * l2];
  return {p0: [bx, by] as [number, number], p1, p2, d: `M ${bx} ${by} L ${p1[0]} ${p1[1]} L ${p2[0]} ${p2[1]}`, d1: [d1x, d1y]};
};

const PALM = 'M -98 -52 Q -98 -84 -64 -84 L 64 -84 Q 98 -84 98 -52 L 98 40 Q 96 90 70 108 L 66 150 L -66 150 L -70 108 Q -96 90 -98 40 Z';

export type PropsBanTay = {
  x: number | Moc; y: number | Moc; s?: number | Moc; xoay?: number | Moc; lat?: boolean;
  da?: string; mauTay?: string; // màu da, màu tay áo
  dang?: DangTay | [number, DangTay][];
  ngonUtCong?: boolean; // ngón út cong lệch ra ngoài (Mạc Đồng)
  nhan?: string; // màu viên ngọc ở nhẫn trên ngón áp út (ông Tần)
  run?: boolean | [number, number][];
  seed?: string;
  children?: React.ReactNode; // đồ cầm: vẽ trên lòng bàn tay, dưới các ngón; gốc (0,0) giữa lòng bàn tay
};

const so = (v: number | Moc, frame: number) => (typeof v === 'number' ? v : theoMoc(frame, v));
const dangRun = (run: PropsBanTay['run'], frame: number) => (run === true ? true : Array.isArray(run) ? run.some(([a, b]) => frame >= a && frame < b) : false);

// Phần vẽ SVG của bàn tay (không có khung ngoài), dùng chung cho BanTayCan và HaiTayNam
const ThanTay: React.FC<{da: string; mauTay: string; dang: Dang; ngonUtCong: boolean; nhan?: string; mem: number; children?: React.ReactNode}> = ({da, mauTay, dang, ngonUtCong, nhan, mem, children}) => {
  const ngon = dang.ngon.map((n, i) => {
    const sp: Ngon = [n[0], n[1] + Math.sin(mem * 0.9 + i * 1.3) * 1.2, n[2]];
    return ngonTay(BASE_X[i], BASE_Y, DAI[i], sp, i === 3 && ngonUtCong ? 38 : 0);
  });
  const [ck, ca, cb] = dang.cai, cl = 120 * ck;
  const [cdx, cdy] = huong(ca), [c2x, c2y] = huong(ca + cb);
  const cb0: [number, number] = [-92, 30];
  const c1: [number, number] = [cb0[0] + cdx * cl * 0.55, cb0[1] + cdy * cl * 0.55];
  const c2: [number, number] = [c1[0] + c2x * cl * 0.45, c1[1] + c2y * cl * 0.45];
  const caiD = `M ${cb0[0]} ${cb0[1]} L ${c1[0]} ${c1[1]} L ${c2[0]} ${c2[1]}`;
  const caiTren = ca > 20; // ngón cái bắt chéo qua các ngón: vẽ riêng ở lớp trên cùng
  const cap = {strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, fill: 'none'};
  // nhẫn: dải vàng quanh ngón áp út, viên ngọc ở giữa
  const ap = ngon[2];
  const [ex, ey] = ap.d1;
  const rx = ap.p0[0] + ex * (DAI[2] * dang.ngon[2][0] * 0.55 * 0.5), ry = ap.p0[1] + ey * (DAI[2] * dang.ngon[2][0] * 0.55 * 0.5);
  return (
    <g>
      {/* lớp viền: lòng bàn tay, các ngón, ngón cái */}
      <path d={PALM} fill={VIEN} stroke={VIEN} strokeWidth={VIEN_W} strokeLinejoin="round" />
      {ngon.map((n, i) => <path key={`vo${i}`} d={n.d} {...cap} stroke={VIEN} strokeWidth={NGON_W + VIEN_W} />)}
      <path d={caiD} {...cap} stroke={VIEN} strokeWidth={CAI_W + VIEN_W} />
      {/* lớp ruột */}
      <path d={PALM} fill={da} />
      {ngon.map((n, i) => <path key={`ru${i}`} d={n.d} {...cap} stroke={da} strokeWidth={NGON_W} />)}
      {!caiTren ? <path d={caiD} {...cap} stroke={da} strokeWidth={CAI_W} /> : null}
      {/* nếp lòng bàn tay, móng tay nhạt */}
      <path d="M -52 14 Q -4 40 56 6 M -40 56 Q -2 70 40 52" fill="none" stroke={VIEN} strokeWidth={4} strokeLinecap="round" opacity={0.22} />
      {ngon.map((n, i) => {
        const [dx, dy] = huong(Math.atan2(n.p2[0] - n.p1[0], -(n.p2[1] - n.p1[1])) * 180 / Math.PI);
        return <ellipse key={`mong${i}`} cx={n.p2[0] - dx * 12} cy={n.p2[1] - dy * 12} rx={10} ry={12} fill="#fff" opacity={0.16} transform={`rotate(${Math.atan2(n.p2[0] - n.p1[0], -(n.p2[1] - n.p1[1])) * 180 / Math.PI} ${n.p2[0] - dx * 12} ${n.p2[1] - dy * 12})`} />;
      })}
      {children}
      {/* các ngón co lại vẽ lại phần ruột đè lên đồ cầm */}
      {children ? ngon.map((n, i) => <g key={`dc${i}`}><path d={n.d} {...cap} stroke={VIEN} strokeWidth={NGON_W + VIEN_W} /><path d={n.d} {...cap} stroke={da} strokeWidth={NGON_W} /></g>) : null}
      {caiTren ? (
        <g>
          <path d={caiD} {...cap} stroke={VIEN} strokeWidth={CAI_W + VIEN_W} />
          <path d={caiD} {...cap} stroke={da} strokeWidth={CAI_W} />
        </g>
      ) : null}
      {nhan ? (
        <g>
          <path d={`M ${rx - ey * 28} ${ry + ex * 28} L ${rx + ey * 28} ${ry - ex * 28}`} stroke={VIEN} strokeWidth={20} strokeLinecap="round" />
          <path d={`M ${rx - ey * 25} ${ry + ex * 25} L ${rx + ey * 25} ${ry - ex * 25}`} stroke="#d2b04a" strokeWidth={11} strokeLinecap="round" />
          <circle cx={rx} cy={ry} r={15} fill={nhan} stroke={VIEN} strokeWidth={5} />
          <circle cx={rx - 4} cy={ry - 5} r={4} fill="#fff" opacity={0.55} />
        </g>
      ) : null}
      {/* tay áo che cổ tay */}
      <path d="M -84 124 L 84 124 L 112 380 L -112 380 Z" fill={mauTay} stroke={VIEN} strokeWidth={VIEN_W} strokeLinejoin="round" />
      <path d="M -86 150 L 86 150" stroke={VIEN} strokeWidth={5} opacity={0.4} />
      <path d="M -50 190 L -60 360 M 40 190 L 50 360" stroke="#000" strokeWidth={6} opacity={0.12} strokeLinecap="round" />
    </g>
  );
};

// Bàn tay cận cảnh. (x, y) là tâm lòng bàn tay trên màn hình; xoay độ, quanh tâm. lat lật ngang (ngón cái sang phải).
export const BanTayCan: React.FC<PropsBanTay> = ({x, y, s = 1, xoay = 0, lat, da = '#f5d5b8', mauTay = '#2e3452', dang = 'xoe', ngonUtCong, nhan, run, seed = 'bt', children}) => {
  const frame = useCurrentFrame();
  const S = so(s, frame), X = so(x, frame), Y = so(y, frame), R = so(xoay, frame);
  const ds: [number, DangTay][] = typeof dang === 'string' ? [[0, dang]] : dang;
  const rn = dangRun(run, frame);
  const jx = rn ? (random(`${seed}-x-${frame}`) - 0.5) * 7 : 0, jy = rn ? (random(`${seed}-y-${frame}`) - 0.5) * 7 : 0, jr = rn ? (random(`${seed}-r-${frame}`) - 0.5) * 1.4 : 0;
  return (
    <div style={{position: 'absolute', left: X + jx * S, top: Y + jy * S, width: 0, height: 0}}>
      <svg width={800} height={800} viewBox="-400 -400 800 800" style={{position: 'absolute', left: -400 * S, top: -400 * S, width: 800 * S, height: 800 * S, overflow: 'visible', filter: 'drop-shadow(0 0 5px rgba(255,170,90,0.35))'}}>
        <g transform={`rotate(${R + jr}) ${lat ? 'scale(-1 1)' : ''}`}>
          <ThanTay da={da} mauTay={mauTay} dang={noiDang(frame, ds)} ngonUtCong={!!ngonUtCong} nhan={nhan} mem={frame / 8}>{children}</ThanTay>
        </g>
      </svg>
    </div>
  );
};

// Bàn tay to khép lại: mở xòe rồi nắm quanh một ngón (ngón cái đè ngang, bốn ngón phủ lên)
const NAM_QUANH: Dang = {cai: [0.85, 78, 0], ngon: [[0.5, -10, 75], [0.52, -4, 75], [0.5, 3, 75], [0.45, 9, 75]]};
// Tay nhỏ: các ngón co, riêng ngón út duỗi dài (hơi quá cỡ để còn ló ra khỏi lòng nắm)
const UT_DUOI: Dang = {cai: [0.55, 68, 0], ngon: [[0.3, -4, 0], [0.3, -1, 0], [0.3, 2, 0], [1.5, 0, 0]]};
const lerpDang = (a: Dang, b: Dang, t: number): Dang => {
  const n = (p: Ngon, q: Ngon): Ngon => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, p[2] + (q[2] - p[2]) * t];
  return {cai: n(a.cai, b.cai), ngon: a.ngon.map((p, i) => n(p, b.ngon[i])) as Dang['ngon']};
};

// Cận hai bàn tay nắm nhau: tay nhỏ (trẻ con, ngón út cong) chìa từ dưới trái, ngón út duỗi ngang;
// tay to (người lớn, nhẫn ngọc) từ trên phải khép lại quanh ngón út, đầu ngón út cong ló ra phía bên kia.
// khep: khung bắt đầu khép (mất 12 khung, rồi siết nhẹ một nhịp); khep âm đủ lớn thì tay đã nắm sẵn.
// (x, y) là giữa lòng nắm; s = 1 thì bàn tay to cao khoảng 650 px.
export const HaiTayNam: React.FC<{
  x: number | Moc; y: number | Moc; s?: number | Moc; xoay?: number | Moc; lat?: boolean;
  daTo?: string; mauTayTo?: string; daNho?: string; mauTayNho?: string;
  nhan?: string; run?: boolean | [number, number][]; seed?: string; khep?: number;
}> = ({x, y, s = 1, xoay = 0, lat, daTo = '#d9a77f', mauTayTo = '#1d1c24', daNho = '#f5d5b8', mauTayNho = '#2e3452', nhan, run, seed = 'hai', khep = 0}) => {
  const frame = useCurrentFrame();
  const S = so(s, frame), X = so(x, frame), Y = so(y, frame), R = so(xoay, frame);
  const rn = dangRun(run, frame);
  const jx = rn ? (random(`${seed}-x-${frame}`) - 0.5) * 6 : 0, jy = rn ? (random(`${seed}-y-${frame}`) - 0.5) * 6 : 0;
  const t = theoMoc(frame, [[khep, 0], [khep + 12, 1]]);
  const siet = theoMoc(frame, [[khep + 12, 0], [khep + 17, 1], [khep + 24, 0]]); // siết nhẹ một nhịp
  const to = lerpDang(DANG.xoe, NAM_QUANH, t + 0.3 * siet);
  const nho = UT_DUOI;
  return (
    <div style={{position: 'absolute', left: X + jx * S, top: Y + jy * S, width: 0, height: 0}}>
      <svg width={1200} height={1200} viewBox="-600 -600 1200 1200" style={{position: 'absolute', left: -600 * S, top: -600 * S, width: 1200 * S, height: 1200 * S, overflow: 'visible', filter: 'drop-shadow(0 0 5px rgba(255,170,90,0.35))'}}>
        <g transform={`rotate(${R}) ${lat ? 'scale(-1 1)' : ''}`}>
          <g transform="translate(-330 70) rotate(75) scale(0.8)">
            <ThanTay da={daNho} mauTay={mauTayNho} dang={nho} ngonUtCong mem={frame / 8} />
          </g>
          <g transform={`translate(${-214 + 6 * siet} 14) rotate(230) scale(${1 - 0.03 * siet})`}>
            <ThanTay da={daTo} mauTay={mauTayTo} dang={to} ngonUtCong={false} nhan={nhan} mem={frame / 8 + 2} />
          </g>
        </g>
      </svg>
    </div>
  );
};

// Cận bàn tay tròn đúng lối nhân vật (bàn tay nhân vật là hình tròn bán kính 16, phóng K lần): tay áo thòng từ trên xuống,
// đồ cầm (children, vẽ theo cỡ người s = 1, gốc ở tâm lòng bàn tay) nằm sau bàn tay nên trông như ở trong lòng tay.
// tuDuoi: tay áo đi lên từ phía dưới (tay nắm phần dưới của đồ, đồ lộ ra phía trên).
// nhan: màu ngọc, vẽ một vòng nhẫn nhỏ ló ở mép bàn tay. (x, y): tâm bàn tay.
export const TayTronCan: React.FC<{x: number; y: number; s?: number; xoay?: number; da?: string; mauTay?: string; nhan?: string; run?: boolean | [number, number][]; seed?: string; tuDuoi?: boolean; children?: React.ReactNode}> =
  ({x, y, s = 1, xoay = 0, da = '#f5d5b8', mauTay = '#2e3452', nhan, run, seed = 'tt', tuDuoi = false, children}) => {
    const frame = useCurrentFrame();
    const rn = dangRun(run, frame);
    const jx = rn ? (random(`${seed}-x-${frame}`) - 0.5) * 7 : 0, jy = rn ? (random(`${seed}-y-${frame}`) - 0.5) * 7 : 0;
    const lac = Math.sin(frame / 20) * 1.2; // đung đưa rất nhẹ
    const K = 9;
    return (
      <div style={{position: 'absolute', left: x + jx * s, top: y + jy * s, width: 0, height: 0}}>
        <svg width={800} height={900} viewBox="-400 -500 800 900" style={{position: 'absolute', left: -400 * s, top: -500 * s, width: 800 * s, height: 900 * s, overflow: 'visible', filter: 'drop-shadow(0 0 5px rgba(255,170,90,0.35))'}}>
          <g transform={`rotate(${xoay + lac})`}>
            <g transform={`scale(${K})`}>{children}</g>
            <g transform={tuDuoi ? 'scale(1 -1)' : undefined}>
              <rect x={-135} y={-560} width={270} height={470} rx={60} fill={mauTay} stroke={VIEN} strokeWidth={10} />
              <rect x={-95} y={-540} width={40} height={400} rx={20} fill="#fff" opacity={0.06} />
            </g>
            <circle cx={0} cy={0} r={16 * K} fill={da} stroke={VIEN} strokeWidth={10} />
            <ellipse cx={-50} cy={-55} rx={34} ry={22} fill="#fff" opacity={0.12} />
            {nhan ? (
              <g transform={`rotate(-38) translate(0 ${16 * K - 6})`}>
                <rect x={-34} y={-12} width={68} height={24} rx={12} fill="#c9a23c" stroke={VIEN} strokeWidth={6} />
                <ellipse cx={0} cy={0} rx={22} ry={17} fill={nhan} stroke={VIEN} strokeWidth={6} />
              </g>
            ) : null}
          </g>
        </svg>
      </div>
    );
  };
