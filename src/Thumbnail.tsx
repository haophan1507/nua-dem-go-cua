// Ảnh bìa, nền khung và logo tạm theo tông âm dương bát quái: nền gần đen, ánh đỏ (dương) và xanh (âm), vòng bát quái mờ.
// Quy tắc nội dung và cách chọn ảnh: references/dang-bai.md mục 2 (YouTube) và mục 4 (TikTok).
//   Thumbnail   1280×720: ảnh nhân vật tràn nửa phải, mờ dần sang trái; cột trái gồm nhãn thể loại, nhãn series đỏ,
//               tên truyện in hoa trắng rất to (cụm *nhấn* đỏ), logo + tên kênh ở đáy.
//   TikTokCover 1080×1920: cùng mẫu khung dọc: logo, nhãn "PHẦN n/N", hook phần ở nửa trên; ảnh tràn nửa dưới, mờ dần lên trên.
//   Backdrop    nền sau footage không phủ kín khung (viền quanh ô video YouTube, hai dải bên clip dọc).
//   Logo        logo tạm: thái cực đỏ xanh trong vòng bát quái (render ra public/brand/watermark.png, xem README).
import {AbsoluteFill, Img, random, staticFile} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Oswald';
import {brand} from './brand';
import {videoBox} from './footagePlan';
import type {EpisodeProps} from './types';

const {fontFamily: titleFont} = loadFont('normal', {weights: ['500', '700'], subsets: ['vietnamese', 'latin']});

const INK = '#07070B';          // nền
const TEXT = '#FFFFFF';         // chữ tên truyện
const RED = brand.accent;       // dương
const BLUE = brand.accent2;     // âm
const GOLD = '#E9C46A';         // nét quẻ bát quái trên logo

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

// Oswald in hoa đậm: ~0,52em bề ngang mỗi ký tự tính cả dấu cách. Dòng 1,22em: đủ chỗ cho dấu chồng (Ổ, Ộ) của dòng dưới.
const CHAR_W = 0.52, LINE_H = 1.22;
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
  return (
    <div style={{position: 'absolute', ...box, display: 'flex', flexDirection: 'column', justifyContent: 'center',
      alignItems: 'center', textAlign: 'center', fontFamily: titleFont, fontWeight: 700, fontSize, lineHeight: LINE_H,
      color: TEXT, textShadow: '0 4px 0 #000, 0 0 24px rgba(0,0,0,0.9)'}}>
      {lines.map((l, i) => (
        <div key={i} style={{whiteSpace: 'nowrap'}}>
          {l.map((s, k) => <span key={k} style={s.hi ? {color: RED, textShadow: `0 4px 0 #000, 0 0 28px ${RED}AA`} : undefined}>{s.t}</span>)}
        </div>
      ))}
    </div>
  );
};

// Nhãn thể loại nhỏ, giãn chữ, hai chấm đỏ xanh hai bên.
const Kicker = ({text, cx, top, size}: {text?: string; cx: number; top: number; size: number}) =>
  text ? (
    <div style={{position: 'absolute', left: cx - 400, width: 800, top, display: 'flex', justifyContent: 'center', alignItems: 'center',
      gap: size * 0.6, fontFamily: titleFont, fontWeight: 500, fontSize: size, letterSpacing: size * 0.18, color: '#E8E8F0'}}>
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
        boxShadow: `0 0 22px ${RED}88`, fontFamily: titleFont, fontWeight: 700, fontSize: fs, color: '#fff', letterSpacing: 1}}>
        <div style={{background: RED, padding: `0 ${h * 0.4}px`, display: 'flex', alignItems: 'center'}}>{label.toUpperCase()}</div>
        {no != null ? <div style={{background: BLUE, padding: `0 ${h * 0.32}px`, display: 'flex', alignItems: 'center'}}>{no}</div> : null}
      </div>
    </div>
  );
};

