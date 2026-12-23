import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {docBangTen, tieuDeTuTap} from '../soat-kich-ban.mjs';

test('đọc bảng tên: tách tên và cách gọi, chỉ lấy bảng tên', () => {
  const md = `## Lịch
| Ngày | Việc |
|---|---|
| Đổng Văn | đi |

## Tên và xưng hô

| Tên | Cách gọi |
|---|---|
| Khương Dực | tôi; bà Đậu gọi "Tiểu Khương" |

## Khác
| Hà Lan | x |
`;
  const ten = docBangTen(md);
  assert.ok(ten.includes('Khương Dực'));
  assert.ok(ten.includes('Tiểu Khương'));
  assert.ok(!ten.join(' ').includes('Đổng Văn'));
  assert.ok(!ten.join(' ').includes('Hà Lan'));
});
test('outline không có bảng tên thì trả mảng rỗng', () => {
  assert.deepEqual(docBangTen('## Bảng tên\n\nchưa viết\n\n## Khác\n| a | b |\n|---|---|\n| c | d |'), []);
});

const tap = (oTieuDe) => `| Mục | Giá trị |\n|---|---|\n| Tiêu đề YouTube (một câu) | ${oTieuDe} |\n`;
test('tiêu đề trong tap.md được bỏ ghi chú duyệt', () => {
  assert.equal(tieuDeTuTap(tap('gợi ý, chưa duyệt: BẢY NHÁT BÚA: sáu nhát')), 'BẢY NHÁT BÚA: sáu nhát');
  assert.equal(tieuDeTuTap(tap('gợi ý: `LÒ THIÊU: tro \\| Truyện linh dị` (95 ký tự)')), 'LÒ THIÊU: tro | Truyện linh dị');
  assert.equal(tieuDeTuTap(tap('BẢY NỐT ĐỎ: gõ cửa / Truyện linh dị (chưa duyệt)')), 'BẢY NỐT ĐỎ: gõ cửa | Truyện linh dị');
});
test('ô tiêu đề trống hoặc không có thì trả null', () => {
  assert.equal(tieuDeTuTap(tap('')), null);
  assert.equal(tieuDeTuTap('không có bảng'), null);
});

// Chạy lệnh thật trên một bản chép của kho trong thư mục tạm, không đụng tập thật.
const GOC = path.resolve(import.meta.dirname, '../..');
const khoTam = (t, file) => {
  const goc = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'soat-')));
  t.after(() => fs.rmSync(goc, {recursive: true, force: true}));
  for (const f of ['scripts/soat-kich-ban.mjs', 'scripts/lib', 'stories/genres.json', 'channel/channel.json', 'channel/soat.json'])
    fs.cpSync(path.join(GOC, f), path.join(goc, f), {recursive: true});
  const tapDir = path.join(goc, 'episodes/linh-di/ld999-thu');
  fs.mkdirSync(path.join(tapDir, 'script'), {recursive: true});
  for (const [ten, noiDung] of Object.entries(file)) fs.writeFileSync(path.join(tapDir, ten), noiDung);
  const chay = (...co) => spawnSync(process.execPath, [path.join(goc, 'scripts/soat-kich-ban.mjs'), 'ld999', ...co], {encoding: 'utf8'});
  const soat = path.join(tapDir, 'soat.md');
  return {chay, soat, tapDir};
};
const OUTLINE = '## Bảng tên\n\n| Tên | Vai |\n|---|---|\n| Khương Dực | tôi |\n';

