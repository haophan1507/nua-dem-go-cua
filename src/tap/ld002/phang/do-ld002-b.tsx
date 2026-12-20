// Đồ và hiệu ứng vẽ riêng cho ld002 chương 2–10 (2026-12-14). Nét phẳng, viền V như nhân vật.
// Toạ độ sân khấu 1920 x 1080. Món nào dùng lại cho truyện khác thì chuyển vào kho sau khi duyệt.
import React from 'react';
import {interpolate, random, useCurrentFrame} from 'remotion';
import {clamp, ease} from '../../../hoat-hinh/dong';
import {NguoiPhang} from '../../../hoat-hinh/phang/NguoiPhang';
import type {ThemCtx} from '../../../hoat-hinh/phang/nhip';
import {chuTay} from '../../../hoat-hinh/GiayViet';
import {EmBe, V} from './do-ld002';

const W = 1920, H = 1080;
const Svg: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => (
  <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, ...style}}>{children}</svg>
);
const DA = '#f2cfb0', NUOC = '#2f6f86';

// ---------------------------------------------------------------- khung tròn nhìn qua lỗ rách giấy cửa sổ (Them C, lớp màn)
export const LoCua: React.FC<ThemCtx> = () => (
  <Svg>
    <defs>
      <mask id="lo-cua">
        <rect width={W} height={H} fill="#fff" />
        <path d="M 960 140 Q 1240 150 1330 420 Q 1360 700 1080 900 Q 860 960 650 820 Q 520 640 590 380 Q 700 160 960 140 Z" fill="#000" transform="translate(192 308) scale(0.8)" />
      </mask>
    </defs>
    <rect width={W} height={H} fill="#e8dcc0" mask="url(#lo-cua)" />
    <rect width={W} height={H} fill="#000" opacity={0.55} mask="url(#lo-cua)" />
    <path d="M 960 140 Q 1240 150 1330 420 Q 1360 700 1080 900 Q 860 960 650 820 Q 520 640 590 380 Q 700 160 960 140 Z" transform="translate(192 308) scale(0.8)" fill="none" stroke="#c9b58c" strokeWidth={14} strokeDasharray="30 14 8 18" />
  </Svg>
);

// ---------------------------------------------------------------- chậu bùn sen và vòng bùn trên nền (đồ lớn, gốc giữa đáy)
export const ChauBun: React.FC = () => (
  <g>
    <ellipse cx={-260} cy={-10} rx={300} ry={46} fill="none" stroke="#2d2a1c" strokeWidth={16} opacity={0.9} />
    <path d="M -560 -10 q 10 30 4 52 M -100 30 q 6 26 -2 44" stroke="#2d2a1c" strokeWidth={8} fill="none" strokeLinecap="round" />
    <path d="M 120 -110 L 330 -110 L 300 0 L 150 0 Z" fill="#6d5a44" stroke={V} strokeWidth={6} />
    <ellipse cx={225} cy={-110} rx={105} ry={22} fill="#2d2a1c" stroke={V} strokeWidth={6} />
    <ellipse cx={200} cy={-114} rx={30} ry={6} fill="#4a4530" />
  </g>
);

// ---------------------------------------------------------------- mặt một người hiện trong khung gương tròn (nền nước xanh, chỉ khuôn mặt)
// vai: mã vai; cx, cy, r: vòng gương; s: cỡ người; dy: dời người để mặt vào giữa gương; mieng: mấp máy
export const MatGuong: React.FC<{vai: string; cx: number; cy: number; r: number; s?: number; dy?: number; mieng?: boolean; chop?: boolean; mo?: number; seed?: string}> = ({vai, cx, cy, r, s = 3.2, dy = 0, mieng, chop = true, mo = 1, seed = 'mg'}) => {
  const f = useCurrentFrame();
  const noi: [number, number][] = mieng ? Array.from({length: 40}, (_, k) => [k * 24, k * 24 + 14] as [number, number]) : [];
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, clipPath: `circle(${r}px at ${cx}px ${cy}px)`, opacity: mo}}>
      <div style={{position: 'absolute', left: cx - r, top: cy - r, width: 2 * r, height: 2 * r, background: `radial-gradient(circle, #6fa9b8 0%, ${NUOC} 70%, #183946 100%)`}} />
      <NguoiPhang x={cx} y={cy + dy} s={s} vai={vai} seed={seed} quay={0} nhin={0} bieu={[[0, chop && f % 90 < 6 ? 'nham' : 'thuong']]} noi={noi} />
      <div style={{position: 'absolute', left: cx - r, top: cy - r, width: 2 * r, height: 2 * r, background: 'radial-gradient(circle at 35% 30%, rgba(255,255,255,0.28), rgba(255,255,255,0) 40%)'}} />
    </div>
  );
};

