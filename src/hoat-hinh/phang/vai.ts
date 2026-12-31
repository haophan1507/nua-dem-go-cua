// Đoàn diễn viên nét phẳng dùng chung cho mọi truyện (2026-12-08). Mỗi vai là một bản mô tả; khung người ở NguoiPhang.tsx.
// Mã vai giữ nguyên theo art/doan-dien-vien.md. Hai cảnh gọi cùng mã thì ra cùng một nhân vật.

export type KieuToc = 'duoiNgua' | 'ngan' | 'huiCua' | 'vuotNguoc' | 'chaiDau' | 'hoi' | 'cao' | 'buiThap' | 'buiCao'
  | 'xoanNgan' | 'bimDoi' | 'bimMot' | 'maiBang' | 'bob' | 'daiUot' | 'toiNgan'
  // 24 kiểu thêm (toc-them.tsx)
  | 'daiThang' | 'daiBuocThap' | 'phuMat' | 'roiBu' | 'xoanDai' | 'tetVong' | 'buiCuToi' | 'vanDau' | 'ngoiLech'
  | 'maiDaiChe' | 'dauDinh' | 'troc' | 'daiNam' | 'bacThua' | 'dungMuc' | 'haiBuiTre' | 'cupVao' | 'duoiGaCao'
  | 'uonSong' | 'xuTron' | 'uotHaiBen' | 'chiaGiuaNam' | 'mohican' | 'hocSinhKep';
export type KieuMu = 'khanXep' | 'nonLa' | 'khanMoQua' | 'muCongAn'
  // 16 kiểu thêm (mu.tsx)
  | 'muCoi' | 'luoiTrai' | 'muLen' | 'baoHiem' | 'khanTang' | 'muRom' | 'nonQuaiThao' | 'khanVan' | 'muPhot' | 'muYTa'
  | 'muPhauThuat' | 'voanDo' | 'muBoDoi' | 'khanRan' | 'muNiSu' | 'man';
export type KieuRau = 'ria' | 'riaMong' | 'de' | 'lunPhun'
  // 4 kiểu thêm (rau-them.tsx)
  | 'quaiNon' | 'daiBac' | 'chuBat' | 'nganhTre';
// Phụ kiện ở đầu và mặt (phu-dau.tsx); kính `kinh: true` cũ giữ nguyên
export type KieuPhuDau = 'kinhTron' | 'kinhVuong' | 'kinhRam' | 'khauTrang' | 'hoaTai' | 'kepToc' | 'bangDo'
  | 'hoaCai' | 'seo' | 'notRuoi' | 'bangGac' | 'mauTran' | 'taiNghe' | 'maiUot' | 'quangMat' | 'kinhVang';
export type KieuAo = 'aoYem' | 'baBa' | 'soMi' | 'vest' | 'aoDai' | 'caSa' | 'thun' | 'dongPhuc'
  | 'thunIn' | 'khoacMoAo' | 'aoNauSong' | 'aoTuThan' | 'aoDaiNam' | 'aoKhoacGio' | 'aoLen' | 'aoPhao' | 'aoBlouse' | 'aoBenhNhan' | 'aoBoDoi' | 'aoHocSinh'
  | 'vayLien' | 'aoCuoiTrang' | 'aoDaiCuoiDo' | 'aoTang' | 'aoMua' | 'aoHoodie' | 'aoThunBaLo' | 'aoNgu' | 'daoBao' | 'aoDa' | 'tapDe' | 'yemDao';
export type KieuPhuThan = 'tuiCheo' | 'balo' | 'dongHo' | 'vongTay' | 'khanQuang' | 'thatLung' | 'dayChuyen' | 'theDeo' | 'bangTang' | 'huyHieu'
  | 'ongTay' | 'chumChia' | 'chumChiaBoc' | 'vaKhuyu' | 'chiaDeoCo' | 'congTay' | 'chuTho' | 'butTui' | 'chuHieu' | 'vongPhai' | 'khoacMo'; // ống tay áo bọc vải, chùm chìa bên hông (trần, bọc vải), miếng vá khuỷu tay phải của nhân vật, chìa đồng đeo cổ