// Logo + tên kênh ở đáy cột chữ.
const Brand = ({cx, top, h}: {cx: number; top: number; h: number}) => (
  <div style={{position: 'absolute', left: cx - 400, width: 800, top, height: h, display: 'flex', justifyContent: 'center',
    alignItems: 'center', gap: h * 0.3}}>
    <Img src={staticFile(brand.watermark)} style={{height: h, width: h, objectFit: 'contain'}} />
    <div style={{fontFamily: titleFont, fontWeight: 500, fontSize: h * 0.42, letterSpacing: h * 0.05, color: '#D9D9E3'}}>
      {brand.name.toUpperCase()}
    </div>
  </div>
);

// ---------- Ảnh nhân vật ----------

// Ảnh trong khung chữ nhật (x, y, w, h), mờ dần về phía `fade` ('left' | 'top'). Có `face` ("x% y%") thì đặt mặt vào điểm `at`
// (tọa độ trong khung ảnh) với ảnh rộng `zoom` × w; không có thì objectFit cover + `focus`.
const FadePhoto = ({src, focus, box, fade, face, zoom = 1, at}:
  {src: string; focus: string; box: Box; fade: 'left' | 'top'; face?: string; zoom?: number; at: [number, number]}) => {
  const [fx, fy] = (face ?? '').split(/\s+/).map((v) => parseFloat(v));
  const anchored = Number.isFinite(fx) && Number.isFinite(fy);
  const mask = fade === 'left'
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
  const W = 1280, H = 720;
  const TX = 30, TW = 640, mid = TX + TW / 2;            // cột chữ
  const photo = {left: 520, top: 0, width: 760, height: 720};
  const s = seriesLabel(p);
  const titleTop = s ? 200 : 150, titleH = s ? 380 : 440;
  return (
    <AbsoluteFill>
      <DarkBg W={W} H={H} seed="yt" red={[12, 90]} blue={[92, 8]} rings={[{cx: mid, cy: 380, r: 250, op: 0.07}]} />
      {/* phần ảnh nhìn rõ: x ~760–1280 → mặt đặt ở (1000, 300) trên khung hình */}
      <FadePhoto src={p.thumbBg} focus={p.thumbFocus || '50% 30%'} box={photo} fade="left" face={p.thumbFace} zoom={p.thumbZoom ?? 1}
        at={[1000 - photo.left, 300 - photo.top]} />
      <Kicker text={p.thumbTag} cx={mid} top={58} size={26} />
      {s ? <Pill label={s.label} no={s.no} cx={mid} top={112} h={56} /> : null}
      <Title text={p.thumbText} box={{left: TX, width: TW, top: titleTop, height: titleH}} maxFont={170} />
      <Brand cx={mid} top={622} h={64} />
    </AbsoluteFill>
  );
};

// Bìa phần TikTok. Lưới hồ sơ TikTok cắt bìa còn khoảng 3:4 giữa khung (y ~240–1680), nên chữ và ảnh nằm trong dải đó.
export const TikTokCover = (p: EpisodeProps) => {
  const W = 1080, H = 1920;
  const part = p.parts[Math.max(1, p.part) - 1];
  const photo = {left: 0, top: 960, width: 1080, height: 960};
  const s = seriesLabel(p);
  return (
    <AbsoluteFill>
      <DarkBg W={W} H={H} seed="tt" red={[10, 40]} blue={[90, 20]} rings={[{cx: 540, cy: 760, r: 380, op: 0.07}]} />
      {/* phần ảnh nhìn rõ: y ~1250–1680 → mặt đặt ở (540, 1400) */}
      <FadePhoto src={p.thumbBg} focus={p.coverFocus || p.thumbFocus || '50% 30%'} box={photo} fade="top"
        face={p.coverFace ?? p.thumbFace} zoom={p.coverZoom ?? 1.1} at={[540 - photo.left, 1400 - photo.top]} />
      <Brand cx={W / 2} top={250} h={110} />
      <Pill label={brand.partLabel(Math.max(1, p.part), p.parts.length)} cx={W / 2} top={400} h={84} />
      {s ? <Kicker text={`${s.label} ${s.no}`} cx={W / 2} top={510} size={40} /> : null}
      <Title text={part.hook} box={{left: 70, width: W - 140, top: 580, height: 560}} maxFont={150} />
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
