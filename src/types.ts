export const FPS = 30;

export type Chapter = {title: string; startSec: number};
export type Part = {chapters: number[]; hook: string};
// Series: nhiều truyện cùng nhân vật chính, đánh số tập. Mỗi tập vẫn là một truyện, một mã (stories/README.md).
export type Series = {name: string; no: number};

// Cài đặt giọng của tập (scripts/gen-voice.mjs đọc; Remotion không dùng). Ghi ở đây để gen lại y hệt.
export type VoiceSettings = {provider?: string; model?: string; voiceId?: string; language?: string; speed?: number; tempo?: number};

export type EpisodeProps = {
  voice?: VoiceSettings;
  title: string; // tiêu đề tập, dùng cho đăng bài (không hiện trên hình)
  chapters: Chapter[]; parts: Part[];
  // Ảnh bìa: thumbText dùng "|" ngắt dòng, *chữ* tô màu nhấn; thumbFocus = object-position của ảnh ("50% 30%");
  // thumbTag = chữ trên thẻ nhãn thể loại ngay trên tên truyện, bình thường không ghi: bìa lấy theo thể loại trong stories/genres.json; ghi trong episode.json thì thắng, chỉ dùng khi tập cần nhãn riêng
  thumbText: string; thumbCode?: string; thumbBg?: string; // thumbCode: khóa trong BIA_CODE (src/tap/bia-code.tsx), cách làm bìa chuẩn; thumbBg: ảnh nền bìa kiểu cũ
  thumbFocus?: string; thumbTag?: string;
  coverFocus?: string; // khung ảnh ở bìa TikTok dọc (mặc định theo thumbFocus)
  // Neo mặt (thắng thumbFocus/coverFocus): vị trí mặt trong ảnh "x% y%"; zoom = bề rộng ảnh / đường kính khung tròn
  thumbFace?: string; thumbZoom?: number; coverFace?: string; coverZoom?: number;
  // Màu bìa (edit-yeu-cau.md mục Ảnh bìa): theLoai do script điền từ mã tập; thumbMau = màu nhấn của truyện; thumbVat = đồ trong kho code
  theLoai?: string; thumbMau?: string; thumbVat?: string;
  biaMau?: 'A' | 'B' | 'C'; // tạm, để chọn mẫu bìa YouTube (2026-12-23): A tranh cũ; B tranh <thumbCode>b; C như B, tên truyện to hơn, tên kênh nhỏ hơn
  series?: Series | null; // có thì bìa hiện nhãn "<TÊN SERIES> <số>"
  intro?: boolean; // chèn channel/intro.mp3 trước chương 1 (build-audio); mặc định không chào ở giây 0
  part: number;
  introSec: number; // build-audio điền: độ dài đoạn chào kênh ở đầu bản dài (0 = không có)
};
