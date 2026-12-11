// Vai thêm lô 2 (2026-12-11): trẻ em, thiếu niên, thanh niên. Mã 'dv-<mô tả ngắn>', không trùng vai.ts. Màu tự khai trong file này.
import type {VaiPhang} from '../vai';

const DA = '#f5d5b8';
const DA_SAM = '#d9a77f';
const DA_SANG = '#f2cfb0';
const DA_TAI = '#e8d6c8';
const DEN = '#1d1b24';
const VANG = '#d8b84a';
const GIAY_TOI = '#1a1716';
const NAU_GIAY = '#4a3a2c';
const TRANG = '#f1eee6';

export const VAI_TRE: Record<string, VaiPhang> = {
  // --- Trẻ nhỏ và tiểu học ---
  'dv-be-trai-5-tuoi': {
    ten: 'Bé trai 5 tuổi, tóc cua, áo xanh', da: DA, toc: DEN, kieuToc: 'huiCua', nam: true,
    ao: {kieu: 'thun', mau: '#7ea0b8'}, quan: {mau: '#6b6455', kieu: 'sooc'}, giay: 'dep', mauGiay: NAU_GIAY,
    dang: {cao: 0.55, dauTo: 1.1},
  },
  'dv-be-gai-5-tuoi': {
    ten: 'Bé gái 5 tuổi, hai búi tóc, váy tím', da: DA_SANG, toc: DEN, kieuToc: 'haiBuiTre', maHong: true,
    ao: {kieu: 'vayLien', mau: '#a58ac0'}, quan: {mau: '#a58ac0'}, giay: 'dep', mauGiay: '#d9667f',
    dang: {cao: 0.55, dauTo: 1.1},
  },
  'dv-be-gai-4-tuoi-dau-xu': {
    ten: 'Bé gái 4 tuổi, tóc xù, yếm đào', da: DA_SAM, toc: DEN, kieuToc: 'xuTron', maHong: true,
    ao: {kieu: 'yemDao', mau: '#e8a39a'}, quan: {mau: '#8a6a50', kieu: 'sooc'}, giay: 'chanTran',
    dang: {cao: 0.52, dauTo: 1.1},
  },
  'dv-hs-tieu-hoc-nam': {
    ten: 'Học sinh tiểu học nam, khăn quàng đỏ, ba lô', da: DA, toc: DEN, kieuToc: 'huiCua', nam: true,
    phuThan: ['balo', 'khanQuang'], mauPhu: '#a5343a',
    ao: {kieu: 'aoHocSinh', mau: TRANG}, quan: {mau: '#2f3d5e', kieu: 'sooc'}, giay: 'giay', mauGiay: '#e8e2d6',
    dang: {cao: 0.68},
  },
  'dv-hs-tieu-hoc-nu': {
    ten: 'Học sinh tiểu học nữ, tóc kẹp, khăn quàng đỏ', da: DA_SANG, toc: DEN, kieuToc: 'hocSinhKep', maHong: true,
    phuThan: ['khanQuang', 'tuiCheo'], mauPhu: '#a5343a',
    ao: {kieu: 'aoHocSinh', mau: TRANG}, quan: {mau: '#2f3d5e', kieu: 'vayNgan'}, giay: 'giay', mauGiay: '#e8e2d6',
    dang: {cao: 0.68},
  },
  'dv-be-gai-bim-ma-nhat': {
    ten: 'Bé gái 8 tuổi gầy, bím tóc, áo cũ bạc màu', da: DA_TAI, toc: '#3a2e2a', kieuToc: 'bimDoi', maHong: true, tuoi: 1, maHop: true,
    ao: {kieu: 'thun', mau: '#a9a79c'}, quan: {mau: '#5f564a', kieu: 'sooc'}, giay: 'chanTran',
    dang: {cao: 0.64, rong: 0.85},
  },
  'dv-be-trai-lam-lem': {
    ten: 'Bé trai 9 tuổi, đầu đinh, da sạm, áo ba lỗ', da: DA_SAM, toc: DEN, kieuToc: 'dauDinh', nam: true,
    ao: {kieu: 'aoThunBaLo', mau: '#cfc6b0'}, quan: {mau: '#5c4a3a', kieu: 'sooc'}, giay: 'chanTran',
    dang: {cao: 0.68, rong: 0.9},
  },
  // --- Thiếu niên ---
  'dv-hs-cap-hai-nam': {
    ten: 'Học sinh cấp hai nam, ba lô, mặt gầy', da: DA, toc: DEN, kieuToc: 'ngoiLech', nam: true,
    phuThan: ['balo'], mauPhu: '#3c4a5c',
    ao: {kieu: 'aoHocSinh', mau: TRANG}, quan: {mau: '#2f3d5e'}, giay: 'giay', mauGiay: '#e8e2d6',
    dang: {cao: 0.8, rong: 0.88},
  },
  'dv-hs-cap-hai-nu': {
    ten: 'Học sinh cấp hai nữ, tóc ngang vai, kẹp tóc', da: DA_SANG, toc: DEN, kieuToc: 'bob', maHong: true, phuDau: ['kepToc'],
    phuThan: ['balo'], mauPhu: '#8a5a6a',
    ao: {kieu: 'aoHocSinh', mau: TRANG}, quan: {mau: '#2f3d5e', kieu: 'vayDai'}, giay: 'giay', mauGiay: '#e8e2d6',
    dang: {cao: 0.84},
  },
  'dv-hs-cap-ba-nam': {
    ten: 'Học sinh cấp ba nam, kính tròn, áo trắng', da: DA, toc: DEN, kieuToc: 'chiaGiuaNam', nam: true, phuDau: ['kinhTron'],
    phuThan: ['balo'], mauPhu: '#2e3a4c',
    ao: {kieu: 'aoHocSinh', mau: TRANG}, quan: {mau: '#2b3140'}, giay: 'giay', mauGiay: '#d8d2c4',
    dang: {cao: 0.95},
  },
  'dv-nu-sinh-ao-dai': {
    ten: 'Nữ sinh áo dài trắng, tóc dài thẳng', da: DA_SANG, toc: DEN, kieuToc: 'daiThang', maHong: true,
    phuThan: ['tuiCheo'], mauPhu: '#8a7a64',
    ao: {kieu: 'aoDai', mau: '#f4f1ea'}, quan: {mau: '#f4f1ea'}, giay: 'dep', mauGiay: '#d8d2c4',
    dang: {cao: 0.95},
  },
  'dv-nu-sinh-duoi-ga': {
    ten: 'Nữ sinh cấp ba, đuôi gà cao, áo trắng váy ca-rô tối', da: DA, toc: '#2a1f1c', kieuToc: 'duoiGaCao', maHong: true,
    phuThan: ['balo'], mauPhu: '#58463e',
    ao: {kieu: 'aoHocSinh', mau: TRANG}, quan: {mau: '#4a4256', kieu: 'vayNgan'}, giay: 'giay', mauGiay: '#e8e2d6',
    dang: {cao: 0.93},
  },
  'dv-thieu-nien-hoodie': {
    ten: 'Thiếu niên mặc hoodie xám, tóc rối, ít nói', da: DA, toc: '#2a2430', kieuToc: 'dungMuc', nam: true, mat: 'him',
    ao: {kieu: 'aoHoodie', mau: '#6a6e78'}, quan: {mau: '#2f2c33'}, giay: 'giay', mauGiay: '#c9c5ba',
    dang: {cao: 0.9, gu: 1.2},
  },
  'dv-thieu-nien-vung-cao': {
    ten: 'Thiếu niên người dân tộc, khăn vấn, áo chàm', da: DA_SAM, toc: DEN, kieuToc: 'ngan', nam: true,
    mu: 'khanVan', mauMu: '#2a3a5c',
    ao: {kieu: 'aoTuThan', mau: '#25324f', phu: '#a5343a'}, quan: {mau: '#25324f'}, giay: 'chanTran',
    dang: {cao: 0.85},
  },
  'dv-thieu-nu-vung-cao': {
    ten: 'Thiếu nữ dân tộc, khăn vấn, váy thổ cẩm', da: DA_SAM, toc: DEN, kieuToc: 'ngan', maHong: true,
    mu: 'khanVan', mauMu: '#2a3a5c', phuThan: ['dayChuyen'], mauPhu: '#c9c5ba',
    ao: {kieu: 'aoTuThan', mau: '#25324f', phu: '#b04a3a'}, quan: {mau: '#7a3a4a', kieu: 'vayDai'}, giay: 'chanTran',
    dang: {cao: 0.88},
  },
  // --- Thanh niên ---
  'dv-sinh-vien-nam': {
    ten: 'Sinh viên nam, kính vuông, ba lô, áo thun', da: DA, toc: DEN, kieuToc: 'chiaGiuaNam', nam: true, phuDau: ['kinhVuong'],
    phuThan: ['balo'], mauPhu: '#46505e',
    ao: {kieu: 'aoThunBaLo', mau: '#5f7a8c'}, quan: {mau: '#3a3d48'}, giay: 'giay', mauGiay: '#c9c5ba',
    dang: {rong: 0.95},
  },
  'dv-sinh-vien-nu': {
    ten: 'Sinh viên nữ, kính tròn, ba lô, áo len', da: DA_SANG, toc: '#2a1f1c', kieuToc: 'daiBuocThap', maHong: true, phuDau: ['kinhTron'],
    phuThan: ['balo'], mauPhu: '#5a4a4a',
    ao: {kieu: 'aoLen', mau: '#b8a58a'}, quan: {mau: '#3d5a80'}, giay: 'giay', mauGiay: '#e8e2d6',
  },
  'dv-co-gai-thanh-pho': {
    ten: 'Cô gái thành phố, tóc uốn sóng, váy, túi xách', da: DA_SANG, toc: '#3a2620', kieuToc: 'uonSong', maHong: true, phuDau: ['hoaTai'],
    phuThan: ['tuiCheo'], mauPhu: '#6e3a3a',
    ao: {kieu: 'vayLien', mau: '#7a8a9a'}, quan: {mau: '#7a8a9a', kieu: 'vayDai'}, giay: 'giay', mauGiay: '#3a2f28',
  },
  'dv-co-gai-toc-nhuom': {
    ten: 'Cô gái tóc nhuộm vàng nâu, áo khoác gió', da: DA, toc: '#a8783a', kieuToc: 'cupVao', maHong: true, phuDau: ['hoaTai'],
    ao: {kieu: 'aoKhoacGio', mau: '#4a5a6a'}, quan: {mau: '#2f2c33'}, giay: 'giay', mauGiay: '#d8d2c4',
  },
  'dv-chang-trai-xam-toc-vang': {
    ten: 'Chàng trai tóc vàng, sẹo mày, áo da', da: DA, toc: VANG, kieuToc: 'dungMuc', nam: true, mat: 'him', phuDau: ['seo', 'hoaTai'],
    ao: {kieu: 'aoDa', mau: '#2a2630'}, quan: {mau: '#3a3f4c'}, giay: 'giay', mauGiay: GIAY_TOI,
    dang: {rong: 1.05},
  },
  'dv-thanh-nien-lang': {
    ten: 'Thanh niên làng, áo ba lỗ, da sạm, quần xắn', da: DA_SAM, toc: DEN, kieuToc: 'dauDinh', nam: true,
    ao: {kieu: 'aoThunBaLo', mau: '#d6cdb6'}, quan: {mau: '#5c4a3a', kieu: 'xanGau'}, giay: 'chanTran',
    dang: {rong: 1.05},
  },
  'dv-co-gai-que-non-la': {
    ten: 'Cô gái quê, áo bà ba, nón lá, bím tóc', da: DA_SAM, toc: DEN, kieuToc: 'bimMot', maHong: true,
    mu: 'nonLa', mauMu: '#d6c086',
    ao: {kieu: 'baBa', mau: '#a8b89a'}, quan: {mau: '#2f2c33'}, giay: 'dep', mauGiay: NAU_GIAY,
  },
  'dv-co-dau-ao-dai-do': {
    ten: 'Cô dâu áo dài đỏ, khăn voan, hoa tai', da: DA_SANG, toc: DEN, kieuToc: 'buiCuToi', maHong: true, phuDau: ['hoaTai'],
    mu: 'voanDo',
    ao: {kieu: 'aoDaiCuoiDo', mau: '#a8323a'}, quan: {mau: '#8a2830'}, giay: 'giay', mauGiay: '#8a2830',
  },
  'dv-co-dau-vay-trang': {
    ten: 'Cô dâu váy cưới trắng, tóc búi, hoa cài', da: DA_SANG, toc: '#2a1f1c', kieuToc: 'buiCuToi', maHong: true, phuDau: ['hoaCai'],
    ao: {kieu: 'aoCuoiTrang', mau: '#f4f1ea'}, quan: {mau: '#f4f1ea', kieu: 'vayDai'}, giay: 'giay', mauGiay: '#e8e2d6',
  },
  'dv-chu-re-ao-dai-khan-dong': {
    ten: 'Chú rể áo dài gấm xanh, khăn đóng', da: DA, toc: DEN, kieuToc: 'ngan', nam: true,
    mu: 'khanXep', mauMu: '#8a2830',
    ao: {kieu: 'aoDaiNam', mau: '#2e4a5e', phu: '#c9a24a'}, quan: {mau: '#ece6d6'}, giay: 'giay', mauGiay: GIAY_TOI,
  },
  'dv-chu-re-vest': {
    ten: 'Chú rể vest xám, cà vạt đỏ sẫm, tóc vuốt', da: DA_SANG, toc: DEN, kieuToc: 'vuotNguoc', nam: true,
    ao: {kieu: 'vest', mau: '#585a66', phu: '#f4f1ea', caVat: '#8a2830'}, quan: {mau: '#585a66'}, giay: 'giay', mauGiay: GIAY_TOI,
  },
  'dv-cong-nhan-tre': {
    ten: 'Công nhân trẻ, mũ bảo hộ vàng, áo phao', da: DA_SAM, toc: DEN, kieuToc: 'ngan', nam: true,
    mu: 'baoHiem', mauMu: '#d8b84a',
    ao: {kieu: 'aoPhao', mau: '#5a6a58'}, quan: {mau: '#3a3d48'}, giay: 'giay', mauGiay: NAU_GIAY,
    dang: {rong: 1.05},
  },
  'dv-shipper': {
    ten: 'Shipper, mũ lưỡi trai, áo mưa mỏng, túi đeo', da: DA_SAM, toc: DEN, kieuToc: 'ngan', nam: true, phuDau: ['khauTrang'],
    mu: 'luoiTrai', mauMu: '#3a4a5a', phuThan: ['tuiCheo'], mauPhu: '#5a6a4a',
    ao: {kieu: 'aoMua', mau: '#6a7a6a'}, quan: {mau: '#2f2c33'}, giay: 'giay', mauGiay: '#3a2f28',
  },
  'dv-co-ban-hang-online': {
    ten: 'Cô bán hàng online, tóc xoăn dài, áo len hồng, đồng hồ', da: DA_SANG, toc: '#3a2620', kieuToc: 'xoanDai', maHong: true,
    phuThan: ['dongHo'], mauPhu: '#c9a24a',
    ao: {kieu: 'aoLen', mau: '#c08a92'}, quan: {mau: '#3a3d48'}, giay: 'dep', mauGiay: '#e8e2d6',
  },
  'dv-y-ta-tre': {
    ten: 'Nữ y tá trẻ, mũ y tá, áo blouse, thẻ đeo', da: DA, toc: DEN, kieuToc: 'buiThap', maHong: true,
    mu: 'muYTa', phuThan: ['theDeo'], mauPhu: '#6a9ab8',
    ao: {kieu: 'aoBlouse', mau: '#e8eef0'}, quan: {mau: '#e8eef0'}, giay: 'giay', mauGiay: '#e8e2d6',
  },
  'dv-thanh-nien-nghien-dien-thoai': {
    ten: 'Thanh niên gù lưng, hoodie đen, quầng mắt, tóc rối', da: DA_TAI, toc: '#2a2430', kieuToc: 'dungMuc', nam: true, tuoi: 1, maHop: true,
    ao: {kieu: 'aoHoodie', mau: '#2e2e36'}, quan: {mau: '#3a3d48'}, giay: 'dep', mauGiay: '#c9c5ba',
    dang: {gu: 1.6, rong: 0.9},
  },
  'dv-co-gai-om-yeu': {
    ten: 'Cô gái ốm yếu tái nhợt, tóc xõa, áo ngủ', da: '#e6dcd2', toc: '#2a2226', kieuToc: 'daiThang', maHong: false, tuoi: 1, maHop: true,
    ao: {kieu: 'aoNgu', mau: '#b8c4d4'}, quan: {mau: '#b8c4d4'}, giay: 'chanTran',
    dang: {rong: 0.82},
  },
  'dv-sinh-doi-a': {
    ten: 'Sinh đôi A, nữ, tóc ngang vai, áo len xanh', da: DA, toc: DEN, kieuToc: 'bob', maHong: true,
    ao: {kieu: 'aoLen', mau: '#6a8aa8'}, quan: {mau: '#3a3d48'}, giay: 'giay', mauGiay: '#e8e2d6',
  },
  'dv-sinh-doi-b': {
    ten: 'Sinh đôi B, nữ, giống A nhưng áo len đỏ sẫm', da: DA, toc: DEN, kieuToc: 'bob', maHong: true,
    ao: {kieu: 'aoLen', mau: '#a8505a'}, quan: {mau: '#3a3d48'}, giay: 'giay', mauGiay: '#e8e2d6',
  },
};
