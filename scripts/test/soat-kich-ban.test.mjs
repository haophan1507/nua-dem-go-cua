import {test} from 'node:test';
import assert from 'node:assert/strict';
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
