// Ảnh bìa, nền khung và logo tạm theo tông âm dương bát quái: nền gần đen, ánh đỏ (dương) và xanh (âm), vòng bát quái mờ.
// Quy tắc nội dung và cách chọn ảnh: references/dang-bai.md mục 2 (YouTube) và mục 4 (TikTok).
//   Thumbnail   1280×720: ảnh nhân vật dưới cùng, phủ ảnh mẫu kênh (brand/bia-nen.webp: nền trái, khói mực, bên phải
//               trong suốt), logo + tên kênh, tên truyện in hoa trắng to (cụm *nhấn* đỏ), nút SUBSCRIBE ở đáy cột trái.
//   TikTokCover 1080×1920: nền cánh cửa; logo, tên truyện (như bìa YouTube), nhãn "PHẦN n/N" ở nửa trên, không câu móc;
//               ảnh tràn nửa dưới, mờ dần lên trên.
//   Backdrop    nền sau footage không phủ kín khung (viền quanh ô video YouTube, hai dải bên clip dọc).
//   Logo        logo tạm: thái cực đỏ xanh trong vòng bát quái (render ra public/brand/watermark.png, xem README).
import {AbsoluteFill, Img, random, staticFile} from 'remotion';
import {loadFont as loadFreeman} from '@remotion/google-fonts/Freeman';
import {loadFont as loadOswald} from '@remotion/google-fonts/Oswald';
import {brand} from './brand';
import {videoBox} from './footagePlan';
import type {EpisodeProps} from './types';

// Font chữ bìa: Freeman (không chân, khổ hẹp, nét đậm sẵn, đủ dấu tiếng Việt). Chỉ có một nét 400: không đặt fontWeight cao hơn,
// trình duyệt sẽ tự làm đậm giả.
const {fontFamily: titleFont} = loadFreeman('normal', {weights: ['400'], subsets: ['vietnamese', 'latin']});
const FONT = {fontFamily: titleFont, fontWeight: 400} as const;
// Chữ trên nút đăng ký: Oswald đậm (không chân, khổ hẹp) như nút YouTube.
const {fontFamily: btnFont} = loadOswald('normal', {weights: ['700'], subsets: ['vietnamese', 'latin']});

const INK = '#07070B';          // nền
const TEXT = '#FFFFFF';         // chữ tên truyện
const RED = brand.accent;       // dương
const BLUE = brand.accent2;     // âm
const GOLD = '#E9C46A';         // nét quẻ bát quái trên logo
const HI_TOP = '#FF6B6B', HI = '#E3242F'; // chữ nhấn trên bìa: đỏ sáng chuyển từ hồng đỏ xuống đỏ tươi, không quầng đỏ (quầng làm chói)

// ---------- Bát quái ----------

// 8 quẻ tiên thiên, mỗi quẻ 3 hào từ trong ra ngoài: 1 = hào dương (liền), 0 = hào âm (đứt).
const TRIGRAMS = [[1, 1, 1], [1, 1, 0], [1, 0, 1], [1, 0, 0], [0, 0, 0], [0, 0, 1], [0, 1, 0], [0, 1, 1]];

// Thái cực đỏ (dương) và xanh (âm), tâm (cx, cy), bán kính r.
const YinYang = ({cx, cy, r, rot = 0}: {cx: number; cy: number; r: number; rot?: number}) => (
  <g transform={`translate(${cx} ${cy}) rotate(${rot})`}>
    <circle r={r} fill={BLUE} />
    <path d={`M0 ${-r} A${r} ${r} 0 0 1 0 ${r} A${r / 2} ${r / 2} 0 0 1 0 0 A${r / 2} ${r / 2} 0 0 0 0 ${-r} Z`} fill={RED} />
    <circle cy={-r / 2} r={r / 7} fill={RED} />
    <circle cy={r / 2} r={r / 7} fill={BLUE} />
  </g>
);

