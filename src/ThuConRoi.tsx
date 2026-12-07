// Cảnh trong kho của ld001 (lời kể câu 3–4, từ giây 11,67 của giong.wav), dựng bằng hình liền khối. Ảnh ở public/thu-hoat-hinh/ (không lên git).
// Mẫu cho chuẩn chuyển động trong references/edit-yeu-cau.md: thở, đung đưa nhẹ, chớp mắt, ngả người cùng đổi mặt.
import React from 'react';
import {AbsoluteFill, Easing, Img, Sequence, interpolate, random, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Audio} from '@remotion/media';
import {fontFamily} from './ui';

const f = (p: string) => staticFile(`thu-hoat-hinh/${p}`);
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const ease = Easing.bezier(0.45, 0, 0.25, 1);

const Bg: React.FC<{src: string}> = ({src}) => (
  <AbsoluteFill style={{overflow: 'hidden'}}>
    <Img src={f(`nen/${src}`)} style={{width: '100%', height: '100%', objectFit: 'cover', transform: 'scale(1.1)', transformOrigin: '0% 0%'}} />
  </AbsoluteFill>
);
const Grade: React.FC<{s?: number}> = ({s = 0.28}) => <AbsoluteFill style={{background: `rgba(18,26,58,${s})`, mixBlendMode: 'multiply'}} />;
const Lamp: React.FC<{seed: string; x: string; y: string; r: number; color: string; base?: number}> = ({seed, x, y, r, color, base = 0.55}) => {
  const frame = useCurrentFrame();
  const o = base + 0.12 * (random(`${seed}-${Math.floor(frame / 2)}`) - 0.5) + 0.05 * Math.sin(frame / 5);
  return <AbsoluteFill style={{background: `radial-gradient(circle ${r}px at ${x} ${y}, ${color}, rgba(0,0,0,0) 70%)`, opacity: o, mixBlendMode: 'screen'}} />;
};

// Hình liền khối: cả người là một ảnh, không cắt khớp. Chuyển động chỉ là thở, đung đưa nhẹ, giật mình;
// đổi tư thế bằng hòa tan ngắn ở nhịp truyện; chớp mắt bằng ảnh đã ghép sẵn vùng mắt.
const SHEET_K = 710 / 1236; // gai-1: hình cao 1236 px trong ảnh, đặt cao 710 px trên khung
const Still: React.FC<{src: string; w: number; h: number; flip?: boolean; opacity: number}> = ({src, w, h, flip, opacity}) => (
  <Img src={f(src)} style={{position: 'absolute', left: (-w * SHEET_K) / 2, top: -(h - 11) * SHEET_K, width: w * SHEET_K, height: h * SHEET_K, transform: flip ? 'scaleX(-1)' : undefined, opacity}} />
);

