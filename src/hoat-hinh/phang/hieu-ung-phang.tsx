import {loadFont as loadNotoSerif} from '@remotion/google-fonts/NotoSerif';
// Hiệu ứng nét phẳng cho bản thử: chữ âm thanh bật lên, vệt mùi, ổ khóa và chìa, bong bóng hồi ức, tua kiệu, than âm ỉ.
import React from 'react';
import {AbsoluteFill, Img, interpolate, random, staticFile, useCurrentFrame} from 'remotion';
import {clamp, ease} from '../dong';

const VIEN = '#1b1414';

// Chữ tiếng động: bật to, rung nhẹ, mờ dần (kiểu truyện tranh, tông rùng rợn)
// Chữ bật dùng Noto Serif: Georgia thiếu chữ hoa hai dấu (Ố, Ề, Ồ) nên dấu bị tách lệch.
export const {fontFamily: chuBat} = loadNotoSerif('normal', {weights: ['900'], subsets: ['vietnamese', 'latin']});

export const ChuBat: React.FC<{chu: string; tu: number; den: number; x: number; y: number; co?: number; mau?: string; xoay?: number}> = ({chu, tu, den, x, y, co = 120, mau = '#f3eee2', xoay = -6}) => {
  const frame = useCurrentFrame();
  if (frame < tu || frame >= den) return null;
  const s = interpolate(frame, [tu, tu + 4, tu + 9], [0.3, 1.18, 1], {...clamp, easing: ease});
  const o = interpolate(frame, [den - 8, den], [1, 0], clamp);
  const j = (random(`cb-${chu}-${frame}`) - 0.5) * 4;
  return (
    <div style={{position: 'absolute', left: x + j, top: y, translate: '-50% -50%', scale: String(s), rotate: `${xoay}deg`, opacity: o,
      fontFamily: chuBat, fontWeight: 900, fontSize: co, color: mau, letterSpacing: 4,
      WebkitTextStroke: `${co / 14}px ${VIEN}`, paintOrder: 'stroke', textShadow: `0 0 ${co / 5}px rgba(200,30,20,0.7)`, whiteSpace: 'nowrap'}}>
      {chu}
    </div>
  );
};

// Vệt mùi uốn lượn bốc lên, đi về phía mũi
export const VetMui: React.FC<{tu: number; den: number; x0: number; y0: number; x1: number; y1: number; mau: string; day?: number; so?: number; bien?: number; mo?: number; giua?: number}> = ({tu, den, x0, y0, x1, y1, mau, day = 10, so: n = 3, bien = 22, mo = 0.9, giua = 34}) => {
  const frame = useCurrentFrame();
  if (frame < tu || frame >= den) return null;
  const p = interpolate(frame, [tu, tu + 24], [0, 1], {...clamp, easing: ease});
  // đoạn ngắn hơn 14 khung: thu hiện vào và mờ đi theo tỉ lệ cho mốc vẫn tăng dần
  const k = Math.min(1, (den - tu - 1) / 14);
  const o = k > 0 ? interpolate(frame, [tu, tu + 6 * k, den - 8 * k, den], [0, mo, mo, 0], clamp) : 0;
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: o}}>
      {Array.from({length: n}, (_, k) => {
        // sóng và khoảng cách giữa các vệt dời theo pháp tuyến của hướng bay (mùi bay ngang thì lượn lên xuống)
        const L = Math.hypot(x1 - x0, y1 - y0) || 1, nx = -(y1 - y0) / L, ny = (x1 - x0) / L;
        const dk = (k - (n - 1) / 2) * giua;
        const pha = frame / 6 + k * 2;
        const d = Array.from({length: 17}, (_, t) => {
          const u = t / 16;
          const w = dk + Math.sin(pha + u * 7) * bien * (1 - u * 0.5);
          const xx = x0 + (x1 - x0) * u + nx * w;
          const yy = y0 + (y1 - y0) * u + ny * w;
          return `${t ? 'L' : 'M'} ${xx.toFixed(1)} ${yy.toFixed(1)}`;
        }).join(' ');
        return <path key={k} d={d} fill="none" stroke={mau} strokeWidth={day} strokeLinecap="round" strokeDasharray="1400" strokeDashoffset={1400 * (1 - p)} />;
      })}
    </svg>
  );
};

