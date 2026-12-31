// 22 kiểu áo thêm cho đoàn nét phẳng (2026-12-11). Gọi từ ChiTietAo trong ao.tsx.
// Khác các kiểu cũ: vẽ bằng pixel thật, không qua scale(w k), nên hình tròn vẫn tròn và nét viền đều dù áo dài hay ngắn.
// Hệ tọa độ: gốc ở giữa vai (x = 0, y = 0 ngang vai), y dương xuống; đáy áo ngắn ở y = H, gấu áo dài ở y = E.
// Màu thân là ao.mau (đã tô sẵn); ao.phu là màu phụ (viền, nẹp, yếm, sọc, tạp dề); ao.caVat màu thứ ba nếu cần.
import React from 'react';
import type {VaiPhang} from './vai';
import type {HinhHoc} from './ao';
import {VIEN} from './toc';

type C = {hinh?: string; mau: string; phu: string; ca: string; da: string; s: number; h: number; H: number; E: number; w: number};

const net = (d: string, o: number = 0.5, w: number = 3, extra: React.SVGProps<SVGPathElement> = {}) =>
  <path d={d} fill="none" stroke={VIEN} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" opacity={o} {...extra} />;
const khoi = (d: string, fill: string, w: number = 4, extra: React.SVGProps<SVGPathElement> = {}) =>
  <path d={d} fill={fill} stroke={VIEN} strokeWidth={w} strokeLinejoin="round" {...extra} />;
const tron = (x: number, y: number, r: number, fill: string, w: number = 0, o: number = 1) =>
  <circle cx={x} cy={y} r={r} fill={fill} stroke={w ? VIEN : 'none'} strokeWidth={w} opacity={o} />;
const sao = (x: number, y: number, r: number, fill: string) => {
  const p = Array.from({length: 10}, (_, i) => {
    const a = (-90 + i * 36) * Math.PI / 180, rr = i % 2 ? r * 0.42 : r;
    return `${(x + rr * Math.cos(a)).toFixed(1)} ${(y + rr * Math.sin(a)).toFixed(1)}`;
  });
  return <path d={`M ${p.join(' L ')} Z`} fill={fill} />;
};
// x đi từ a tới b cách nhau d
const day = (a: number, b: number, d: number) => { const r: number[] = []; for (let x = a; x <= b + 0.01; x += d) r.push(x); return r; };

// hình in áo thun, gốc giữa ngực, vừa khung 80 × 80
const set = (x: number, y: number, k: number, f: string) => <path transform={`translate(${x} ${y}) scale(${k})`} d="M 6 -30 L -15 5 L -2 5 L -8 30 L 15 -8 L 2 -8 Z" fill={f} stroke={VIEN} strokeWidth={3.5 / k} strokeLinejoin="round" />;
const HINH_AO: Record<string, (c: C, k: number) => React.ReactNode> = {
  baSet: (c, k) => <>{set(-27 * k, 5 * k, 0.72 * k, c.ca)}{set(0, -2 * k, 0.95 * k, c.ca)}{set(27 * k, 5 * k, 0.72 * k, c.ca)}</>,
  setLon: (c, k) => set(0, 6 * k, 1.5 * k, c.ca),
  keNgang: (c) => <>{[-34, -8, 18, 44, 70].map((y) => <rect key={y} x={-120} y={y} width={240} height={13} fill={c.ca} />)}</>,
  pinCan: (c, k) => <g transform={`scale(${k})`}><rect x={-32} y={-17} width={58} height={34} rx={6} fill="#f7f3e8" stroke={VIEN} strokeWidth={4} /><rect x={27} y={-8} width={8} height={16} rx={2} fill={VIEN} /><rect x={-26} y={-11} width={11} height={22} rx={2} fill={c.ca} /></g>,
};