export type VaiPhang = {
  ten: string; // mô tả ngắn, hiện dưới hình trên bảng duyệt
  da: string; toc: string; // màu da, màu tóc
  kieuToc: KieuToc;
  mu?: KieuMu; mauMu?: string;
  rau?: KieuRau[]; mauRau?: string;
  kinh?: boolean;
  phuDau?: KieuPhuDau[]; // phụ kiện đầu, mặt: kính, khẩu trang, hoa tai, sẹo, máu... (vẽ ở PhuDau trong phu-dau.tsx)
  mat?: 'cham' | 'him' | 'cong'; // chấm (mặc định), híp mi (lạnh lùng), cong (hiền)
  matDuc?: -1 | 1; // một con mắt hỏng, đục: -1 mắt bên trái màn hình, 1 bên phải
  tuoi?: 0 | 1 | 2; // 1: nếp mũi má; 2: thêm nếp trán, bọng mắt
  maHop?: boolean; // má hóp
  ma?: boolean; // da xám, không má hồng (chỉ dv-ma-nu-ao-do vẽ sẵn kiểu này)
  maHong?: boolean; // má hồng: nữ và trẻ con
  nam?: boolean; // nam: mày dày hơn (thêm ngoài kế hoạch gốc, để phân biệt mày)
  phuThan?: KieuPhuThan[]; mauPhu?: string; // phụ kiện thân: túi, ba lô, đồng hồ, khăn... (vẽ ở phu-than.tsx); mauPhu: màu dây, túi, băng
  ao: {
    kieu: KieuAo; mau: string; phu?: string; // phu: yếm, sơ mi trong vest, viền, tràng hạt
    tayNgan?: boolean; tayCun?: boolean; tayRong?: boolean; // tayRong: áo thụng, cà sa tự rộng
    caVat?: string; tranhHat?: boolean;
    hinh?: 'baSet' | 'setLon' | 'keNgang' | 'pinCan'; // hình in trên áo thun (kiểu thunIn, khoacMoAo)
    cuoi?: boolean; // áo dài cưới cũ: viền vàng, gấu rách, rêu bùn (Kiều Hạnh khi là ma)
  };
  quan: {mau: string; kieu?: 'dai' | 'sooc' | 'xanGau' | 'vayDai' | 'vayNgan' | 'loe'};
  giay: 'giay' | 'dep' | 'chanTran'; mauGiay?: string;
  // cao: 1 người lớn, 0.62 trẻ 7 tuổi, 0.75 trẻ 12 tuổi; chan: hệ số dài chân; dauCao: nhấc đầu lên cho lộ thân;
  // vuong: vai ngang bằng hông, không phình bụng (to mà không béo); tayTruoc: tay trái cũng vẽ trước thân
  dang?: {cao?: number; rong?: number; gu?: number; dauTo?: number; chan?: number; dauCao?: number; vuong?: boolean; tayTruoc?: boolean};
};

// Màu dùng chung cho cả đoàn
const DA = '#f5d5b8';
const DA_SAM = '#d9a77f';
const DA_SANG = '#f2cfb0';
const DA_MA = '#a9b9bd';
const DEN = '#1d1b24';
const BAC = '#d6d6dc';
const MUOI_TIEU = '#6d6d76';
const XAM_DEN = '#3b3b44';
const GIAY_TOI = '#1a1716';
const QUAN_TOI = '#2f2c33';

