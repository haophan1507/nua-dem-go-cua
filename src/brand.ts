// Thương hiệu và chữ cố định của kênh, đọc từ channel/channel.json (cùng file với scripts/lib/paths.mjs).
// Đổi ở đó, không sửa trong code. Chuỗi mẫu dùng {n} và {total}.
import channel from '../channel/channel.json';

const fill = (tpl: string, vars: Record<string, string | number>) =>
  tpl.replace(/\{(\w+)\}/g, (m, k: string) => (k in vars ? String(vars[k]) : m));

export const brand = {
  name: channel.name,               // tên kênh (chữ nhỏ ở bìa)
  watermark: channel.watermark,     // ảnh logo góc trên trái trong video (trong public/)
  logo: channel.logo,               // logo cánh cửa (bìa TikTok)
  thumbFrame: channel.thumbFrame,   // ảnh mẫu bìa YouTube 1280×720: nền trái, logo, tên kênh, khói mực; bên phải trong suốt
  accent: channel.accent,           // màu dương (đỏ): chữ nhấn, nhãn series, nhãn phần
  accent2: channel.accent2,         // màu âm (xanh): ánh sáng nền, viền
  partLabel: (n: number, total: number) => fill(channel.partLabel, {n, total}), // nhãn góc bản TikTok
};
