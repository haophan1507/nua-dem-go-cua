// Ảnh bìa và nền khung: nền gần đen, ánh đỏ (dương) và xanh (âm); logo là avatar cô gái (src/AvatarKenh.tsx).
// Quy tắc nội dung và cách chọn ảnh: references/dang-bai.md mục 2 (YouTube) và mục 4 (TikTok).
//   Thumbnail   1280×720: ảnh nhân vật dưới cùng, phủ nền trái tối ánh xanh đỏ theo khuôn mép mực của
//               brand/bia-nen.webp (bên phải trong suốt), logo + tên kênh, thẻ nhãn thể loại, tên truyện in hoa trắng to (cụm *nhấn* tô màu nhấn).
//   TikTokCover 1080×1920: nền tối ánh xanh, ánh đỏ; logo, tên truyện (như bìa YouTube), nhãn "PHẦN n/N" ở nửa trên, không câu móc;
//               ảnh tràn nửa dưới, mờ dần lên trên.
//   Logo        avatar cô gái cắt tròn, nền trong. Ảnh đại diện kênh dùng Avatar (vuông, đủ nền), xem README.
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {loadFont as loadFreeman} from '@remotion/google-fonts/Freeman';
import {loadFont as loadOswald} from '@remotion/google-fonts/Oswald';
import {brand} from './brand';
import {AvatarKenh} from './AvatarKenh';
import type {EpisodeProps} from './types';
import genres from '../stories/genres.json';
import {BIA_CODE} from './tap/bia-code';
import {AnhNen, VatBia, boMau, type BoMau} from './bia-mau';

// Font chữ bìa: Freeman (không chân, khổ hẹp, nét đậm sẵn, đủ dấu tiếng Việt). Chỉ có một nét 400: không đặt fontWeight cao hơn,
// trình duyệt sẽ tự làm đậm giả.
const {fontFamily: titleFont} = loadFreeman('normal', {weights: ['400'], subsets: ['vietnamese', 'latin']});
const FONT = {fontFamily: titleFont, fontWeight: 400} as const;
// Chữ trên thẻ nhãn thể loại: Oswald đậm (không chân, khổ hẹp).
const {fontFamily: btnFont} = loadOswald('normal', {weights: ['700'], subsets: ['vietnamese', 'latin']});

const INK = '#07070B';          // nền
const RED = brand.accent;       // dương
const BLUE = brand.accent2;     // âm
const HI_TOP = '#FF6B6B', HI = '#E3242F'; // chữ nhấn trên bìa: đỏ sáng chuyển từ hồng đỏ xuống đỏ tươi, không quầng đỏ (quầng làm chói)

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
const Title = ({text, box, maxFont, mau}: {text: string; box: Box; maxFont: number; mau?: BoMau}) => {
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
          {l.map((s, k) => <span key={k} style={s.hi ? fill(mau?.nhanTren ?? HI_TOP, mau?.nhan ?? HI) : fill('#FFFFFF', '#DCDCE6')}>{s.t}</span>)}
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

// Logo + tên kênh. Logo là avatar cô gái cắt tròn, viền đỏ và quầng đỏ.
const Brand = ({cx, top, h}: {cx: number; top: number; h: number}) => (
  <div style={{position: 'absolute', left: cx - 400, width: 800, top, height: h, display: 'flex', justifyContent: 'center',
    alignItems: 'center', gap: h * 0.26}}>
    <div style={{width: h, height: h, borderRadius: '50%', overflow: 'hidden', border: `${Math.max(2, h * 0.04)}px solid ${RED}`,
      boxShadow: `0 0 ${h * 0.3}px ${RED}AA, 0 4px 10px rgba(0,0,0,0.8)`, flexShrink: 0, boxSizing: 'border-box'}}>
      <AvatarKenh size={h - 2 * Math.max(2, h * 0.04)} can />
    </div>
    <BrandName size={h * 0.56} />
  </div>
);

// Chữ trên thẻ nhãn: tối trên nền sáng (vàng, cam), trắng trên nền sẫm (đỏ). Độ sáng tính theo công thức độ chói tương đối gần đúng.
const chuTren = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  return 0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255) > 140 ? '#140C08' : '#FFFFFF';
};

