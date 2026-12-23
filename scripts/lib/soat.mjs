// Lõi bước soát kịch bản trước giọng đọc. Mọi hàm đều thuần: không đọc ghi file.
// Danh sách từ, đơn vị đếm và tên trong dàn ý do nơi gọi truyền vào.
// Chuong = {f: 'ch01.tts.txt', text: string}

import {createHash} from 'node:crypto';

const chuanHoa = (s) =>
  s.normalize('NFC').replace(/\r\n/g, '\n').split('\n').map((l) => l.trimEnd()).join('\n').replace(/\n+$/, '');
const thuong = (s) => s.normalize('NFC').toLowerCase();
const thoat = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const xep = (chuong) =>
  [...chuong].sort((a, b) => a.f.localeCompare(b.f)).map(({f, text}) => ({f, text: chuanHoa(text)}));

// Mẫu khớp nguyên chữ cho một trong các từ hay cụm từ, cụm dài được thử trước.
const nhomTu = (ds) =>
  ds.map((t) => thoat(thuong(t)).replace(/ +/g, '\\s+')).sort((a, b) => b.length - a.length).join('|');

// Các câu của một chương, kèm số dòng (từ 1) và vị trí đầu câu trong chương.
const cacCau = (text) => {
  const kq = [];
  let dau = 0;
  text.split('\n').forEach((line, i) => {
    for (const m of line.matchAll(/\S.*?(?:[.!?…]+["”'’]?(?=\s|$)|$)/g))
      kq.push({dong: i + 1, cau: m[0], viTri: dau + m.index});
    dau += line.length + 1;
  });
  return kq;
};

export const vanTay = (chuong) => {
  const hash = createHash('sha256');
  for (const {f, text} of xep(chuong)) hash.update(`${f}\0${text}\0`);
  return hash.digest('hex').slice(0, 16);
};

// Tên riêng: hai, ba chữ viết hoa liền nhau. Các từ thường đứng đầu chuỗi ("Rồi", "Bà") được cắt bỏ
// để không mất tên đi ngay sau chúng. Mục bỏ qua có dấu cách là cả một cụm (tên kênh, tên series):
// cụm ấy được xóa khỏi chữ trước khi dò.
export const bangTen = (chuong, tenDanY, tuThuong) => {
  const boQua = new Set(tuThuong.map((t) => t.normalize('NFC')));
  const danY = tenDanY.map((t) => ` ${t.normalize('NFC')} `);
  const ten = new Map();
  const cumBoQua = [...boQua].filter((t) => t.includes(' '));
  for (const {f, text: goc} of xep(chuong)) {
    const text = cumBoQua.reduce((s, c) => s.replaceAll(c, '.'), goc);
    for (const [chuoi] of text.matchAll(/(?<!\p{L})\p{Lu}\p{Ll}+(?: \p{Lu}\p{Ll}+)+(?!\p{L})/gu)) {
      const chu = chuoi.split(' ');
      while (chu.length && boQua.has(chu[0])) chu.shift();
      for (let i = 0; i < chu.length; i += 3) {
        const cum = chu.slice(i, i + 3);
        if (cum.length < 2 || boQua.has(cum[0])) continue;
        const t = cum.join(' ');
        const e = ten.get(t) ?? {soLan: 0, chuong: new Set()};
        e.soLan++;
        e.chuong.add(f);
        ten.set(t, e);
      }
    }
  }
  return [...ten]
    .map(([t, e]) => ({ten: t, soLan: e.soLan, chuong: [...e.chuong], coTrongDanY: danY.some((d) => d.includes(` ${t} `))}))
    .sort((a, b) => b.soLan - a.soLan);
};

const SO = 'một|hai|ba|bốn|tư|năm|lăm|sáu|bảy|tám|chín|mười|mươi|trăm|nghìn|ngàn|vạn|triệu|vài|mấy|nửa|chục|dăm';
// Những chữ chỉ là số khi nằm giữa hay cuối một số ghép ("ngày mốt" thì không phải).
// "không" chỉ tính khi đứng ngay trước "trăm" ("một nghìn không trăm năm mươi").
const SO_NOI = 'mốt|linh|lẻ|nhăm|tỷ|không\\s+trăm';

export const bangSo = (chuong, donVi) => {
  donVi = donVi.filter((d) => d.trim()); // chuỗi rỗng sẽ tạo một nhánh mẫu khớp mọi chỗ
  if (!donVi.length) return [];
  const goc = new Map(donVi.map((d) => [thuong(d), d]));
  const mau = new RegExp(
    `(?<![\\p{L}\\p{N}])(?:${SO})(?:\\s+(?:${SO}|${SO_NOI}))*\\s+(${nhomTu(donVi)})(?![\\p{L}\\p{N}])`,
    'giu',
  );
  return xep(chuong).flatMap(({f, text}) =>
    cacCau(text).flatMap(({dong, cau}) =>
      [...cau.matchAll(mau)].map((m) => ({donVi: goc.get(thuong(m[1]).replace(/\s+/g, ' ')), cum: m[0], f, dong, cau})),
    ),
  );
};

const demChu = (s) => s.split(/\s+/).filter((c) => /[\p{L}\p{N}]/u.test(c)).length;

// tepMoDau: tên file người nghe nghe đầu tiên, khi nó không đứng đầu theo thứ tự tên.
export const timTuRuiRo = (chuong, tu, soChuMoDau = 150, tepMoDau) => {
  tu = tu.filter((t) => t.trim());
  if (!tu.length) return [];
  const goc = new Map(tu.map((t) => [thuong(t), t]));
  const mau = new RegExp(`(?<![\\p{L}\\p{N}])(?:${nhomTu(tu)})(?![\\p{L}\\p{N}])`, 'giu');
  return xep(chuong).flatMap(({f, text}, i) =>
    cacCau(text).flatMap(({dong, cau, viTri}) =>
      [...cau.matchAll(mau)].map((m) => ({
        tu: goc.get(thuong(m[0]).replace(/\s+/g, ' ')),
        f,
        dong,
        cau,
        moDau: (tepMoDau ? f === tepMoDau : i === 0) && demChu(text.slice(0, viTri + m.index)) < soChuMoDau,
      })),
    ),
  );
};

const cacChu = (s) => thuong(s).match(/[\p{L}\p{N}]+/gu) ?? [];

// Từng chữ của tên truyện và câu móc có nằm trong hai chương đầu không.
// Nhãn "[...]" ở đầu và đuôi "| ..." của series không tính.
export const tuTieuDeTrongChuong = (tieuDe, haiChuongDau, tuBoQua) => {
  const boQua = new Set(tuBoQua.map(thuong));
  const co = new Set(haiChuongDau.flatMap(({text}) => cacChu(text)));
  const than = tieuDe.replace(/^\s*\[[^\]]*\]/, '').split('|')[0];
  return [...new Set(cacChu(than))].filter((t) => !boQua.has(t)).map((t) => ({tu: t, co: co.has(t)}));
};

const COT = ['Mã', 'Mức', 'Loại', 'Chỗ', 'Câu gốc', 'Vấn đề', 'Cách sửa', 'Trạng thái'];

const oCuaDong = (dong) =>
  dong.startsWith('|') && dong.endsWith('|') && dong.length > 1
    ? dong.slice(1, -1).split(/(?<!\\)\|/).map((o) => o.trim())
    : null;

// Một dòng trông như một phát hiện: ô đầu là mã S<số> hoặc ô thứ hai là mức. Nhận cả dòng mất dấu |,
// chữ thường và chữ in đậm.
const giongPhatHien = (dong) => {
  if (!dong.includes('|')) return false;
  const [dau, hai] = dong.trim().replace(/^\||\|$/g, '').split(/(?<!\\)\|/).map((o) => o.replaceAll('*', '').trim());
  return /^s\d+$/i.test(dau) || /^(cao|vừa)$/i.test(hai ?? '');
};

// Đọc soat.md. Sai khuôn ở đâu cũng trả hopLe: false kèm lý do, không bỏ qua lặng lẽ.
export const docSoat = (md) => {
  const text = chuanHoa(md.replace(/^\uFEFF/, ''));
  const sai = (loi) => ({hopLe: false, loi, muc: []});
  const vt = text.match(/^[ \t]*- Vân tay kịch bản:(.*)$/m)?.[1].trim();
  if (vt === undefined) return sai('soat.md thiếu dòng "Vân tay kịch bản" (16 ký tự hex)');
  if (!/^[0-9a-f]{16}$/.test(vt)) return sai('soat.md: dòng "Vân tay kịch bản" sai khuôn (cần đúng 16 ký tự hex viết thường)');
  const lopDoc = text.match(/^[ \t]*- Lớp đọc:[ \t]*(\S.*)$/m)?.[1].trim();
  if (!lopDoc) return sai('soat.md thiếu dòng "Lớp đọc"');

  const saiBang = (ly) => sai(`soat.md: bảng Phát hiện sai khuôn, ${ly}`);
  const dongs = text.split('\n');
  const dau = dongs.indexOf('## Phát hiện');
  if (dau < 0) return saiBang('không thấy mục "## Phát hiện"');
  if (dongs.filter((l) => /^#{2,}\s*Phát hiện/.test(l)).length > 1) return saiBang('có hơn một mục "Phát hiện"');
  const sau = dongs.findIndex((l, i) => i > dau && l.startsWith('## '));
  const cuoiMuc = sau < 0 ? dongs.length : sau;
  const trongMuc = dongs.slice(dau + 1, cuoiMuc).map((l) => l.trim());
  // Phát hiện nằm lạc ngoài bảng sẽ không được đọc, nên phải từ chối cả file.
  const lac =
    [...dongs.slice(0, dau), ...dongs.slice(cuoiMuc)].find(giongPhatHien) ??
    trongMuc.find((l) => !l.includes('|') && /^\**s\d+(?!\d)/i.test(l));
  if (lac !== undefined) return saiBang(`dòng phát hiện nằm ngoài bảng: ${lac.trim()}`);
  const bang = trongMuc.filter((l) => l.includes('|'));

  const [tieuDe, gach, ...hang] = bang;
  if (oCuaDong(tieuDe ?? '')?.join('|') !== COT.join('|')) return saiBang(`dòng tiêu đề phải đủ các cột: ${COT.join(', ')}`);
  if (!oCuaDong(gach ?? '')?.every((o) => /^:?-+:?$/.test(o))) return saiBang('thiếu dòng gạch dưới tiêu đề');

  const muc = [];
  for (const l of hang) {
    const o = oCuaDong(l);
    if (o?.length !== COT.length) return saiBang(`dòng không đủ ${COT.length} cột: ${l}`);
    const [ma, mucDo] = o;
    const trangThai = o[7].match(/^(mở|đã sửa|bỏ qua(?=$|\s*[:,(]))/)?.[1];
    if (!ma) return saiBang(`dòng thiếu Mã: ${l}`);
    if (mucDo !== 'Cao' && mucDo !== 'Vừa') return saiBang(`mục ${ma} có Mức "${mucDo}", chỉ nhận Cao hoặc Vừa`);
    // Chỉ "bỏ qua" được ghi thêm lý do phía sau.
    if (!trangThai || (trangThai !== 'bỏ qua' && o[7] !== trangThai))
      return saiBang(`mục ${ma} có Trạng thái "${o[7]}", chỉ nhận mở, đã sửa hoặc bỏ qua`);
    muc.push({ma, muc: mucDo, trangThai});
  }
  return {hopLe: true, vanTay: vt, lopDoc, muc};
};

export const duocGenGiong = (soat, vanTayHienTai) => {
  const tuChoi = (lyDo) => ({duoc: false, lyDo});
  if (!soat) return tuChoi('chưa có soat.md');
  if (!soat.hopLe) return tuChoi(soat.loi);
  if (soat.vanTay !== vanTayHienTai) return tuChoi('kịch bản đã đổi sau lần soát');
  // Bảng Phát hiện rỗng chỉ có nghĩa khi trợ lý đã đọc kịch bản.
  if (soat.lopDoc.trim().toLowerCase().startsWith('chưa chạy')) return tuChoi('lớp đọc chưa chạy');
  const mo = soat.muc.filter((m) => m.muc === 'Cao' && m.trangThai === 'mở');
  if (mo.length) return tuChoi(`còn ${mo.length} mục Cao chưa xử lý: ${mo.map((m) => m.ma).join(', ')}`);
  return {duoc: true, lyDo: 'đã soát'};
};
