// Ảnh bìa kênh YouTube (banner) 2048×1152. Chuẩn: references/edit-yeu-cau.md mục "Logo và màu".
// Vùng an toàn hiện trên mọi thiết bị: 1235×338 ở giữa (x 406–1641, y 407–745). Logo, tên kênh, dòng thể loại nằm trọn trong đó;
// ngoài vùng an toàn chỉ là nền (ánh xanh, ánh đỏ; không dùng ảnh cánh cửa logo-cua.webp), máy tính và TV mới thấy.
import {AbsoluteFill} from 'remotion';
import {loadFont as loadFreeman} from '@remotion/google-fonts/Freeman';
import {brand} from './brand';
import {AvatarKenh} from './AvatarKenh';

const {fontFamily} = loadFreeman('normal', {weights: ['400'], subsets: ['vietnamese', 'latin']});
const FONT = {fontFamily, fontWeight: 400} as const;

const W = 2048, H = 1152;
const SAFE = {left: 406, top: 407, width: 1235, height: 338};
const INK = '#07070B', RED = brand.accent, BLUE = brand.accent2;

export const BannerKenh = ({khungAnToan = false}: {khungAnToan?: boolean}) => {
  const logo = 236, vien = 9;
  return (
    <AbsoluteFill style={{background: INK}}>
      {/* sương xanh bên trái, ánh đỏ bên phải: âm và dương của kênh */}
      <div style={{position: 'absolute', inset: 0, background:
        `radial-gradient(ellipse 45% 70% at 18% 50%, ${BLUE}40 0%, transparent 70%),` +
        `radial-gradient(ellipse 40% 60% at 82% 55%, ${RED}38 0%, transparent 70%)`}} />
      {/* tối dần trên dưới để mép cắt trên điện thoại không lộ vệt sáng */}
      <div style={{position: 'absolute', inset: 0, background:
        'linear-gradient(to bottom, rgba(7,7,11,0.75) 0%, transparent 30%, transparent 70%, rgba(7,7,11,0.75) 100%)'}} />

      {/* khối chính trong vùng an toàn: logo tròn viền đỏ, tên kênh, dòng thể loại */}
      <div style={{position: 'absolute', ...SAFE, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 48}}>
        <div style={{width: logo, height: logo, borderRadius: '50%', overflow: 'hidden', border: `${vien}px solid ${RED}`,
          boxShadow: `0 0 60px ${RED}AA, 0 8px 20px rgba(0,0,0,0.8)`, flexShrink: 0, boxSizing: 'border-box'}}>
          <AvatarKenh size={logo - 2 * vien} can />
        </div>
        <div style={{display: 'flex', flexDirection: 'column', gap: 20}}>
          <div style={{...FONT, fontSize: 108, lineHeight: 1.1, letterSpacing: 4, color: '#fff', whiteSpace: 'nowrap',
            textShadow: '0 5px 0 #000, 0 0 40px rgba(0,0,0,0.95)'}}>
            NỬA ĐÊM <span style={{color: '#FF4B4B'}}>GÕ CỬA</span>
          </div>
          <div style={{...FONT, fontSize: 34, letterSpacing: 4, color: '#E8E8F0', whiteSpace: 'nowrap', display: 'flex',
            alignItems: 'center', gap: 18, textShadow: '0 3px 0 #000, 0 0 20px rgba(0,0,0,0.9)'}}>
            TRUYỆN LINH DỊ
            <span style={{width: 14, height: 14, borderRadius: '50%', background: RED}} />
            HUYỀN MÔN
            <span style={{width: 14, height: 14, borderRadius: '50%', background: BLUE}} />
            PHÁ ÁN TÂM LINH
          </div>
          <div style={{...FONT, fontSize: 28, letterSpacing: 2, color: '#A9A9BC', whiteSpace: 'nowrap',
            textShadow: '0 2px 0 #000'}}>
            Truyện hoạt hình trọn vẹn, nghe lúc nửa đêm
          </div>
        </div>
      </div>

      {khungAnToan ? <div style={{position: 'absolute', ...SAFE, outline: '3px dashed #0f0'}} /> : null}
    </AbsoluteFill>
  );
};

export const BANNER = {width: W, height: H};