// Thẻ nhãn thể loại ngay trên tên truyện, nền màu đặc. Tập series: thêm một hàng nhỏ hơn ngay trên thẻ, gồm tên series và ô số
// (xếp cùng hàng thì chữ phải thu nhỏ quá, không đọc được ở cỡ 160 px). `top` là mép trên của cả khối, chiều cao khối: caoNhan.
const SERIES_H = 0.62, SERIES_HO = 0.12; // cao hàng series và khe hở, tính theo h
const NHAN_RONG = 610; // bề ngang tối đa của mỗi hàng (cột chữ 620)
// Chữ Oswald ở đây rộng khoảng 0,34 chiều cao hàng mỗi ký tự, cộng lề (đo 2026-12-23); dài quá cột thì hàng thu nhỏ cho vừa.
const vuaHang = (cao: number, soChu: number, le: number) => Math.min(cao, NHAN_RONG / (soChu * 0.35 + le));
const caoNhan = (h: number, series?: EpisodeProps['series']) => h * (series ? 1 + SERIES_H + SERIES_HO : 1);
const NhanTheLoai = ({text, cx, top, h, mau, series}: {text: string; cx: number; top: number; h: number; mau: string; series?: EpisodeProps['series']}) => {
  const hs = vuaHang(h * SERIES_H, series ? series.name.length + String(series.no).length : 0, 1.2);
  const hn = vuaHang(h, text.length, 0.6);
  const chu = (cao: number) => ({fontFamily: btnFont, fontWeight: 700, fontSize: cao * 0.68, lineHeight: 1, letterSpacing: cao * 0.015, whiteSpace: 'nowrap'} as const);
  const o = (cao: number) => ({height: cao, padding: `0 ${cao * 0.3}px`, display: 'flex', alignItems: 'center'} as const);
  return (
    <div style={{position: 'absolute', left: cx - 600, width: 1200, top, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: h * SERIES_HO}}>
      {series ? (
        <div style={{display: 'flex', borderRadius: hs * 0.14, overflow: 'hidden', boxShadow: '0 4px 12px rgba(0,0,0,0.7)', ...chu(hs)}}>
          <div style={{...o(hs), background: '#F2F2F6', color: '#140C08'}}>{series.name.toUpperCase()}</div>
          <div style={{...o(hs), background: '#140C08', color: '#FFFFFF'}}>{series.no}</div>
        </div>
      ) : null}
      <div style={{...o(hn), borderRadius: hn * 0.14, background: mau, color: chuTren(mau), boxShadow: '0 4px 14px rgba(0,0,0,0.75)', ...chu(hn)}}>{text.toUpperCase()}</div>
    </div>
  );
};

// ---------- Ảnh nhân vật ----------

// Bìa vẽ bằng code (thumbCode): cùng khung, cùng kiểu mờ dần như FadePhoto, thay cho ảnh.
const FadeCode = ({code, box, fade, doc}: {code: string; box: Box; fade: 'left' | 'top' | 'none'; doc?: boolean}) => {
  const C = BIA_CODE[code];
  if (!C) throw new Error(`thumbCode "${code}" không có trong BIA_CODE (src/tap/bia-code.tsx)`);
  const mask = fade === 'none' ? 'none' : fade === 'left'
    ? 'linear-gradient(to right, transparent 0%, #000 32%, #000 100%)'
    : 'linear-gradient(to bottom, transparent 0%, #000 30%, #000 100%)';
  return (
    <div style={{position: 'absolute', ...box, overflow: 'hidden', WebkitMaskImage: mask, maskImage: mask}}>
      <C doc={doc} />
      <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, transparent 70%, rgba(7,7,11,0.55) 100%)'}} />
    </div>
  );
};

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

// Cột chữ của bìa YouTube.
const COT = {cx: 330, rong: 620, tren: 130, day: 684, maxFont: 170, kenh: 68, kenhTop: 40};
// tạm (biaMau C, dọn khi đã chọn mẫu): tên truyện tự ngắt dòng lại (bỏ dấu "|") để chữ to hết cỡ trong khung rộng hơn.
const COT_C = {cx: 362, rong: 680, tren: 84, day: 696, maxFont: 220, kenh: 45, kenhTop: 26};
const NHAN_H = 70, NHAN_HO = 28; // cao thẻ nhãn, khe giữa thẻ và tên truyện

