// Đồ riêng chương 4 ld003: chăn trùm, tóc ướt bết trán, con chó bị bỏ đói, cận cái bóng, ba bát đặt xuống quầy.
import React from 'react';
import {interpolate, random, useCurrentFrame} from 'remotion';
import {clamp} from '../../../hoat-hinh/dong';
import {Svg, V} from './do-ld003';
import {BatPho, CaiBong} from './do-quan';

const P: React.FC<{d: string; f?: string; n?: number}> = ({d, f = 'none', n = 4}) => <path d={d} fill={f} stroke={V} strokeWidth={n} strokeLinejoin="round" strokeLinecap="round" />;

// Chăn trùm kín người ngồi bệt, chỉ hở khuôn mặt. Gốc trùng gốc người (tu 'bet', s 1.2, dáng Thư), vẽ đè lên người
export const ChanTrum: React.FC = () => (
  <g>
    <path d="M -250 34 Q -270 -60 -200 -150 Q -212 -420 0 -430 Q 212 -420 200 -150 Q 270 -60 250 34 Q 120 56 0 40 Q -120 58 -250 34 Z M 0 -122 Q 122 -126 124 -236 Q 120 -338 0 -342 Q -120 -338 -124 -236 Q -122 -126 0 -122 Z" fillRule="evenodd" fill="#7f93b5" stroke={V} strokeWidth={6} strokeLinejoin="round" />
    <path d="M -150 -90 Q -190 -20 -176 30 M 146 -96 Q 190 -30 172 30 M -40 -104 Q -60 -30 -44 36 M 54 -104 Q 74 -40 58 36 M -150 -330 Q -110 -390 -50 -402" fill="none" stroke="#566a8e" strokeWidth={6} strokeLinecap="round" />
    {[[-160, -20], [-100, -60], [0, -40], [110, -30], [180, -60], [-170, -250], [165, -280], [-60, -386], [80, -380]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={11} fill="#dfe6f2" opacity={0.8} />)}
  </g>
);

