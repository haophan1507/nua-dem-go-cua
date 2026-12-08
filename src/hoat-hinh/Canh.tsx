// Khung một cảnh hoạt hình: nền, máy quay trôi có thị sai, chỉnh màu, cận cảnh chèn, góc tối và hạt nhiễu.
// Thứ tự lớp (edit-yeu-cau.md, Chuyển động): nền, nhân vật và đạo cụ (children), hiệu ứng trước mặt (truoc), chỉnh màu, cận cảnh, hạt nhiễu và góc tối.
import React from 'react';
import {AbsoluteFill, Img, interpolate, random, staticFile, useCurrentFrame} from 'remotion';
import {useCanh} from './cau';
import {clamp, ease} from './dong';

// Máy quay: các mốc [khung hình, độ phóng, tâm x, tâm y] trên sân khấu 1920×1080, nội suy mềm giữa hai mốc.
export type MocMay = [number, number, number, number];
const may = (frame: number, moc: MocMay[]) => {
  if (frame <= moc[0][0]) return moc[0];
  for (let k = 1; k < moc.length; k++) {
    const [f0, ...a] = moc[k - 1], [f1, ...b] = moc[k];
    if (frame <= f1) { const p = interpolate(frame, [f0, f1], [0, 1], {...clamp, easing: ease}); return [frame, ...a.map((v, j) => v + (b[j] - v) * p)] as MocMay; }
  }
  return moc[moc.length - 1];
};

// Lớp có độ sâu d: nền 0,75, nhân vật 1, trước mặt 1,25 (thị sai khi máy quay phóng và trượt)
const Lop: React.FC<{d: number; m: MocMay; children: React.ReactNode; rung?: number}> = ({d, m, children, rung = 0}) => {
  const [, s, x, y] = m;
  const k = 1 + (s - 1) * d;
  return (
    <AbsoluteFill style={{transformOrigin: `${960 + (x - 960) * d}px ${540 + (y - 540) * d}px`, scale: String(k), translate: `${rung}px 0`}}>
      {children}
    </AbsoluteFill>
  );
};

export type Gio = 'dem' | 'ngay' | 'chieu';
const MAU: Record<Gio, {lop: string; mo: number; loc: string}> = {
  dem: {lop: 'rgba(18,26,58,1)', mo: 0.24, loc: 'none'},
  ngay: {lop: 'rgba(60,50,40,1)', mo: 0.08, loc: 'brightness(1.02) saturate(0.85)'},
  chieu: {lop: 'rgba(90,50,30,1)', mo: 0.12, loc: 'saturate(0.9)'},
};

// Cận cảnh: ảnh (src) hoặc khung tự vẽ bằng code (noi). s: độ phóng đầu, cuối; tam: tâm phóng.
export type CanCanh = {src?: string; noi?: React.ReactNode; tu: number; den: number; s?: [number, number]; tam?: string; loc?: string};

export const Canh: React.FC<{
  nen: string; // đường dẫn trong public/
  gio?: Gio;
  locNen?: string; // filter CSS thêm cho nền (đổi đêm thành ngày...)
  moc?: MocMay[];
  rung?: number[]; // khung hình rung khung (cửa sập, va đập)
  toi?: [number, number][]; // mốc độ tối thêm [khung hình, độ tối 0..1]
  canCanh?: CanCanh[];
  truoc?: React.ReactNode;
  man?: React.ReactNode; // lớp phủ ngoài máy quay, cố định trên màn hình (chữ tiếng động), phía trên cận cảnh
  sau?: React.ReactNode; // lớp ngay trên nền, dưới nhân vật (quầng sáng, vệt nắng)
  mo?: [boolean, boolean]; // mờ dần vào, ra; false khi cảnh trước hoặc sau cùng chỗ, nối liền
  children?: React.ReactNode;
}> = ({nen, gio = 'dem', locNen = '', moc, rung = [], toi, canCanh = [], truoc, sau, man, mo: moVR = [true, true], children}) => {
  const frame = useCurrentFrame();
  const {dur} = useCanh();
  const m = may(frame, moc ?? [[0, 1, 960, 540], [dur, 1.06, 900, 520]]);
  const r = rung.reduce((a, f) => a + (frame >= f && frame < f + 6 ? (random(`rung-${f}-${frame}`) - 0.5) * 12 * (1 - (frame - f) / 6) : 0), 0);
  const tg = MAU[gio];
  const mo = Math.min(moVR[0] ? interpolate(frame, [0, 10], [0, 1], clamp) : 1, moVR[1] ? interpolate(frame, [dur - 12, dur], [1, 0], clamp) : 1);
  const den = toi ? interpolate(frame, toi.map((t) => t[0]), toi.map((t) => t[1]), clamp) : 0;
  const cc = canCanh.find((c) => frame >= c.tu && frame < c.den);
  return (
    <AbsoluteFill style={{backgroundColor: '#000'}}>
      <AbsoluteFill style={{opacity: mo}}>
        <AbsoluteFill style={{filter: tg.loc}}>
          <Lop d={0.75} m={m} rung={r * 0.8}>
            <Img src={staticFile(nen)} style={{position: 'absolute', left: -96, top: -54, width: 2112, height: 1188, objectFit: 'cover', filter: locNen || undefined}} />
          </Lop>
          <Lop d={0.9} m={m} rung={r * 0.9}>{sau}</Lop>
          <Lop d={1} m={m} rung={r}>{children}</Lop>
          <Lop d={1.25} m={m} rung={r * 1.2}>{truoc}</Lop>
          <AbsoluteFill style={{background: '#000', opacity: den}} />
          <AbsoluteFill style={{background: tg.lop, opacity: tg.mo, mixBlendMode: 'multiply'}} />
        </AbsoluteFill>
        {cc ? <ChenCanCanh c={cc} frame={frame} /> : null}
        {man}
        <Phu />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// Cận cảnh: cắt thẳng vào, đẩy máy rất chậm, cắt thẳng ra (giữa cận cảnh và khung rộng không hòa tan).
const ChenCanCanh: React.FC<{c: CanCanh; frame: number}> = ({c, frame}) => {
  const [a, b] = c.s ?? [1.02, 1.1];
  const s = interpolate(frame, [c.tu, c.den], [a, b], {...clamp, easing: ease});
  return (
    <AbsoluteFill style={{backgroundColor: '#000', overflow: 'hidden'}}>
      {c.src ? <Img src={staticFile(c.src)} style={{width: '100%', height: '100%', objectFit: 'cover', scale: String(s), transformOrigin: c.tam ?? '50% 50%', filter: c.loc}} />
        : <AbsoluteFill style={{scale: String(s), transformOrigin: c.tam ?? '50% 50%'}}>{c.noi}</AbsoluteFill>}
      <AbsoluteFill style={{background: 'rgba(18,26,58,1)', opacity: 0.12, mixBlendMode: 'multiply'}} />
    </AbsoluteFill>
  );
};

// Góc tối và hạt nhiễu, chạy suốt cảnh
const Phu: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.7) 100%)'}} />
      <AbsoluteFill style={{opacity: 0.09, mixBlendMode: 'overlay'}}>
        <svg width="100%" height="100%">
          <filter id="hat"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={frame % 8} /></filter>
          <rect width="100%" height="100%" filter="url(#hat)" />
        </svg>
      </AbsoluteFill>
    </>
  );
};