export const Thumbnail = (p: EpisodeProps) => {
  const mau = boMau(p.theLoai, p.thumbMau);
  // tạm: ba nhánh biaMau (cot, code, chu) để chọn mẫu bìa, dọn khi đã chọn
  const cot = p.biaMau === 'C' ? COT_C : COT;
  const code = p.thumbCode && (p.biaMau === 'B' || p.biaMau === 'C') ? `${p.thumbCode}b` : p.thumbCode;
  const nhan = p.thumbTag || (genres as Record<string, {thumbTag: string}>)[p.theLoai ?? 'ld'].thumbTag;
  const chu = p.biaMau === 'C' ? p.thumbText.replace(/\s*\|\s*/g, ' ') : p.thumbText;
  // thẻ nhãn và tên truyện là một khối, canh giữa phần cột dưới tên kênh
  const tren = caoNhan(NHAN_H, p.series) + NHAN_HO;
  const khung = {left: cot.cx - cot.rong / 2, width: cot.rong, top: 0, height: cot.day - cot.tren - tren};
  const dong = fitLines(chu, khung, cot.maxFont);
  const caoChu = dong.length * LINE_H * fontFor(dong, khung, cot.maxFont);
  const dau = (cot.tren + cot.day - tren - caoChu) / 2;
  const photo = {left: 520, top: 0, width: 760, height: 720};
  return (
    <AbsoluteFill style={{background: INK}}>
      {/* ảnh nhân vật nằm dưới; phần nhìn rõ: x ~700–1280 → mặt đặt ở (1000, 300) trên khung hình */}
      {code
        ? <FadeCode code={code} box={photo} fade="none" />
        : <FadePhoto src={p.thumbBg ?? ""} focus={p.thumbFocus || '50% 30%'} box={photo} fade="none" face={p.thumbFace} zoom={p.thumbZoom ?? 1}
          at={[1000 - photo.left, 300 - photo.top]} />}
      {/* nửa trái: ảnh mẫu bia-nen.webp chỉ làm khuôn mép mực rách (lấy độ trong suốt), bên trong tô nền tối ánh xanh, ánh đỏ;
          không hiện ảnh cánh cửa. Vùng bên phải trong suốt để lộ ảnh nhân vật. */}
      {/* Img ẩn cùng file: Remotion đợi ảnh tải xong rồi mới chụp; ảnh trong mask-image CSS thì không được đợi */}
      <Img src={staticFile(brand.thumbFrame)} style={{position: 'absolute', width: 1, height: 1, opacity: 0}} />
      <div style={{position: 'absolute', inset: 0, background: INK,
        WebkitMaskImage: `url(${staticFile(brand.thumbFrame)})`, maskImage: `url(${staticFile(brand.thumbFrame)})`,
        WebkitMaskSize: '100% 100%', maskSize: '100% 100%'}}>
        <AnhNen mau={mau} tren={[18, 30, 45, 45]} duoi={[40, 85, 45, 45]} />
        {/* vật trung tâm của truyện: bóng tối viền sáng màu nhấn, sau tên truyện */}
        <VatBia ten={p.thumbVat} x={330} y={370} cao={420} rong={300} mau={mau} mo={0.7} />
      </div>
      {/* vùng tối mềm sau tên truyện: tăng tương phản, chữ nổi khỏi ảnh cửa */}
      <div style={{position: 'absolute', left: 0, top: 130, width: 680, height: 440,
        background: 'radial-gradient(ellipse 50% 50% at 50% 50%, rgba(5,5,9,0.3) 0%, rgba(5,5,9,0.12) 60%, transparent 100%)'}} />
      {/* logo avatar tròn viền đỏ + tên kênh chữ trắng đậm; ảnh mẫu đã xóa bản logo nhỏ in sẵn */}
      <Brand cx={cot.cx} top={cot.kenhTop} h={cot.kenh} />
      <NhanTheLoai text={nhan} cx={cot.cx} top={dau} h={NHAN_H} mau={boMau(p.theLoai).nhan} series={p.series} />
      <Title text={chu} box={{...khung, top: dau + tren - (khung.height - caoChu) / 2}} maxFont={cot.maxFont} mau={mau} />
    </AbsoluteFill>
  );
};