export const DOAN: Record<string, VaiPhang> = {
  'dv-co-gai-tre': {
    ten: 'Cô gái trẻ, tóc đuôi ngựa, yếm kem', da: DA, toc: DEN, kieuToc: 'duoiNgua', maHong: true,
    ao: {kieu: 'aoYem', mau: '#2e3452', phu: '#ece2c6'}, quan: {mau: '#5c4737'}, giay: 'giay', mauGiay: GIAY_TOI,
  },
  'dv-co-gai-tre-2': {
    ten: 'Cô gái trẻ, tóc bob, sơ mi xanh', da: DA_SANG, toc: DEN, kieuToc: 'bob', maHong: true,
    ao: {kieu: 'soMi', mau: '#9fc2dc'}, quan: {mau: '#3d5a80'}, giay: 'giay', mauGiay: '#e8e2d6',
  },
  'dv-chang-trai-tre': {
    ten: 'Chàng trai trẻ, áo ngắn tay, dép', da: DA, toc: DEN, kieuToc: 'ngan', nam: true,
    ao: {kieu: 'soMi', mau: '#efe6d2', tayNgan: true}, quan: {mau: '#7b7b82'}, giay: 'dep', mauGiay: '#4a3a2c',
    dang: {rong: 0.9},
  },
  'dv-chang-trai-quyen-quy': {
    ten: 'Cậu ấm, vest, mặt lạnh', da: DA_SANG, toc: DEN, kieuToc: 'chaiDau', nam: true, mat: 'him',
    ao: {kieu: 'vest', mau: '#23232b', phu: '#f4f1ea', caVat: '#6e1c26'}, quan: {mau: '#23232b'}, giay: 'giay', mauGiay: GIAY_TOI,
  },
  'dv-dan-ong-gay': {
    ten: 'Đàn ông gầy, râu lún phún, chân trần', da: DA_SAM, toc: XAM_DEN, kieuToc: 'toiNgan', nam: true,
    rau: ['lunPhun', 'riaMong'], mauRau: XAM_DEN, maHop: true, tuoi: 1,
    ao: {kieu: 'baBa', mau: '#7d6a56'}, quan: {mau: '#5c4737', kieu: 'xanGau'}, giay: 'chanTran',
    dang: {rong: 0.85},
  },
  'dv-phu-nu-trung-nien': {
    ten: 'Phụ nữ trung niên, tóc xoăn ngắn', da: DA, toc: DEN, kieuToc: 'xoanNgan', maHong: true, tuoi: 1,
    ao: {kieu: 'baBa', mau: '#d9cfae', phu: '#c98a8a'}, quan: {mau: QUAN_TOI}, giay: 'dep', mauGiay: '#4a3a2c',
    dang: {rong: 1.1},
  },
  'dv-dai-gia': {
    ten: 'Đại gia phục phịch, tóc bạc vuốt ngược', da: DA, toc: BAC, kieuToc: 'vuotNguoc', nam: true, mat: 'him', tuoi: 2,
    ao: {kieu: 'vest', mau: '#26262e', phu: '#f4f1ea'}, quan: {mau: '#26262e'}, giay: 'giay', mauGiay: GIAY_TOI,
    dang: {rong: 1.45},
  },
  'dv-ong-cu': {
    ten: 'Ông cụ hói, chỏm tóc bạc, ria bạc', da: DA_SAM, toc: BAC, kieuToc: 'hoi', nam: true, rau: ['ria'], mauRau: BAC, tuoi: 2,
    ao: {kieu: 'baBa', mau: '#8d8d94'}, quan: {mau: QUAN_TOI}, giay: 'dep', mauGiay: '#3a2f28',
    dang: {gu: 1.7},
  },
  'dv-ba-cu': {
    ten: 'Bà cụ búi cao, lưng còng', da: DA_SAM, toc: BAC, kieuToc: 'buiCao', maHong: true, tuoi: 2,
    ao: {kieu: 'baBa', mau: '#7a5a3e'}, quan: {mau: QUAN_TOI}, giay: 'dep', mauGiay: '#4a3a2c',
    dang: {gu: 1.5, cao: 0.92},
  },
  'dv-thay-cung': {
    ten: 'Thầy cúng, khăn xếp, râu dê', da: DA_SAM, toc: DEN, kieuToc: 'cao', nam: true,
    mu: 'khanXep', mauMu: '#1c1a20', rau: ['de', 'riaMong'], mauRau: XAM_DEN, maHop: true, tuoi: 1,
    ao: {kieu: 'aoDai', mau: '#1d1c24', phu: '#8c2b2b', tayRong: true}, quan: {mau: '#ece6d6'}, giay: 'giay', mauGiay: GIAY_TOI,
    dang: {cao: 1.08, rong: 0.85},
  },
  'dv-cong-an': {
    ten: 'Công an, mũ kê-pi, đồng phục', da: DA, toc: DEN, kieuToc: 'huiCua', nam: true,
    mu: 'muCongAn', mauMu: '#4f5a3a',
    ao: {kieu: 'dongPhuc', mau: '#5a6640', caVat: '#2b2b24'}, quan: {mau: '#4a5535'}, giay: 'giay', mauGiay: GIAY_TOI,
  },
  'dv-can-bo-xa': {
    ten: 'Cán bộ xã, kính, sơ mi trắng', da: DA, toc: MUOI_TIEU, kieuToc: 'chaiDau', nam: true, kinh: true, tuoi: 1,
    ao: {kieu: 'soMi', mau: '#f1eee6', tayNgan: true}, quan: {mau: '#2f3d52'}, giay: 'giay', mauGiay: GIAY_TOI,
  },
  'dv-be-gai': {
    ten: 'Bé gái 7 tuổi, hai bím tóc', da: DA_SANG, toc: DEN, kieuToc: 'bimDoi', maHong: true,
    ao: {kieu: 'thun', mau: '#f0a3b8', phu: '#fff3f6'}, quan: {mau: '#6b5a8c', kieu: 'sooc'}, giay: 'dep', mauGiay: '#d9667f',
    dang: {cao: 0.62},
  },
  'dv-be-trai': {
    ten: 'Bé trai 8 tuổi, húi cua', da: DA, toc: DEN, kieuToc: 'huiCua', nam: true,
    ao: {kieu: 'thun', mau: '#f1eee6'}, quan: {mau: '#5b6b4a', kieu: 'sooc'}, giay: 'dep', mauGiay: '#4a3a2c',
    dang: {cao: 0.65},
  },
  'dv-ma-nu-ao-do': {
    ten: 'Ma nữ áo cưới đỏ ướt, gấu rách, tóc ướt', da: DA_MA, toc: '#15161d', kieuToc: 'daiUot', ma: true,
    ao: {kieu: 'aoDai', mau: '#a3131d', cuoi: true}, quan: {mau: '#7e0f17'}, giay: 'chanTran',
  },
  'dv-thieu-nu': {
    ten: 'Thiếu nữ quê, một bím tóc', da: DA, toc: DEN, kieuToc: 'bimMot', maHong: true,
    ao: {kieu: 'baBa', mau: '#8fa88a'}, quan: {mau: '#5c4737'}, giay: 'dep', mauGiay: '#4a3a2c',
  },
  'dv-be-gai-2': {
    ten: 'Bé gái 12 tuổi, tóc mái bằng', da: DA, toc: DEN, kieuToc: 'maiBang', maHong: true,
    ao: {kieu: 'thun', mau: '#e0a73a'}, quan: {mau: '#3f6fa8', kieu: 'sooc'}, giay: 'dep', mauGiay: '#4a3a2c',
    dang: {cao: 0.75},
  },
  'dv-ba-cu-2': {
    ten: 'Bà cụ rắn rỏi, nón lá', da: DA_SAM, toc: BAC, kieuToc: 'buiThap', maHong: true, tuoi: 2,
    mu: 'nonLa', mauMu: '#d6c086',
    ao: {kieu: 'baBa', mau: '#8a7456'}, quan: {mau: QUAN_TOI}, giay: 'chanTran',
  },
  'dv-phu-nu-tre': {
    ten: 'Phụ nữ 32 tuổi, búi tóc thấp', da: DA, toc: DEN, kieuToc: 'buiThap', maHong: true,
    ao: {kieu: 'baBa', mau: '#9ab8cf'}, quan: {mau: QUAN_TOI}, giay: 'dep', mauGiay: '#4a3a2c',
  },
  'dv-dan-ong-trung-nien': {
    ten: 'Nông dân 42 tuổi, quần xắn gấu', da: DA_SAM, toc: DEN, kieuToc: 'ngan', nam: true, tuoi: 1,
    ao: {kieu: 'soMi', mau: '#8fa5ba'}, quan: {mau: '#6a5440', kieu: 'xanGau'}, giay: 'chanTran',
  },
  'dv-su-thay': {
    ten: 'Sư thầy đầu cạo, tràng hạt', da: DA, toc: '#4a4650', kieuToc: 'cao', nam: true, tuoi: 2,
    ao: {kieu: 'caSa', mau: '#a8703a', phu: '#4b2f1c'}, quan: {mau: '#a8703a'}, giay: 'dep', mauGiay: '#4a3a2c',
  },
  'dv-dan-lang': {
    ten: 'Dân làng, nón lá, áo nâu', da: DA_SAM, toc: DEN, kieuToc: 'ngan', nam: true,
    mu: 'nonLa', mauMu: '#d9c58a',
    ao: {kieu: 'baBa', mau: '#7a5a3e'}, quan: {mau: QUAN_TOI}, giay: 'dep', mauGiay: '#4a3a2c',
  },
  'dv-quan-gia': {
    ten: 'Quản gia, vest tối, ria mỏng', da: DA, toc: DEN, kieuToc: 'chaiDau', nam: true, mat: 'him',
    rau: ['riaMong'], mauRau: DEN,
    ao: {kieu: 'vest', mau: '#1f1f26', phu: '#f4f1ea', caVat: '#141418'}, quan: {mau: '#1f1f26'}, giay: 'giay', mauGiay: GIAY_TOI,
  },
  'dv-dan-lang-nam': {
    ten: 'Dân làng nam, áo sơ mi bạc màu', da: DA_SAM, toc: XAM_DEN, kieuToc: 'ngan', nam: true, tuoi: 1,
    ao: {kieu: 'soMi', mau: '#b9b8b0'}, quan: {mau: '#5c4737'}, giay: 'dep', mauGiay: '#4a3a2c',
  },
  'dv-dan-lang-nu': {
    ten: 'Dân làng nữ, khăn mỏ quạ', da: DA_SAM, toc: DEN, kieuToc: 'buiThap', maHong: true, tuoi: 1,
    mu: 'khanMoQua', mauMu: '#3f4638',
    ao: {kieu: 'baBa', mau: '#5f7a5a'}, quan: {mau: '#1d1c22'}, giay: 'dep', mauGiay: '#4a3a2c',
  },
  'dv-co-gai-lang': {
    ten: 'Cô gái làng, mắt cong, chân trần', da: DA, toc: DEN, kieuToc: 'buiThap', maHong: true, mat: 'cong',
    ao: {kieu: 'baBa', mau: '#bdb8aa'}, quan: {mau: '#6a5440'}, giay: 'chanTran',
  },
};