// Vòng bát quái: 8 quẻ xếp quanh tâm, mỗi quẻ quay mặt vào tâm. r: bán kính hào trong cùng; w: độ dài hào.
const BaGua = ({cx, cy, r, w, stroke, color, op = 1, ring = true}:
  {cx: number; cy: number; r: number; w: number; stroke: number; color: string; op?: number; ring?: boolean}) => {
  const gap = stroke * 1.9;
  return (
    <g opacity={op} transform={`translate(${cx} ${cy})`}>
      {ring ? <circle r={r - gap * 1.2} fill="none" stroke={color} strokeWidth={stroke * 0.35} /> : null}
      {ring ? <circle r={r + gap * 3.2} fill="none" stroke={color} strokeWidth={stroke * 0.35} /> : null}
      {TRIGRAMS.map((tg, i) => (
        <g key={i} transform={`rotate(${i * 45})`}>
          {tg.map((yang, k) => {
            const y = -(r + k * gap), half = w / 2 + k * gap * 0.3; // hào ngoài dài hơn: khớp hình bát giác
            return yang
              ? <line key={k} x1={-half} x2={half} y1={y} y2={y} stroke={color} strokeWidth={stroke} />
              : <g key={k}>
                <line x1={-half} x2={-half * 0.18} y1={y} y2={y} stroke={color} strokeWidth={stroke} />
                <line x1={half * 0.18} x2={half} y1={y} y2={y} stroke={color} strokeWidth={stroke} />
              </g>;
          })}
        </g>
      ))}
    </g>
  );
};

// ---------- Nền ----------

// Nền tối: ánh đỏ, ánh xanh, khói (nhiễu mờ), vòng bát quái mờ. glow: vị trí hai ánh theo % khung.
const DarkBg = ({W, H, seed, red = [15, 85], blue = [85, 15], rings = [], smoke = 0.45}:
  {W: number; H: number; seed: string; smoke?: number; red?: [number, number]; blue?: [number, number]; rings?: {cx: number; cy: number; r: number; op: number}[]}) => {
  const sd = Math.floor(random(seed) * 1000);
  return (
    <AbsoluteFill style={{background: INK}}>
      <div style={{position: 'absolute', inset: 0,
        background: `radial-gradient(circle at ${red[0]}% ${red[1]}%, ${RED}55 0%, transparent 45%),
                     radial-gradient(circle at ${blue[0]}% ${blue[1]}%, ${BLUE}50 0%, transparent 45%)`}} />
      <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}>
        <defs>
          <filter id={`smoke-${seed}`} x="0" y="0" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.004 0.009" numOctaves={4} seed={sd} />
            <feColorMatrix type="matrix" values="0 0 0 0 0.85  0 0 0 0 0.85  0 0 0 0 0.9  0 0 0 1.6 -0.75" />
          </filter>
        </defs>
        <rect width={W} height={H} filter={`url(#smoke-${seed})`} opacity={smoke} />
        {rings.map((g, i) => (
          <BaGua key={i} cx={g.cx} cy={g.cy} r={g.r} w={g.r * 0.62} stroke={Math.max(4, g.r * 0.045)} color="#FFFFFF" op={g.op} />
        ))}
      </svg>
    </AbsoluteFill>
  );
};

// ---------- Chữ ----------

// "TÊN *NHẤN* | DÒNG 2": "|" ngắt dòng, *...* đổi màu đỏ. Không có "|" thì tự ngắt theo maxChars ký tự mỗi dòng.
type Seg = {t: string; hi: boolean};
const parseLines = (text: string, maxChars: number): Seg[][] => {
  const raw = text.toUpperCase();
  if (raw.includes('|')) {
    return raw.split('|').map((line) => line.trim().split(/(\*[^*]+\*)/).filter(Boolean)
      .map((s) => (s.startsWith('*') && s.endsWith('*') ? {t: s.slice(1, -1), hi: true} : {t: s.replace(/\*/g, ''), hi: false})));
  }
  let inHi = false;
  const words = raw.split(/\s+/).filter(Boolean).map((w) => {
    const before = inHi, stars = (w.match(/\*/g) ?? []).length;
    if (stars % 2) inHi = !inHi;
    return {t: w.replace(/\*/g, ''), hi: before || stars > 0};
  }).filter((w) => w.t);
  const lines: {t: string; hi: boolean}[][] = [];
  let len = 0;
  for (const w of words) {
    if (lines.length && len + 1 + w.t.length <= maxChars) { lines[lines.length - 1].push(w); len += 1 + w.t.length; }
    else { lines.push([w]); len = w.t.length; }
  }
  return lines.map((ws) => ws.reduce<Seg[]>((segs, w, i) => {
    const t = (i ? ' ' : '') + w.t, last = segs[segs.length - 1];
    if (last && last.hi === w.hi) last.t += t;
    else segs.push({t: last ? ' ' + w.t : w.t, hi: w.hi});
    return segs;
  }, []));
};