// ---------------------------------------------------------------- mảnh gương nhỏ buộc chỉ đỏ trong lòng bàn tay (cận). mat: node vẽ trong gương (MatGuong ở 960, 520, r 150)
export const ManhGuong: React.FC<{mat?: React.ReactNode; suong?: number; run?: boolean}> = ({mat, suong = 0, run}) => {
  const f = useCurrentFrame();
  const j = run ? Math.sin(f * 1.7) * 3 : 0;
  return (
    <>
      <Svg>
        <g transform={`translate(${j} 0)`}>
          <path d="M 520 1080 Q 560 760 760 690 Q 960 640 1170 700 Q 1380 780 1420 1080 Z" fill={DA} stroke={V} strokeWidth={8} />
          <path d="M 700 760 Q 820 820 860 900 M 1230 770 Q 1140 840 1100 920" stroke="#d9a888" strokeWidth={6} fill="none" />
          <path d="M 1110 680 Q 1300 760 1260 900 Q 1240 1000 1300 1080" stroke="#c2382f" strokeWidth={6} fill="none" />
          <path d="M 820 640 L 1100 620 L 1140 900 L 870 950 L 790 800 Z" fill="#3a3a38" stroke={V} strokeWidth={8} />
        </g>
      </Svg>
      <div style={{position: 'absolute', left: j, top: 0, width: W, height: H, clipPath: 'polygon(42.7% 59.3%, 57.3% 57.4%, 59.4% 83.3%, 45.3% 88%, 41.1% 74.1%)'}}>
        <div style={{position: 'absolute', inset: 0, background: '#5d6a6c'}} />
        {mat}
        <div style={{position: 'absolute', inset: 0, background: '#9aa4a6', opacity: suong}} />
      </div>
      <Svg><g transform={`translate(${j} 0)`}>
        <path d="M 600 1080 Q 560 900 640 860 Q 720 840 760 920 L 800 1080 Z" fill={DA} stroke={V} strokeWidth={8} />
        <path d="M 1180 960 Q 1250 900 1320 930 Q 1360 980 1300 1040 L 1220 1080 Z" fill={DA} stroke={V} strokeWidth={8} />
      </g></Svg>
    </>
  );
};

// ---------------------------------------------------------------- nén nhang cắm bát gạo ở góc khung (Them C, lớp màn): con: phần nhang còn lại đầu và cuối nhịp
export const nhangGoc = (con: [number, number]) => {
  const C: React.FC<ThemCtx> = ({dur}) => {
    const f = useCurrentFrame();
    const c = interpolate(f, [0, dur], con, clamp);
    const h = 220 * c;
    return (
      <Svg>
        <g transform="translate(1750 960)">
          <ellipse cx={0} cy={0} rx={70} ry={16} fill="#5a3b28" stroke={V} strokeWidth={5} />
          <path d="M -70 0 Q -60 60 0 64 Q 60 60 70 0" fill="#7a5238" stroke={V} strokeWidth={5} />
          <ellipse cx={0} cy={0} rx={60} ry={11} fill="#efe6d0" />
          <line x1={0} y1={0} x2={0} y2={-h} stroke="#b0442c" strokeWidth={7} />
          <line x1={0} y1={0} x2={0} y2={-20} stroke="#c9a46a" strokeWidth={7} />
          <circle cx={0} cy={-h} r={8} fill="#ff6a2a" opacity={0.6 + 0.4 * Math.sin(f / 4)} />
          <circle cx={0} cy={-h} r={22} fill="#ff6a2a" opacity={0.18} />
          <path d={`M 0 ${-h - 10} q 14 -30 -6 -60 q -18 -30 8 -70`} stroke="rgba(230,230,230,0.5)" strokeWidth={4} fill="none" />
        </g>
      </Svg>
    );
  };
  return {loai: 'C' as const, C, lop: 'man' as const};
};