// Biến thể già đi của phụ nữ trung niên (ld001: cô Hà sau mười năm): tóc bạc, má hóp, nếp sâu hơn.
DOAN['dv-phu-nu-trung-nien-gia'] = {...DOAN['dv-phu-nu-trung-nien'], ten: 'Phụ nữ trung niên già đi, tóc bạc xoăn, má hóp', toc: '#bdbdc3', maHop: true, tuoi: 2};

// Vai thêm lô 2, mỗi nhóm một file (vai-them/). NHOM_VAI để lọc bảng duyệt.
import {VAI_TRE} from './vai-them/tre';
import {VAI_LON} from './vai-them/lon';
import {VAI_NGHE_MA} from './vai-them/nghe-ma';
import {VAI_PHA_AN} from './vai-them/pha-an';
export const NHOM_VAI: Record<string, string> = Object.fromEntries(Object.keys(DOAN).map((k) => [k, 'cu']));
for (const [nhom, bo] of [['tre', VAI_TRE], ['lon', VAI_LON], ['nghe-ma', VAI_NGHE_MA], ['pha-an', VAI_PHA_AN]] as const) {
  for (const [k, v] of Object.entries(bo)) {
    if (DOAN[k]) throw new Error(`vai.ts: mã vai "${k}" trùng`);
    DOAN[k] = v; NHOM_VAI[k] = nhom;
  }
}

export const MA_VAI = Object.keys(DOAN);