// Freeman in hoa: ~0,49em bề ngang mỗi ký tự tính cả dấu cách (đo 2026-12-08), lấy 0,52 cho dư. Dòng 1,12em: đủ chỗ cho dấu chồng (Ổ, Ộ).
const CHAR_W = 0.52, LINE_H = 1.12;
type Box = {left: number; top: number; width: number; height: number};
const fontFor = (lines: Seg[][], box: Box, maxFont: number) => {
  const longest = Math.max(...lines.map((l) => l.reduce((n, s) => n + s.t.length, 0)));
  return Math.round(Math.min(maxFont, box.width / (longest * CHAR_W), box.height / (lines.length * LINE_H)));
};
const fitLines = (text: string, box: Box, maxFont: number): Seg[][] => {
  if (text.includes('|')) return parseLines(text, 99);
  let best = parseLines(text, 99), bestFont = fontFor(best, box, maxFont);
  for (let n = 4; n <= 40; n++) {
    const l = parseLines(text, n), f = fontFor(l, box, maxFont);
    if (f > bestFont || (f === bestFont && l.length < best.length)) { best = l; bestFont = f; }
  }
  return best;
};

// Khối tên truyện: trắng, bóng đen đậm; cụm *nhấn* đỏ có quầng sáng đỏ.
const Title = ({text, box, maxFont}: {text: string; box: Box; maxFont: number}) => {
  const lines = fitLines(text, box, maxFont);
  const fontSize = fontFor(lines, box, maxFont);
  // Chữ tô chuyển màu (sáng ở trên, đậm ở dưới) cho cảm giác nổi khối. Viền và bóng làm bằng drop-shadow
  // vì text-shadow đè lên chữ khi tô bằng background-clip: text.
  const pop = `drop-shadow(0 ${fontSize * 0.035}px 0 #000) drop-shadow(0 0 2px #000) drop-shadow(0 0 ${fontSize * 0.14}px rgba(0,0,0,0.85))`;
  // Khung tô nới 0,4em lên trên và 0,25em xuống dưới (bù bằng margin âm): dấu chồng (Ử, Ế, Ộ) và dấu nặng nằm ngoài khung dòng,
  // không nới thì phần nhô ra không được tô, nhìn như bị cắt.
  const fill = (from: string, to: string) => ({display: 'inline-block', padding: '0.4em 0.04em 0.25em', margin: '-0.4em -0.04em -0.25em',
    backgroundImage: `linear-gradient(to bottom, ${from} 35%, ${to} 85%)`,
    WebkitBackgroundClip: 'text', backgroundClip: 'text', WebkitTextFillColor: 'transparent', color: 'transparent', filter: pop} as const);
  return (
    <div style={{position: 'absolute', ...box, display: 'flex', flexDirection: 'column', justifyContent: 'center',
      alignItems: 'center', textAlign: 'center', ...FONT, fontSize, lineHeight: LINE_H}}>
      {lines.map((l, i) => (
        <div key={i} style={{whiteSpace: 'pre'}}>
          {l.map((s, k) => <span key={k} style={s.hi ? fill(HI_TOP, HI) : fill('#FFFFFF', '#DCDCE6')}>{s.t}</span>)}
        </div>
      ))}
    </div>
  );
};

