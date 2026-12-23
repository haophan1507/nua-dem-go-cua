// Bảng biểu cảm của nhân vật nét phẳng: 7 biểu cảm gốc (giữ nguyên số liệu, ld001 đã dựng trên đó) và 9 biểu cảm thêm (2026-12-11).
// Mỗi biểu cảm là một bộ thông số; NguoiPhang chuyển mềm giữa hai bộ trong 8 khung và vẽ mày, mắt, miệng theo bộ đó.
import React from 'react';
import {theoMoc, type Moc} from '../dong';
import {VIEN} from './toc';

export type BieuCam = 'thuong' | 'lo' | 'so' | 'dutKhoat' | 'buon' | 'ngui' | 'nham'
  | 'nghiNgo' | 'nheNhom' | 'gian' | 'coNen' | 'cuoiGuong' | 'met' | 'khoc' | 'haHoc' | 'matTrang' | 'cuoiGan' | 'vui' | 'dai' | 'hoangSo' | 'kinhHai' | 'rungRung' | 'cuoiTuoi' | 'cuoiToe' | 'liet' | 'lietKhoc' | 'lietCuoi' | 'soLang';

export type ThongSo = {
  may: number; mayY: number; to: number; w: number; c: number; o: number; nham: number; // gốc
  dy1: number; dy2: number; r1: number; r2: number; // mày trái, phải màn hình: dời dọc (px), xoay thêm (độ; mày phải: âm là đầu trong cụp)
  lech: number; // miệng nhếch một bên (px): mép phải lên, mép trái xuống nhẹ
  rang: number; // 1 nghiến răng
  khoc: number; // 0..1 nước mắt hai dòng từ hai mắt
  trang: number; // 0..1 mắt trắng dã không con ngươi
  bong: number; // 0..1 bọng mắt dưới
  run: number; // 0..1 môi run
  vach: number; // 0..1 mặt tái: bóng xám phủ trán và vạch dọc
  giot: number; // 0..1 mồ hôi lạnh trên mặt
  meo: number; // 0..1 miệng méo lượn sóng
  long: number; // 0..1 mắt long lanh: con ngươi to, thêm đốm sáng, nước đọng mí dưới mà chưa rơi
  ha: number; // 0..1 miệng há vuông hết cỡ, thấy răng trên
  cuoi: number; // 0..1 miệng cười lưỡi liềm, răng trắng liền một dải
  cong: number; // 0..1 mắt nhắm cong vòm như đang cười
  hong: number; // 0..1 hai má ửng hồng
};

const Z = {dy1: 0, dy2: 0, r1: 0, r2: 0, lech: 0, rang: 0, khoc: 0, trang: 0, bong: 0, run: 0, vach: 0, giot: 0, meo: 0, ha: 0, long: 0, cuoi: 0, cong: 0, hong: 0};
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
  vui: {may: 0.3, mayY: -7, to: 0, w: 40, c: 11, o: 0, nham: 0, ...Z}, // vui: mày nhướng, cười rộng khép miệng
  dai: {may: 0, mayY: -5, to: 0.5, w: 12, c: 0, o: 0, nham: 0, ...Z, trang: 0.5}, // mắt dại: mở to, con ngươi đục, không chớp, mặt không cảm xúc
  hoangSo: {may: 1.5, mayY: -9, to: 0.75, w: 44, c: 0, o: 0, nham: 0, ...Z, vach: 0.7, giot: 1, meo: 1}, // hoảng: mắt trợn, con ngươi nhỏ, miệng méo run, trán tái
  kinhHai: {may: 1.6, mayY: -14, to: 1.2, w: 42, c: 0, o: 1, nham: 0, ...Z, vach: 1, giot: 1, ha: 1}, // kinh hãi: mắt trắng to, con ngươi chấm, miệng há hết cỡ, mặt tái
  soLang: {may: 1.3, mayY: -9, to: 1.35, w: 16, c: -1, o: 0, nham: 0, ...Z}, // sợ mà nín thinh: mắt trợn trắng, con ngươi chấm, miệng mím nhỏ; không mồ hôi, không miệng méo (bìa)
  rungRung: {may: 1.35, mayY: -8, to: 0, w: 15, c: 0, o: 0.22, nham: 0, ...Z, run: 0.6, long: 1}, // xúc động, bất ngờ: mày nhướn, mắt long lanh ngấn nước, môi hé
  cuoiGan: {may: -0.4, mayY: -6, to: 0.65, w: 104, c: 0, o: 0, nham: 0, ...Z, cuoi: 1}, // cười rợn: trợn mắt, miệng lưỡi liềm ngoác rộng
  cuoiTuoi: {may: 0.35, mayY: -9, to: 0, w: 82, c: 0, o: 0, nham: 0, ...Z, cuoi: 0.8, cong: 1, hong: 1}, // cười tươi: mắt cong vòm, miệng lưỡi liềm, má hồng
  cuoiToe: {may: 0.35, mayY: -9, to: 0, w: 100, c: 0, o: 0, nham: 0, ...Z, cuoi: 1, cong: 1, hong: 1}, // như cuoiTuoi, miệng rộng hơn (bà Bạch ld002)
  liet: {may: 0.9, mayY: -2, to: 0, w: 34, c: 6, o: 0, nham: 0.12, ...Z, dy2: 6, lech: 10, bong: 0.6}, // sau tai biến: miệng méo hẳn một bên, mày một bên sụp (bà nội ld008)
  lietCuoi: {may: 0.2, mayY: -3, to: 0, w: 34, c: 8, o: 0, nham: 0.25, ...Z, dy2: 5, lech: 11, hong: 0.6}, // như liet nhưng cười: một bên mép kéo lên, bên kia vẫn trễ
  lietKhoc: {may: 1.5, mayY: -4, to: 0, w: 34, c: 5, o: 0, nham: 0.2, ...Z, dy2: 6, lech: 10, khoc: 1}, // như liet, nước mắt chảy từ hai mắt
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

