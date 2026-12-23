import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {tepSoat} from '../lib/paths.mjs';
import {vanTay} from '../lib/soat.mjs';
import {tinhTrangSoat} from '../lib/cho-gen.mjs';

// Tập giả trong thư mục tạm, không đụng tới thư mục tập thật.
const tapGia = (t, {soat} = {}) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'cho-gen-'));
  t.after(() => fs.rmSync(dir, {recursive: true, force: true}));
  const script = path.join(dir, 'script');
  fs.mkdirSync(script);
  fs.writeFileSync(path.join(script, 'ch01.tts.txt'), 'Đêm ấy trời mưa.\n');
  fs.writeFileSync(path.join(script, 'loi-dan.tts.txt'), 'Chào bạn.\n');
  if (soat !== undefined) fs.writeFileSync(path.join(dir, 'soat.md'), soat);
  return {dir, script};
};

const soatMd = (vt, {lopDoc = 'đã chạy', hang = []} = {}) => `# Soát trước giọng

- Ngày soát: 2026-12-23
- Vân tay kịch bản: ${vt}
- Lớp đọc: ${lopDoc}

## Phát hiện

| Mã | Mức | Loại | Chỗ | Câu gốc | Vấn đề | Cách sửa | Trạng thái |
|---|---|---|---|---|---|---|---|
${hang.join('\n')}
`;
const cao = (ma, trangThai) => `| ${ma} | Cao | tên | ch01:1 | câu | lỗi | sửa | ${trangThai} |`;

// Ghi soat.md khớp vân tay của chính tập giả.
const chot = (E, tuyChon) => fs.writeFileSync(path.join(E.dir, 'soat.md'), soatMd(vanTay(tepSoat(E.script)), tuyChon));

test('tepSoat gồm cả lời dẫn, đúng khuôn {f, text}', (t) => {
  const E = tapGia(t);
  assert.deepEqual(tepSoat(E.script).map((x) => x.f), ['loi-dan.tts.txt', 'ch01.tts.txt']);
  assert.equal(tepSoat(E.script)[1].text, 'Đêm ấy trời mưa.\n');
});

test('tập được miễn thì cho gen, kể cả khi không có soat.md', (t) => {
  const kq = tinhTrangSoat(tapGia(t), {soat: 'mien'});
  assert.equal(kq.duoc, true);
  assert.equal(kq.ghiChu, 'soát: miễn');
});

test('chưa có soat.md thì từ chối', (t) => {
  const kq = tinhTrangSoat(tapGia(t), {});
  assert.deepEqual(kq, {duoc: false, lyDo: 'chưa có soat.md', ghiChu: 'soát: chưa có soat.md'});
});

test('soát sạch thì cho gen; sửa lời dẫn thì phải soát lại', (t) => {
  const E = tapGia(t);
  chot(E);
  assert.equal(tinhTrangSoat(E, null).duoc, true);
  assert.equal(tinhTrangSoat(E, null).ghiChu, 'soát: sạch');
  fs.writeFileSync(path.join(E.script, 'loi-dan.tts.txt'), 'Chào các bạn.\n');
  assert.equal(tinhTrangSoat(E, null).duoc, false);
  assert.equal(tinhTrangSoat(E, null).ghiChu, 'soát: kịch bản đã đổi sau lần soát');
});

test('còn mục Cao mở thì ghi số mục', (t) => {
  const E = tapGia(t);
  chot(E, {hang: [cao('S1', 'mở'), cao('S2', 'mở'), cao('S3', 'đã sửa')]});
  const kq = tinhTrangSoat(E, {});
  assert.equal(kq.duoc, false);
  assert.match(kq.lyDo, /S1, S2/);
  assert.equal(kq.ghiChu, 'soát: còn 2 mục Cao mở');
});

test('lớp đọc chưa chạy hoặc soat.md sai khuôn thì ghi đúng lý do', (t) => {
  const E = tapGia(t);
  chot(E, {lopDoc: 'chưa chạy'});
  assert.equal(tinhTrangSoat(E, {}).ghiChu, 'soát: lớp đọc chưa chạy');
  fs.writeFileSync(path.join(E.dir, 'soat.md'), 'linh tinh\n');
  const kq = tinhTrangSoat(E, {});
  assert.equal(kq.duoc, false);
  assert.match(kq.ghiChu, /^soát: soat\.md thiếu dòng/);
});
