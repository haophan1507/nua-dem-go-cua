#!/usr/bin/env node
// Lớp máy của bước soát kịch bản trước giọng đọc (references/soat-truoc-giong.md). Không sửa kịch bản.
// Cách dùng:  node scripts/soat-kich-ban.mjs pa001 [--ghi] [--chot]
//   không cờ: in bốn bảng (tên, con số, từ rủi ro, tiêu đề với hai chương đầu)
//   --ghi:    tạo soat.md, hoặc thay phần "Bảng của lớp máy"; không đụng bảng Phát hiện
//   --chot:   ghi vân tay kịch bản hiện tại và ngày soát vào soat.md

import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {ROOT, CHANNEL, GENRES, epPaths, tepSoat, vanTayTap, channelName} from './lib/paths.mjs';
import {bangTen, bangSo, timTuRuiRo, tuTieuDeTrongChuong, docSoat} from './lib/soat.mjs';
import {kiemTieuDe, tachTieuDe} from './lib/tieu-de.mjs';

const MUC_MAY = '## Bảng của lớp máy';

// Mọi ô của bảng tên trong outline.md (mục "Bảng tên", "Tên và xưng hô", "Người và xưng hô"),
// cắt theo dấu câu để tên và cách gọi đứng riêng. Không có bảng thì trả mảng rỗng.
export const docBangTen = (outline) => {
  const dongs = outline.normalize('NFC').split(/\r?\n/);
  const hang = [];
  let trongMuc = false;
  for (const dong of dongs) {
    const l = dong.trim();
    if (l.startsWith('#')) {
      if (hang.length) break;
      trongMuc = /^#+.*(bảng tên|tên và |người và xưng hô)/i.test(l);
    } else if (trongMuc && l.startsWith('|')) hang.push(l);
    else if (hang.length) break;
  }
  return hang
    .slice(2) // dòng tiêu đề và dòng gạch
    .flatMap((l) => l.split(/[^\p{L}\p{M}\p{N} ]+/u))
    .map((s) => s.trim())
    .filter(Boolean);
};

// Tiêu đề trong ô "Tiêu đề YouTube" của tap.md, bỏ các ghi chú duyệt. Ô trống, không thấy, hoặc còn lẫn
// ghi chú không tách chắc chắn được thì trả null, coi như chưa có tiêu đề.
export const tieuDeTuTap = (tap) => {
  const dong = tap.normalize('NFC').split(/\r?\n/).find((l) => /^\|\s*Tiêu đề YouTube/.test(l));
  // Bảng có hai cột, nên dấu | chưa thoát bên trong ô giá trị vẫn là một phần của tiêu đề.
  let o = (dong?.trim().split(/(?<!\\)\|/).slice(2, -1).join('|') ?? '')
    .trim()
    .replace(/^(?:(?:gợi ý|chưa duyệt|chốt \d{4}-\d{2}-\d{2})\s*[,:]?\s*)+/i, '');
  // Tiêu đề đặt trong dấu `...` thì phía sau chỉ được có ghi chú trong ngoặc.
  if (o.includes('`')) o = o.match(/^`([^`]+)`(?:\s*\([^()]*\))*$/)?.[1] ?? '';
  o = o
    .replace(/\\\|/g, '|')
    .replace(/(?:\s*\([^()]*(?:chưa duyệt|ký tự|đổi tên)[^()]*\))+\s*$/i, '')
    .replace(/ \/ /g, ' | ') // vài tập ghi đuôi bằng dấu gạch chéo
    .trim();
  const conGhiChu = /gợi ý:|chưa duyệt|đề xuất \d{4}|theo khuôn|bản cũ|tiêu đề cũ/i.test(o);
  return o && !conGhiChu ? o : null;
};

// Thay phần "Bảng của lớp máy" trong soat.md, hoặc nối vào cuối nếu chưa có. Phần khác giữ nguyên.
const ghepBangMay = (md, phanMay) => {
  const dau = md.search(new RegExp(`^${MUC_MAY}[ \\t\\r]*$`, 'm'));
  if (dau < 0) return `${md.trimEnd()}\n\n${phanMay}`;
  const sau = md.slice(dau + MUC_MAY.length).search(/^## /m);
  const duoi = sau < 0 ? '' : `\n${md.slice(dau + MUC_MAY.length + sau)}`;
  return md.slice(0, dau) + phanMay + duoi;
};

// Ghi vân tay và ngày soát vào hai dòng đầu file. Thiếu một trong hai thì báo lỗi, không ghi nửa vời.
const chotSoat = (md, vt, ngay) => {
  const dongVanTay = /^([ \t]*- Vân tay kịch bản:[ \t]*)[0-9a-f]{16}/m;
  const dongNgay = /^([ \t]*- Ngày soát:).*?(\r?)$/m;
  if (!dongVanTay.test(md)) throw new Error('không thay được dòng "Vân tay kịch bản"');
  if (!dongNgay.test(md)) throw new Error('thiếu dòng "Ngày soát"');
  return md.replace(dongVanTay, `$1${vt}`).replace(dongNgay, `$1 ${ngay}$2`);
};

const doc = (f) => (fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : null);
const o = (v) => String(v).replace(/\|/g, '\\|');
const bang = (cot, hang) =>
  hang.length
    ? [cot, cot.map(() => '---'), ...hang].map((h) => `| ${h.map(o).join(' | ')} |`).join('\n')
    : 'Không tìm thấy dòng nào.';
const so = (f) => f.replace('.tts.txt', '');

const bangCacTen = (chuong, tenDanY, tuThuong) => {
  const ds = bangTen(chuong, tenDanY, tuThuong);
  const cuoi = (t) => t.split(' ').at(-1);
  const hang = ds.map((e) => {
    const giong = ds.filter((k) => k.ten !== e.ten && cuoi(k.ten) === cuoi(e.ten)).map((k) => k.ten);
    const ghiChu = [
      !e.coTrongDanY && 'không có trong bảng tên',
      e.soLan <= 2 && 'ít xuất hiện',
      giong.length && `gần giống ${giong.join(', ')}`,
    ].filter(Boolean);
    return [e.ten, e.soLan, e.chuong.map(so).join(', '), ghiChu.join('; ')];
  });
  return `### Tên riêng\n\n${bang(['Tên', 'Số lần', 'Chương', 'Cần xem'], hang)}`;
};