const CHI: Record<string, (c: C) => React.ReactNode> = {
  // áo thun in hình: ao.hinh chọn hình, ao.caVat màu hình, ao.phu màu cổ áo
  thunIn: (c) => (
    <g>
      <g transform={`translate(0 ${c.H * 0.54})`}>{c.hinh ? HINH_AO[c.hinh](c, 1) : null}</g>
      {khoi('M -26 -6 Q 0 30 26 -6 L 18 -6 Q 0 18 -18 -6 Z', c.phu, 3.5)}
      <path d="M -18 -6 Q 0 18 18 -6 Z" fill={c.da} />
    </g>
  ),
  // áo khoác mở, lộ áo thun in hình bên trong: ao.phu là màu áo thun
  khoacMoAo: (c) => (
    <g>
      <path d={`M -30 -14 L 30 -14 L 27 ${c.H + 16} L -27 ${c.H + 16} Z`} fill={c.phu} />
      <clipPath id={`ao-mo-${c.hinh}`}><path d={`M -30 -14 L 30 -14 L 27 ${c.H + 16} L -27 ${c.H + 16} Z`} /></clipPath>
      <g clipPath={`url(#ao-mo-${c.hinh})`}><g transform={`translate(0 ${c.H * 0.54})`}>{c.hinh ? HINH_AO[c.hinh](c, 0.74) : null}</g></g>
      <path d="M -17 -6 Q 0 16 17 -6 Z" fill={c.da} />{net('M -17 -6 Q 0 16 17 -6', 0.9, 4)}
      {net(`M -30 -14 L -27 ${c.H + 16} M 30 -14 L 27 ${c.H + 16}`, 1, 4.5)}
      {khoi('M -20 -8 L -30 26 L -44 4 Z', c.mau, 3.5)}{khoi('M 20 -8 L 30 26 L 44 4 Z', c.mau, 3.5)}
    </g>
  ),
  // áo nâu sồng: vải dày, cổ tròn, vá hai miếng, đường chỉ thô
  aoNauSong: (c) => (
    <g>
      {khoi('M -22 -2 Q 0 26 22 -2', c.da, 4)}
      {net(`M 0 20 L 0 ${c.H}`, 0.4)}
      {[[-34, 58, 26, 26], [20, 92, 30, 22]].map(([x, y, w, h], i) => (
        <g key={i}>
          <rect x={x} y={y} width={w} height={h} fill="#000" opacity={0.12} />
          <rect x={x} y={y} width={w} height={h} fill="none" stroke={VIEN} strokeWidth={3} strokeDasharray="6 5" opacity={0.6} />
        </g>
      ))}
      {net(`M ${-c.h + 6} ${c.H - 8} L ${c.h - 6} ${c.H - 8}`, 0.45, 3, {strokeDasharray: '8 6'})}
      {[36, 62].map((y) => tron(0, y, 3.4, VIEN, 0, 0.6))}
    </g>
  ),
  // áo tứ thân: dài, hai vạt trước buộc, yếm ở giữa, thắt lưng bao
  aoTuThan: (c) => (
    <g>
      {khoi(`M -26 4 L 26 4 L 38 ${c.H - 12} L -38 ${c.H - 12} Z`, c.phu, 4)}
      {net(`M -26 4 L -40 ${c.E} M 26 4 L 40 ${c.E}`, 0.7, 4)}
      {net(`M -16 0 Q 0 14 16 0`, 0.8, 4)}
      {khoi(`M ${-c.h} ${c.H - 20} L ${c.h} ${c.H - 20} L ${c.h} ${c.H - 2} L ${-c.h} ${c.H - 2} Z`, c.ca, 4)}
      {khoi(`M 10 ${c.H - 10} Q 28 ${c.H + 6} 22 ${c.H + 40} L 34 ${c.H + 38} Q 38 ${c.H + 8} 24 ${c.H - 12} Z`, c.ca, 3.5)}
      {net(`M ${-c.h * 1.05} ${c.E - 14} Q 0 ${c.E - 4} ${c.h * 1.05} ${c.E - 14}`, 0.55, 4)}
    </g>
  ),
  // áo dài khăn đóng nam: cổ đứng, hàng cúc vàng chéo, viền gấu
  aoDaiNam: (c) => (
    <g>
      {khoi('M -16 -2 L -14 14 Q 0 20 14 14 L 16 -2 Z', c.phu, 3.5)}
      {net(`M 14 12 Q 40 22 52 ${c.H - 4}`, 0.6, 3)}
      {[[18, 18], [26, 30], [34, 44], [41, 62], [47, 82], [51, 104]].map(([x, y], i) => tron(x, y, 3.6, '#d9b43a', 1.5))}
      {net(`M 0 20 L 0 ${c.E}`, 0.35)}
      <rect x={-c.h * 1.2} y={c.E - 28} width={c.h * 2.4} height={11} fill={c.phu} opacity={0.9} />
      {net(`M ${-c.h * 1.2} ${c.E - 28} L ${c.h * 1.2} ${c.E - 28} M ${-c.h * 1.2} ${c.E - 17} L ${c.h * 1.2} ${c.E - 17}`, 0.6, 3)}
    </g>
  ),
  // áo khoác gió: cổ cao, khóa kéo, mảng ngực đổi màu, hai túi chéo
  aoKhoacGio: (c) => (
    <g>
      <path d={`M ${-c.s} 14 L ${c.s} 14 L ${c.s + 8} 56 L ${-c.s - 8} 56 Z`} fill={c.phu} />
      {net(`M ${-c.s} 14 L ${c.s} 14 M ${-c.s - 8} 56 L ${c.s + 8} 56`, 0.45)}
      {net(`M 0 8 L 0 ${c.H}`, 0.75, 3.5)}
      <rect x={-3} y={ 8} width={6} height={12} rx={2} fill="#cfcfd2" stroke={VIEN} strokeWidth={2.5} />
      {khoi('M -22 -2 L -20 14 L 0 20 L -2 0 Z', c.mau, 3.5)}
      {khoi('M 22 -2 L 20 14 L 0 20 L 2 0 Z', c.mau, 3.5)}
      {net(`M -40 ${c.H - 38} L -26 ${c.H - 62}`, 0.65, 3.5)}
      {net(`M 40 ${c.H - 38} L 26 ${c.H - 62}`, 0.65, 3.5)}
      <rect x={-c.h} y={c.H - 14} width={c.h * 2} height={14} fill="#000" opacity={0.12} />
    </g>
  ),
  // áo len: cổ bo, sọc đan dọc, bo gấu
  aoLen: (c) => (
    <g>
      {day(-c.h + 6, c.h - 6, 11).map((x) => <path key={x} d={`M ${x} 22 L ${x} ${c.H - 16}`} stroke={VIEN} strokeWidth={2.5} opacity={0.14} />)}
      <path d={`M -14 30 Q -6 52 -14 74 Q -22 96 -14 ${c.H - 18} M 14 30 Q 22 52 14 74 Q 6 96 14 ${c.H - 18}`} fill="none" stroke={VIEN} strokeWidth={3} opacity={0.3} />
      <rect x={-c.h} y={c.H - 16} width={c.h * 2} height={16} fill={c.phu} opacity={0.35} />
      {day(-c.h + 4, c.h - 4, 8).map((x) => <path key={x} d={`M ${x} ${c.H - 16} L ${x} ${c.H}`} stroke={VIEN} strokeWidth={2} opacity={0.3} />)}
      {khoi('M -26 -4 Q 0 36 26 -4 L 26 6 Q 0 44 -26 6 Z', c.mau, 4)}
      <path d="M -22 4 Q 0 34 22 4" fill={c.da} />
      {net('M -22 4 Q 0 34 22 4', 0.9, 4)}
    </g>
  ),
  // áo phao: các khoanh phồng ngang, cổ cao, khóa giữa
  aoPhao: (c) => (
    <g>
      {[34, 64, 94].filter((y) => y < c.H - 6).map((y) => net(`M ${-c.h - 4} ${y} Q 0 ${y + 10} ${c.h + 4} ${y}`, 0.6, 4))}
      <rect x={-c.s + 8} y={20} width={c.s * 2 - 16} height={9} fill="#fff" opacity={0.1} />
      {net(`M 0 10 L 0 ${c.H}`, 0.65, 3.5)}
      {khoi('M -24 -4 L -24 18 Q 0 26 24 18 L 24 -4 Z', c.mau, 4)}
      {net('M -24 8 Q 0 16 24 8', 0.35)}
      <rect x={-3} y={14} width={6} height={12} rx={2} fill="#cfcfd2" stroke={VIEN} strokeWidth={2.5} />
    </g>
  ),
  // áo blouse trắng bác sĩ: ve áo, áo trong, túi ngực cài bút, ống nghe
  aoBlouse: (c) => (
    <g>
      <path d="M -20 0 L 0 74 L 20 0 Z" fill={c.phu} stroke={VIEN} strokeWidth={4} strokeLinejoin="round" />
      {khoi('M -20 -2 L -42 40 L -6 76 L -10 40 Z', c.mau, 4)}
      {khoi('M 20 -2 L 42 40 L 6 76 L 10 40 Z', c.mau, 4)}
      {net(`M 0 76 L 0 ${c.H}`, 0.5)}
      {[96, 112].filter((y) => y < c.H - 2).map((y) => tron(0, y, 3.4, VIEN, 0, 0.55))}
      <rect x={-48} y={58} width={26} height={28} rx={3} fill="none" stroke={VIEN} strokeWidth={3} opacity={0.6} />
      <path d="M -40 52 L -40 66" stroke="#2f5f9e" strokeWidth={4} strokeLinecap="round" />
      <rect x={20} y={54} width={22} height={13} rx={2} fill="#dfe9f2" stroke={VIEN} strokeWidth={2.5} />
      {net(`M ${-c.h + 2} ${c.H - 38} L ${-c.h + 24} ${c.H - 38} M ${c.h - 2} ${c.H - 38} L ${c.h - 24} ${c.H - 38}`, 0.55, 3.5)}
      <path d="M -22 -2 Q -34 36 -14 68 Q 0 84 14 68 Q 32 40 22 -2" fill="none" stroke="#3b3b44" strokeWidth={5} strokeLinecap="round" />
      {tron(-14, 70, 9, '#9aa3ad', 3)}
    </g>
  ),
  // áo bệnh nhân: sọc dọc, cổ chữ V, dây buộc bên hông
  aoBenhNhan: (c) => (
    <g>
      {day(-c.h + 4, c.h - 4, 14).map((x) => <path key={x} d={`M ${x} 0 L ${x} ${c.H}`} stroke={c.phu} strokeWidth={5} opacity={0.75} />)}
      {khoi('M -22 -4 L 0 40 L 22 -4 Z', c.da, 4)}
      {net(`M 0 40 L 0 ${c.H}`, 0.35)}
      {net(`M ${c.h - 4} 66 L ${c.h + 6} 86 M ${c.h - 4} 80 L ${c.h + 4} 100`, 0.75, 3.5)}
      {tron(0, 70, 3.2, VIEN, 0, 0.5)}
    </g>
  ),
  // áo bộ đội: cổ có phù hiệu đỏ sao vàng, hai túi nắp, cầu vai
  aoBoDoi: (c) => (
    <g>
      {[-1, 1].map((b) => (
        <g key={b}>
          {khoi(`M ${b * 18} -2 L ${b * 2} 32 L ${b * 30} 24 Z`, '#d8d3bf', 4)}
          <path d={`M ${b * 14} 6 L ${b * 6} 22 L ${b * 24} 18 Z`} fill="#c93a32" />
          {sao(b * 15, 15, 5.5, '#f1d34d')}
          <rect x={b * 40 - 13} y={2} width={26} height={9} rx={2} fill="#3f4a2e" stroke={VIEN} strokeWidth={3} />
          <rect x={b * 28 - 14} y={44} width={28} height={26} rx={3} fill="#000" opacity={0.1} />
          <path d={`M ${b * 28 - 14} 44 L ${b * 28 + 14} 44 L ${b * 28 + 14} 58 L ${b * 28} 63 L ${b * 28 - 14} 58 Z`} fill={c.mau} stroke={VIEN} strokeWidth={3} strokeLinejoin="round" />
          {tron(b * 28, 56, 2.5, VIEN, 0, 0.6)}
        </g>
      ))}
      {net(`M 0 34 L 0 ${c.H}`, 0.5)}
      {[84, 104].filter((y) => y < c.H - 4).map((y) => tron(0, y, 3.2, '#d9b43a', 1.5))}
      <rect x={-c.h} y={c.H - 16} width={c.h * 2} height={12} fill="#2e3622" stroke={VIEN} strokeWidth={4} />
      {sao(0, c.H - 10, 7, '#f1d34d')}
    </g>
  ),
  // áo học sinh: sơ mi trắng, khăn quàng đỏ thắt nút
  aoHocSinh: (c) => (
    <g>
      {net(`M 0 28 L 0 ${c.H}`, 0.35)}
      {[48, 70, 92].filter((y) => y < c.H - 4).map((y) => tron(0, y, 3, VIEN, 0, 0.55))}
      <rect x={20} y={46} width={22} height={24} rx={3} fill="none" stroke={VIEN} strokeWidth={3} opacity={0.5} />
      {[-1, 1].map((b) => khoi(`M ${b * 18} -2 L ${b * 1} 26 L ${b * 32} 24 Z`, c.mau, 4))}
      {khoi('M -30 6 L 30 6 L 3 66 L -3 66 Z', c.phu, 4)}
      {khoi('M -12 -2 L 12 -2 L 12 12 L -12 12 Z', c.phu, 3.5)}
      {net('M -4 66 L 0 74 L 4 66', 0.6, 3)}
    </g>
  ),
  // váy liền: cổ tròn, đường ráp eo, nếp xếp ly
  vayLien: (c) => (
    <g>
      {khoi('M -18 -2 Q 0 18 18 -2', c.da, 3.5)}
      {net(`M ${-c.h} ${c.H - 30} L ${c.h} ${c.H - 30}`, 0.55, 3.5)}
      <rect x={-c.h} y={c.H - 38} width={c.h * 2} height={10} fill={c.phu} opacity={0.9} />
      {net(`M ${-c.h} ${c.H - 38} L ${c.h} ${c.H - 38} M ${-c.h} ${c.H - 28} L ${c.h} ${c.H - 28}`, 0.5, 3)}
      {net(`M -24 36 Q -14 56 -20 ${c.H - 40} M 24 36 Q 14 56 20 ${c.H - 40}`, 0.3)}
      {[-0.7, -0.35, 0, 0.35, 0.7].map((t, i) => net(`M ${t * c.h * 0.9} ${c.H - 28} Q ${t * c.h * 1.2} ${(c.H + c.E) / 2} ${t * c.h * 1.5} ${c.E - 4}`, 0.22, 3, {key: i}))}
    </g>
  ),
  // áo cưới trắng: cổ trái tim, ren ở ngực, nơ eo, gấu ren
  aoCuoiTrang: (c) => (
    <g>
      {khoi('M -30 -4 Q -30 20 -14 20 Q 0 30 0 14 Q 0 30 14 20 Q 30 20 30 -4 Z', c.da, 3.5)}
      {day(-24, 24, 12).map((x, i) => <path key={i} d={`M ${x - 6} 34 Q ${x} 42 ${x + 6} 34`} fill="none" stroke={VIEN} strokeWidth={2.5} opacity={0.4} />)}
      {day(-24, 24, 12).map((x, i) => <path key={`b${i}`} d={`M ${x - 6} 52 Q ${x} 60 ${x + 6} 52`} fill="none" stroke={VIEN} strokeWidth={2.5} opacity={0.3} />)}
      <rect x={-c.h} y={c.H - 34} width={c.h * 2} height={12} fill={c.phu} opacity={0.95} />
      {net(`M ${-c.h} ${c.H - 34} L ${c.h} ${c.H - 34} M ${-c.h} ${c.H - 22} L ${c.h} ${c.H - 22}`, 0.5, 3)}
      {khoi(`M 0 ${c.H - 28} Q -26 ${c.H - 46} -30 ${c.H - 24} Q -20 ${c.H - 16} 0 ${c.H - 28} Q 20 ${c.H - 16} 30 ${c.H - 24} Q 26 ${c.H - 46} 0 ${c.H - 28} Z`, c.phu, 3)}
      {[-0.55, -0.2, 0.2, 0.55].map((t, i) => net(`M ${t * c.h * 0.8} ${c.H - 20} Q ${t * c.h * 1.4} ${(c.H + c.E) / 2} ${t * c.h * 2.1} ${c.E - 6}`, 0.2, 3.5, {key: i}))}
      {day(-c.h * 1.6, c.h * 1.6, 18).map((x, i) => <path key={`h${i}`} d={`M ${x - 9} ${c.E - 14} Q ${x} ${c.E - 4} ${x + 9} ${c.E - 14}`} fill="none" stroke={VIEN} strokeWidth={2.5} opacity={0.4} />)}
    </g>
  ),
  // áo dài cưới đỏ: viền vàng cổ, nẹp chéo, ba huy hiệu song hỷ ở vạt, gấu vàng
  aoDaiCuoiDo: (c) => (
    <g>
      {net('M -16 0 Q 0 12 16 0', 0.9, 4)}
      <path d="M -17 0 Q 0 14 17 0" fill="none" stroke={c.phu} strokeWidth={5} />
      <path d={`M 14 10 Q 40 22 54 ${c.H - 4}`} fill="none" stroke={c.phu} strokeWidth={5} />
      {net(`M 0 14 L 0 ${c.E}`, 0.4)}
      <path d={`M 0 16 L 0 ${c.E}`} stroke={c.phu} strokeWidth={4} opacity={0.85} />
      {[[-34, 0.46], [30, 0.62], [-26, 0.82]].map(([x, t], i) => {
        const y = c.H + (c.E - c.H) * (t as number) - 8;
        return (
          <g key={i}>
            {tron(x as number, y, 15, c.phu, 3)}
            <circle cx={x} cy={y} r={8} fill="none" stroke={VIEN} strokeWidth={2.5} opacity={0.6} />
            {tron(x as number, y, 3, VIEN, 0, 0.6)}
          </g>
        );
      })}
      <rect x={-c.h * 1.3} y={c.E - 24} width={c.h * 2.6} height={12} fill={c.phu} />
      {net(`M ${-c.h * 1.3} ${c.E - 24} L ${c.h * 1.3} ${c.E - 24} M ${-c.h * 1.3} ${c.E - 12} L ${c.h * 1.3} ${c.E - 12}`, 0.6, 3)}
    </g>
  ),
  // áo tang sô gai: vải thô, cổ xẻ lởm chởm, thắt dây thừng, đường chỉ thô
  aoTang: (c) => (
    <g>
      {day(-c.h * 1.1, c.h * 1.1, 14).flatMap((x, i) => [30, 70, 110, 150].filter((y) => y < c.E - 16).map((y, j) => (
        <path key={`${i}-${j}`} d={`M ${x + (j % 2) * 7} ${y} l 6 3`} stroke={VIEN} strokeWidth={2.5} opacity={0.2} />
      )))}
      {khoi('M -20 -4 L -6 26 L 0 18 L 6 26 L 20 -4 Z', c.da, 3.5)}
      {net(`M 0 26 L 0 ${c.H - 24}`, 0.45, 3, {strokeDasharray: '9 6'})}
      {khoi(`M ${-c.h - 2} ${c.H - 24} Q 0 ${c.H - 10} ${c.h + 2} ${c.H - 24} L ${c.h + 2} ${c.H - 12} Q 0 ${c.H + 2} ${-c.h - 2} ${c.H - 12} Z`, '#b79a6a', 4)}
      {net(`M ${-c.h} ${c.H - 20} L ${-c.h + 14} ${c.H - 8} M ${-c.h + 30} ${c.H - 18} L ${-c.h + 40} ${c.H - 6} M ${c.h - 30} ${c.H - 18} L ${c.h - 18} ${c.H - 6}`, 0.5, 3)}
      {net(`M 16 ${c.H - 12} L 22 ${c.H + 30} M 24 ${c.H - 10} L 34 ${c.H + 26}`, 0.7, 4)}
    </g>
  ),
  // áo mưa nilon: mũ trùm xếp ở cổ, hàng khuy bấm, vệt bóng
  aoMua: (c) => (
    <g>
      <path d={`M -34 -4 Q -44 30 -22 40 L 22 40 Q 44 30 34 -4 Z`} fill="#fff" opacity={0.12} />
      {net('M -34 0 Q -44 30 -22 40 L 22 40 Q 44 30 34 0', 0.55, 3.5)}
      {khoi('M -18 -4 Q 0 24 18 -4 Z', c.da, 3.5)}
      {net(`M 0 40 L 0 ${c.H}`, 0.5)}
      {[56, 74, 92].filter((y) => y < c.H - 4).map((y) => tron(0, y, 3.8, '#e8e8ea', 2))}
      <path d={`M -${c.h * 0.7} 48 L -${c.h * 0.3} 48 L -${c.h * 0.95} ${c.H - 6} L -${c.h * 1.2} ${c.H - 6} Z`} fill="#fff" opacity={0.14} />
      {net(`M ${-c.h} ${c.H - 28} L ${-c.h + 14} ${c.H - 30} M ${c.h} ${c.H - 28} L ${c.h - 14} ${c.H - 30}`, 0.5, 3)}
      {net('M -26 40 Q -22 52 -26 62 M 26 40 Q 22 52 26 62', 0.25, 3)}
    </g>
  ),
  // áo hoodie: mũ trùm gập ở cổ, dây rút, túi kangaroo
  aoHoodie: (c) => (
    <g>
      {khoi('M -42 -6 Q -50 30 -22 42 Q 0 48 22 42 Q 50 30 42 -6 Z', c.mau, 4)}
      <path d="M -26 -4 Q 0 34 26 -4 Z" fill={c.da} />
      {net('M -26 -4 Q 0 34 26 -4', 0.9, 4)}
      {net('M -42 -6 Q -50 30 -22 42 Q 0 48 22 42 Q 50 30 42 -6', 0.2, 3)}
      {net('M -10 28 L -12 62 M 10 28 L 12 66', 0.8, 3.5)}
      {tron(-12, 64, 3.4, c.phu, 1.5)}{tron(12, 68, 3.4, c.phu, 1.5)}
      {khoi(`M ${-c.h + 10} ${c.H - 52} L ${c.h - 10} ${c.H - 52} L ${c.h - 2} ${c.H - 12} L ${-c.h + 2} ${c.H - 12} Z`, c.mau, 3.5)}
      <path d={`M ${-c.h + 10} ${c.H - 52} L ${c.h - 10} ${c.H - 52} L ${c.h - 2} ${c.H - 12} L ${-c.h + 2} ${c.H - 12} Z`} fill="#000" opacity={0.08} />
      {net(`M ${-c.h + 16} ${c.H - 36} L ${-c.h + 4} ${c.H - 12} M ${c.h - 16} ${c.H - 36} L ${c.h - 4} ${c.H - 12}`, 0.35)}
      <rect x={-c.h} y={c.H - 12} width={c.h * 2} height={12} fill="#000" opacity={0.12} />
    </g>
  ),
  // áo ba lỗ (thun hai dây): vai, cổ trần
  aoThunBaLo: (c) => (
    <g>
      <path d={`M ${-c.s - 6} -24 L -44 -24 L -44 8 Q -50 34 ${-c.s - 6} 38 Z`} fill={c.da} />
      <path d={`M ${c.s + 6} -24 L 44 -24 L 44 8 Q 50 34 ${c.s + 6} 38 Z`} fill={c.da} />
      <path d="M -34 -24 L -34 8 Q -32 46 0 48 Q 32 46 34 8 L 34 -24 Z" fill={c.da} />
      {net(`M -44 -2 L -44 8 Q -50 34 ${-c.s - 6} 38`, 0.9, 4)}
      {net(`M 44 -2 L 44 8 Q 50 34 ${c.s + 6} 38`, 0.9, 4)}
      {net('M -34 4 Q -32 46 0 48 Q 32 46 34 4', 0.9, 4)}
      {net(`M 0 56 L 0 ${c.H}`, 0.25)}
      {net(`M ${-c.h} ${c.H - 6} L ${c.h} ${c.H - 6}`, 0.35, 3)}
    </g>
  ),
  // áo ngủ pijama: sọc nhạt, viền nẹp trắng, túi ngực
  aoNgu: (c) => (
    <g>
      {day(-c.h + 6, c.h - 6, 18).map((x) => <path key={x} d={`M ${x} 4 L ${x} ${c.H}`} stroke={c.phu} strokeWidth={4} opacity={0.5} />)}
      {khoi('M -18 -2 L 0 30 L 18 -2 Z', c.da, 3.5)}
      {[-1, 1].map((b) => khoi(`M ${b * 18} -2 L ${b * 2} 30 L ${b * 28} 22 Z`, c.mau, 3.5))}
      <path d="M 0 30 L 0 122" stroke={c.phu} strokeWidth={5} />
      {net(`M 0 30 L 0 ${c.H}`, 0.45, 3)}
      {[50, 72, 94].filter((y) => y < c.H - 4).map((y) => tron(0, y, 3.4, '#fff', 2))}
      <rect x={-46} y={50} width={24} height={24} rx={3} fill={c.mau} stroke={c.phu} strokeWidth={3.5} />
      {tron(-34, 58, 3, c.phu, 0)}
    </g>
  ),
  // đạo bào thầy pháp: dài, hai vạt chéo vàng, bát quái giữa ngực, gấu viền vàng
  daoBao: (c) => (
    <g>
      {net('M -18 -2 Q 0 12 18 -2', 0.9, 4)}
      <path d={`M -22 0 L 40 ${c.H - 20}`} stroke={c.phu} strokeWidth={7} />
      <path d={`M 22 0 L -40 ${c.H - 20}`} stroke={c.phu} strokeWidth={7} />
      {net(`M -22 0 L 40 ${c.H - 20} M 22 0 L -40 ${c.H - 20}`, 0.45, 2.5)}
      {tron(0, 64, 20, '#efe8d2', 4)}
      <path d="M 0 44 A 10 10 0 0 1 0 64 A 10 10 0 0 0 0 84 A 20 20 0 0 1 0 44 Z" fill="#1b1b22" />
      {tron(0, 54, 3, '#efe8d2', 0)}{tron(0, 74, 3, VIEN, 0)}
      {Array.from({length: 8}, (_, i) => {
        const a = i * 45 * Math.PI / 180;
        return <path key={i} d={`M ${(Math.cos(a) * 26).toFixed(1)} ${(64 + Math.sin(a) * 26).toFixed(1)} L ${(Math.cos(a) * 31).toFixed(1)} ${(64 + Math.sin(a) * 31).toFixed(1)}`} stroke={c.phu} strokeWidth={3.5} strokeLinecap="round" />;
      })}
      <rect x={-c.h} y={c.H - 14} width={c.h * 2} height={12} fill={c.ca} stroke={VIEN} strokeWidth={3.5} />
      <rect x={-c.h * 1.4} y={c.E - 26} width={c.h * 2.8} height={12} fill={c.phu} />
      {net(`M ${-c.h * 1.4} ${c.E - 26} L ${c.h * 1.4} ${c.E - 26} M ${-c.h * 1.4} ${c.E - 14} L ${c.h * 1.4} ${c.E - 14}`, 0.6, 3)}
    </g>
  ),
  // áo khoác da: ve lớn, khóa kéo chéo, cầu vai, vệt bóng
  aoDa: (c) => (
    <g>
      {khoi('M -22 -2 L -46 14 L -34 54 L -6 22 Z', c.mau, 4)}
      {khoi('M 22 -2 L 46 14 L 34 54 L 6 22 Z', c.mau, 4)}
      <path d="M -22 -2 L -46 14 L -34 54 L -6 22 Z" fill="#fff" opacity={0.08} />
      {net(`M -6 22 L 14 ${c.H}`, 0.8, 4)}
      {Array.from({length: 7}, (_, i) => { const t = (i + 1) / 8, x = -6 + 20 * t, y = 22 + (c.H - 22) * t; return <path key={i} d={`M ${x - 3} ${y + 2} l 6 -3`} stroke="#cfcfd2" strokeWidth={2.5} />; })}
      {net(`M ${-c.s + 4} 14 L ${-c.s + 4} 40 M ${c.s - 4} 14 L ${c.s - 4} 40`, 0.3, 3)}
      {net(`M -${c.h - 6} ${c.H - 40} L -${c.h - 26} ${c.H - 40} M ${c.h - 6} ${c.H - 40} L ${c.h - 26} ${c.H - 40}`, 0.6, 4)}
      <path d={`M ${-c.s + 10} 6 L ${-c.s + 30} 6 L ${-c.s + 14} ${c.H - 14} L ${-c.s + 4} ${c.H - 14} Z`} fill="#fff" opacity={0.07} />
      <rect x={-c.h} y={c.H - 12} width={c.h * 2} height={12} fill="#000" opacity={0.14} />
    </g>
  ),
  // tạp dề: yếm tạp dề phủ ngực xuống đáy, dây vai, túi, nơ eo; áo trong là ao.mau
  tapDe: (c) => (
    <g>
      {net('M -14 -4 L -26 18 M 14 -4 L 26 18', 0.8, 4)}
      {khoi(`M -26 18 L 26 18 L ${c.h - 6} 44 L ${c.h - 4} ${c.H} L ${-c.h + 4} ${c.H} L ${-c.h + 6} 44 Z`, c.phu, 4)}
      <rect x={-22} y={c.H - 54} width={44} height={30} rx={3} fill="none" stroke={VIEN} strokeWidth={3} opacity={0.5} />
      {net(`M -22 ${c.H - 46} L 22 ${c.H - 46}`, 0.35)}
      <ellipse cx={18} cy={46} rx={9} ry={6} fill="#000" opacity={0.1} />
    </g>
  ),
  // yếm đào: hình thoi hở vai, cổ yếm tròn sâu, viền hoa, dây cổ
  yemDao: (c) => (
    <g>
      <path d={`M ${-c.s - 6} -24 L -40 -24 L -40 10 Q -52 40 ${-c.s - 6} 52 Z`} fill={c.da} />
      <path d={`M ${c.s + 6} -24 L 40 -24 L 40 10 Q 52 40 ${c.s + 6} 52 Z`} fill={c.da} />
      <path d="M -26 -24 L -26 4 Q -24 32 0 32 Q 24 32 26 4 L 26 -24 Z" fill={c.da} />
      {net(`M -40 0 L -40 10 Q -52 40 ${-c.s - 6} 52`, 0.9, 4)}
      {net(`M 40 0 L 40 10 Q 52 40 ${c.s + 6} 52`, 0.9, 4)}
      {net('M -26 2 Q -24 32 0 32 Q 24 32 26 2', 0.9, 4)}
      <path d="M -22 4 Q -20 28 0 28 Q 20 28 22 4" fill="none" stroke={c.phu} strokeWidth={5} />
      <path d={`M -34 40 Q -36 ${c.H - 20} 0 ${c.H - 4} Q 36 ${c.H - 20} 34 40`} fill="none" stroke={c.phu} strokeWidth={4} opacity={0.9} />
      {tron(-12, 66, 5, c.phu, 0)}{tron(0, 58, 5, c.phu, 0)}{tron(12, 66, 5, c.phu, 0)}{tron(0, 74, 4, c.ca, 0)}
      {net('M -10 10 L -14 -12 M 10 10 L 14 -12', 0.7, 3.5)}
    </g>
  ),
};

export const AO_THEM = Object.keys(CHI);

export const chiTietAoMoi = (vai: VaiPhang, g: HinhHoc): React.ReactNode => {
  const ao = vai.ao, f = CHI[ao.kieu];
  if (!f) return null;
  const H = g.bY - g.sY, E = g.dai ? g.hem - g.sY : H;
  const c: C = {hinh: ao.hinh, mau: ao.mau, phu: ao.phu ?? '#e8e2d0', ca: ao.caVat ?? '#3a3028', da: vai.da, s: g.sw, h: g.hw, H, E, w: g.w};
  return <g transform={`translate(0 ${g.sY})`}>{f(c)}</g>;
};
