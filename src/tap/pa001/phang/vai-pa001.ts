// Vai riêng của pa001 (Bảy nhát búa), khai một lần vào DOAN. Chín vai chung của series ở hoat-hinh/phang/vai-them/pha-an.ts.
import {DOAN, MA_VAI, NHOM_VAI, type VaiPhang} from '../../../hoat-hinh/phang/vai';

const AO_BONG = {kieu: 'aoPhao', mau: '#4d5d74'} as const;
const VAI: Record<string, VaiPhang> = {
  'pa001-binh-an': {
    ...DOAN['dv-thanh-nien-lang'], ten: 'Bình An, 34 tuổi, mũ len đỏ quanh năm', mu: 'muLen', mauMu: '#b3262b', mat: 'cong', maHong: true,
    ao: {kieu: 'soMi', mau: '#8a9a7c'}, quan: {mau: '#4b4a52'}, dang: {cao: 1.06, rong: 1.08},
  },
  // Bản áo thọ: áo may cho người nhỏ hơn nên tay cụt. Chỉ quay lưng, không lộ mặt
  'pa001-binh-an-ao-tho': {
    ...DOAN['dv-thanh-nien-lang'], ten: 'Bình An mặc áo thọ, tay áo cụt (chỉ quay lưng)', mu: undefined, phuThan: ['chuTho'],
    ao: {kieu: 'aoDaiNam', mau: '#24212b', phu: '#d9b43a', tayCun: true}, quan: {mau: '#1d1b24'}, giay: 'giay', mauGiay: '#1a1716', dang: {cao: 1.06, rong: 1.08},
  },
  'pa001-ba-dau': {...DOAN['dv-ba-cu-lung-cong'], ten: 'Bà Đậu, áo mỏng sờn vai'},
  'pa001-tho-moc': {...DOAN['dv-ong-tho-moc'], ten: 'Ông thợ mộc câm'},
  'pa001-tho-moc-cong': {...DOAN['dv-ong-tho-moc'], ten: 'Ông thợ mộc bị còng tay', phuThan: ['thatLung', 'congTay']},
  'pa001-ton-gia-vinh': {
    ten: 'Tôn Gia Vinh, ngoài 50, gầy gò, băng tang', da: '#d9a77f', toc: '#3b3b44', kieuToc: 'chaiDau', nam: true, tuoi: 1, maHop: true, phuThan: ['bangTang'],
    ao: {kieu: 'aoKhoacGio', mau: '#5b5f66', phu: '#46494f'}, quan: {mau: '#2f2c33'}, giay: 'giay', mauGiay: '#4a3a2c', dang: {rong: 0.88},
  },
  'pa001-quach-hung': {
    ten: 'Quách Hưng, tóc chải ngược, bút cài túi ngực', da: '#f2cfb0', toc: '#1d1b24', kieuToc: 'vuotNguoc', nam: true, mat: 'him', tuoi: 1, maHop: true, phuThan: ['butTui'],
    ao: {kieu: 'soMi', mau: '#3a3d49'}, quan: {mau: '#23222a'}, giay: 'giay', mauGiay: '#1a1716', dang: {cao: 1.03, rong: 0.95},
  },
  'pa001-duc-ao-bong': {...DOAN['dv-khuong-duc'], ten: 'Khương Dực khoác áo bông của bà Đậu', ao: AO_BONG, phuThan: undefined},
};
for (const [k, v] of Object.entries(VAI)) {
  if (!DOAN[k]) MA_VAI.push(k);
  DOAN[k] = v; NHOM_VAI[k] = 'pa001';
}
