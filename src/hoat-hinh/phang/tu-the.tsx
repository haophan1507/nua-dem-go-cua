// Chân, váy của các tư thế thêm (2026-12-11). Tư thế đứng, ngồi, quỳ, ngồi xổm, nằm gốc vẫn vẽ ở ao.tsx.
// Mỗi tư thế mới có hai lớp: `sau` vẽ trước thân (chân thò ra dưới thân), `truoc` vẽ sau thân (đùi, đầu gối ở phía người xem).
import React from 'react';
import type {HinhHoc} from './ao';
import {Giay} from './ao';
import type {VaiPhang} from './vai';
import {VIEN} from './toc';

// Một đoạn chân tròn đầu: viền rồi ruột
const doan = (a: number[], b: number[], w: number, c: string, k?: string) => (
  <g key={k}>
    <path d={`M ${a[0]} ${a[1]} L ${b[0]} ${b[1]}`} stroke={VIEN} strokeWidth={w + 5} strokeLinecap="round" fill="none" />
    <path d={`M ${a[0]} ${a[1]} L ${b[0]} ${b[1]}`} stroke={c} strokeWidth={w} strokeLinecap="round" fill="none" />
  </g>
);

const mauChan = (vai: VaiPhang) => {
  const k = vai.quan.kieu;
  return k === 'sooc' || k === 'xanGau' || k === 'vayNgan' || k === 'vayDai' ? vai.da : vai.quan.mau;
};

export const TU_THE_MOI = ['bet', 'boGoi', 'ghe', 'sap', 'co', 'lay', 'bo', 'nga', 'khom', 'treo', 'nep'] as const;

export const ChanMoi: React.FC<{vai: VaiPhang; g: HinhHoc; lop: 'sau' | 'truoc'}> = ({vai, g, lop}) => {
  const lw = g.lw, tu = g.tu, c = mauChan(vai), hip = g.hip;
  const dai = g.dai;
  const giay = (x: number, y: number, k: string | number) => <Giay key={k} vai={vai} y={y} x={x} />;
  // ngồi bệt, ngã ngồi: hai chân duỗi về phía người xem
  if (tu === 'bet' || tu === 'nga') {
    if (lop === 'sau') return null;
    const sp = tu === 'nga' ? 34 : 14;
    return (
      <g>
        {[-1, 1].map((b) => (
          <g key={b}>
            {!dai ? doan([b * 24 * g.w, hip - 6], [b * (g.hw * 0.5 + sp), -12], lw + 10, vai.quan.mau, `c${b}`) : null}
            {giay(b * (g.hw * 0.5 + sp) + 4, -8, `s${b}`)}
          </g>
        ))}
      </g>
    );
  }
  // ngồi bó gối: cẳng chân dựng lên tới đầu gối trước ngực
  if (tu === 'boGoi') {
    if (lop === 'sau') return null;
    return (
      <g>
        {[-1, 1].map((b) => {
          const fx = b * (g.hw * 0.55), kx = b * (g.hw * 0.5 + 2), ky = hip - 66;
          return (
            <g key={b}>
              {!dai ? (
                <>
                  {doan([fx, -10], [kx, ky + 8], lw + 8, vai.quan.mau, `c${b}`)}
                  <circle cx={kx} cy={ky + 4} r={(lw + 8) / 2} fill={vai.quan.mau} stroke={VIEN} strokeWidth={5} />
                  <circle cx={kx} cy={ky + 4} r={(lw + 8) / 2 - 3} fill={vai.quan.mau} />
                </>
              ) : null}
              {giay(fx + 4, -8, `s${b}`)}
            </g>
          );
        })}
      </g>
    );
  }
  // ngồi ghế: đùi chìa về phía người xem, cẳng buông xuống dưới mặt ghế (y = 0 là mặt ghế)
  if (tu === 'ghe') {
    if (lop === 'truoc') return null;
    const Ls = 0.6 * g.chan;
    return (
      <g>
        {[-1, 1].map((b) => {
          const x = b * 24 * g.w;
          return (
            <g key={b}>
              {doan([x, hip + 2], [x + b * 2, hip + 28], lw + 6, vai.quan.mau, `d${b}`)}
              {doan([x + b * 2, hip + 28], [x + b * 4, hip + 28 + Ls], lw, dai ? vai.da : c === vai.da ? vai.da : vai.quan.mau, `c${b}`)}
              {giay(x + b * 4 + 4, hip + 28 + Ls + 4, `s${b}`)}
            </g>
          );
        })}
      </g>
    );
  }
  // nằm co: gối co lên gần ngực, cẳng gập lại (vẽ trong hệ thân, đã xoay cùng thân nằm)
  if (tu === 'co') {
    if (lop === 'sau') return null;
    if (dai) return null;
    return (
      <g>
        {[-1, 1].map((b) => {
          const hx = b * 14, kx = 44 + (b < 0 ? 0 : 14), ky = hip - 56;
          return (
            <g key={b}>
              {doan([hx, hip + 4], [kx, ky], lw + 4, vai.quan.mau, `d${b}`)}
              {doan([kx, ky], [kx - 10, hip + 18], lw, vai.quan.mau, `c${b}`)}
              <circle cx={kx} cy={ky} r={(lw + 4) / 2 - 1} fill={vai.quan.mau} />
              {giay(kx - 10 + 4, hip + 24, `s${b}`)}
            </g>
          );
        })}
      </g>
    );
  }
  // bò: nhìn thẳng, hai đầu gối chạm đất ở hai bên sau thân, bàn chân thò ra
  if (tu === 'bo') {
    if (lop === 'truoc') return null;
    return (
      <g>
        {[-1, 1].map((b) => {
          const kx = b * (g.hw + 26), kep = b * (g.hw + 52);
          return (
            <g key={b}>
              {!dai ? doan([b * 24 * g.w, hip - 4], [kx, -16], lw + 4, vai.quan.mau, `d${b}`) : null}
              {!dai ? doan([kx, -16], [kep, -8], lw - 2, vai.quan.mau, `c${b}`) : null}
              {giay(kep + 6, -2, `s${b}`)}
            </g>
          );
        })}
      </g>
    );
  }
  return null;
};

