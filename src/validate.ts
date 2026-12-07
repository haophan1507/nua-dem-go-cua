// Kiểm tra episode.json. Không import gì của Remotion để script Node nạp thẳng được (Node 22.18+ chạy file .ts).
// Trả về danh sách lỗi tiếng Việt; rỗng = hợp lệ.
const filled = (v: unknown) => typeof v === 'string' && v.trim() !== '';
const num = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v);

export const validateEpisode = (p: Record<string, any>, opts: {needThumb?: boolean} = {}): string[] => {
  const e: string[] = [];
  for (const k of ['title', 'audioSrc', 'footageTag']) if (!filled(p[k])) e.push(`"${k}" đang trống${k === 'audioSrc' ? ' (chạy node scripts/build-audio.mjs để điền)' : ''}`);
  if (opts.needThumb) for (const k of ['thumbText', 'thumbBg']) if (!filled(p[k])) e.push(`"${k}" đang trống (ảnh bìa cần cả chữ và ảnh nền)`);
  if (filled(p.thumbText) && p.thumbText.split('|').length > 4) e.push('"thumbText" tối đa 4 dòng (ngắt bằng "|")');
  if (p.captionsSrc != null && typeof p.captionsSrc !== 'string') e.push('"captionsSrc" phải là chữ ("" = tắt phụ đề)');
  if (p.series != null && !(typeof p.series === 'object' && filled(p.series.name) && Number.isInteger(p.series.no) && p.series.no >= 1))
    e.push('"series" phải là null hoặc { name: "Tên series", no: số tập từ 1 }');
  if (p.intro != null && typeof p.intro !== 'boolean') e.push('"intro" phải là true hoặc false');
  if (!(num(p.dim) && p.dim >= 0 && p.dim <= 1)) e.push('"dim" phải là số từ 0 đến 1');
  if (!(num(p.introSec) && p.introSec >= 0)) e.push('"introSec" phải là số >= 0 (build-audio điền)');

  const chapters = p.chapters;
  if (!Array.isArray(chapters) || !chapters.length) e.push('"chapters" phải là mảng có ít nhất một chương');
  else {
    chapters.forEach((c, i) => {
      if (!filled(c?.title)) e.push(`chapters[${i}].title đang trống`);
      if (!num(c?.startSec)) e.push(`chapters[${i}].startSec chưa có (chạy node scripts/build-audio.mjs)`);
      else if (i > 0 && num(chapters[i - 1]?.startSec) && c.startSec < chapters[i - 1].startSec) e.push(`chapters[${i}].startSec nhỏ hơn chương trước`);
    });
    if (chapters.length > 1 && chapters.every((c) => c?.startSec === 0)) e.push('mọi startSec đều bằng 0: chạy node scripts/build-audio.mjs');
  }

  if (!Array.isArray(p.parts) || !p.parts.length) e.push('"parts" phải là mảng có ít nhất một phần TikTok');
  else {
    const n = Array.isArray(chapters) ? chapters.length : 0;
    p.parts.forEach((part: any, i: number) => {
      const c = part?.chapters;
      const okRange = Array.isArray(c) && c.length >= 1 && c.length <= 2 && c.every((x: unknown) => Number.isInteger(x) && (x as number) >= 1 && (x as number) <= n);
      if (!okRange) e.push(`parts[${i}].chapters phải là [đầu] hoặc [đầu, cuối], số chương từ 1 đến ${n}`);
      else if (c.length === 2 && c[0] > c[1]) e.push(`parts[${i}].chapters: chương đầu lớn hơn chương cuối`);
      if (!filled(part?.hook)) e.push(`parts[${i}].hook đang trống`);
    });
    // TikTok đăng full truyện (edit-yeu-cau.md mục TikTok): các phần nối liền nhau và phủ hết chương 1..n
    let next = 1;
    for (const part of p.parts) {
      const c = part?.chapters;
      if (!Array.isArray(c) || !Number.isInteger(c[0])) { next = -1; break; }
      if (c[0] !== next) { e.push(`parts: phần bắt đầu ở chương ${c[0]}, đáng lẽ chương ${next} (các phần phải nối liền, phủ hết truyện)`); next = -1; break; }
      next = (c[1] ?? c[0]) + 1;
    }
    if (next > 0 && n && next !== n + 1) e.push(`parts: phần cuối dừng ở chương ${next - 1}, chưa tới chương ${n} (TikTok đăng full truyện)`);
    if (p.part != null && !(Number.isInteger(p.part) && p.part >= 0 && p.part <= p.parts.length)) e.push(`"part" phải từ 0 đến ${p.parts.length}`);
  }

  if (p.voice != null) {
    if (typeof p.voice !== 'object') e.push('"voice" phải là object { provider, model, voiceId, language, speed, tempo }');
    else if (p.voice.speed != null && !(num(p.voice.speed) && p.voice.speed > 0)) e.push('"voice.speed" phải là số > 0');
    if (p.voice?.tempo != null && !(num(p.voice.tempo) && p.voice.tempo >= 0.5 && p.voice.tempo <= 2)) e.push('"voice.tempo" phải là số trong 0,5–2');
  }
  return e;
};