// Nhãn thể loại nhỏ, giãn chữ, hai chấm đỏ xanh hai bên.
const Kicker = ({text, cx, top, size}: {text?: string; cx: number; top: number; size: number}) =>
  text ? (
    <div style={{position: 'absolute', left: cx - 400, width: 800, top, display: 'flex', justifyContent: 'center', alignItems: 'center',
      gap: size * 0.6, ...FONT, fontSize: size, letterSpacing: size * 0.18, color: '#E8E8F0'}}>
      <span style={{width: size * 0.4, height: size * 0.4, borderRadius: '50%', background: RED}} />
      {text.toUpperCase()}
      <span style={{width: size * 0.4, height: size * 0.4, borderRadius: '50%', background: BLUE}} />
    </div>
  ) : null;

// Nhãn đỏ chữ trắng (series "MỆNH THIÊN SÁT 2", nhãn "PHẦN 1/3"), số nằm trong ô xanh.
const Pill = ({label, no, cx, top, h}: {label: string; no?: string | number; cx: number; top: number; h: number}) => {
  const fs = h * 0.6;
  return (
    <div style={{position: 'absolute', left: cx - 600, width: 1200, top, display: 'flex', justifyContent: 'center'}}>
      <div style={{display: 'flex', alignItems: 'stretch', height: h, borderRadius: h * 0.16, overflow: 'hidden',
        boxShadow: `0 0 22px ${RED}88`, ...FONT, fontSize: fs, color: '#fff', letterSpacing: 1}}>
        <div style={{background: RED, padding: `0 ${h * 0.4}px`, display: 'flex', alignItems: 'center'}}>{label.toUpperCase()}</div>
        {no != null ? <div style={{background: BLUE, padding: `0 ${h * 0.32}px`, display: 'flex', alignItems: 'center'}}>{no}</div> : null}
      </div>
    </div>
  );
};

// Tên kênh: chữ trắng nét 900, viền tối và quầng tối để nổi trên nền.
const BrandName = ({size}: {size: number}) => (
  <div style={{...FONT, fontSize: size, lineHeight: 1, letterSpacing: size * 0.06, whiteSpace: 'nowrap', color: '#fff',
    textShadow: `0 2px 0 #000, 0 0 ${size * 0.4}px rgba(0,0,0,0.95)`}}>
    {brand.name.toUpperCase()}
  </div>
);

// Logo + tên kênh. Logo phóng vào cánh cửa (ảnh gốc nhiều chi tiết, thu nhỏ cả khung thì nhòe), viền đỏ và quầng đỏ.
const Brand = ({cx, top, h}: {cx: number; top: number; h: number}) => (
  <div style={{position: 'absolute', left: cx - 400, width: 800, top, height: h, display: 'flex', justifyContent: 'center',
    alignItems: 'center', gap: h * 0.26}}>
    <div style={{width: h, height: h, borderRadius: h * 0.16, overflow: 'hidden', border: `${Math.max(2, h * 0.04)}px solid ${RED}`,
      boxShadow: `0 0 ${h * 0.3}px ${RED}AA, 0 4px 10px rgba(0,0,0,0.8)`, flexShrink: 0}}>
      <Img src={staticFile(brand.logo)} style={{width: '100%', height: '100%', objectFit: 'cover', transform: 'scale(1.5)',
        transformOrigin: '47% 55%'}} />
    </div>
    <BrandName size={h * 0.56} />
  </div>
);

