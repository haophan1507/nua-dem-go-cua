import {Img, staticFile, useVideoConfig} from 'remotion';
import {loadFont} from '@remotion/google-fonts/BeVietnamPro';
import {brand} from './brand';

export const {fontFamily} = loadFont('normal', {weights: ['600', '800'], subsets: ['vietnamese', 'latin']});
export const ACCENT = brand.accent; // màu nhấn của kênh, đặt ở channel/channel.json

// Bố cục theo hướng khung. Dọc 1080×1920 (TikTok): chừa chỗ cho nút, caption của app ở phải và đáy.
// Ngang 1920×1080 (YouTube): logo trên viền tối góc trái trên (placeFor); phụ đề (safe) nằm trong ô.
const PORTRAIT = {
  safe: {top: 180, bottom: 520, left: 80, right: 160},
  captionTop: 0.6, captionFont: 64,
  cornerFont: 34, watermarkH: 180, // TikTok: top 180 tránh thanh Following/For You, left 80
  logo: {top: 180, left: 80, opacity: 0.92, shadow: '0 4px 12px rgba(0,0,0,0.35)'},
};
const LANDSCAPE: typeof PORTRAIT = {
  safe: {top: 120, bottom: 140, left: 200, right: 200},
  captionTop: 0.7, captionFont: 52,
  cornerFont: 30, watermarkH: 104, // YouTube: góc phải dưới dành cho watermark kênh của YouTube
  logo: {top: 16, left: 10, opacity: 1, shadow: '0 0 10px rgba(0,0,0,0.6)'}, // trọn trong dải trái rộng 160 px
};
export type Layout = typeof PORTRAIT;
export const useLayout = (): Layout => {
  const {width, height} = useVideoConfig();
  return width > height ? LANDSCAPE : PORTRAIT;
};

// Watermark góc trên trái: logo kênh (ảnh), kèm nhãn "Phần n/N" ở bản TikTok.
export const Watermark = ({label}: {label?: string}) => {
  const L = useLayout();
  return (
    <div style={{position: 'absolute', top: L.logo.top, left: L.logo.left, display: 'flex', alignItems: 'center', gap: 20}}>
      <Img src={staticFile(brand.watermark)} style={{height: L.watermarkH, width: 'auto', opacity: L.logo.opacity,
                                                      filter: `drop-shadow(${L.logo.shadow})`}} />
      {label && (
        <div style={{display: 'flex', alignItems: 'center', gap: 14, background: 'rgba(12,12,16,0.45)',
                     borderRadius: 40, padding: '12px 26px 12px 20px'}}>
          <div style={{width: 18, height: 18, borderRadius: 9, background: ACCENT}} />
          <div style={{color: '#fff', fontSize: L.cornerFont, fontWeight: 600}}>{label}</div>
        </div>
      )}
    </div>
  );
};

// Lớp phủ trong suốt (logo + nhãn "Phần n/N") cho đường render ffmpeg: render một ảnh PNG rồi chồng lên footage.
// part = 0: khung ngang YouTube, không nhãn; part = n: khung dọc TikTok, nhãn phần n/total.
export const Overlay = ({part, total}: {part: number; total: number}) => (
  <div style={{position: 'absolute', inset: 0, fontFamily}}>
    <Watermark label={part ? brand.partLabel(part, total) : undefined} />
  </div>
);