// ---------------------------------------------------------------- nhà gương dưới hồ (lớp sau, phủ nền): tường gương cao, ánh xanh, sàn nước
export const NhaGuong: React.FC<{sang?: number}> = ({sang = 1}) => {
  const f = useCurrentFrame();
  return (
    <Svg>
      <defs>
        <linearGradient id="ng-nen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0d2a33" />
          <stop offset="0.7" stopColor="#1d4f5c" />
          <stop offset="1" stopColor="#123540" />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#ng-nen)" />
      {[-40, 260, 560, 1180, 1480, 1780].map((x, k) => (
        <g key={x}>
          <rect x={x} y={120} width={240} height={780} fill="#3d7a88" stroke="#0b2229" strokeWidth={10} opacity={0.75} />
          <rect x={x + 20} y={140} width={200} height={740} fill="#5f9aa6" opacity={0.35 + 0.1 * Math.sin(f / 20 + k)} />
          <path d={`M ${x + 40} 180 L ${x + 120} 180 L ${x + 40} 420 Z`} fill="#fff" opacity={0.12} />
        </g>
      ))}
      <rect x={830} y={160} width={260} height={740} fill="#0b2229" opacity={0.5} />
      <rect y={900} width={W} height={180} fill="#16424d" />
      <path d="M 0 905 L 1920 905" stroke="#7fb6c0" strokeWidth={4} opacity={0.5} />
      {Array.from({length: 7}, (_, k) => (
        <path key={k} d={`M ${200 + k * 260} 0 L ${120 + k * 260 + 60 * Math.sin(f / 50 + k)} 1080 L ${180 + k * 260 + 60 * Math.sin(f / 50 + k)} 1080 Z`} fill="#bfe6ee" opacity={0.05 * sang} />
      ))}
      {Array.from({length: 14}, (_, k) => {
        const x = random(`bot-${k}`) * W, t = ((f + random(`bt-${k}`) * 300) % 300) / 300;
        return <circle key={k} cx={x + 10 * Math.sin(f / 15 + k)} cy={1080 - t * 1100} r={4 + 6 * random(`br-${k}`)} fill="none" stroke="#bfe6ee" strokeWidth={2} opacity={0.4} />;
      })}
    </Svg>
  );
};

// ---------------------------------------------------------------- kệ gương đầy mặt thật, mắt khép hờ; hốc trống mang chữ Nha (cận, toàn khung)
// moi: tô sáng bốn mặt mới ở tầng thấp nhất; trong: kệ đã trống (ch9, ch10); nha: độ hiện chữ Nha trong hốc
export const KeGuong: React.FC<{moi?: boolean; trong?: number; nha?: number}> = ({moi, trong = 0, nha = 1}) => {
  const f = useCurrentFrame();
  const tang = [250, 470, 690, 900];
  return (
    <Svg>
      <rect width={W} height={H} fill="#0f2f38" />
      {tang.map((y, t) => (
        <g key={y}>
          <rect x={120} y={y} width={1680} height={24} fill="#4f8592" stroke="#0b2229" strokeWidth={6} />
          {Array.from({length: 9}, (_, k) => {
            const x = 220 + k * 186, la = t === 3 && k === 7;
            const conMat = (1 - trong) * (la ? 0 : 1);
            const mo = moi && t === 3 && k < 4;
            const chop = (f + k * 37 + t * 53) % 140 < 6;
            return (
              <g key={k} transform={`translate(${x} ${y - 80})`}>
                <ellipse cx={0} cy={0} rx={62} ry={76} fill="#1d4f5c" stroke="#7fb6c0" strokeWidth={5} />
                {la ? (
                  <g opacity={nha}>
                    <text x={0} y={16} textAnchor="middle" fontSize={46} fill="#cfe8ec" opacity={0.55} style={{fontFamily: chuTay, fontWeight: 700}}>Nha</text>
                  </g>
                ) : (
                  <g opacity={conMat}>
                    <ellipse cx={0} cy={4} rx={46} ry={58} fill={mo ? '#f4d3b5' : '#e6c8ac'} stroke={V} strokeWidth={4} />
                    <path d={chop ? 'M -26 -4 L -10 -4 M 10 -4 L 26 -4' : 'M -26 -6 Q -18 2 -10 -6 M 10 -6 Q 18 2 26 -6'} stroke={V} strokeWidth={4} fill="none" strokeLinecap="round" />
                    <path d="M -10 30 Q 0 34 10 30" stroke="#a5655a" strokeWidth={4} fill="none" />
                    {mo ? <ellipse cx={0} cy={4} rx={52} ry={64} fill="none" stroke="#ffe9a8" strokeWidth={4} opacity={0.7} /> : null}
                  </g>
                )}
              </g>
            );
          })}
        </g>
      ))}
    </Svg>
  );
};

