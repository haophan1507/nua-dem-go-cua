// Luật tiêu đề YouTube (dang-bai.md mục 1): "[<nhãn>] <TÊN TRUYỆN>: <câu móc>", series từ tập 2 thêm " | <Tên Series> <n>".
// Truyện lẻ không có đuôi.
// Thuần: không đọc file, mọi thứ lấy từ tham số.
const MOC_TOI_DA = 45;
const TIEU_DE_TOI_DA = 100;
const nfc = (s) => s.normalize('NFC');
const dai = (s) => [...nfc(s)].length;

export function tachTieuDe(tieuDe) {
  const [, nhan = '', than] = nfc(tieuDe).trim().match(/^(?:\[([^\]]*)\])?\s*([\s\S]*)$/);
  const [dau, ...duoi] = than.split('|');
  const [ten, ...moc] = dau.split(':');
  return {nhan: nhan.trim(), ten: ten.trim(), moc: moc.join(':').trim(), duoi: duoi.join('|').trim()};
}

export function kiemTieuDe(tieuDe, {nhan, tenKenh, series}) {
  const t = nfc(tieuDe).trim();
  const {ten, moc, duoi} = tachTieuDe(t);
  const loi = [];
  if (!ten) loi.push('tiêu đề thiếu tên truyện');
  if (dai(t) > TIEU_DE_TOI_DA) loi.push(`tiêu đề ${dai(t)} ký tự (tối đa ${TIEU_DE_TOI_DA})`);
  if (nhan && !t.startsWith(nfc(`[${nhan}]`))) loi.push(`tiêu đề phải mở đầu bằng "[${nhan}]"`);
  if (t.includes(nfc(tenKenh))) loi.push('tiêu đề còn tên kênh (bỏ, kênh đã hiện dưới video)');
  if (!moc) loi.push('tiêu đề thiếu câu móc (sau tên truyện là dấu hai chấm rồi câu móc)');
  else if (dai(moc) > MOC_TOI_DA) loi.push(`câu móc ${dai(moc)} ký tự (tối đa ${MOC_TOI_DA})`);
  if (!series && duoi) loi.push(`truyện lẻ không có đuôi "| ${duoi}"`);
  // Đuôi series được phép bỏ (khi vượt 100 ký tự), nhưng đã ghi thì phải đúng
  if (series && duoi) {
    const dung = nfc(`${series.name} ${series.no}`);
    if (series.no === 1) loi.push('tập 1 không ghi series trong tiêu đề');
    else if (duoi !== dung) loi.push(`đuôi series phải là "| ${dung}"`);
  }
  return loi;
}