// Nút đăng ký kiểu nút YouTube: khối đỏ bo góc, ô trắng có chuông đỏ rung, chữ trắng đậm khổ hẹp, bàn tay bấm ở góc phải dưới.
const Subscribe = ({cx, top, h, text = 'SUBSCRIBE'}: {cx: number; top: number; h: number; text?: string}) => {
  const box = h * 0.72;
  return (
    <div style={{position: 'absolute', left: cx - 400, width: 800, top, height: h, display: 'flex', justifyContent: 'center'}}>
      <div style={{position: 'relative', display: 'flex', alignItems: 'center', gap: h * 0.2, height: h,
        padding: `0 ${h * 0.34}px 0 ${h * 0.14}px`, borderRadius: h * 0.12,
        background: 'linear-gradient(to bottom, #FF2B2B 0%, #E50914 55%, #B80000 100%)',
        boxShadow: '0 5px 0 #7A0000, 0 10px 18px rgba(0,0,0,0.6)'}}>
        <div style={{width: box, height: box, borderRadius: box * 0.16, background: '#fff', display: 'flex', alignItems: 'center',
          justifyContent: 'center'}}>
          <svg width={box * 0.86} height={box * 0.86} viewBox="0 0 32 32">
            <path fill="#E50914" d="M16 28a3 3 0 0 0 2.9-2.3h-5.8A3 3 0 0 0 16 28Zm8-7.5V15a8 8 0 0 0-6.3-7.8V6.2a1.7 1.7 0 0 0-3.4 0v1A8 8 0 0 0 8 15v5.5l-2.3 2.3v1.3h20.6v-1.3L24 20.5Z" />
            <g fill="none" stroke="#E50914" strokeWidth={1.8} strokeLinecap="round">
              <path d="M5.2 10.5a11 11 0 0 0 0 9" /><path d="M2.3 8.5a15 15 0 0 0 0 13" />
              <path d="M26.8 10.5a11 11 0 0 1 0 9" /><path d="M29.7 8.5a15 15 0 0 1 0 13" />
            </g>
          </svg>
        </div>
        <div style={{fontFamily: btnFont, fontWeight: 700, fontSize: h * 0.64, lineHeight: 1, letterSpacing: h * 0.02, color: '#fff',
          textShadow: '0 2px 2px rgba(0,0,0,0.35)', paddingTop: h * 0.02}}>{text}</div>
        {/* bàn tay bấm */}
        <svg width={h * 0.95} height={h * 0.95} viewBox="0 0 24 24" style={{position: 'absolute', right: -h * 0.42, bottom: -h * 0.62,
          filter: 'drop-shadow(0 3px 3px rgba(0,0,0,0.6))'}}>
          <path fill="#fff" stroke="#000" strokeWidth={1.1} strokeLinejoin="round"
            d="M10 7.5c0-.83.67-1.5 1.5-1.5S13 6.67 13 7.5v6h1.2c.19 0 .37.04.54.11l4.54 2.26c.53.22.91.76.91 1.38 0 .06-.01.13-.02.2l-.75 5.27c-.11.73-.69 1.28-1.44 1.28h-6.79c-.41 0-.79-.17-1.06-.44L5.2 18.62l.79-.8c.2-.2.48-.33.79-.33.09 0 .16.02.24.03L10 18.24V7.5Z" />
          <g fill="none" stroke="#fff" strokeWidth={1.3} strokeLinecap="round" style={{filter: 'drop-shadow(0 0 1px #000)'}}>
            <path d="M8 4.2l-1-1.4" /><path d="M11.5 3V1.3" /><path d="M15 4.2l1-1.4" />
          </g>
        </svg>
      </div>
    </div>
  );
};

// ---------- Ảnh nhân vật ----------

// Ảnh trong khung chữ nhật (x, y, w, h), mờ dần về phía `fade` ('left' | 'top' | 'none'). Có `face` ("x% y%") thì đặt mặt vào điểm `at`
// (tọa độ trong khung ảnh) với ảnh rộng `zoom` × w; không có thì objectFit cover + `focus`.
const FadePhoto = ({src, focus, box, fade, face, zoom = 1, at}:
  {src: string; focus: string; box: Box; fade: 'left' | 'top' | 'none'; face?: string; zoom?: number; at: [number, number]}) => {
  const [fx, fy] = (face ?? '').split(/\s+/).map((v) => parseFloat(v));
  const anchored = Number.isFinite(fx) && Number.isFinite(fy);
  const mask = fade === 'none' ? 'none' : fade === 'left'
    ? 'linear-gradient(to right, transparent 0%, #000 32%, #000 100%)'
    : 'linear-gradient(to bottom, transparent 0%, #000 30%, #000 100%)';
  return (
    <div style={{position: 'absolute', ...box, overflow: 'hidden', WebkitMaskImage: mask, maskImage: mask}}>
      {anchored
        ? <Img src={staticFile(src)} style={{position: 'absolute', left: at[0], top: at[1], width: box.width * zoom, height: 'auto',
          maxWidth: 'none', transform: `translate(-${fx}%, -${fy}%)`}} />
        : <Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: focus}} />}
      {/* tối nhẹ mép dưới để nhãn thời lượng YouTube và chữ dễ đọc */}
      <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, transparent 70%, rgba(7,7,11,0.55) 100%)'}} />
    </div>
  );
};

