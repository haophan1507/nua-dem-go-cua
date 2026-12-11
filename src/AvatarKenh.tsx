// Avatar kênh: cô gái "Một mắt sau tóc" (chốt 2026-12-12).
// Nền vàng, áo dài xanh ngọc, da tái, tóc trùm nửa trái mặt, một mắt trắng tròng đỏ phát sáng, không miệng.
// Vẽ trong hệ 800×800; `size` co giãn. `tron`: cắt tròn (nền ngoài vòng trong suốt). `can`: cận vào đầu, cho ô logo nhỏ trên bìa.
import {useId} from 'react';

const V = '#1d1b24'; // viền, cùng màu viền nhân vật
const DA = '#e9e6e1', NGOC = '#1fb3a3', VANG = '#f7c531', DO = '#d3232c';
const net = {stroke: V, strokeWidth: 10, strokeLinejoin: 'round', strokeLinecap: 'round'} as const;

export const AvatarKenh = ({size = 800, tron = false, can = false}: {size?: number; tron?: boolean; can?: boolean}) => {
  const id = useId().replace(/:/g, '');
  return (
    <svg width={size} height={size} viewBox={can ? '100 90 600 600' : '0 0 800 800'} style={{display: 'block'}}>
      <defs>
        <filter id={`sang-${id}`} x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation={18} /></filter>
        <clipPath id={`tron-${id}`}><circle cx={400} cy={400} r={400} /></clipPath>
      </defs>
      <g clipPath={tron ? `url(#tron-${id})` : undefined}>
        <rect width={800} height={800} fill={VANG} />
        {/* tóc sau */}
        <path d="M 205 370 Q 195 150 400 135 Q 605 150 595 370 L 640 720 Q 400 770 160 720 Z" fill={V} {...net} />
        {/* thân áo dài, hàng khuy chéo */}
        <path d="M 120 820 Q 130 670 300 632 L 500 632 Q 670 670 680 820 Z" fill={NGOC} {...net} />
        <path d="M 430 650 Q 470 700 540 712" fill="none" {...net} strokeWidth={7} />
        <circle cx={470} cy={684} r={7} fill={VANG} {...net} strokeWidth={4} />
        <circle cx={512} cy={705} r={7} fill={VANG} {...net} strokeWidth={4} />
        {/* cổ, cổ áo */}
        <rect x={360} y={540} width={80} height={100} fill={DA} {...net} />
        <path d="M 340 640 L 345 598 Q 400 612 455 598 L 460 640 Q 400 656 340 640 Z" fill={NGOC} {...net} strokeWidth={8} />
        {/* mặt */}
        <ellipse cx={400} cy={385} rx={168} ry={172} fill={DA} {...net} />
        {/* tóc trùm nửa trái mặt */}
        <path d="M 232 420 Q 205 200 400 196 Q 590 204 570 370 Q 540 300 470 286 Q 450 330 430 420 Q 418 520 392 598 Q 330 560 300 600 Q 280 520 240 520 Z"
          fill={V} {...net} />
        <path d="M 300 300 Q 330 420 318 560" fill="none" stroke="#3a3545" strokeWidth={7} strokeLinecap="round" />
        <path d="M 360 290 Q 400 420 370 560" fill="none" stroke="#3a3545" strokeWidth={7} strokeLinecap="round" />
        {/* mắt còn lại: quầng đỏ, lòng trắng, tròng đỏ */}
        <circle cx={490} cy={408} r={40} fill={DO} filter={`url(#sang-${id})`} />
        <circle cx={490} cy={408} r={26} fill="#fff" {...net} strokeWidth={8} />
        <circle cx={490} cy={410} r={11} fill={DO} />
        <path d="M 452 452 Q 490 470 528 452" fill="none" stroke="#9c8f9c" strokeWidth={5} strokeLinecap="round" opacity={0.7} />
      </g>
    </svg>
  );
};
