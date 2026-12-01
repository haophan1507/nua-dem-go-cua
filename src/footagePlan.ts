// Kế hoạch footage của một bản render. Dùng chung cho đường Remotion (src/FootageTrack.tsx) và đường ffmpeg
// (scripts/lib/ffmpeg-render.mjs) để hai đường không lệch nhau. Thuần TypeScript, không import Remotion:
// script Node nạp thẳng file này (Node 22.18+ chạy file .ts).
import type {FootageItem} from './types';

export const FPS = 30;
export const FADE_SEC = 1; // mờ chéo giữa hai clip (xem references/edit-yeu-cau.md)
// Clip khác tỉ lệ khung: phủ kín (cắt mép) nếu phần bị cắt ≤ 20% diện tích, ngược lại hiện trọn clip trên nền tối.
const MAX_CROP = 0.2;

// Ô chứa footage trong khung render (references/edit-yeu-cau.md, Khung hình). Khung ngang YouTube: ô 16:9 chính giữa,
// viền nền hai bên 160 px, trên dưới 90 px. Khung dọc TikTok: cả khung. Số chẵn để hợp yuv420p.
export const videoBox = (width: number, height: number) =>
  width > height ? {left: 160, top: 90, width: width - 320, height: height - 180} : {left: 0, top: 0, width, height};

// Bán kính bo góc ô video ở khung ngang. Chỉ bo clip phủ kín ô; clip hiện trọn (dọc, vuông, 4:3) giữ góc vuông.
export const VIDEO_RADIUS = 28; // số chẵn để mảnh góc hợp yuv420p

export type Rect = {left: number; top: number; width: number; height: number};

export type PlannedClip = {
  src: string;
  from: number; // khung bắt đầu trong bản render
  dur: number; // số khung
  area: Rect; // vùng đặt clip trong khung
  fit: 'cover' | 'contain'; // cách khớp clip vào area
  first: boolean; // clip đầu: không mờ vào
  speed: number; // tốc độ phát (tags.json)
  skip: number; // giây bỏ ở đầu clip 01 (tags.json start)
};

export const fitFor = (item: FootageItem, frameRatio: number): 'cover' | 'contain' => {
  if (!item.width || !item.height) return 'cover';
  const r = item.width / item.height;
  return 1 - Math.min(r, frameRatio) / Math.max(r, frameRatio) <= MAX_CROP ? 'cover' : 'contain';
};

// Vị trí một clip trong khung width×height. Khung ngang: clip ngang vào ô giữa (videoBox); clip dọc, vuông hiện trọn
// giữa cả khung (cao đủ khung, hai bên bằng nhau). Khung dọc: cả khung.
export const placeFor = (item: FootageItem, width: number, height: number): {area: Rect; fit: 'cover' | 'contain'} => {
  if (width > height && item.width && item.height && item.width <= item.height) {
    return {area: {left: 0, top: 0, width, height}, fit: 'contain'};
  }
  const area = videoBox(width, height);
  return {area, fit: fitFor(item, area.width / area.height)};
};

// Footage chạy liền như video gốc: mỗi clip phát trọn từ đầu đến hết theo thứ tự tên file (các clip của một tag
// là đoạn cắt liên tiếp của cùng một nguồn), hết clip mới sang clip sau; hết cả tag thì quay lại clip đầu.
// offset (footageOffset) xoay vòng danh sách clip để mỗi tập cùng tag vào ở clip khác nhau.
export const planFootage = ({footage, totalFrames, width, height, fps = FPS, offset = 0}:
  {footage: FootageItem[]; totalFrames: number; width: number; height: number; fps?: number; offset?: number}): PlannedClip[] => {
  const fade = Math.round(FADE_SEC * fps);
  const byName = [...footage].sort((a, b) => a.src.localeCompare(b.src));
  const k = ((offset % byName.length) + byName.length) % byName.length;
  const clips = [...byName.slice(k), ...byName.slice(0, k)];
  const out: PlannedClip[] = [];
  let at = 0;
  for (let i = 0; at < totalFrames; i++) {
    const c = clips[i % clips.length];
    const speed = c.speed ?? 1;
    const skip = c === byName[0] ? (c.start ?? 0) : 0;
    const len = Math.max(fade * 2 + 1, Math.floor(((c.sec - skip) / speed) * fps));
    const from = i === 0 ? 0 : at - fade; // clip sau vào sớm một nhịp để mờ chéo
    out.push({src: c.src, from, dur: len, ...placeFor(c, width, height), first: i === 0, speed, skip});
    at = from + len;
  }
  return out;
};