const seriesLabel = (p: EpisodeProps) => (p.series ? {label: p.series.name, no: p.series.no} : null);

// ---------- Bố cục ----------

export const Thumbnail = (p: EpisodeProps) => {
  const photo = {left: 520, top: 0, width: 760, height: 720};
  return (
    <AbsoluteFill style={{background: INK}}>
      {/* ảnh nhân vật nằm dưới; phần nhìn rõ: x ~700–1280 → mặt đặt ở (1000, 300) trên khung hình */}
      <FadePhoto src={p.thumbBg} focus={p.thumbFocus || '50% 30%'} box={photo} fade="none" face={p.thumbFace} zoom={p.thumbZoom ?? 1}
        at={[1000 - photo.left, 300 - photo.top]} />
      {/* ảnh mẫu của kênh: nửa trái cánh cửa tối, logo + tên kênh, mép khói mực; vùng bên phải trong suốt để lộ ảnh nhân vật */}
      <Img src={staticFile(brand.thumbFrame)} style={{position: 'absolute', inset: 0, width: 1280, height: 720, filter: 'brightness(1.4)'}} />
      {/* vùng tối mềm sau tên truyện: tăng tương phản, chữ nổi khỏi ảnh cửa */}
      <div style={{position: 'absolute', left: 0, top: 130, width: 680, height: 440,
        background: 'radial-gradient(ellipse 50% 50% at 50% 50%, rgba(5,5,9,0.3) 0%, rgba(5,5,9,0.12) 60%, transparent 100%)'}} />
      {/* logo rõ nét (phóng vào cánh cửa, viền đỏ) + tên kênh chữ trắng đậm; ảnh mẫu đã xóa bản logo nhỏ in sẵn */}
      <Brand cx={330} top={40} h={68} />
      <Title text={p.thumbText} box={{left: 20, width: 620, top: 160, height: 380}} maxFont={170} />
      <Subscribe cx={330} top={590} h={62} />
    </AbsoluteFill>
  );
};

// Bìa phần TikTok. Lưới hồ sơ TikTok cắt bìa còn khoảng 3:4 giữa khung (y ~240–1680), nên chữ và ảnh nằm trong dải đó.
export const TikTokCover = (p: EpisodeProps) => {
  const W = 1080, H = 1920;
  const photo = {left: 0, top: 960, width: 1080, height: 960};
  const s = seriesLabel(p);
  const doorFade = 'linear-gradient(to bottom, transparent 0%, #000 12%, #000 62%, transparent 92%)';
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: INK}} />
      {/* nền cánh cửa (ảnh logo làm tối) ở nửa trên, như nửa trái bìa YouTube; mờ dần xuống dưới để nối ảnh nhân vật */}
      <div style={{position: 'absolute', left: -60, top: 90, width: W + 120, height: W + 120, opacity: 0.5,
        WebkitMaskImage: doorFade, maskImage: doorFade}}>
        <Img src={staticFile(brand.logo)} style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'blur(1.5px)'}} />
      </div>
      {/* vùng tối mềm sau chữ */}
      <div style={{position: 'absolute', left: 0, top: 500, width: W, height: 700,
        background: 'radial-gradient(ellipse 55% 50% at 50% 50%, rgba(5,5,9,0.35) 0%, rgba(5,5,9,0.12) 65%, transparent 100%)'}} />
      {/* phần ảnh nhìn rõ: y ~1250–1680 → mặt đặt ở (540, 1400) */}
      <FadePhoto src={p.thumbBg} focus={p.coverFocus || p.thumbFocus || '50% 30%'} box={photo} fade="top"
        face={p.coverFace ?? p.thumbFace} zoom={p.coverZoom ?? 1.1} at={[540 - photo.left, 1400 - photo.top]} />
      {/* đồng bộ với bìa YouTube: tên truyện (thumbText) và nhãn phần. Không đặt câu móc phần: khung chọn bìa TikTok cắt
          mất nhiều, câu móc nằm ở caption. Cả khối nằm trong dải giữa y ~420–900 để lưới hồ sơ 3:4 không cắt. */}
      <Brand cx={W / 2} top={300} h={100} />
      <Title text={p.thumbText} box={{left: 60, width: W - 120, top: 430, height: 380}} maxFont={200} />
      <Pill label={brand.partLabel(Math.max(1, p.part), p.parts.length)} cx={W / 2} top={830} h={84} />
      {s ? <Kicker text={`${s.label} ${s.no}`} cx={W / 2} top={930} size={38} /> : null}
    </AbsoluteFill>
  );
};

