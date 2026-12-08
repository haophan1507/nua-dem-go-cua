// Nhân vật hình liền khối (edit-yeu-cau.md, Chuyển động): mỗi tư thế là một ảnh, chỉ thở, đung đưa nhẹ, chớp mắt,
// giật mình, ngả người khi đổi cảm xúc lớn. Mặt đổi bằng ảnh đã ghép sẵn (tu-the-<n>-<k>-<biểu cảm>.webp), hòa trong 12 khung.
// Đổi tư thế: dùng hai <NhanVat> với `hien` nối nhau (cắt thẳng ở câu có hành động), không hòa tan.
import React from 'react';
import {Img, interpolate, random, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {clamp, ease, giatMinh, theoMoc, type Moc} from './dong';

const SO_HAI = new Set(['lo', 'hoang', 'khoc', 'so']); // đổi sang các mặt này thì ngả người ra sau

export type NhanVatProps = {
  vai: string; // mã vai, ví dụ dv-co-gai-tre
  tt: string; // tư thế, ví dụ 1-1
  x: number | Moc; // chân giữa, trên sân khấu 1920×1080; Moc = đi từ chỗ này sang chỗ khác
  y: number;
  cao: number; // chiều cao ảnh trên khung (px)
  lat?: boolean; // lật ngang
  mat?: [number, string | null][]; // [khung hình, biểu cảm] (null = mặt gốc)
  chop?: boolean; // có ảnh mắt nhắm (-nham) để chớp
  giat?: number[];
  hien?: [number, number]; // chỉ hiện trong khoảng này (cắt thẳng)
  vao?: number; // khung hình bắt đầu đi vào (mờ dần + trượt)
  ra?: number; // khung hình bắt đầu đi ra
  huongVao?: 1 | -1; // vào từ phải (1) hay trái (-1)
  sang?: number; // độ sáng (đứng trong tối)
  bong?: boolean; // bóng đổ dưới chân, mặc định có
  ma?: number; // hồn ma (0..1): xám xanh, mờ, chân tan, viền sáng lạnh, chập chờn (edit-yeu-cau.md: hồn ma làm bằng code)
  seed?: string;
};

export const NhanVat: React.FC<NhanVatProps> = ({vai, tt, x, y, cao, lat, mat = [], chop, giat = [], hien, vao, ra, huongVao = 1, sang = 1, bong = true, ma = 0, seed}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (hien && (frame < hien[0] || frame >= hien[1])) return null;
  const sd = seed ?? `${vai}-${tt}`;
  const t = frame / fps;
  const anh = (bc: string | null) => staticFile(`kho/${vai}/tu-the-${tt}${bc ? '-' + bc : ''}.webp`);

  // mặt: mỗi lần đổi hòa trong 12 khung
  const lop: {bc: string | null; mo: number}[] = [{bc: null, mo: 1}];
  let nga = 0;
  for (const [f, bc] of mat) {
    const p = interpolate(frame, [f, f + 12], [0, 1], {...clamp, easing: ease});
    if (p <= 0) break;
    lop.push({bc, mo: p});
    if (bc && SO_HAI.has(bc)) nga = Math.max(nga, p); else nga *= 1 - p;
  }
  const hienTai = lop[lop.length - 1];
  // chỉ vẽ từ lớp mặt đã hiện hẳn gần nhất trở lên
  let goc = 0;
  lop.forEach((l, k) => { if (l.mo >= 1) goc = k; });
  const ve = lop.slice(goc);
  // chớp mắt cách 3–6 giây, mỗi lần 4 khung, chỉ khi đang ở mặt gốc
  let chopMat = false;
  if (chop && hienTai.bc === null && hienTai.mo >= 1) {
    let b = Math.round((1 + random(`${sd}-c0`) * 2) * fps);
    for (let k = 1; b <= frame; k++) { if (frame < b + 4) { chopMat = true; break; } b += Math.round((3 + random(`${sd}-c${k}`) * 3) * fps); }
  }

  const xx = typeof x === 'number' ? x : theoMoc(frame, x);
  const dangDi = typeof x !== 'number' && x.some(([f], k) => k > 0 && frame > x[k - 1][0] && frame < f && x[k - 1][1] !== x[k][1]);
  const nhun = dangDi ? -Math.abs(Math.sin(t * Math.PI * 2.2)) * 7 : 0;
  const tho = 1 + Math.sin(t * ((2 * Math.PI) / 3.4) + random(sd) * 6) * 0.007;
  const dua = Math.sin(t * 0.8 + random(`${sd}-d`) * 6) * 0.45;
  const g = giatMinh(frame, giat);
  const huong = lat ? 1 : -1; // hướng mặt: ảnh gốc phần lớn nhìn sang trái
  const vMo = vao === undefined ? 1 : interpolate(frame, [vao, vao + 14], [0, 1], {...clamp, easing: ease});
  const rMo = ra === undefined ? 1 : interpolate(frame, [ra, ra + 9], [1, 0], {...clamp, easing: ease});
  const truot = (1 - vMo) * 60 * huongVao + (1 - rMo) * 40 * huongVao;

  return (
    <div style={{position: 'absolute', left: xx - 18 * nga * huong + truot, top: y, opacity: vMo * rMo}}>
      {bong && !ma ? <div style={{position: 'absolute', left: 0, top: 0, width: cao * 0.42, height: cao * 0.05, translate: '-50% -50%', borderRadius: '50%', background: 'radial-gradient(closest-side, rgba(0,0,0,0.55), rgba(0,0,0,0))'}} /> : null}
      <div style={{position: 'absolute', left: 0, top: 0, translate: `-50% ${-100 + 0}%`, transformOrigin: '50% 100%',
        transform: `translateY(${nhun - 6 * Math.min(g, 0)}px) rotate(${dua - 3 * nga * huong}deg) scaleY(${tho - 0.02 * g})`, filter: ma > 0 ? 'grayscale(0.75) sepia(0.25) hue-rotate(175deg) brightness(1.35) drop-shadow(0 0 16px rgba(170,210,255,0.85))' : sang < 1 ? `brightness(${sang})` : undefined,
        opacity: ma > 0 ? ma * (0.42 + 0.08 * Math.sin(t * 2.3) + 0.05 * (random(`${sd}-ma-${Math.floor(frame / 3)}`) - 0.5)) : undefined,
        WebkitMaskImage: ma > 0 ? 'linear-gradient(to top, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 45%)' : undefined}}>
        <div style={{position: 'relative', transform: lat ? 'scaleX(-1)' : undefined}}>
          {ve.map((l, k) => <Img key={k} src={anh(l.bc)} style={k === 0 ? {display: 'block', height: cao} : {position: 'absolute', inset: 0, height: cao, opacity: l.mo}} />)}
          {chopMat ? <Img src={anh('nham')} style={{position: 'absolute', inset: 0, height: cao}} /> : null}
        </div>
      </div>
    </div>
  );
};