// Cửa kho gỗ, ổ khóa to, chìa xoay hai vòng
export const KhoaCua: React.FC<{xoayTu?: number; xoayDen?: number}> = ({xoayTu = -1, xoayDen = -1}) => {
  const frame = useCurrentFrame();
  const goc = xoayTu < 0 ? 0 : interpolate(frame, [xoayTu, xoayDen], [0, 720], {...clamp, easing: ease});
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg, #2a1d15, #1a120d)'}}>
      <svg width={1920} height={1080}>
        {Array.from({length: 9}, (_, k) => (
          <g key={k}>
            <rect x={k * 220 - 20} y={-20} width={214} height={1120} fill={k % 2 ? '#3b2a1e' : '#352619'} stroke={VIEN} strokeWidth={6} />
            <path d={`M ${k * 220 + 30} 120 q 40 300 10 600 M ${k * 220 + 140} 60 q -30 400 20 800`} stroke="#2a1c13" strokeWidth={4} fill="none" />
          </g>
        ))}
        <rect x={-20} y={430} width={1960} height={70} fill="#4a3424" stroke={VIEN} strokeWidth={6} />
        {/* khoen và ổ khóa */}
        <circle cx={960} cy={465} r={60} fill="none" stroke="#6d6a66" strokeWidth={22} />
        <circle cx={960} cy={465} r={60} fill="none" stroke={VIEN} strokeWidth={5} />
        <path d="M 870 600 L 870 470 Q 870 390 960 390 Q 1050 390 1050 470 L 1050 600" fill="none" stroke="#8b8a86" strokeWidth={34} />
        <path d="M 870 600 L 870 470 Q 870 390 960 390 Q 1050 390 1050 470 L 1050 600" fill="none" stroke={VIEN} strokeWidth={6} />
        <rect x={800} y={560} width={320} height={250} rx={34} fill="#9c7a35" stroke={VIEN} strokeWidth={8} />
        <rect x={822} y={580} width={276} height={30} rx={12} fill="#c09a4c" opacity={0.6} />
        <circle cx={960} cy={670} r={22} fill={VIEN} />
        <rect x={950} y={670} width={20} height={60} fill={VIEN} />
        {xoayTu >= 0 && frame >= xoayTu - 15 ? (
          <g transform={`translate(960 690) rotate(${goc})`} opacity={interpolate(frame, [xoayTu - 15, xoayTu - 5], [0, 1], clamp)}>
            <rect x={-8} y={-10} width={16} height={130} fill="#b9b5ad" stroke={VIEN} strokeWidth={5} />
            <circle cx={0} cy={150} r={38} fill="#b9b5ad" stroke={VIEN} strokeWidth={6} />
            <circle cx={0} cy={150} r={14} fill="#2a1d15" stroke={VIEN} strokeWidth={4} />
          </g>
        ) : null}
      </svg>
    </AbsoluteFill>
  );
};

// Bong bóng hồi ức: mấy bọt nhỏ từ đầu nhân vật, khung tròn màu nâu cũ chứa ảnh hoặc hình vẽ (children, toạ độ trong khung 2r), khói thuốc lào bay
export const BongHoiUc: React.FC<{tu: number; den: number; x: number; y: number; tuDau: [number, number]; anh?: string; r?: number; children?: React.ReactNode}> = ({tu, den, x, y, tuDau, anh, r = 230, children}) => {
  const frame = useCurrentFrame();
  if (frame < tu || frame >= den) return null;
  const o = interpolate(frame, [den - 10, den], [1, 0], clamp);
  const bot = (k: number) => interpolate(frame, [tu + k * 4, tu + k * 4 + 6], [0, 1], {...clamp, easing: ease});
  const s = interpolate(frame, [tu + 10, tu + 20], [0, 1], {...clamp, easing: ease});
  return (
    <div style={{position: 'absolute', inset: 0, opacity: o}}>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        {[0, 1, 2].map((k) => {
          const u = (k + 1) / 4;
          return <circle key={k} cx={tuDau[0] + (x - tuDau[0]) * u} cy={tuDau[1] + (y + r * 0.7 - tuDau[1]) * u} r={(10 + k * 8) * bot(k)} fill="#efe3c8" stroke={VIEN} strokeWidth={5} />;
        })}
      </svg>
      <div style={{position: 'absolute', left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: '50%', overflow: 'hidden', border: `8px solid ${VIEN}`, scale: String(s),
        background: 'radial-gradient(circle, #d8b98a, #8a6a44)'}}>
        {anh ? <Img src={staticFile(anh)} style={{position: 'absolute', left: '8%', top: '10%', width: '84%', height: '95%', objectFit: 'contain', filter: 'sepia(0.85) contrast(0.9) brightness(0.95)'}} /> : null}
        {children ? <div style={{position: 'absolute', inset: 0, filter: 'sepia(0.85) contrast(0.9) brightness(0.95)'}}>{children}</div> : null}
        {[0, 1, 2, 3].map((k) => {
          const t = ((frame - tu) / 40 + k / 4) % 1;
          return <div key={k} style={{position: 'absolute', left: `${62 + Math.sin(t * 6 + k) * 6}%`, top: `${36 - t * 34}%`, width: 40 + t * 50, height: 26 + t * 30, borderRadius: '50%', background: 'rgba(245,238,225,0.75)', opacity: 1 - t, filter: 'blur(3px)'}} />;
        })}
      </div>
    </div>
  );
};

