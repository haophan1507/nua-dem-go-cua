import {test} from 'node:test';
import assert from 'node:assert/strict';
import {vanTay, bangTen, bangSo, timTuRuiRo, tuTieuDeTrongChuong, docSoat, duocGenGiong} from '../lib/soat.mjs';

const ch = (n, text) => ({f: `ch0${n}.tts.txt`, text});
const DON_VI = ['tuổi', 'năm', 'ngày', 'đêm', 'người', 'nhát', 'quả', 'trang'];

const MAU = `# Soát trước giọng: pa001

- Ngày soát: 2026-12-24
- Vân tay kịch bản: 3f9a1c0b7d2e4a68
- Lớp đọc: cả tập

## Phát hiện

| Mã | Mức | Loại | Chỗ | Câu gốc | Vấn đề | Cách sửa | Trạng thái |
|---|---|---|---|---|---|---|---|
| S1 | Cao | Con số lệch | ch08:47 | "Bốn chỗ còn trống." | Chương 6 đã biết tên Sinh | Đổi thành "ba chỗ" | đã sửa |

## Bảng của lớp máy
`;
const dong = (ma, muc, trangThai) => `| ${ma} | ${muc} | Khác | ch01:1 | câu | vấn đề | cách sửa | ${trangThai} |`;
const voiDong = (...rows) => MAU.replace(/\| S1 .*\n/, rows.map((r) => r + '\n').join(''));
const VT = '3f9a1c0b7d2e4a68';