// Tóc ướt bết vào trán, giọt nước chạy xuống má. (x, y): gốc chân người, s: cỡ người
export const TocUot: React.FC<{x: number; y: number; s?: number; seed?: string; toc?: string}> = ({x, y, s = 1.2, seed = 'u', toc = '#2c2a31'}) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y - 330 * s}) scale(${s})`}>
      {[-66, -44, -20, 6, 30, 54, 70].map((a, i) => <path key={a} d={`M ${a * 1.05 - 13} ${-62 + Math.abs(a) * 0.3} Q ${a * 1.05 - 8} ${-30 + Math.abs(a) * 0.3} ${a * 1.05 + (i % 2 ? 5 : -5)} ${-8 + (i % 3) * 12} Q ${a * 1.05 + 10} ${-32 + Math.abs(a) * 0.3} ${a * 1.05 + 13} ${-62 + Math.abs(a) * 0.3} Z`} fill={toc} />)}
      {[-72, -30, 22, 66].map((a, i) => {
        const t = ((f * 1.1 + i * 21 + random(seed) * 60) % 72) / 72;
        return <path key={a} transform={`translate(${a} ${-18 + 118 * t})`} d="M 0 -13 Q 9 2 0 8 Q -9 2 0 -13 Z" fill="#cfe6ee" stroke="#5f8796" strokeWidth={2.5} opacity={t < 0.9 ? 1 : 0} />;
      })}
    </g>
  );
};

// Con chó gầy đứng nhìn, nước dãi nhỏ xuống. Gốc giữa chân
export const ChoDoi: React.FC = () => {
  const f = useCurrentFrame(), t = (f % 50) / 50;
  return (
    <g>
      <ellipse cx={0} cy={4} rx={180} ry={16} fill="rgba(0,0,0,0.3)" />
      <P d="M 150 -190 Q 220 -230 214 -150 Q 200 -170 150 -160 Z" f="#b08a5e" n={6} />
      {[-96, -60, 96, 130].map((x) => <rect key={x} x={x - 13} y={-110} width={26} height={112} rx={10} fill="#b08a5e" stroke={V} strokeWidth={6} />)}
      <P d="M -130 -200 Q -60 -232 60 -214 Q 170 -220 164 -140 Q 150 -96 60 -116 Q -20 -130 -100 -92 Q -150 -110 -130 -200 Z" f="#c39b6c" n={6} />
      {[-40, -10, 20, 50].map((x) => <path key={x} d={`M ${x} -200 q 14 36 2 72`} stroke="#8a6a44" strokeWidth={6} fill="none" strokeLinecap="round" />)}
      <P d="M -206 -330 Q -226 -380 -196 -396 Q -166 -372 -164 -338 M -92 -334 Q -86 -384 -56 -388 Q -44 -352 -66 -318" f="#8a6a44" n={6} />
      <ellipse cx={-134} cy={-270} rx={88} ry={82} fill="#c39b6c" stroke={V} strokeWidth={6} />
      <ellipse cx={-146} cy={-238} rx={46} ry={34} fill="#e6cfa8" stroke={V} strokeWidth={5} /><ellipse cx={-148} cy={-256} rx={15} ry={11} fill="#1b1414" />
      {[-174, -100].map((x) => <g key={x}><ellipse cx={x} cy={-296} rx={14} ry={17} fill="#1b1414" /><circle cx={x - 4} cy={-302} r={5} fill="#fff" /></g>)}
      <path d="M -170 -228 Q -146 -214 -120 -228" stroke={V} strokeWidth={5} fill="none" />
      <path d={`M -160 -220 q -4 24 0 ${44 + 8 * Math.sin(f / 7)}`} stroke="#d6e6ea" strokeWidth={9} strokeLinecap="round" fill="none" />
      <ellipse cx={-160} cy={-166 + 160 * t * t} rx={6} ry={10} fill="#d6e6ea" stroke="#6f909a" strokeWidth={2} />
    </g>
  );
};

// Cận cái bóng trên nền xanh lạnh: s phóng, dy dời dọc
export const CanBong: React.FC<{s?: number; dy?: number}> = ({s = 1.9, dy = 1640}) => (
  <Svg>
    <rect width={1920} height={1080} fill="#26323d" /><circle cx={960} cy={480} r={640} fill="#3c4f5b" opacity={0.8} />
    <g transform={`translate(960 ${dy}) scale(${s})`}><CaiBong seed="can" mo={1} /></g>
  </Svg>
);

// Ba cái bát cạn đặt xuống quầy, lần lượt theo mốc khung
export const BaBat: React.FC<{moc: [number, number, number]}> = ({moc}) => {
  const f = useCurrentFrame();
  return (
    <Svg>
      <rect width={1920} height={1080} fill="#3b3430" /><rect y={700} width={1920} height={380} fill="#b7a684" /><path d="M 0 700 H 1920" stroke={V} strokeWidth={8} /><rect y={960} width={1920} height={120} fill="#5d3d26" />
      {moc.map((m, i) => {
        const p = interpolate(f, [m - 9, m], [0, 1], {...clamp, easing: (t) => t * t}), k = f - m;
        if (p <= 0) return null;
        const rung = k > 0 && k < 14 ? Math.sin(k * 1.5) * 3 * (1 - k / 14) : 0;
        return (
          <g key={i} transform={`translate(${440 + i * 520} ${880 - 560 * (1 - p)}) rotate(${rung}) scale(2)`}>
            <BatPho day={0} ry={36} />
            {k > 0 && k < 16 ? <path d={`M -130 -10 l -${20 + k * 2} -12 M 130 -10 l ${20 + k * 2} -12`} stroke="#fff3d6" strokeWidth={6} strokeLinecap="round" opacity={1 - k / 16} /> : null}
          </g>
        );
      })}
    </Svg>
  );
};

// Nước vã lên mặt: mỗi lần vã (khung trong luc) bắn một chùm giọt từ hai má ra ngoài rồi rơi xuống. x, y: giữa mặt
export const VaNuoc: React.FC<{x: number; y: number; luc: number[]}> = ({x, y, luc}) => {
  const f = useCurrentFrame();
  return (
    <Svg>
      {luc.map((l, j) => Array.from({length: 12}, (_, i) => {
        const t = f - l - (i % 3); if (t < 0 || t > 20) return null;
        const b = i % 2 ? 1 : -1, vx = b * (2 + random(`va-${j}-${i}`) * 5), vy = -4 - random(`vb-${j}-${i}`) * 6;
        return <ellipse key={`${j}-${i}`} cx={x + b * 74 + vx * t} cy={y - 10 + vy * t + 0.55 * t * t} rx={6} ry={9} fill="#bfe0ee" stroke="#4f7f95" strokeWidth={2.5} opacity={t > 15 ? (20 - t) / 5 : 1} />;
      }))}
    </Svg>
  );
};
