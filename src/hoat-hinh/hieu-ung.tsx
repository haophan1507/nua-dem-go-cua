// Đạo cụ và hiệu ứng làm bằng code: quầng đèn, đồ vật, hơi thở lạnh, tro bay.
// Hồn ma, chữ tro, lửa trắng, tan thành hơi: thêm vào đây khi dựng tới các chương sau.
import React from 'react';
import {AbsoluteFill, Img, interpolate, random, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {clamp, ease} from './dong';

// Quầng sáng đèn dầu, chập chờn (đổi mỗi 2 khung cho đỡ rung bần bật)
export const Den: React.FC<{x: number; y: number; r: number; mau: string; muc?: number; seed?: string}> = ({x, y, r, mau, muc = 0.55, seed = 'den'}) => {
  const frame = useCurrentFrame();
  const o = muc + 0.12 * (random(`${seed}-${Math.floor(frame / 2)}`) - 0.5) + 0.05 * Math.sin(frame / 5);
  return <AbsoluteFill style={{background: `radial-gradient(circle ${r}px at ${x}px ${y}px, ${mau}, rgba(0,0,0,0) 70%)`, opacity: Math.max(0, o), mixBlendMode: 'screen'}} />;
};

// Đồ vật: ảnh nền trong suốt, đặt theo điểm giữa đáy. xoay quanh đáy (kiệu nghiêng, rung).
export const Vat: React.FC<{src: string; x: number; y: number; cao: number; lat?: boolean; xoay?: number; loc?: string; mo?: number; bong?: number; hien?: [number, number]}> =
  ({src, x, y, cao, lat, xoay = 0, loc, mo = 1, bong = 0, hien}) => {
    const frame = useCurrentFrame();
    if (hien && (frame < hien[0] || frame >= hien[1])) return null;
    return (
      <div style={{position: 'absolute', left: x, top: y, opacity: mo}}>
        {bong ? <div style={{position: 'absolute', width: bong, height: bong * 0.08, translate: '-50% -50%', borderRadius: '50%', background: 'radial-gradient(closest-side, rgba(0,0,0,0.6), rgba(0,0,0,0))'}} /> : null}
        <Img src={staticFile(src)} style={{position: 'absolute', height: cao, translate: '-50% -100%', transformOrigin: '50% 100%', rotate: `${xoay}deg`, scale: lat ? '-1 1' : undefined, filter: loc}} />
      </div>
    );
  };

// Rung đồ vật (kiệu tự rung): góc xoay, tắt dần sau `dai` khung
export const rungVat = (frame: number, tu: number, dai = 45, bien = 0.9) =>
  frame >= tu && frame < tu + dai ? Math.sin((frame - tu) * 2.3) * bien * interpolate(frame, [tu, tu + dai], [1, 0], clamp) : 0;

// Hơi thở lạnh: làn khói trắng mỏng bay ra từ miệng mỗi `chuKy` giây, bắt đầu từ khung `tu`
export const HoiTho: React.FC<{x: number; y: number; tu: number; huong?: 1 | -1; chuKy?: number}> = ({x, y, tu, huong = 1, chuKy = 3.4}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (frame < tu) return null;
  const T = Math.round(chuKy * fps), p = ((frame - tu) % T) / T;
  if (p > 0.55) return null;
  const q = p / 0.55;
  const o = interpolate(q, [0, 0.2, 1], [0, 0.45, 0], {...clamp, easing: ease});
  return (
    <div style={{position: 'absolute', left: x + huong * 70 * q, top: y - 25 * q, width: 70 + 90 * q, height: 40 + 50 * q, translate: '-50% -50%', borderRadius: '50%',
      background: 'radial-gradient(closest-side, rgba(235,240,255,0.9), rgba(235,240,255,0))', opacity: o, filter: 'blur(6px)'}} />
  );
};

// Tro, bụi bay chậm trong vùng sáng; mo: độ hiện (0..1) để hiện dần theo lời kể
export const Tro: React.FC<{so?: number; mo?: number; mau?: string; seed?: string; vung?: [number, number, number, number]}> = ({so = 40, mo = 1, mau = 'rgba(255,200,150,0.8)', seed = 'tro', vung = [0, 0, 1920, 1080]}) => {
  const frame = useCurrentFrame();
  if (mo <= 0) return null;
  const [x0, y0, x1, y1] = vung;
  return (
    <AbsoluteFill style={{opacity: mo}}>
      {Array.from({length: so}, (_, k) => {
        const r = (s: string) => random(`${seed}-${k}-${s}`);
        const v = 0.15 + r('v') * 0.35, h = y1 - y0;
        const y = y1 - (((frame * v + r('y') * h) % h));
        const x = x0 + r('x') * (x1 - x0) + Math.sin(frame / (40 + r('p') * 40) + r('q') * 6) * 25;
        const s = 2 + r('s') * 4;
        const o = Math.sin(((y1 - y) / h) * Math.PI) * (0.4 + r('o') * 0.6);
        return <div key={k} style={{position: 'absolute', left: x, top: y, width: s, height: s, borderRadius: '50%', background: mau, opacity: o, filter: 'blur(0.6px)'}} />;
      })}
    </AbsoluteFill>
  );
};

// Lửa (chậu than, lò đốt): mấy lưỡi lửa lắc lư, quầng sáng, tàn lửa bay lên. muc: 0..1 để lửa bùng hoặc tắt dần.
export const Lua: React.FC<{x: number; y: number; rong: number; muc?: number; mau?: 'cam' | 'xanh' | 'trang'; seed?: string}> = ({x, y, rong, muc = 1, mau = 'cam', seed = 'lua'}) => {
  const frame = useCurrentFrame();
  if (muc <= 0) return null;
  const m = {cam: ['255,240,180', '255,150,40', '200,50,10'], xanh: ['220,240,255', '90,160,255', '30,60,200'], trang: ['255,255,255', '230,240,255', '150,170,220']}[mau];
  const cao = rong * 1.3 * muc;
  return (
    <div style={{position: 'absolute', left: x, top: y}}>
      <div style={{position: 'absolute', width: rong * 4, height: rong * 4, translate: '-50% -60%', borderRadius: '50%', background: `radial-gradient(closest-side, rgba(${m[1]},0.45), rgba(${m[2]},0))`, mixBlendMode: 'screen', opacity: 0.7 + 0.2 * Math.sin(frame / 3) * random(`${seed}-g${Math.floor(frame / 3)}`)}} />
      {Array.from({length: 9}, (_, k) => {
        const r = (s: string) => random(`${seed}-${k}-${s}`);
        const u = k / 8 - 0.5; // -0.5..0.5 ngang qua bệ lửa
        const giua = 1 - Math.abs(u) * 1.3;
        const h = cao * (0.45 + 0.55 * Math.sin(frame / (3 + r('a') * 3) + r('b') * 6) ** 2) * giua;
        const w = rong * (0.16 + 0.1 * giua);
        const lac = Math.sin(frame / (4 + r('c') * 4) + r('d') * 6) * rong * 0.05;
        return <div key={k} style={{position: 'absolute', left: u * rong * 0.85 - w / 2 + lac, top: -h, width: w, height: h,
          clipPath: 'polygon(50% 0%, 78% 35%, 100% 75%, 85% 100%, 15% 100%, 0% 75%, 22% 35%)',
          background: `radial-gradient(ellipse 55% 75% at 50% 92%, rgba(${m[0]},0.95), rgba(${m[1]},0.85) 50%, rgba(${m[2]},0.2) 85%, rgba(${m[2]},0) 100%)`, filter: `blur(${Math.max(2, rong * 0.025)}px)`, mixBlendMode: 'screen'}} />;
      })}
      {/* chân lửa: quầng sáng nằm ngang che đáy phẳng của các lưỡi lửa */}
      <div style={{position: 'absolute', width: rong * 1.25, height: rong * 0.32, translate: '-50% -55%', borderRadius: '50%', filter: `blur(${Math.max(3, rong * 0.05)}px)`, mixBlendMode: 'screen',
        background: `radial-gradient(closest-side, rgba(${m[0]},0.9), rgba(${m[1]},0.6) 55%, rgba(${m[2]},0))`, opacity: Math.min(1, muc * 1.2)}} />
      {Array.from({length: 10}, (_, k) => {
        const r = (s: string) => random(`${seed}-t${k}-${s}`);
        const p = ((frame / 30) * (0.5 + r('v')) + r('p')) % 1;
        return <div key={`t${k}`} style={{position: 'absolute', left: (r('x') - 0.5) * rong + Math.sin(p * 9 + k) * 12, top: -p * cao * 2.2, width: 4, height: 4, borderRadius: '50%', background: `rgb(${m[1]})`, opacity: (1 - p) * muc}} />;
      })}
    </div>
  );
};