// Váy (vayDai, vayNgan): hình thang loe từ eo, vẽ sau chân, trước thân. Chân để trần màu da (xem ChanThang).
export const VayQuan: React.FC<{vai: VaiPhang; g: HinhHoc}> = ({vai, g}) => {
  const k = vai.quan.kieu;
  if (k !== 'vayDai' && k !== 'vayNgan') return null;
  const y0 = g.bY - 6, y1 = g.hip + g.chan * (k === 'vayDai' ? 0.66 : 0.3), hb = g.hw * (k === 'vayDai' ? 1.5 : 1.3);
  const d = `M ${-g.hw * 0.98} ${y0} L ${g.hw * 0.98} ${y0} Q ${hb * 0.92} ${(y0 + y1) / 2} ${hb} ${y1} Q 0 ${y1 + 12} ${-hb} ${y1} Q ${-hb * 0.92} ${(y0 + y1) / 2} ${-g.hw * 0.98} ${y0} Z`;
  return (
    <g>
      <path d={d} fill={vai.quan.mau} stroke={VIEN} strokeWidth={5} strokeLinejoin="round" />
      {[-0.55, 0, 0.55].map((t) => <path key={t} d={`M ${t * g.hw * 0.8} ${y0 + 14} Q ${t * hb * 0.9} ${(y0 + y1) / 2} ${t * hb * 1.05} ${y1 - 4}`} fill="none" stroke={VIEN} strokeWidth={3} opacity={0.22} />)}
    </g>
  );
};

// Áo dài, váy dài, cà sa ở tư thế ngồi, quỳ, ngồi ghế...: thân áo che cả đùi nên chỉ vẽ thêm hai mô đầu gối nhô lên dưới vải
// và nếp giữa hai chân, để vạt áo trông phủ lên đùi (không phải người đứng thấp). Vẽ sau thân, trong hệ thân.
const KHOI = ['ngoi', 'xom', 'quy', 'bet', 'boGoi', 'nga', 'ghe'];
export const VatAo: React.FC<{vai: VaiPhang; g: HinhHoc}> = ({vai, g}) => {
  if (!g.dai || !KHOI.includes(g.tu)) return null;
  const hip = g.hip, tu = g.tu, w = g.w;
  // vị trí đầu gối mỗi chân (x của chân phải, y)
  let kx = 24 * w + 16, ky = hip + 16, r = g.lw * 0.62;
  if (tu === 'xom') { kx = 24 * w + 44; ky = hip - 26; }
  else if (tu === 'quy') { kx = g.hw * 0.42; ky = -16; r = g.lw * 0.7; }
  else if (tu === 'bet' || tu === 'nga') { kx = g.hw * 0.5 + 12; ky = -36; r = g.lw * 0.7; }
  else if (tu === 'boGoi') { kx = g.hw * 0.5 + 2; ky = hip - 62; }
  else if (tu === 'ghe') { kx = 24 * w + 2; ky = hip + 30; r = g.lw * 0.7; }
  const mau = vai.ao.mau, ya = hip + 4;
  const nhoDeo = tu === 'quy' || tu === 'ghe';
  return (
    <g>
      {[-1, 1].map((b) => {
        const x = b * kx;
        // cung viền: từ phía trong (gần giữa) lên đỉnh gối rồi vòng ra ngoài
        const a = `M ${x - b * r * 0.9} ${ky - r * 0.1} Q ${x - b * r * 0.5} ${ky - r * 1.05} ${x + b * r * 0.35} ${ky - r * 0.85} Q ${x + b * r * 1.1} ${ky - r * 0.5} ${x + b * r * 1.05} ${ky + r * 0.35}`;
        return (
          <g key={b}>
            <ellipse cx={x} cy={ky} rx={r} ry={r * 0.9} fill={mau} />
            <path d={a} fill="none" stroke={VIEN} strokeWidth={4.5} strokeLinecap="round" />
            {/* nếp vải chạy từ hông xuống gối */}
            <path d={`M ${b * 10} ${ya} Q ${x * 0.55} ${(ya + ky) / 2} ${x - b * r * 0.2} ${ky - r * 0.75}`} fill="none" stroke={VIEN} strokeWidth={3} opacity={0.3} strokeLinecap="round" />
          </g>
        );
      })}
      {nhoDeo ? null : <path d={`M 0 ${ya + 8} L 0 ${Math.max(ky + r, hip + 40)}`} stroke={VIEN} strokeWidth={3} opacity={0.25} />}
    </g>
  );
};