test('vân tay không đổi khi chỉ khác khoảng trắng cuối dòng và \\r\\n', () => {
  const a = [ch(1, 'Đêm ấy trời mưa.\nTôi đi.\n')];
  const b = [ch(1, 'Đêm ấy trời mưa.  \r\nTôi đi.\t\r\n\r\n\r\n'.normalize('NFD'))];
  assert.equal(vanTay(a), vanTay(b));
  assert.match(vanTay(a), /^[0-9a-f]{16}$/);
});
test('vân tay đổi khi đổi một chữ', () => {
  assert.notEqual(vanTay([ch(1, 'Tôi đi.')]), vanTay([ch(1, 'Tôi về.')]));
});
test('bảng số nhận "bảy nhát búa", "sáu tuổi"', () => {
  const kq = bangSo([ch(1, 'Đầu bị bảy nhát búa.\nNăm ấy. Nó mới sáu tuổi thôi.')], DON_VI);
  assert.deepEqual(kq, [
    {donVi: 'nhát', cum: 'bảy nhát', f: 'ch01.tts.txt', dong: 1, cau: 'Đầu bị bảy nhát búa.'},
    {donVi: 'tuổi', cum: 'sáu tuổi', f: 'ch01.tts.txt', dong: 2, cau: 'Nó mới sáu tuổi thôi.'},
  ]);
});
test('bảng số nhận số ghép, kể cả đầu câu', () => {
  const kq = bangSo([ch(1, 'Hai mươi ba tuổi, mười hai quả, bảy mươi mốt trang, một trăm linh năm ngày.')], DON_VI);
  assert.deepEqual(kq.map((x) => x.cum), ['Hai mươi ba tuổi', 'mười hai quả', 'bảy mươi mốt trang', 'một trăm linh năm ngày']);
});
test('bảng số không nhận "ba tôi đi vắng", "năm ấy trời rét"', () => {
  assert.deepEqual(bangSo([ch(1, 'Ba tôi đi vắng. Năm ấy trời rét. Ngày mốt người ta về.')], DON_VI), []);
});
test('bảng tên đánh dấu tên không có trong dàn ý', () => {
  const kq = bangTen([ch(1, 'Hôm ấy Đậu Bình An về. Rồi Trần Văn Tư hỏi Bình An.'), ch(2, 'Đậu Bình An đi.')], ['Đậu Bình An'], ['Hôm', 'Rồi']);
  assert.deepEqual(kq, [
    {ten: 'Đậu Bình An', soLan: 2, chuong: ['ch01.tts.txt', 'ch02.tts.txt'], coTrongDanY: true},
    {ten: 'Trần Văn Tư', soLan: 1, chuong: ['ch01.tts.txt'], coTrongDanY: false},
    {ten: 'Bình An', soLan: 1, chuong: ['ch01.tts.txt'], coTrongDanY: true},
  ]);
});
test('từ rủi ro: moDau chỉ đúng trong 150 chữ đầu chương 1', () => {
  const dem = 'chữ '.repeat(150);
  const kq = timTuRuiRo([ch(3, 'Thấy máu trên sàn.'), ch(1, `Máu chảy.\n${dem}máu`)], ['máu']);
  assert.deepEqual(kq.map(({f, dong, moDau}) => [f, dong, moDau]), [
    ['ch01.tts.txt', 1, true],
    ['ch01.tts.txt', 2, false],
    ['ch03.tts.txt', 1, false],
  ]);
  assert.equal(kq[0].tu, 'máu');
  assert.equal(kq[0].cau, 'Máu chảy.');
});
test('từ rủi ro chỉ khớp nguyên chữ', () => {
  assert.deepEqual(timTuRuiRo([ch(1, 'Cái xác xơ. Xác xác.')], ['xá']), []);
});
test('từ của tiêu đề: "KIỆU HOA" có trong chương 1, "LÒ THIÊU" không có', () => {
  const hai = [ch(1, 'Chiếc kiệu hoa dừng trước cổng.'), ch(2, 'Trời sáng.')];
  const kq = tuTieuDeTrongChuong('[Truyện linh dị] KIỆU HOA: cái lò thiêu | Series 2', hai, ['cái']);
  assert.deepEqual(kq, [
    {tu: 'kiệu', co: true},
    {tu: 'hoa', co: true},
    {tu: 'lò', co: false},
    {tu: 'thiêu', co: false},
  ]);
});
test('docSoat đọc khuôn mẫu', () => {
  assert.deepEqual(docSoat(MAU), {hopLe: true, vanTay: VT, lopDoc: 'cả tập', muc: [{ma: 'S1', muc: 'Cao', trangThai: 'đã sửa'}]});
  assert.deepEqual(docSoat(MAU.replace(/\n/g, '\r\n')), docSoat(MAU));
});
test('docSoat nhận "bỏ qua" kèm lý do và dấu | đã thoát trong ô', () => {
  const kq = docSoat(voiDong(dong('S1', 'Vừa', 'bỏ qua: cố ý').replace('câu', 'a \\| b')));
  assert.deepEqual(kq.muc, [{ma: 'S1', muc: 'Vừa', trangThai: 'bỏ qua'}]);
});
test('docSoat với file thiếu dòng vân tay', () => {
  const kq = docSoat(MAU.replace(/- Vân tay.*\n/, ''));
  assert.equal(kq.hopLe, false);
  assert.ok(kq.loi.includes('thiếu dòng "Vân tay kịch bản"'), kq.loi);
});
test('docSoat với file thiếu dòng "Lớp đọc" hoặc để trống', () => {
  for (const md of [MAU.replace(/- Lớp đọc.*\n/, ''), MAU.replace('- Lớp đọc: cả tập', '- Lớp đọc:   ')]) {
    const kq = docSoat(md);
    assert.equal(kq.hopLe, false);
    assert.ok(kq.loi.includes('thiếu dòng "Lớp đọc"'), kq.loi);
  }
});
test('docSoat với bảng lệch cột hoặc sai khuôn', () => {
  const hong = {
    'thiếu cột Trạng thái': MAU.replace(' Trạng thái |', '').replace('|---|\n', '|\n').replace(' đã sửa |', ''),
    'dòng thiếu một ô': voiDong('| S2 | Cao | Khác | ch01:1 | câu | vấn đề | mở |'),
    'dòng mất dấu | đầu': voiDong(dong('S2', 'Cao', 'mở').slice(2)),
    'mức lạ': voiDong(dong('S2', 'cao lắm', 'mở')),
    'trạng thái lạ': voiDong(dong('S2', 'Cao', 'xong')),
    'thiếu dòng gạch': MAU.replace('|---|---|---|---|---|---|---|---|\n', ''),
    'thiếu mục Phát hiện': MAU.replace('## Phát hiện', '## Ghi chú'),
  };
  for (const [ten, md] of Object.entries(hong)) {
    const kq = docSoat(md);
    assert.equal(kq.hopLe, false, ten);
    assert.ok(kq.loi.includes('bảng Phát hiện sai khuôn'), `${ten}: ${kq.loi}`);
  }
});