// Bìa phần TikTok. Lưới hồ sơ TikTok cắt bìa còn khoảng 3:4 giữa khung (y ~240–1680), nên chữ và ảnh nằm trong dải đó.
export const TikTokCover = (p: EpisodeProps) => {
  const W = 1080;
  const mau = boMau(p.theLoai, p.thumbMau);
  const photo = {left: 0, top: 960, width: 1080, height: 960};
  const s = seriesLabel(p);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: INK}} />
      {/* nửa trên: hai ánh nền theo thể loại, vật trung tâm của truyện sau tên truyện; tối dần xuống để nối ảnh nhân vật */}
      <AnhNen mau={mau} tren={[20, 25, 75, 25]} duoi={[82, 42, 75, 25]} />
      <VatBia ten={p.thumbVat} x={540} y={640} cao={580} rong={420} mau={mau} mo={0.7} />
      {/* vùng tối mềm sau chữ */}
      <div style={{position: 'absolute', left: 0, top: 500, width: W, height: 700,
        background: 'radial-gradient(ellipse 55% 50% at 50% 50%, rgba(5,5,9,0.35) 0%, rgba(5,5,9,0.12) 65%, transparent 100%)'}} />
      {/* phần ảnh nhìn rõ: y ~1250–1680 → mặt đặt ở (540, 1400) */}
      {p.thumbCode
        ? <FadeCode code={p.thumbCode} box={photo} fade="top" doc />
        : <FadePhoto src={p.thumbBg ?? ""} focus={p.coverFocus || p.thumbFocus || '50% 30%'} box={photo} fade="top"
          face={p.coverFace ?? p.thumbFace} zoom={p.coverZoom ?? 1.1} at={[540 - photo.left, 1400 - photo.top]} />}
      {/* đồng bộ với bìa YouTube: tên truyện (thumbText) và nhãn phần. Không đặt câu móc phần: khung chọn bìa TikTok cắt
          mất nhiều, câu móc nằm ở caption. Cả khối nằm trong dải giữa y ~420–900 để lưới hồ sơ 3:4 không cắt. */}
      <Brand cx={W / 2} top={300} h={100} />
      <Title text={p.thumbText} box={{left: 60, width: W - 120, top: 430, height: 380}} maxFont={200} mau={mau} />
      <Pill label={brand.partLabel(Math.max(1, p.part), p.parts.length)} cx={W / 2} top={830} h={84} />
      {s ? <Kicker text={`${s.label} ${s.no}`} cx={W / 2} top={930} size={38} /> : null}
    </AbsoluteFill>
  );
};

// Khung TikTok cho tập hoạt hình (khung ngang 1080×608 nằm giữa, y 656–1264): nền tối hai ánh theo thể loại, vật trung tâm, logo + tên kênh và tên truyện ở
// dải trên, nhãn phần ở dải dưới. Render thành một ảnh nền, ffmpeg đặt hoạt hình lên giữa (scripts/tiktok-hoat-hinh.mjs).
export const TikTokKhung = ({text, part, total, theLoai, thumbMau, thumbVat}:
  {text: string; part: number; total: number; theLoai?: string; thumbMau?: string; thumbVat?: string}) => {
  const W = 1080;
  const mau = boMau(theLoai, thumbMau);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: INK}} />
      <AnhNen mau={mau} tren={[15, 22, 80, 35]} duoi={[85, 78, 80, 35]} />
      <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(5,5,9,0.55) 0%, rgba(5,5,9,0.15) 40%, rgba(5,5,9,0.15) 60%, rgba(5,5,9,0.6) 100%)'}} />
      <VatBia ten={thumbVat} x={540} y={420} cao={440} rong={340} mau={mau} mo={0.6} />
      <Brand cx={W / 2} top={150} h={92} />
      <Title text={text} box={{left: 60, width: W - 120, top: 270, height: 330}} maxFont={150} mau={mau} />
      <Pill label={brand.partLabel(part, total)} cx={W / 2} top={1340} h={84} />
    </AbsoluteFill>
  );
};

// Logo kênh = avatar cô gái (src/AvatarKenh.tsx). `bg`: true thì vuông đủ nền (ảnh đại diện, YouTube tự cắt tròn); false thì cắt tròn, ngoài vòng trong suốt.
export const Logo = ({bg = false}: {bg?: boolean}) => (
  <AbsoluteFill style={{background: 'transparent'}}>
    <AvatarKenh size={800} tron={!bg} />
  </AbsoluteFill>
);