const bangCacSo = (chuong, donVi) => {
  const thuTu = (d) => donVi.indexOf(d);
  // sort giữ nguyên thứ tự chương và dòng trong cùng một đơn vị
  const hang = bangSo(chuong, donVi)
    .sort((a, b) => thuTu(a.donVi) - thuTu(b.donVi))
    .map((e) => [e.donVi, e.cum, `${so(e.f)}:${e.dong}`, e.cau]);
  return `### Con số\n\n${bang(['Đơn vị', 'Cụm số', 'Chỗ', 'Câu'], hang)}`;
};

const bangRuiRo = (chuong, tu, tepMoDau) => {
  const ds = timTuRuiRo(chuong, tu, 150, tepMoDau);
  const dem = chuong
    .map(({f}) => `${so(f)}: ${ds.filter((e) => e.f === f).length}`)
    .join(', ');
  const hang = ds.map((e) => [`${so(e.f)}:${e.dong}`, e.tu, e.moDau ? 'có' : '', e.cau]);
  return `### Từ rủi ro\n\nSố lần theo file: ${dem}.\n\n${bang(['Chỗ', 'Từ', 'Trong 150 chữ đầu', 'Câu'], hang)}`;
};

// Từ rủi ro nằm ngay trong tiêu đề hoặc chữ bìa (bản giao việc xếp mức Cao).
const ruiRoTrenBia = (tieuDe, chuBia, tu) => {
  const cho = [['tiêu đề', tieuDe], ['chữ bìa', chuBia?.replace(/\*/g, '').replace(/\|/g, ' ')]];
  const hang = cho.flatMap(([ten, text]) => (text ? timTuRuiRo([{f: ten, text}], tu).map((e) => [ten, e.tu]) : []));
  return hang.length
    ? bang(['Chỗ', 'Từ rủi ro'], hang)
    : 'Không có từ rủi ro trong tiêu đề và chữ bìa.';
};

const bangCuaTieuDe = (chuong, tieuDe, luat, {chuBia, tuRuiRo}) => {
  const moDau = chuong[0].text.trim().split(/\s+/).slice(0, 150).join(' ');
  const phan = ['### Tiêu đề với chương 1 và 2'];
  if (!tieuDe) phan.push('Chưa có tiêu đề trong dang-bai.md và tap.md, bỏ qua bảng từ của tiêu đề.');
  else {
    const {ten, moc} = tachTieuDe(tieuDe.ten);
    const loi = kiemTieuDe(tieuDe.ten, luat);
    phan.push(
      `Tiêu đề (lấy từ ${tieuDe.nguon}): ${tieuDe.ten}`,
      `Tên truyện: ${ten}. Câu móc: ${moc || 'chưa có'}.`,
      ...(loi.length ? [`Chưa đúng luật tiêu đề: ${loi.join('; ')}.`] : []),
      bang(
        ['Từ', 'Có trong chương 1 hoặc 2'],
        tuTieuDeTrongChuong(tieuDe.ten, chuong.slice(0, 2), []).map((e) => [e.tu, e.co ? 'có' : 'không']),
      ),
    );
  }
  phan.push(ruiRoTrenBia(tieuDe?.ten, chuBia, tuRuiRo));
  phan.push(`150 chữ mở đầu chương 1:\n\n> ${moDau}`);
  return phan.join('\n\n');
};