const khongDuoc = (soat, vt, can) => {
  const kq = duocGenGiong(soat, vt);
  assert.equal(kq.duoc, false);
  assert.ok(kq.lyDo.includes(can), kq.lyDo);
};
test('duocGenGiong(null)', () => khongDuoc(null, VT, 'chưa có soat.md'));
test('duocGenGiong khi vân tay khác', () => khongDuoc(docSoat(MAU), '0000000000000000', 'kịch bản đã đổi sau lần soát'));
test('duocGenGiong khi còn mục Cao mở', () => {
  khongDuoc(docSoat(voiDong(dong('S1', 'Cao', 'đã sửa'), dong('S2', 'Cao', 'mở'))), VT, 'còn 1 mục Cao chưa xử lý: S2');
});
test('duocGenGiong khi soat.md sai khuôn', () => {
  const soat = docSoat('# rỗng');
  khongDuoc(soat, VT, soat.loi);
});
test('duocGenGiong khi mọi mục Cao đã xong, còn mục Vừa mở', () => {
  const soat = docSoat(voiDong(dong('S1', 'Cao', 'đã sửa'), dong('S2', 'Cao', 'bỏ qua'), dong('S3', 'Vừa', 'mở')));
  assert.equal(duocGenGiong(soat, VT).duoc, true);
});
const lopDoc = (giaTri, ...rows) => docSoat(voiDong(...rows).replace('- Lớp đọc: cả tập', `- Lớp đọc: ${giaTri}`));
test('duocGenGiong khi lớp đọc chưa chạy, kể cả bảng Phát hiện rỗng', () => {
  khongDuoc(lopDoc('chưa chạy'), VT, 'lớp đọc chưa chạy');
  khongDuoc(lopDoc('Chưa Chạy'.normalize('NFD')), VT, 'lớp đọc chưa chạy');
});
test('duocGenGiong xét lớp đọc sau vân tay, trước mục Cao', () => {
  const soat = lopDoc('chưa chạy', dong('S2', 'Cao', 'mở'));
  khongDuoc(soat, '0000000000000000', 'kịch bản đã đổi sau lần soát');
  khongDuoc(soat, VT, 'lớp đọc chưa chạy');
});
test('duocGenGiong khi lớp đọc chỉ đọc vài chương và không còn mục Cao mở', () => {
  assert.equal(duocGenGiong(lopDoc('chương 3, 7', dong('S1', 'Cao', 'đã sửa')), VT).duoc, true);
});

// Dòng S2 còn mở nằm ngoài bảng Phát hiện thì không được lặng lẽ bỏ qua.
const S2 = dong('S2', 'Cao', 'mở');
const biTuChoi = (md, ten) => {
  const kq = docSoat(md);
  assert.equal(kq.hopLe, false, ten);
  assert.ok(kq.loi.includes('bảng Phát hiện sai khuôn'), `${ten}: ${kq.loi}`);
  assert.equal(duocGenGiong(kq, VT).duoc, false, ten);
};
test('docSoat từ chối dòng phát hiện nối ở cuối file', () => {
  biTuChoi(`${MAU}\n${S2}\n`, 'đủ dấu |');
  biTuChoi(`${MAU}\n${S2.slice(2)}\n`, 'mất dấu | đầu');
  biTuChoi(`${MAU}\n${dong('', 'Vừa', 'mở')}\n`, 'thiếu Mã');
  biTuChoi(`${MAU}\n${dong('S2', 'cao', 'mở')}\n`, 'mức gõ sai');
});
test('docSoat từ chối dòng phát hiện sau một tiêu đề lạc trong mục Phát hiện', () => {
  biTuChoi(voiDong(dong('S1', 'Cao', 'đã sửa'), '', '## Chương 8', '', S2), 'tiêu đề lạc');
});
test('docSoat từ chối mục "## Phát hiện" thứ hai', () => {
  biTuChoi(`${MAU}\n## Phát hiện\n\n${S2}\n`, 'mục thứ hai');
  biTuChoi(`${MAU}\n## Phát hiện lần 2\n\nKhông có gì.\n`, 'mục thứ hai không có bảng');
});
test('docSoat từ chối dòng chữ bắt đầu bằng S<số> trong mục Phát hiện', () => {
  biTuChoi(voiDong(dong('S1', 'Cao', 'đã sửa'), '', 'S2 Cao: chưa sửa chỗ này'), 'dòng chữ');
});
test('docSoat không từ chối các bảng của lớp máy', () => {
  const may = `
### Tên riêng

| Tên | Số lần | Chương | Cần xem |
| --- | --- | --- | --- |
| Cao Văn Sáu | 2 | ch01 | ít xuất hiện; gần giống Lê Sáu |

### Con số

| Đơn vị | Cụm số | Chỗ | Câu |
| --- | --- | --- | --- |
| nhát | bảy nhát | ch01:3 | Đầu bị bảy nhát, S2 \\| Cao. |

### Từ rủi ro

Số lần theo chương: ch01: 1.

| Chỗ | Từ | Trong 150 chữ đầu | Câu |
| --- | --- | --- | --- |
| ch01:3 | máu | có | Máu chảy. |

### Tiêu đề với chương 1 và 2

Tiêu đề (lấy từ dang-bai.md): [Truyện phá án] BẢY NHÁT BÚA: ai đánh | Series 2

| Từ | Có trong chương 1 hoặc 2 |
| --- | --- |
| vừa | không |

150 chữ mở đầu chương 1:

> Hồ sơ vụ án dày bảy mươi mốt trang.
`;
  const kq = docSoat(MAU + may);
  assert.equal(kq.hopLe, true, kq.loi);
  assert.equal(kq.muc.length, 1);
});
test('bảng số nhận "chục", "dăm" và "không trăm" trong số ghép', () => {
  const text = 'Hai chục người chờ mấy chục năm, dăm ngày. Một nghìn không trăm năm mươi người. Tôi không trăm người.';
  assert.deepEqual(bangSo([ch(1, text)], DON_VI).map((x) => x.cum), [
    'Hai chục người',
    'mấy chục năm',
    'dăm ngày',
    'Một nghìn không trăm năm mươi người',
    'trăm người',
  ]);
});
test('bỏ qua mục rỗng trong danh sách đơn vị và từ rủi ro', () => {
  const chuong = [ch(1, 'Bảy nhát, máu chảy. Ba tôi đi.')];
  assert.deepEqual(bangSo(chuong, ['', '  ', 'nhát']).map((x) => x.cum), ['Bảy nhát']);
  assert.deepEqual(bangSo(chuong, ['']), []);
  assert.deepEqual(timTuRuiRo(chuong, ['', ' ', 'máu']).map((x) => x.tu), ['máu']);
  assert.deepEqual(timTuRuiRo(chuong, ['']), []);
});
test('docSoat báo vân tay sai khuôn khác với thiếu dòng', () => {
  for (const sai of [VT.toUpperCase(), VT.slice(1), `${VT}0`, '']) {
    const kq = docSoat(MAU.replace(VT, sai));
    assert.equal(kq.hopLe, false, sai);
    assert.ok(kq.loi.includes('"Vân tay kịch bản" sai khuôn'), kq.loi);
  }
});
test('docSoat nhận dòng đầu file có khoảng trắng trước dấu gạch', () => {
  assert.deepEqual(docSoat(MAU.replace('- Vân tay', '  - Vân tay').replace('- Lớp đọc', '\t- Lớp đọc')), docSoat(MAU));
});

