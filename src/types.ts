import type {Caption} from '@remotion/captions';

// Một mục trong public/footage/manifest.json (scripts/footage-manifest.mjs ghi)
// speed, start: lấy từ public/footage/tags.json (<tag>.speed mặc định 1; <tag>.start = giây bỏ ở đầu clip 01, mặc định 0)
export type FootageItem = {tag: string; src: string; sec: number; width?: number; height?: number; speed?: number; start?: number};
export type Chapter = {title: string; startSec: number};
export type Part = {chapters: number[]; hook: string};
// Series: nhiều truyện cùng nhân vật chính, đánh số tập. Mỗi tập vẫn là một truyện, một mã (stories/README.md).
export type Series = {name: string; no: number};

// Cài đặt giọng của tập (scripts/gen-voice.mjs đọc; Remotion không dùng). Ghi ở đây để gen lại y hệt.
export type VoiceSettings = {provider?: string; model?: string; voiceId?: string; language?: string; speed?: number; tempo?: number};

export type EpisodeProps = {
  voice?: VoiceSettings;
  title: string; // tiêu đề tập, dùng cho đăng bài (không hiện trên hình)
  audioSrc: string; captionsSrc: string; footageTag: string;
  footageOffset?: number; // xoay vòng thứ tự clip footage theo tập (0 = bắt đầu từ clip 01), xem edit-yeu-cau.md
  dim: number;
  chapters: Chapter[]; parts: Part[];
  // Ảnh bìa: thumbText dùng "|" ngắt dòng, *chữ* tô màu nhấn; thumbFocus = object-position của ảnh ("50% 30%");
  // thumbTag = nhãn thể loại nhỏ trên tên truyện ("Truyện linh dị"), bỏ trống thì ẩn
  thumbText: string; thumbBg: string; thumbFocus?: string; thumbTag?: string;
  coverFocus?: string; // khung ảnh ở bìa TikTok dọc (mặc định theo thumbFocus)
  // Neo mặt (thắng thumbFocus/coverFocus): vị trí mặt trong ảnh "x% y%"; zoom = bề rộng ảnh / đường kính khung tròn
  thumbFace?: string; thumbZoom?: number; coverFace?: string; coverZoom?: number;
  series?: Series | null; // có thì bìa hiện nhãn "<TÊN SERIES> <số>"
  intro?: boolean; // chèn channel/intro.mp3 trước chương 1 (build-audio); mặc định không chào ở giây 0
  part: number;
  introSec: number; // build-audio điền: độ dài đoạn chào kênh ở đầu bản dài (0 = không có)
  // calculateMetadata điền:
  audioSec: number; footage: FootageItem[]; captions: Caption[];
};

// Khoảng thời gian (giây) của bản dài hoặc của Phần n
export const partRange = (p: EpisodeProps) => {
  if (!p.part) return {startSec: 0, endSec: p.audioSec};
  const [a, b = a] = p.parts[p.part - 1].chapters;
  return {
    startSec: p.chapters[a - 1].startSec,
    endSec: p.chapters[b]?.startSec ?? p.audioSec,
  };
};