// Khung TikTok cho tập hoạt hình (khung ngang 1080×608 nằm giữa, y 656–1264): nền cánh cửa, logo + tên kênh và tên truyện ở
// dải trên, nhãn phần ở dải dưới. Render thành một ảnh nền, ffmpeg đặt hoạt hình lên giữa (scripts/tiktok-hoat-hinh.mjs).
export const TikTokKhung = ({text, part, total}: {text: string; part: number; total: number}) => {
  const W = 1080, H = 1920;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: INK}} />
      <div style={{position: 'absolute', left: -420, top: 0, width: H, height: H, opacity: 0.55}}>
        <Img src={staticFile(brand.logo)} style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'blur(2px)'}} />
      </div>
      <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(5,5,9,0.55) 0%, rgba(5,5,9,0.15) 40%, rgba(5,5,9,0.15) 60%, rgba(5,5,9,0.6) 100%)'}} />
      <Brand cx={W / 2} top={150} h={92} />
      <Title text={text} box={{left: 60, width: W - 120, top: 270, height: 330}} maxFont={150} />
      <Pill label={brand.partLabel(part, total)} cx={W / 2} top={1340} h={84} />
    </AbsoluteFill>
  );
};

// Nền sau footage không phủ kín khung: khung ngang YouTube (viền quanh ô video, hai dải bên clip dọc), khung dọc TikTok.
// Vòng bát quái mờ đặt lệch ra mép, chỉ lộ ở viền.
export const Backdrop = ({portrait}: {portrait: boolean}) => {
  const W = portrait ? 1080 : 1920, H = portrait ? 1920 : 1080;
  const box = videoBox(W, H);
  const rings = portrait
    ? [{cx: 120, cy: 220, r: 300, op: 0.08}, {cx: 980, cy: 1720, r: 340, op: 0.08}]
    : [{cx: box.left + box.width + 40, cy: 40, r: 300, op: 0.08}, {cx: 60, cy: H - 40, r: 320, op: 0.08}];
  return <DarkBg W={W} H={H} seed={portrait ? 'bdt' : 'bdy'} red={[0, 100]} blue={[100, 0]} rings={rings} smoke={0.22} />;
};

// Logo tạm (nền trong): thái cực đỏ xanh giữa vòng bát quái vàng. `bg`: true thì có nền tối tròn (avatar).
export const Logo = ({bg = false}: {bg?: boolean}) => {
  const S = 800, c = S / 2;
  return (
    <AbsoluteFill style={{background: bg ? INK : 'transparent'}}>
      <svg width={S} height={S} viewBox={`0 0 ${S} ${S}`}>
        <defs>
          <radialGradient id="logo-bg">
            <stop offset="0" stopColor="#1A1424" /><stop offset="1" stopColor={INK} />
          </radialGradient>
        </defs>
        <circle cx={c} cy={c} r={c * 0.98} fill="url(#logo-bg)" />
        <circle cx={c} cy={c} r={c * 0.95} fill="none" stroke={RED} strokeWidth={10} strokeDasharray={`${Math.PI * c * 0.95} ${Math.PI * c * 0.95}`} />
        <circle cx={c} cy={c} r={c * 0.95} fill="none" stroke={BLUE} strokeWidth={10} strokeDasharray={`${Math.PI * c * 0.95} ${Math.PI * c * 0.95}`}
          strokeDashoffset={Math.PI * c * 0.95} />
        <BaGua cx={c} cy={c} r={c * 0.56} w={c * 0.34} stroke={c * 0.045} color={GOLD} ring={false} />
        <YinYang cx={c} cy={c} r={c * 0.38} />
      </svg>
    </AbsoluteFill>
  );
};