// ---------------------------------------------------------------- bụng mẹ (cận) với các vân mặt mờ như mặt nằm sấp dưới nước
export const VanBung: React.FC<{so: number}> = ({so}) => {
  const f = useCurrentFrame();
  const cho = [[820, 560], [1080, 600], [900, 760], [1120, 780]].slice(0, so);
  return (
    <Svg>
      <rect width={W} height={H} fill="#1a1820" />
      <ellipse cx={960} cy={700} rx={560} ry={420} fill="#e9c4a4" stroke={V} strokeWidth={8} />
      <path d="M 400 380 L 1520 380 L 1520 240 L 400 240 Z" fill="#5f6b85" stroke={V} strokeWidth={8} />
      {cho.map(([x, y], k) => (
        <g key={k} opacity={0.32 + 0.1 * Math.sin(f / 18 + k)}>
          <ellipse cx={x} cy={y} rx={70} ry={86} fill="none" stroke="#8a6a5a" strokeWidth={4} />
          <path d={`M ${x - 30} ${y - 10} q 10 8 20 0 M ${x + 10} ${y - 10} q 10 8 20 0 M ${x - 14} ${y + 36} q 14 8 28 0`} stroke="#8a6a5a" strokeWidth={4} fill="none" />
        </g>
      ))}
    </Svg>
  );
};

// ---------------------------------------------------------------- cổ chân buộc dây đỏ (cận); giat: các giây dây giật
export const DayChan: React.FC<{giat?: number[]; nuoc?: boolean}> = ({giat = [], nuoc}) => {
  const f = useCurrentFrame();
  const g = giat.reduce((a, t) => a + Math.max(0, 1 - Math.abs(f - t * 30) / 6), 0);
  return (
    <Svg>
      <rect width={W} height={H} fill={nuoc ? '#0f2f38' : '#2a2620'} />
      <path d="M 760 0 L 1000 0 L 1020 700 Q 1030 820 1180 860 L 1220 960 L 760 960 Q 720 700 760 0 Z" fill={DA} stroke={V} strokeWidth={8} />
      <path d="M 760 560 Q 890 600 1020 560" stroke="#c2382f" strokeWidth={18} fill="none" />
      <path d={`M 1020 560 Q ${1300 + 80 * g} ${520 - 160 * g} ${1500 + 60 * g} ${-20}`} stroke="#c2382f" strokeWidth={10} fill="none" />
    </Svg>
  );
};