test('tepMoDau chỉ định file nghe đầu tiên khi nó không đứng đầu theo tên', () => {
  const tep = [ch(1, 'Máu chảy.'), {f: 'loi-dan.tts.txt', text: 'Có máu.'}];
  const moDau = (ten) => timTuRuiRo(tep, ['máu'], 150, ten).map((e) => [e.f, e.moDau]);
  assert.deepEqual(moDau('loi-dan.tts.txt'), [['ch01.tts.txt', false], ['loi-dan.tts.txt', true]]);
  assert.deepEqual(moDau(undefined), [['ch01.tts.txt', true], ['loi-dan.tts.txt', false]]);
});

test('lớp đọc bắt đầu bằng "chưa chạy" thì vẫn là chưa chạy', () => {
  for (const g of ['chưa chạy.', 'Chưa chạy (đợi)', '  chưa chạy, mai làm']) khongDuoc(lopDoc(g), VT, 'lớp đọc chưa chạy');
});
test('docSoat từ chối dòng phát hiện lạc viết chữ thường hoặc in đậm', () => {
  biTuChoi(`${MAU}\n| s2 | cao |\n`, 'chữ thường');
  biTuChoi(`${MAU}\n| **S2** | **Cao** |\n`, 'in đậm');
  biTuChoi(`${MAU}\n| 2 | **VỪA** | x |\n`, 'mức in đậm, không có mã');
  biTuChoi(voiDong(dong('S1', 'Cao', 'đã sửa'), '', '**s2** chưa sửa chỗ này'), 'dòng chữ in đậm');
});
test('bảng tên bỏ qua cả cụm nhiều chữ trong danh sách bỏ qua', () => {
  const text = 'Kênh Nửa Đêm Gõ Cửa kể tập Tiếng Gõ Nửa Đêm. Khương Dực nghe.';
  const kq = bangTen([ch(1, text)], [], ['Kênh', 'Tiếng', 'Nửa Đêm Gõ Cửa', 'Tiếng Gõ Nửa Đêm']);
  assert.deepEqual(kq.map((x) => x.ten), ['Khương Dực']);
});