test('chưa có chương nào: thoát mã 1, không ghi gì', (t) => {
  const k = khoTam(t, {'outline.md': OUTLINE, 'script/loi-dan.tts.txt': 'Lời dẫn.'});
  const kq = k.chay('--ghi', '--chot');
  assert.equal(kq.status, 1);
  assert.match(kq.stderr, /chưa có chương nào/);
  assert.equal(fs.existsSync(k.soat), false);
});
test('outline.md không có bảng tên: thoát mã 1, không ghi gì', (t) => {
  const k = khoTam(t, {'outline.md': '# Dàn ý\n', 'script/ch01.tts.txt': 'Tôi đi.'});
  const kq = k.chay('--ghi');
  assert.equal(kq.status, 1);
  assert.match(kq.stderr, /chưa có bảng tên/);
  assert.equal(fs.existsSync(k.soat), false);
});
test('--ghi trên soat.md đã có giữ bảng Phát hiện, dòng Lớp đọc và mục đứng sau', (t) => {
  const k = khoTam(t, {'outline.md': OUTLINE, 'script/ch01.tts.txt': 'Tôi đi.'});
  assert.equal(k.chay('--ghi').status, 0);
  const sua = fs.readFileSync(k.soat, 'utf8')
    .replace('chưa chạy', 'cả tập')
    .replace(/(\|---\|.*\n)/, '$1| S1 | Cao | Khác | ch01:1 | "Tôi đi." | thử | thử | mở |\n');
  // tiêu đề mục gõ kiểu NFD vẫn phải nhận ra, không nối thêm phần thứ hai
  fs.writeFileSync(k.soat, `${sua.replace('## Bảng của lớp máy', '## Bảng của lớp máy'.normalize('NFD'))}\n## Ghi chú\n\ngiữ lại\n`);
  fs.writeFileSync(path.join(k.tapDir, 'script/ch01.tts.txt'), 'Tôi đi bảy ngày.');
  assert.equal(k.chay('--ghi').status, 0);
  const md = fs.readFileSync(k.soat, 'utf8');
  assert.equal(md.split('## Phát hiện')[1].split('## Bảng')[0], sua.split('## Phát hiện')[1].split('## Bảng')[0]);
  assert.match(md, /^- Lớp đọc: cả tập$/m);
  assert.equal(md.match(/^## Bảng của lớp máy$/gm).length, 1);
  assert.match(md, /bảy ngày/);
  assert.match(md, /## Ghi chú\n\ngiữ lại/);
});
test('--chot thay được dòng đầu file viết thụt, và vân tay gồm cả lời dẫn', (t) => {
  const k = khoTam(t, {'outline.md': OUTLINE, 'script/ch01.tts.txt': 'Tôi đi.', 'script/loi-dan.tts.txt': 'Chào bạn.'});
  assert.equal(k.chay('--ghi').status, 0);
  const vanTay = () => fs.readFileSync(k.soat, 'utf8').match(/Vân tay kịch bản: (\w+)/)[1];
  const cu = vanTay();
  fs.writeFileSync(k.soat, fs.readFileSync(k.soat, 'utf8').replace('- Vân tay', '  - Vân tay').replace(/- Ngày soát: .*/, '  - Ngày soát: 2000-01-01'));
  fs.writeFileSync(path.join(k.tapDir, 'script/loi-dan.tts.txt'), 'Chào các bạn.');
  assert.equal(k.chay('--chot').status, 0);
  assert.notEqual(vanTay(), cu);
  assert.doesNotMatch(fs.readFileSync(k.soat, 'utf8'), /2000-01-01/);
});

test('ba ô tiêu đề thật của pa001 đến pa003', () => {
  const o = {
    'chưa duyệt: [Truyện phá án] BẢY NHÁT BÚA: tôi nghe được tiếng cuối của người đã khuất':
      '[Truyện phá án] BẢY NHÁT BÚA: tôi nghe được tiếng cuối của người đã khuất',
    'chưa duyệt: [Truyện phá án] NGƯỜI KHÓC THUÊ: nửa đêm, tôi nghe tiếng gõ dưới hầm lò \\| Tiếng Gõ Nửa Đêm 2':
      '[Truyện phá án] NGƯỜI KHÓC THUÊ: nửa đêm, tôi nghe tiếng gõ dưới hầm lò | Tiếng Gõ Nửa Đêm 2',
    'chưa duyệt: [Truyện phá án] NGƯỜI VỀ DỰ GIỖ MÌNH: vậy ai nằm dưới mộ? \\| Tiếng Gõ Nửa Đêm 3':
      '[Truyện phá án] NGƯỜI VỀ DỰ GIỖ MÌNH: vậy ai nằm dưới mộ? | Tiếng Gõ Nửa Đêm 3',
  };
  for (const [vao, ra] of Object.entries(o)) assert.equal(tieuDeTuTap(tap(vao)), ra);
});
test('ô tiêu đề lẫn ghi chú không tách được thì coi là chưa có', () => {
  for (const o of [
    'chưa duyệt (đề xuất 2026-12-23 theo khuôn mới): [Truyện phá án] X: y. Bản cũ: Z',
    'chưa duyệt: [Truyện phá án] X: y. Bản cũ: Z',
    'gợi ý: `X: y` hoặc `X: z`',
    'gợi ý: `X: y`, câu móc còn yếu',
  ]) assert.equal(tieuDeTuTap(tap(o)), null, o);
});
test('dấu | chưa thoát trong ô tiêu đề không làm mất đuôi', () => {
  assert.equal(tieuDeTuTap(tap('MƯỢN MẶT: em tôi | Truyện linh dị')), 'MƯỢN MẶT: em tôi | Truyện linh dị');
});

test('bảng tiêu đề nêu từ rủi ro trong tiêu đề và chữ bìa', (t) => {
  const k = khoTam(t, {
    'outline.md': OUTLINE,
    'script/ch01.tts.txt': 'Tôi đi.',
    'dang-bai.md': '```\n[Truyện linh dị] XÁC CHẾT: ai giết\n```\n',
    'episode.json': JSON.stringify({thumbText: 'Vũng *máu*|đầu ngõ'}),
  });
  const kq = k.chay();
  assert.equal(kq.status, 0, kq.stderr);
  assert.match(kq.stdout, /\| tiêu đề \| xác chết \|/);
  assert.match(kq.stdout, /\| tiêu đề \| giết \|/);
  assert.match(kq.stdout, /\| chữ bìa \| máu \|/);
});
test('tiêu đề và chữ bìa sạch thì ghi rõ là không có từ rủi ro', (t) => {
  const k = khoTam(t, {'outline.md': OUTLINE, 'script/ch01.tts.txt': 'Tôi đi.', 'dang-bai.md': '```\nMƯỢN MẶT: em tôi\n```\n'});
  assert.match(k.chay().stdout, /Không có từ rủi ro trong tiêu đề và chữ bìa\./);
});
