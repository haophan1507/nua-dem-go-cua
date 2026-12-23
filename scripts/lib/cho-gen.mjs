// Tình trạng soát của một tập, dùng chung cho chốt chặn ở gen-voice và dòng bước 4 của status.
// Luật cho gen hay không nằm ở duocGenGiong (lib/soat.mjs); file này chỉ đọc đĩa rồi gọi luật đó.

import fs from 'node:fs';
import path from 'node:path';
import {vanTayTap} from './paths.mjs';
import {docSoat, duocGenGiong} from './soat.mjs';

// E cần dir và script (kết quả của epPaths); epJson là nội dung episode.json hoặc null.
// Trả {duoc, lyDo, ghiChu}. "soat": "mien" dành cho tập đã có giọng trước khi có bước soát.
export const tinhTrangSoat = (E, epJson) => {
  if (epJson?.soat === 'mien') return {duoc: true, lyDo: 'được miễn soát', ghiChu: 'soát: miễn'};
  const file = path.join(E.dir, 'soat.md');
  let md = null;
  try {
    if (fs.existsSync(file)) md = fs.readFileSync(file, 'utf8');
  } catch {
    const lyDo = 'không đọc được soat.md';
    return {duoc: false, lyDo, ghiChu: `soát: ${lyDo}`};
  }
  const soat = md === null ? null : docSoat(md);
  const {duoc, lyDo} = duocGenGiong(soat, vanTayTap(E.script));
  if (duoc) return {duoc, lyDo, ghiChu: 'soát: sạch'};
  // Số mục Cao mở chỉ nêu khi đó đúng là lý do từ chối.
  const soMo = lyDo.startsWith('còn ') ? soat.muc.filter((m) => m.muc === 'Cao' && m.trangThai === 'mở').length : 0;
  return {duoc, lyDo, ghiChu: soMo ? `soát: còn ${soMo} mục Cao mở` : `soát: ${lyDo}`};
};