// ---------------------------------------------------------------- nét mặt (mày, mắt, miệng) tách khỏi khuôn mặt bay vào gương đồng (cận). tu, den: giây trong nhịp
export const MatTach: React.FC<{tu?: number; den?: number}> = ({tu = 0.6, den = 3.0}) => {
  const f = useCurrentFrame();
  const t = interpolate(f, [tu * 30, den * 30], [0, 1], {...clamp, easing: ease});
  const lerp = (a: number, b: number) => a + (b - a) * t;
  const net = [[-38, -24, 'M -14 0 Q 0 -6 14 0'], [38, -24, 'M -14 0 Q 0 -6 14 0'], [-38, 6, 'E'], [38, 6, 'E'], [0, 52, 'M -14 0 Q 0 8 14 0']] as const;
  return (
    <Svg>
      <rect width={W} height={H} fill="#24201c" />
      <g transform="translate(700 560) scale(2.4)">
        <ellipse cx={0} cy={-14} rx={112} ry={116} fill="#1f1a1f" stroke={V} strokeWidth={4} />
        <circle cx={-96} cy={-88} r={30} fill="#1f1a1f" stroke={V} strokeWidth={4} /><circle cx={96} cy={-88} r={30} fill="#1f1a1f" stroke={V} strokeWidth={4} />
        <ellipse cx={0} cy={0} rx={96} ry={104} fill="#f5d5b8" stroke={V} strokeWidth={4} />
        <ellipse cx={0} cy={0} rx={96} ry={104} fill="#eee8df" opacity={t} />
      </g>
      <g transform="translate(1400 520)">
        <ellipse cx={0} cy={0} rx={190} ry={170} fill="#9a7a3e" stroke={V} strokeWidth={10} />
        <ellipse cx={0} cy={0} rx={158} ry={140} fill="#c9b27a" />
      </g>
      {net.map(([x, y, d], k) => {
        const x0 = 700 + x * 2.4, y0 = 560 + y * 2.4, x1 = 1400 + x * 0.9, y1 = 520 + y * 0.9;
        const s = lerp(2.4, 0.9), mo = 1 - Math.max(0, t - 0.85) / 0.15 * 0.6;
        return (
          <g key={k} transform={`translate(${lerp(x0, x1)} ${lerp(y0, y1) - Math.sin(t * Math.PI) * 120}) scale(${s})`} opacity={mo}>
            {d === 'E' ? <ellipse cx={0} cy={0} rx={9} ry={13} fill={V} /> : <path d={d} stroke={V} strokeWidth={5} fill="none" strokeLinecap="round" />}
            <ellipse cx={0} cy={0} rx={22} ry={16} fill="#fff" opacity={0.12} />
          </g>
        );
      })}
    </Svg>
  );
};

// ---------------------------------------------------------------- sóng tròn lan trên mặt hồ đêm, trăng vỡ thành mảnh bạc (cận mặt hồ)
export const SongTron: React.FC<{vo?: number}> = ({vo = 1}) => {
  const f = useCurrentFrame();
  return (
    <Svg>
      <rect width={W} height={H} fill="#0e1a2a" />
      <rect y={420} width={W} height={660} fill="#16283a" />
      {Array.from({length: 6}, (_, k) => {
        const p = ((f / 60 + k / 6) % 1);
        return <ellipse key={k} cx={960} cy={700} rx={80 + p * 1100} ry={20 + p * 280} fill="none" stroke="#bcd6e6" strokeWidth={4} opacity={(1 - p) * 0.6} />;
      })}
      {Array.from({length: 12}, (_, k) => {
        const a = random(`tv-${k}`) * Math.PI * 2, d = vo * (40 + 260 * random(`td-${k}`));
        return <ellipse key={k} cx={960 + Math.cos(a) * d} cy={700 + Math.sin(a) * d * 0.3} rx={30 + 20 * random(`tr-${k}`)} ry={6} fill="#f1ecd2" opacity={0.85} transform={`rotate(${(random(`tg-${k}`) - 0.5) * 30} ${960 + Math.cos(a) * d} ${700 + Math.sin(a) * d * 0.3})`} />;
      })}
    </Svg>
  );
};

// ---------------------------------------------------------------- Bảo tan thành nước qua kẽ tay mẹ (cận)
export const BaoTan: React.FC<{tu?: number; den?: number}> = ({tu = 0.3, den = 3.2}) => {
  const f = useCurrentFrame();
  const t = interpolate(f, [tu * 30, den * 30], [0, 1], clamp);
  return (
    <>
      <Svg>
        <rect width={W} height={H} fill="#0e1a2a" />
        <g transform="translate(960 560)" opacity={1 - t}>
          <EmBe s={4} ngu={false} />
        </g>
        <path d="M 520 780 Q 760 900 960 860 Q 1160 900 1400 780 L 1400 1080 L 520 1080 Z" fill="#e9c4a4" stroke={V} strokeWidth={8} />
        {Array.from({length: 18}, (_, k) => {
          const x = 700 + random(`gt-${k}`) * 520, p = ((f + random(`gp-${k}`) * 40) % 40) / 40;
          return <ellipse key={k} cx={x} cy={820 + p * 260} rx={8} ry={12} fill="#9cc6d8" opacity={t * (1 - p)} />;
        })}
      </Svg>
    </>
  );
};

