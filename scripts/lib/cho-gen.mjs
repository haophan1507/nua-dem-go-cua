// Tình trạng soát của một tập, dùng chung cho chốt chặn ở gen-voice và dòng bước 4 của status.
// Luật cho gen hay không nằm ở duocGenGiong (lib/soat.mjs); file này chỉ đọc đĩa rồi gọi luật đó.

import fs from 'node:fs';
import path from 'node:path';
import {tepSoat} from './paths.mjs';
import {vanTay, docSoat, duocGenGiong} from './soat.mjs';

// E cần dir và script (kết quả của epPaths); epJson là nội dung episode.json hoặc null.
// Trả {duoc, lyDo, ghiChu}. "soat": "mien" dành cho tập đã có giọng trước khi có bước soát.
export const tinhTrangSoat = (E, epJson) => {
  if (epJson?.soat === 'mien') return {duoc: true, lyDo: 'được miễn soát', ghiChu: 'soát: miễn'};
  const file = path.join(E.dir, 'soat.md');
  const soat = fs.existsSync(file) ? docSoat(fs.readFileSync(file, 'utf8')) : null;
  const {duoc, lyDo} = duocGenGiong(soat, vanTay(tepSoat(E.script)));
  if (duoc) return {duoc, lyDo, ghiChu: 'soát: sạch'};
  // Số mục Cao mở chỉ nêu khi đó đúng là lý do từ chối.
  const soMo = lyDo.startsWith('còn ') ? soat.muc.filter((m) => m.muc === 'Cao' && m.trangThai === 'mở').length : 0;
  return {duoc, lyDo, ghiChu: soMo ? `soát: còn ${soMo} mục Cao mở` : `soát: ${lyDo}`};
};