// Mắt ngấn nước: con ngươi to, hai đốm sáng, vũng nước đầy mí dưới sóng sánh. Vẽ trong hệ tọa độ một mắt
export const MatLong: React.FC<{k: number; frame: number; dx: number; dy: number}> = ({k, frame, dx, dy}) => {
  if (k <= 0.02) return null;
  const r = Math.sin(frame / 4) * 0.9;
  return (
    <g opacity={k}>
      <ellipse cx={0} cy={1} rx={17} ry={20} fill="#fff" stroke={VIEN} strokeWidth={3} />
      <ellipse cx={dx} cy={dy + 1} rx={12.5} ry={15.5} fill={VIEN} />
      <circle cx={dx - 4} cy={dy - 5} r={5 + r * 0.4} fill="#fff" />
      <circle cx={dx + 5} cy={dy + 4} r={2.8 - r * 0.4} fill="#fff" />
      <path d={`M -16 ${8 + r * 0.6} Q -7 ${11 - r} 0 ${9 + r} T 16 ${8 - r * 0.6} Q 13 22 0 22 Q -13 22 -16 ${8 + r * 0.6} Z`} fill="#a8dcf7" opacity={0.85} />
      <path d="M -16 9 Q -13 23 0 23 Q 13 23 16 9" fill="none" stroke={VIEN} strokeWidth={3} strokeLinecap="round" />
      <ellipse cx={-6} cy={16} rx={4} ry={1.8} fill="#fff" />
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

// Mặt tái vì sợ: bóng xám từ trán xuống, vạch dọc dài hai bên thái dương. Vẽ trong clip mặt, trước mắt mũi.
export const MatTai: React.FC<{k: number; fx: number}> = ({k, fx}) => (k > 0.02 ? (
  <g opacity={k}>
    {[[-30, 0.16], [-4, 0.16], [20, 0.14]].map(([y, o]) => <rect key={y} x={-120} y={-120} width={240} height={120 + y} fill="#51607c" opacity={o} />)}
    {[[-86, 46], [-74, 30], [-63, 12], [-17, -14], [-6, -4], [6, -10], [17, -18], [63, 14], [74, 34], [86, 44]].map(([x, y]) => <path key={x} d={`M ${x + fx} -80 V ${y}`} stroke="#2b3350" strokeWidth={3.4} strokeLinecap="round" opacity={0.6} />)}
  </g>
) : null);
// Mồ hôi lạnh: ba giọt to ở thái dương và má, trượt chậm
export const MoHoiLanh: React.FC<{k: number; fx: number; frame: number}> = ({k, fx, frame}) => (k > 0.02 ? (
  <g opacity={k}>
    {[[-80, 0, 1], [81, -16, 1.15], [70, 46, 0.75]].map(([x, y, s], i) => { const t = ((frame + i * 19) % 56) / 56; return <path key={i} transform={`translate(${x + fx} ${y + 20 * t}) scale(${s})`} opacity={Math.min(1, 4 * t, 5 * (1 - t))} d="M 0 -15 Q 10 1 6 8 Q 0 14 -6 8 Q -10 1 0 -15 Z" fill="#a9dbf6" stroke={VIEN} strokeWidth={3} />; })}
  </g>
) : null);

// Miệng: giữ nguyên hai kiểu cũ (elip khi há, nét cong khi ngậm); thêm miệng nhếch, môi run, nghiến răng, cười rộng
export const Mieng: React.FC<{fx: number; w: number; c: number; mo: number; lech: number; rang: number; run: number; frame: number; meo?: number; ha?: number; cuoi?: number}> = ({fx, w, c, mo, lech, rang, run, frame, meo = 0, ha = 0, cuoi = 0}) => {
  if (ha > 0.5) {
    const a = w * 0.42, b = w * 0.56, y2 = 40 + 40 * ha + Math.sin(frame * 1.7) * 1.2;
    return (
      <g>
        <path d={`M ${fx - a} 42 Q ${fx} 34 ${fx + a} 42 Q ${fx + b + 2} 60 ${fx + b} ${y2 - 4} Q ${fx} ${y2 + 6} ${fx - b} ${y2 - 4} Q ${fx - b - 2} 60 ${fx - a} 42 Z`} fill="#4a1417" stroke={VIEN} strokeWidth={5} strokeLinejoin="round" />
        <path d={`M ${fx - a + 3} 43 Q ${fx} 36 ${fx + a - 3} 43 L ${fx + a - 4} 51 Q ${fx} 46 ${fx - a + 4} 51 Z`} fill="#f6f2e8" />
        <ellipse cx={fx} cy={y2 - 5} rx={b * 0.6} ry={6} fill="#b5585a" />
      </g>
    );
  }
  if (meo > 0.5 && mo < 0.12) {
    const q = w / 8, r = Math.sin(frame * 1.6) * 1.6, cy = 56;
    return <path d={`M ${fx - w / 2} ${cy + 3} q ${q} ${-11 - r} ${q * 2} 0 t ${q * 2} 0 t ${q * 2} 0 t ${q * 2} 0`} fill="none" stroke={VIEN} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />;
  }
  if (cuoi > 0.3) {
    // lưỡi liềm: mép trên võng nhẹ, mép dưới sâu, răng là một dải trắng trơn; đang nói thì mép dưới nhấp nhô
    const hw = w / 2, up = 37, day = 50 + 18 * cuoi + 9 * mo;
    const liem = (d: number, dx: number) => `M ${fx - hw + dx} ${up + d} Q ${fx} ${up + 17 + d * 0.5} ${fx + hw - dx} ${up + d} C ${fx + hw - dx} ${up + 18} ${fx + hw * 0.5} ${day - d} ${fx} ${day - d} C ${fx - hw * 0.5} ${day - d} ${fx - hw + dx} ${up + 18} ${fx - hw + dx} ${up + d} Z`;
    return (
      <g>
        <path d={liem(0, 0)} fill={VIEN} stroke={VIEN} strokeWidth={7} strokeLinejoin="round" />
        <path d={liem(2, 7)} fill="#faf7ee" stroke="#faf7ee" strokeWidth={1.5} strokeLinejoin="round" />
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
  if (mo > 0.05 && lech > 8) return <ellipse cx={fx - w * 0.12} cy={55} rx={w * 0.45} ry={3 + 13 * mo} transform={`rotate(-20 ${fx - w * 0.12} 55)`} fill="#5d1c1f" stroke={VIEN} strokeWidth={4} />; // miệng méo khi nói (liet)
  if (mo > 0.05) return <ellipse cx={fx} cy={52 + c * 0.2} rx={w * 0.45} ry={3 + 14 * mo} fill="#5d1c1f" stroke={VIEN} strokeWidth={4} />;
  if (lech > 10.5) return <path d={`M ${fx - w * 0.56} 58 Q ${fx + w * 0.1} 68 ${fx + w * 0.62} 40`} fill="none" stroke={VIEN} strokeWidth={5} strokeLinecap="round" />; // lietCuoi
  if (lech > 8) return <path d={`M ${fx - w * 0.52} ${50 + lech * 1.5} Q ${fx - w * 0.34} 51 ${fx} 51 L ${fx + w * 0.46} 53`} fill="none" stroke={VIEN} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />; // liet: một bên mép xệ hẳn xuống
  const rr = run > 0 ? Math.sin(frame * 1.9) * 1.8 * run : 0;
  const xr = run > 0 ? Math.sin(frame * 2.3 + 1) * 0.8 * run : 0;
  return <path d={`M ${fx - w / 2} ${52 + lech * 0.3} Q ${fx + xr} ${52 + c * 1.6 + rr} ${fx + w / 2} ${52 - lech}`} fill="none" stroke={VIEN} strokeWidth={5} strokeLinecap="round" />;
};