// Tua đỏ treo dưới mái kiệu: dây, nút, chùm sợi xòe ra; đung đưa dù không có gió, sợi uốn theo nhịp lắc
export const Tua: React.FC<{x: number; y: number; so?: number; cach?: number; dai?: number; tu?: number}> = ({x, y, so: n = 6, cach = 70, dai = 120, tu = 0}) => {
  const frame = useCurrentFrame();
  const t = Math.max(0, frame - tu);
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      {Array.from({length: n}, (_, k) => {
        const lac = Math.sin(t / 16 + k * 0.9) * Math.min(1, t / 20);
        const g = lac * 12;
        const cx = x + k * cach;
        const chay = k % 2 ? 0.6 : 1; // sợi cháy dở ngắn hơn
        const day = dai * 0.35, nut = y + day;
        const soi = dai * 0.65 * chay;
        return (
          <g key={k} transform={`rotate(${g} ${cx} ${y})`}>
            <path d={`M ${cx} ${y} Q ${cx - lac * 6} ${y + day / 2} ${cx} ${nut}`} stroke="#8e1016" strokeWidth={5} fill="none" />
            {Array.from({length: 9}, (_, j) => {
              const u = (j / 8 - 0.5) * 2;
              const x2 = cx + u * 16 - lac * 10;
              return <path key={j} d={`M ${cx + u * 5} ${nut + 6} Q ${cx + u * 10 - lac * 4} ${nut + soi * 0.5} ${x2} ${nut + soi * (0.9 + 0.1 * Math.cos(u))}`}
                stroke={j % 3 ? '#b8161f' : '#d8343a'} strokeWidth={3.5} fill="none" strokeLinecap="round" />;
            })}
            {chay < 1 ? <path d={`M ${cx - 16 - lac * 10} ${nut + soi} q 8 6 16 0 q 8 -6 16 0`} stroke="#241614" strokeWidth={6} fill="none" /> : null}
            <ellipse cx={cx} cy={nut} rx={10} ry={12} fill="#c8a03c" stroke={VIEN} strokeWidth={3} />
          </g>
        );
      })}
    </svg>
  );
};

// Than âm ỉ dưới khe sàn: các đốm cam đỏ thở sáng tối
export const Than: React.FC<{tu: number; muc?: number; vung?: [number, number, number, number]}> = ({tu, muc = 1, vung = [100, 880, 1820, 1070]}) => {
  const frame = useCurrentFrame();
  const len = interpolate(frame, [tu, tu + 40], [0, 1], {...clamp, easing: ease}) * muc;
  if (len <= 0) return null;
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, mixBlendMode: 'screen'}}>
      {Array.from({length: 26}, (_, k) => {
        const x = vung[0] + random(`th-x-${k}`) * (vung[2] - vung[0]);
        const y = vung[1] + random(`th-y-${k}`) * (vung[3] - vung[1]);
        const sang = 0.5 + 0.5 * Math.sin(frame / (10 + random(`th-t-${k}`) * 14) + k);
        return <ellipse key={k} cx={x} cy={y} rx={30 + random(`th-r-${k}`) * 50} ry={5 + random(`th-q-${k}`) * 6} fill="#ff6a1e" opacity={len * (0.25 + 0.55 * sang)} style={{filter: 'blur(6px)'}} />;
      })}
    </svg>
  );
};
