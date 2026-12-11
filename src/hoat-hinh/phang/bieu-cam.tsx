// Bảng biểu cảm của nhân vật nét phẳng: 7 biểu cảm gốc (giữ nguyên số liệu, ld001 đã dựng trên đó) và 9 biểu cảm thêm (2026-12-11).
// Mỗi biểu cảm là một bộ thông số; NguoiPhang chuyển mềm giữa hai bộ trong 8 khung và vẽ mày, mắt, miệng theo bộ đó.
import React from 'react';
import {theoMoc, type Moc} from '../dong';
import {VIEN} from './toc';

export type BieuCam = 'thuong' | 'lo' | 'so' | 'dutKhoat' | 'buon' | 'ngui' | 'nham'
  | 'nghiNgo' | 'nheNhom' | 'gian' | 'coNen' | 'cuoiGuong' | 'met' | 'khoc' | 'haHoc' | 'matTrang' | 'cuoiGan';

export type ThongSo = {
  may: number; mayY: number; to: number; w: number; c: number; o: number; nham: number; // gốc
  dy1: number; dy2: number; r1: number; r2: number; // mày trái, phải màn hình: dời dọc (px), xoay thêm (độ; mày phải: âm là đầu trong cụp)
  lech: number; // miệng nhếch một bên (px): mép phải lên, mép trái xuống nhẹ
  rang: number; // 1 nghiến răng, 2 cười rộng lộ răng
  khoc: number; // 0..1 nước mắt hai dòng từ hai mắt
  trang: number; // 0..1 mắt trắng dã không con ngươi
  bong: number; // 0..1 bọng mắt dưới
  run: number; // 0..1 môi run
};

const Z = {dy1: 0, dy2: 0, r1: 0, r2: 0, lech: 0, rang: 0, khoc: 0, trang: 0, bong: 0, run: 0};
export const BC: Record<BieuCam, ThongSo> = {
  thuong: {may: 0, mayY: 0, to: 0, w: 22, c: 3, o: 0, nham: 0, ...Z},
  lo: {may: 1, mayY: -4, to: 0.35, w: 18, c: -4, o: 0, nham: 0, ...Z},
  so: {may: 1.2, mayY: -10, to: 1, w: 16, c: 0, o: 0.6, nham: 0, ...Z},
  dutKhoat: {may: -0.9, mayY: 2, to: 0, w: 26, c: -2, o: 0, nham: 0, ...Z},
  buon: {may: 1.4, mayY: -2, to: 0, w: 18, c: -7, o: 0, nham: 0, ...Z},
  ngui: {may: -0.5, mayY: 4, to: 0, w: 16, c: -6, o: 0.15, nham: 0.55, ...Z},
  nham: {may: 0.6, mayY: 0, to: 0, w: 18, c: -2, o: 0, nham: 1, ...Z},
  // mới
  nghiNgo: {may: 0, mayY: 0, to: 0, w: 14, c: 0, o: 0, nham: 0.15, ...Z, dy1: -10, r1: -6, dy2: 3, r2: -9, lech: 4}, // một mày nhướng, một mày cụp, miệng lệch
  nheNhom: {may: 0.8, mayY: -1, to: 0, w: 20, c: 6, o: 0, nham: 0.45, ...Z}, // thở phào: mắt hé, mày giãn, cười nhẹ
  gian: {may: -1.7, mayY: 5, to: 0, w: 30, c: -5, o: 0, nham: 0.25, ...Z, rang: 1}, // mày cụp mạnh, nghiến răng
  coNen: {may: 1.1, mayY: 0, to: 0, w: 30, c: 0, o: 0, nham: 0.1, ...Z, run: 1}, // mím chặt, môi run
  cuoiGuong: {may: 1, mayY: -2, to: 0, w: 36, c: 6, o: 0, nham: 0.3, ...Z, lech: 2}, // cười gượng: miệng cười, mày buồn
  met: {may: 0.6, mayY: 6, to: 0, w: 16, c: -4, o: 0.12, nham: 0.5, ...Z, bong: 1}, // mắt rủ, bọng mắt, miệng trễ
  khoc: {may: 1.7, mayY: -3, to: 0, w: 28, c: -8, o: 0.5, nham: 0.4, ...Z, khoc: 1}, // khóc: nước mắt từ hai mắt
  haHoc: {may: 0.5, mayY: -7, to: 0, w: 22, c: 0, o: 0.9, nham: 0, ...Z}, // há hốc: mắt chấm, miệng to, khác `so` ở chỗ mắt không trắng dã
  matTrang: {may: 0.2, mayY: -2, to: 0, w: 22, c: -1, o: 0, nham: 0, ...Z, trang: 1}, // ma: lòng trắng không con ngươi
  cuoiGan: {may: -0.4, mayY: -6, to: 0.55, w: 74, c: 0, o: 0, nham: 0, ...Z, rang: 2}, // ma: trợn mắt, cười rộng đáng sợ
};

export const BIEU_CAM_MA = Object.keys(BC) as BieuCam[];