// ---------------------------------------------------------------- cụm sen năm bông và một bông lẻ không có tâm (mùa sau)
export const SenNamBong: React.FC<{le?: boolean}> = ({le = true}) => {
  const f = useCurrentFrame();
  const Bong: React.FC<{x: number; y: number; s: number; tam: boolean}> = ({x, y, s, tam}) => (
    <g transform={`translate(${x} ${y + 4 * Math.sin(f / 30 + x)}) scale(${s})`}>
      <path d="M 0 0 L 0 260" stroke="#4f7a3c" strokeWidth={8} />
      <path d="M 0 0 Q -60 -40 -40 -110 Q -10 -70 0 -10 Z" fill="#f2a7b6" stroke={V} strokeWidth={4} />
      <path d="M 0 0 Q 60 -40 40 -110 Q 10 -70 0 -10 Z" fill="#f2a7b6" stroke={V} strokeWidth={4} />
      <path d="M 0 -6 Q -26 -80 0 -140 Q 26 -80 0 -6 Z" fill="#f7c1cc" stroke={V} strokeWidth={4} />
      {tam ? <ellipse cx={0} cy={-50} rx={16} ry={10} fill="#e3c34a" stroke={V} strokeWidth={3} /> : <ellipse cx={0} cy={-50} rx={16} ry={10} fill="#5a3b3b" opacity={0.25} />}
    </g>
  );
  return (
    <Svg>
      {[[700, 560], [820, 500], [940, 540], [1060, 490], [1180, 560]].map(([x, y]) => <Bong key={x} x={x} y={y} s={1.1} tam />)}
      {le ? <Bong x={1500} y={600} s={0.9} tam={false} /> : null}
      {[[640, 820], [1000, 860], [1360, 830], [1640, 880]].map(([x, y]) => <ellipse key={x} cx={x} cy={y} rx={170} ry={46} fill="#5d8a46" stroke={V} strokeWidth={5} />)}
    </Svg>
  );
};

// ---------------------------------------------------------------- đốm sáng xanh bay từ mặt hồ về phía mái nhà (Them C, lớp máy): mặt bay về, hồn các em về nhà
export const domBay = (x0 = 960, y0 = 900, x1 = 1500, y1 = 200, so = 24) => {
  const C: React.FC<ThemCtx> = ({dur}) => {
    const f = useCurrentFrame();
    return (
      <Svg>
        {Array.from({length: so}, (_, k) => {
          const p = ((f / Math.max(30, dur) + random(`db-${k}`)) % 1);
          const x = x0 + (x1 - x0) * p + 80 * Math.sin(p * 6 + k), y = y0 + (y1 - y0) * p + 40 * Math.cos(p * 5 + k);
          return <circle key={k} cx={x + (random(`dx-${k}`) - 0.5) * 300} cy={y} r={6 + 6 * random(`dr-${k}`)} fill="#bfeaf2" opacity={0.8 * Math.sin(p * Math.PI)} />;
        })}
      </Svg>
    );
  };
  return {loai: 'C' as const, C, lop: 'may' as const};
};

// ---------------------------------------------------------------- chữ thì thầm trôi quanh khung (Them C, lớp màn)
export const chuTroi = (chu: string, mau = 'rgba(200,235,240,0.75)', so = 5) => {
  const C: React.FC<ThemCtx> = ({dur}) => {
    const f = useCurrentFrame();
    return (
      <div style={{position: 'absolute', inset: 0}}>
        {Array.from({length: so}, (_, k) => {
          const p = ((f / Math.max(60, dur)) + k / so) % 1;
          const x = 200 + 1520 * ((k * 0.37 + p) % 1), y = 160 + 760 * ((k * 0.61) % 1) + 30 * Math.sin(f / 20 + k);
          return <div key={k} style={{position: 'absolute', left: x, top: y, translate: '-50% -50%', fontFamily: chuTay, fontWeight: 700, fontSize: 54, color: mau, opacity: Math.sin(p * Math.PI), whiteSpace: 'nowrap'}}>{chu}</div>;
        })}
      </div>
    );
  };
  return {loai: 'C' as const, C, lop: 'man' as const};
};