// Một khung liền trong kho, máy quay đứng yên. Kiệu có sẵn từ đầu nhưng chìm trong tối.
// Câu 1: cửa sập, cô giật mình nhẹ rồi đứng yên thở. Câu 2: đèn sáng dần làm lộ kiệu; kiệu rung thì cô ngả người ra sau, mặt chuyển dần sang sợ.
const TrongKho: React.FC<{dur: number; line2: number}> = ({dur, line2}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const hit = 40;
  const blinks = [22, 128, line2 + 70];
  const blink = blinks.some((b) => frame >= b && frame < b + 4);
  const reveal = interpolate(frame, [line2 - 6, line2 + 40], [0, 1], {...clamp, easing: Easing.inOut(Easing.quad)});
  const rattleAt = dur - 44;
  const scared = interpolate(frame, [rattleAt, rattleAt + 12], [0, 1], {...clamp, easing: ease});
  const rattle = frame > rattleAt ? Math.sin(frame * 2.3) * 0.9 * interpolate(frame, [rattleAt, rattleAt + 30], [1, 0.4], clamp) : 0;
  // giật mình: nhún xuống rồi nảy lên rất nhẹ, tắt dần
  const jolt = interpolate(frame, [hit, hit + 3, hit + 9, hit + 24], [0, 1, -0.35, 0], {...clamp, easing: ease});
  const back = scared;
  const breathe = 1 + Math.sin(t * ((2 * Math.PI) / 3.4)) * 0.007;
  const sway = Math.sin(t * 0.8) * 0.45;
  const shake = frame >= hit && frame < hit + 6 ? (random(`k-${frame}`) - 0.5) * 10 : 0;
  const dark = interpolate(frame, [hit, hit + 3, line2 - 6, line2 + 30], [0, 0.3, 0.3, 0.1], clamp);
  return (
    <AbsoluteFill style={{translate: `${shake}px 0`}}>
      <Bg src="nen-kho-dem.png" />
      <Lamp seed="kh" x="50%" y="22%" r={650 + 80 * reveal} color="rgba(255,165,65,0.85)" base={0.5 + 0.1 * reveal} />
      <AbsoluteFill style={{opacity: reveal}}><Lamp seed="kr" x="66%" y="70%" r={550} color="rgba(230,40,30,0.55)" base={0.35} /></AbsoluteFill>
      <div style={{position: 'absolute', left: 1260, top: 1010, transform: `translate(-50%, -100%) rotate(${rattle}deg)`, transformOrigin: '50% 100%'}}>
        <div style={{position: 'absolute', left: '50%', bottom: -10, width: 820, height: 60, transform: 'translateX(-50%)', borderRadius: '50%', background: 'radial-gradient(closest-side, rgba(0,0,0,0.6), rgba(0,0,0,0))'}} />
        <Img src={f('kieu-1.png')} style={{height: 640, display: 'block', filter: `brightness(${0.22 + 0.63 * reveal}) saturate(${0.4 + 0.5 * reveal})`}} />
      </div>
      <div style={{position: 'absolute', left: 560, top: 1010, width: 300, height: 40, transform: 'translate(-50%, -50%)', borderRadius: '50%', background: 'radial-gradient(closest-side, rgba(0,0,0,0.55), rgba(0,0,0,0))'}} />
      <div style={{position: 'absolute', left: 560 - 18 * back, top: 1010, transform: `rotate(${sway - 3 * back}deg) scaleY(${breathe - 0.02 * jolt}) translateY(${-6 * Math.min(jolt, 0)}px)`, transformOrigin: '0 0'}}>
        <Still src="gai-1.png" w={499} h={1258} flip opacity={blink && scared < 0.05 ? 0 : 1} />
        <Still src="gai-1-nham.png" w={499} h={1258} flip opacity={blink && scared < 0.05 ? 1 : 0} />
        <Still src="gai-1-lo.png" w={499} h={1258} flip opacity={scared} />
      </div>
      <AbsoluteFill style={{background: '#000', opacity: dark}} />
      <Grade s={0.24} />
    </AbsoluteFill>
  );
};

const Finish: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.7) 100%)'}} />
      <AbsoluteFill style={{opacity: 0.09, mixBlendMode: 'overlay'}}>
        <svg width="100%" height="100%">
          <filter id="grain2"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={frame % 8} /></filter>
          <rect width="100%" height="100%" filter="url(#grain2)" />
        </svg>
      </AbsoluteFill>
    </>
  );
};

const Sub: React.FC<{text: string}> = ({text}) => (
  <AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 70}}>
    <div style={{maxWidth: 1500, textAlign: 'center', color: '#f3ead8', fontFamily, fontWeight: 600, fontSize: 46, lineHeight: 1.35, textShadow: '0 2px 10px rgba(0,0,0,0.9), 0 0 2px #000'}}>{text}</div>
  </AbsoluteFill>
);

const START = 11.67;
const CUT = 14.68 - START;
export const CON_ROI_SECONDS = 19.6 - START;

export const ThuConRoi: React.FC = () => {
  const {fps} = useVideoConfig();
  const a = Math.round(CUT * fps);
  const total = Math.round(CON_ROI_SECONDS * fps);
  const fadeOut = (frame: number) => interpolate(frame, [total - 18, total], [1, 0], clamp);
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{backgroundColor: '#000'}}>
      <AbsoluteFill style={{opacity: Math.min(interpolate(frame, [0, 8], [0, 1], clamp), fadeOut(frame))}}>
        <TrongKho dur={total} line2={a} />
        <Finish />
      </AbsoluteFill>
      <Sequence durationInFrames={a}><Sub text="Đêm thứ ba, họ khóa tôi trong kho." /></Sequence>
      <Sequence from={a} durationInFrames={Math.round((18.93 - START) * fps) - a}><Sub text="Giữa kho là một chiếc kiệu hoa cháy dở, nửa đen nửa đỏ." /></Sequence>
      <Audio src={f('giong.wav')} trimBefore={Math.round(START * fps)} />
    </AbsoluteFill>
  );
};