const main = (args) => {
  const la = args.filter((a) => a.startsWith('--') && a !== '--ghi' && a !== '--chot');
  if (la.length) throw new Error(`Không hiểu cờ ${la.join(', ')} (chỉ có --ghi và --chot)`);
  const ghi = args.includes('--ghi');
  const chot = args.includes('--chot');
  const E = epPaths(args.find((a) => !a.startsWith('--')));

  const tep = tepSoat(E.script);
  const chuong = tep.filter((t) => t.f.startsWith('ch'));
  if (!chuong.length) throw new Error(`${E.name}: chưa có chương nào trong script/, chưa soát được`);
  const tenDanY = docBangTen(doc(path.join(E.dir, 'outline.md')) ?? '');
  if (!tenDanY.length) throw new Error(`${E.name}: chưa có bảng tên trong outline.md, chưa soát được`);

  const cauHinh = JSON.parse(fs.readFileSync(path.join(CHANNEL, 'soat.json'), 'utf8'));
  const tuDangBai = doc(path.join(E.dir, 'dang-bai.md'))?.match(/```\n([^\n]+)\n```/)?.[1].trim();
  const tuTap = tuDangBai ? null : tieuDeTuTap(doc(path.join(E.dir, 'tap.md')) ?? '');
  const tieuDe = tuDangBai ? {ten: tuDangBai, nguon: 'dang-bai.md'} : tuTap && {ten: tuTap, nguon: 'tap.md'};
  const epJson = JSON.parse(doc(E.json) ?? '{}');
  const luat = {
    nhan: GENRES[E.id.slice(0, 2)]?.titleTag,
    tenKenh: channelName(),
    series: epJson.series,
  };

  const bonBang = [
    bangCacTen(tep, tenDanY, cauHinh.tuThuong),
    bangCacSo(tep, cauHinh.donVi),
    bangRuiRo(tep, cauHinh.tuRuiRo, tep[0].f),
    bangCuaTieuDe(chuong, tieuDe, luat, {chuBia: epJson.thumbText, tuRuiRo: cauHinh.tuRuiRo}),
  ].join('\n\n');

  if (!ghi && !chot) return console.log(`\n== ${E.name}: ${chuong.length} chương ==\n\n${bonBang}`);

  const file = path.join(E.dir, 'soat.md');
  const noi = path.relative(ROOT, file);
  const homNay = new Date().toLocaleDateString('sv'); // yyyy-mm-dd theo giờ máy
  const vt = vanTayTap(E.script);
  let md = doc(file)?.normalize('NFC') ?? null;

  if (ghi) {
    const phanMay = `${MUC_MAY}\n\n${bonBang}\n`;
    md = md === null ? `# Soát trước giọng: ${E.id}

- Ngày soát: ${homNay}
- Vân tay kịch bản: ${vt}
- Lớp đọc: chưa chạy

## Phát hiện

| Mã | Mức | Loại | Chỗ | Câu gốc | Vấn đề | Cách sửa | Trạng thái |
|---|---|---|---|---|---|---|---|

${phanMay}` : ghepBangMay(md, phanMay);
  }

  if (chot) {
    if (md === null) throw new Error(`Chưa có ${noi}, chạy với --ghi trước`);
    const soat = docSoat(md);
    if (!soat.hopLe) throw new Error(`Chưa chốt được ${noi}: ${soat.loi}`);
    try {
      md = chotSoat(md, vt, homNay);
    } catch (e) {
      throw new Error(`Chưa chốt được ${noi}: ${e.message}`);
    }
  }

  fs.writeFileSync(file, md);
  if (ghi) console.log(`Đã ghi bảng của lớp máy vào ${noi}`);
  if (chot) console.log(`Đã chốt ${noi}: vân tay ${vt}, ngày ${homNay}`);
};

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    main(process.argv.slice(2));
  } catch (e) {
    console.error(e.message);
    process.exit(1);
  }
}