// ---------------------------------------------------------------- viền tối dần và rung khi ngạt dưới nước (Them C, lớp màn)
export const ngat = (tu = 0, den = 3) => {
  const C: React.FC<ThemCtx> = () => {
    const f = useCurrentFrame();
    const t = interpolate(f, [tu * 30, den * 30], [0, 1], clamp);
    return <div style={{position: 'absolute', inset: 0, background: `radial-gradient(circle, rgba(0,0,0,0) ${60 - 40 * t}%, rgba(0,0,0,${0.5 + 0.45 * t}) 100%)`}} />;
  };
  return {loai: 'C' as const, C, lop: 'man' as const};
};

// ---------------------------------------------------------------- khung chia đôi: bên trái gương có mặt Quế, bên phải mặt mẹ trống (ch10)
export const ChiaDoi: React.FC = () => (
  <>
    <Svg><rect width={W} height={H} fill="#cbb994" /><line x1={960} y1={0} x2={960} y2={H} stroke={V} strokeWidth={10} /></Svg>
    <MatGuong vai="ld002-que-be" cx={480} cy={520} r={330} s={2.6} dy={760} mieng seed="chia-que" />
    <div style={{position: 'absolute', left: 960, top: 0, width: 960, height: H, overflow: 'hidden'}}>
      <NguoiPhang x={480} y={1500} s={2.4} vai="ld002-me" tron={1} seed="chia-me" />
    </div>
  </>
);

// ---------------------------------------------------------------- hai đứa nằm sát nhau trên gối, mặt trắng nhẵn thở đều (cận)
export const HaiMatGoi: React.FC = () => {
  const f = useCurrentFrame();
  const Dau: React.FC<{x: number; bui: boolean; k: number}> = ({x, bui, k}) => {
    const tho = Math.sin(f / 22 + k);
    return (
      <g transform={`translate(${x} 560)`}>
        <ellipse cx={0} cy={-8} rx={150} ry={150} fill="#1f1a1f" stroke={V} strokeWidth={6} />
        {bui ? <><circle cx={-120} cy={-120} r={46} fill="#1f1a1f" stroke={V} strokeWidth={6} /><circle cx={120} cy={-120} r={46} fill="#1f1a1f" stroke={V} strokeWidth={6} /></>
          : <path d="M -150 0 Q -190 160 -150 260 M 150 0 Q 190 160 150 260" stroke="#1f1a1f" strokeWidth={34} fill="none" strokeLinecap="round" />}
        <ellipse cx={0} cy={30} rx={124} ry={128} fill="#eee8df" stroke={V} strokeWidth={6} />
        <ellipse cx={-40} cy={-20} rx={44} ry={22} fill="#fff" opacity={0.5} transform="rotate(-18 -40 -20)" />
        <ellipse cx={0} cy={44} rx={10 + 4 * tho} ry={6 + 2 * tho} fill="#b9ad9f" opacity={0.45} />
      </g>
    );
  };
  return (
    <Svg>
      <rect width={W} height={H} fill="#1c1a22" />
      <rect x={200} y={420} width={1520} height={300} rx={60} fill="#d9d2c0" stroke={V} strokeWidth={8} />
      <Dau x={720} bui={false} k={0} />
      <Dau x={1200} bui k={2} />
      <path d="M 120 760 Q 960 700 1800 760 L 1800 1080 L 120 1080 Z" fill="#8a6f8c" stroke={V} strokeWidth={8} />
      <path d="M 300 820 Q 960 780 1620 820" stroke="#6f5872" strokeWidth={6} fill="none" />
    </Svg>
  );
};

