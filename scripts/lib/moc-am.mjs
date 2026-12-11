// Mốc hiệu ứng trong kịch bản chNN.tts.txt: viết [tên] hoặc [tên giây] đứng riêng như một câu, ví dụ [ho-khan 1.2].
// - gen-voice bỏ mốc trước khi gửi chữ đi, giọng không đọc.
// - moc-cau chèn chừng ấy giây im lặng (mặc định 1) vào giọng ở đúng chỗ, ghi mốc thành một câu "[tên]" trong cau.json.
// - tron-am tự phát public/sfx/<tên>/<tên>.mp3 ở đầu khoảng lặng ấy (khai thêm hoặc chỉnh trong sfx-moc.json).
// Cảnh neo vào mốc bằng chính tên: neo '[ho-khan]', lần thứ hai '[ho-khan]#2'.
export const MOC_SRC = String.raw`\[([a-z0-9-]+)(?:\s+(\d+(?:\.\d+)?))?\]`;
export const MOC_RE = new RegExp(MOC_SRC, 'g');

/** Chữ cho giọng đọc: bỏ mốc, dọn khoảng trắng và đoạn rỗng còn lại. */
export const boMoc = (text) => text
  .replace(MOC_RE, ' ')
  .replace(/[ \t]+/g, ' ')
  .replace(/^ +| +$/gm, '')
  .replace(/\n{3,}/g, '\n\n')
  .trim();

/** Tách một đoạn thành các mảnh chữ và mốc theo thứ tự: [{chu}|{am, giay}] */
export const tachMoc = (doan) => {
  const ra = [];
  let k = 0;
  for (const m of doan.matchAll(MOC_RE)) {
    if (m.index > k) ra.push({chu: doan.slice(k, m.index)});
    ra.push({am: m[1], giay: Number(m[2] ?? 1)});
    k = m.index + m[0].length;
  }
  if (k < doan.length) ra.push({chu: doan.slice(k)});
  return ra.filter((x) => x.am || x.chu.trim());
};