// Đổi biểu cảm trong 8 khung: mỗi thông số là một dãy mốc
export const theoBieuCam = (frame: number, ds: [number, BieuCam][], k: keyof ThongSo) => {
  if (!ds.length) return BC.thuong[k];
  const moc: Moc = [[0, BC[ds[0][1]][k]]];
  ds.forEach(([f, b], j) => { if (j) moc.push([f, BC[ds[j - 1][1]][k]], [f + 8, BC[b][k]]); });
  return theoMoc(frame, moc);
};

// Nước mắt: vẽ trong hệ tọa độ MỘT mắt (gốc ở tâm mắt), nên luôn rơi ra từ đúng hai mắt và dời theo hướng quay mặt.
// Một vũng ở mí dưới, một dòng chảy ra phía ngoài má, một giọt rơi theo chu kỳ (hai mắt lệch nhịp).
export const NuocMat: React.FC<{b: number; k: number; frame: number}> = ({b, k, frame}) => {
  if (k <= 0.02) return null;
  const T = 30, t = (((frame + (b > 0 ? 11 : 0)) % T) / T);
  const dong = `M ${b * 3} 14 Q ${b * 11} 32 ${b * 7} 60`;
  return (
    <g opacity={Math.min(1, k * 1.4)}>
      <path d={dong} fill="none" stroke={VIEN} strokeWidth={11} strokeLinecap="round" />
      <path d={dong} fill="none" stroke="#a8dcf7" strokeWidth={6} strokeLinecap="round" />
      <ellipse cx={0} cy={15} rx={13} ry={5.5} fill="#a8dcf7" stroke={VIEN} strokeWidth={2.5} />
      <circle cx={b * (9 + 2 * t)} cy={24 + t * 50} r={5.5 - 2 * t} fill="#d3effc" stroke={VIEN} strokeWidth={2.5} opacity={Math.sin(Math.PI * t) * 1.1} />
    </g>
  );
};

// Bọng mắt dưới: hai nếp cong
export const BongMat: React.FC<{k: number}> = ({k}) => (k > 0.02 ? (
  <g opacity={0.5 * k}>
    <path d="M -15 24 Q 0 33 15 24" fill="none" stroke={VIEN} strokeWidth={3} strokeLinecap="round" />
    <path d="M -10 31 Q 0 37 10 31" fill="none" stroke={VIEN} strokeWidth={2.5} strokeLinecap="round" />
  </g>
) : null);

// Miệng: giữ nguyên hai kiểu cũ (elip khi há, nét cong khi ngậm); thêm miệng nhếch, môi run, nghiến răng, cười rộng
export const Mieng: React.FC<{fx: number; w: number; c: number; mo: number; lech: number; rang: number; run: number; frame: number}> = ({fx, w, c, mo, lech, rang, run, frame}) => {
  if (rang >= 1.5) {
    const hw = w / 2, up = 40;
    const teeth = Array.from({length: 9}, (_, i) => fx - hw * 0.86 + (i * hw * 1.72) / 8);
    return (
      <g>
        <path d={`M ${fx - hw} ${up} Q ${fx} ${56} ${fx + hw} ${up} Q ${fx + hw * 0.7} ${96} ${fx} ${98} Q ${fx - hw * 0.7} ${96} ${fx - hw} ${up} Z`} fill="#3a0f12" stroke={VIEN} strokeWidth={5} strokeLinejoin="round" />
        <path d={`M ${fx - hw * 0.86} ${up + 6} Q ${fx} ${58} ${fx + hw * 0.86} ${up + 6} L ${fx + hw * 0.8} ${up + 22} Q ${fx} ${76} ${fx - hw * 0.8} ${up + 22} Z`} fill="#f4f1e6" />
        {teeth.map((x, i) => <path key={i} d={`M ${x} ${50 + 8 * Math.abs(i - 4) / 4 - 2} L ${x} ${72 - 6 * Math.abs(i - 4) / 4}`} stroke={VIEN} strokeWidth={2} opacity={0.5} />)}
      </g>
    );
  }
  if (rang >= 0.5) {
    const hw = w * 0.55;
    return (
      <g>
        <rect x={fx - hw} y={44} width={hw * 2} height={20} rx={6} fill="#f4f1e6" stroke={VIEN} strokeWidth={4.5} />
        <path d={`M ${fx - hw} 54 L ${fx + hw} 54`} stroke={VIEN} strokeWidth={2.5} opacity={0.6} />
        {[-0.5, 0, 0.5].map((t, i) => <path key={i} d={`M ${fx + t * hw * 1.6} 44 L ${fx + t * hw * 1.6} 64`} stroke={VIEN} strokeWidth={2.5} opacity={0.6} />)}
      </g>
    );
  }
  if (mo > 0.05) return <ellipse cx={fx} cy={52 + c * 0.2} rx={w * 0.45} ry={3 + 14 * mo} fill="#5d1c1f" stroke={VIEN} strokeWidth={4} />;
  const rr = run > 0 ? Math.sin(frame * 1.9) * 1.8 * run : 0;
  const xr = run > 0 ? Math.sin(frame * 2.3 + 1) * 0.8 * run : 0;
  return <path d={`M ${fx - w / 2} ${52 + lech * 0.3} Q ${fx + xr} ${52 + c * 1.6 + rr} ${fx + w / 2} ${52 - lech}`} fill="none" stroke={VIEN} strokeWidth={5} strokeLinecap="round" />;
};