// ---------------------------------------------------------------- cận mặt Bảo trong nôi. kieu: 'doi' mặt đổi theo ánh sáng (mũi em Ba, cằm em Tư, môi em Hai),
// 'ut' mắt em Út có nốt ruồi đuôi mắt trái, 'que' mặt Quế mười tuổi (nốt ruồi cánh mũi). quay: đầu xoay từ nghiêng sang thẳng (giây đầu, cuối). cuoi: mỉm cười
export const MatBao: React.FC<{kieu?: 'doi' | 'ut' | 'que' | 'thuong'; quay?: [number, number]; cuoi?: number; goi?: boolean}> = ({kieu = 'thuong', quay, cuoi = 99, goi}) => {
  const f = useCurrentFrame();
  const q = quay ? interpolate(f, [quay[0] * 30, quay[1] * 30], [-0.8, 0], {...clamp, easing: ease}) : 0;
  const pha = kieu === 'doi' ? Math.floor(f / 40) % 3 : -1;
  const sang = kieu === 'doi' ? 0.15 * Math.sin(f / 13) : 0;
  const fx = q * 70;
  const cuoiNay = f >= cuoi * 30;
  return (
    <Svg>
      <rect width={W} height={H} fill="#3a3028" />
      <ellipse cx={960} cy={1080} rx={760} ry={260} fill="#c9a66b" stroke={V} strokeWidth={8} />
      <path d="M 300 1080 Q 960 760 1620 1080" fill="#efe3c8" stroke={V} strokeWidth={8} />
      <g transform={`translate(${960 + fx * 0.6} 560)`}>
        <ellipse cx={0} cy={0} rx={300} ry={290} fill="#f5d2b4" stroke={V} strokeWidth={8} />
        {kieu === 'que' ? <><circle cx={-200} cy={-230} r={70} fill="#1f1a1f" stroke={V} strokeWidth={6} /><circle cx={200} cy={-230} r={70} fill="#1f1a1f" stroke={V} strokeWidth={6} /><path d="M -260 -110 Q 0 -330 260 -110 Q 0 -230 -260 -110 Z" fill="#1f1a1f" /></>
          : <path d="M -120 -250 Q -40 -300 0 -280 Q 40 -300 110 -250" stroke="#3a2a22" strokeWidth={10} fill="none" />}
        <ellipse cx={-150 + fx} cy={70} rx={56} ry={30} fill="#ef8f8f" opacity={0.4} />
        <ellipse cx={150 + fx} cy={70} rx={56} ry={30} fill="#ef8f8f" opacity={0.4} />
        {[-1, 1].map((b) => (
          <g key={b} transform={`translate(${b * 100 + fx} -10)`}>
            <ellipse cx={0} cy={0} rx={kieu === 'ut' ? 40 : 32} ry={kieu === 'ut' ? 46 : 38} fill="#fff" stroke={V} strokeWidth={6} />
            <ellipse cx={fx * 0.2} cy={4} rx={24} ry={30} fill={kieu === 'ut' ? '#5a3a24' : V} />
            <circle cx={fx * 0.2 - 8} cy={-8} r={7} fill="#fff" />
            {kieu === 'ut' && b === -1 ? <circle cx={-56} cy={22} r={8} fill="#5a3a24" /> : null}
          </g>
        ))}
        {pha === 0 ? <path d={`M ${fx - 6} -20 L ${fx - 14} 70 Q ${fx} 84 ${fx + 14} 70`} stroke="#c58f72" strokeWidth={7} fill="none" />
          : <ellipse cx={fx} cy={58} rx={14} ry={9} fill="#d79f82" />}
        {kieu === 'que' ? <circle cx={fx + 34} cy={70} r={8} fill="#5a3a24" /> : null}
        {pha === 1 ? <ellipse cx={fx} cy={240} rx={90} ry={44} fill="#efc4a4" stroke="#d0a080" strokeWidth={5} /> : null}
        {goi ? <ellipse cx={fx} cy={150} rx={26 + 8 * Math.sin(f / 4)} ry={20 + 6 * Math.sin(f / 4)} fill="#a0403a" stroke={V} strokeWidth={5} />
          : pha === 2 ? <path d={`M ${fx - 50} 150 Q ${fx} 160 ${fx + 50} 150`} stroke="#b0504a" strokeWidth={6} fill="none" />
          : cuoiNay ? <path d={`M ${fx - 60} 140 Q ${fx} 200 ${fx + 60} 140`} stroke={V} strokeWidth={8} fill="none" strokeLinecap="round" />
          : <path d={`M ${fx - 34} 150 Q ${fx} 166 ${fx + 34} 150`} stroke="#a0403a" strokeWidth={8} fill="none" strokeLinecap="round" />}
      </g>
      <rect width={W} height={H} fill="#fff" opacity={Math.max(0, sang)} />
      <rect width={W} height={H} fill="#000" opacity={Math.max(0, -sang)} />
    </Svg>
  );
};
