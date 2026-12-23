import {test} from 'node:test';
import assert from 'node:assert/strict';
import {kiemTieuDe, tachTieuDe} from '../lib/tieu-de.mjs';

const le = {nhan: 'Truyện linh dị', tenKenh: 'Nửa Đêm Gõ Cửa'};
const series = (no) => ({nhan: 'Truyện phá án', tenKenh: 'Nửa Đêm Gõ Cửa', series: {name: 'Tiếng Gõ Nửa Đêm', no}});
const dai = (s) => [...s.normalize('NFC')].length;
const PA = '[Truyện phá án] NGƯỜI KHÓC THUÊ: tôi nghe tiếng cuối của người đã khuất';

// đúng một lỗi, có chữ `can`
const motLoi = (tieuDe, opts, can) => {
  const loi = kiemTieuDe(tieuDe, opts);
  assert.equal(loi.length, 1, loi.join(' / '));
  assert.ok(loi[0].includes(can), loi[0]);
};

test('đạt khuôn truyện lẻ', () => {
  assert.deepEqual(kiemTieuDe('[Truyện linh dị] MƯỢN MẶT: sáng ra em tôi không còn mặt', le), []);
});
test('thiếu nhãn đầu', () => {
  motLoi('MƯỢN MẶT: sáng ra em tôi không còn mặt', le, 'phải mở đầu bằng "[Truyện linh dị]"');
});
test('câu móc dài', () => {
  const moc = 'a'.repeat(46);
  motLoi(`[Truyện linh dị] MƯỢN MẶT: ${moc}`, le, 'câu móc 46 ký tự (tối đa 45)');
});
test('quá 100 ký tự', () => {
  const dau = '[Truyện linh dị] ', cuoi = ': sáng ra em tôi không còn mặt';
  const tieuDe = dau + 'M'.repeat(101 - dai(dau + cuoi)) + cuoi;
  assert.equal(dai(tieuDe), 101);
  motLoi(tieuDe, le, '101 ký tự (tối đa 100)');
});
test('không có câu móc', () => {
  motLoi('[Truyện linh dị] MƯỢN MẶT', le, 'thiếu câu móc');
});
test('còn tên kênh', () => {
  motLoi('[Truyện linh dị] MƯỢN MẶT: chuyện ở Nửa Đêm Gõ Cửa', le, 'còn tên kênh');
});
test('series tập 2 có đuôi', () => {
  assert.deepEqual(kiemTieuDe(`${PA} | Tiếng Gõ Nửa Đêm 2`, series(2)), []);
});
test('series tập 2 bỏ đuôi vẫn đạt', () => {
  assert.deepEqual(kiemTieuDe(PA, series(2)), []);
});
test('series tập 1 có đuôi', () => {
  motLoi(`${PA} | Tiếng Gõ Nửa Đêm 1`, series(1), 'tập 1 không ghi series');
});
test('series đuôi ghi sai số tập', () => {
  motLoi(`${PA} | Tiếng Gõ Nửa Đêm 3`, series(2), 'đuôi series phải là "| Tiếng Gõ Nửa Đêm 2"');
});
test('độ dài đếm sau khi chuẩn hóa NFC', () => {
  assert.deepEqual(kiemTieuDe(`[Truyện linh dị] MƯỢN MẶT: ${'ề'.repeat(45)}`.normalize('NFD'), le), []);
});
test('tách tiêu đề thành bốn phần', () => {
  assert.deepEqual(tachTieuDe(`${PA} | Tiếng Gõ Nửa Đêm 2`),
    {nhan: 'Truyện phá án', ten: 'NGƯỜI KHÓC THUÊ', moc: 'tôi nghe tiếng cuối của người đã khuất', duoi: 'Tiếng Gõ Nửa Đêm 2'});
  assert.deepEqual(tachTieuDe('MƯỢN MẶT'), {nhan: '', ten: 'MƯỢN MẶT', moc: '', duoi: ''});
});
test('truyện lẻ không có đuôi', () => {
  motLoi('[Truyện linh dị] MƯỢN MẶT: em tôi | Truyện linh dị', le, 'truyện lẻ không có đuôi');
  motLoi('[Truyện linh dị] MƯỢN MẶT: em tôi | Truyện linh dị', {...le, series: null}, 'truyện lẻ không có đuôi');
});
test('thiếu tên truyện', () => {
  motLoi('[Truyện linh dị] : sáng ra em tôi', le, 'thiếu tên truyện');
  motLoi('[Truyện linh dị]: sáng ra em tôi', le, 'thiếu tên truyện');
});
