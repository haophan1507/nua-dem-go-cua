// Bảng duyệt tóc, mũ, râu, phụ kiện đầu (lô 1). Mỗi ô một kiểu, ba đầu: quay -0,7, 0, 0,7.
// Chạy: npx remotion still src/index.ts BangToc out.png   (thêm --props='{"trang":"toc"}' để chỉ một phần: toc, mu, rau, phu)
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {NguoiPhang} from './NguoiPhang';
import {tinhHinh} from './ao';
import {PhuDau} from './phu-dau';
import {VIEN} from './toc-co-so';
import type {KieuMu, KieuPhuDau, KieuRau, KieuToc, VaiPhang} from './vai';

// Đặt true khi NguoiPhang đã vẽ phụ kiện (V.phuDau). Còn false thì bảng tự vẽ chồng lên đầu để duyệt.
const PHU_TRONG_NGUOI_PHANG = true;

const NEN = '#8a8a8a';
const CHU = '"Helvetica Neue", Helvetica, Arial, sans-serif';
const DA = '#f5d5b8', DA_SAM = '#d9a77f', DEN = '#1d1b24', BAC = '#d6d6dc';

const goc = (o: Partial<VaiPhang>): VaiPhang => ({
  ten: 'tạm', da: DA, toc: DEN, kieuToc: 'ngan', nam: true,
  ao: {kieu: 'soMi', mau: '#9fc2dc'}, quan: {mau: '#444'}, giay: 'giay', ...o,
});

type Muc = {nhan: string; vai: VaiPhang; ten?: string};
const TOC: [KieuToc, string, Partial<VaiPhang>?][] = [
  ['daiThang', 'dài thẳng xõa', {nam: false, maHong: true}], ['daiBuocThap', 'dài buộc thấp', {nam: false, maHong: true}],
  ['phuMat', 'xõa phủ mặt (ma)', {toc: '#15161d', da: '#a9b9bd', nam: false}], ['roiBu', 'rối bù', {toc: '#3b3b44'}],
  ['xoanDai', 'xoăn dài', {nam: false, maHong: true}], ['tetVong', 'tết vòng đầu', {nam: false, maHong: true}],
  ['buiCuToi', 'búi củ tỏi', {nam: false, maHong: true}], ['vanDau', 'vấn tóc quanh đầu', {toc: BAC, nam: false, tuoi: 2, da: DA_SAM}],
  ['ngoiLech', 'ngắn rẽ ngôi lệch'], ['maiDaiChe', 'mái dài che mắt', {nam: false}],
  ['dauDinh', 'đầu đinh'], ['troc', 'đầu trọc', {da: DA_SAM}],
  ['daiNam', 'dài nam (thầy pháp)', {toc: '#4a4650', tuoi: 1}], ['bacThua', 'bạc thưa', {toc: BAC, tuoi: 2, da: DA_SAM}],
  ['dungMuc', 'dựng mục (nhuộm vàng)', {toc: '#d9b84a'}], ['haiBuiTre', 'hai búi trẻ con', {nam: false, maHong: true, dang: {cao: 0.7}}],
  ['cupVao', 'cụp vào trong', {nam: false, maHong: true}], ['duoiGaCao', 'đuôi gà cao', {nam: false, maHong: true}],
  ['uonSong', 'uốn sóng thập niên 90', {nam: false, maHong: true}], ['xuTron', 'ngắn xù', {}],
  ['uotHaiBen', 'ướt rủ hai bên (ma)', {toc: '#15161d', da: '#a9b9bd', nam: false}], ['chiaGiuaNam', 'chẻ ngôi giữa nam', {}],
  ['mohican', 'mohican nhẹ', {}], ['hocSinhKep', 'học sinh nữ kẹp', {nam: false, maHong: true, dang: {cao: 0.8}}],
];
const MU: [KieuMu, string, string, Partial<VaiPhang>?][] = [
  ['muCoi', 'mũ cối', '#5b6b3c'], ['luoiTrai', 'mũ lưỡi trai', '#3d5a80'], ['muLen', 'mũ len', '#a8453a'], ['baoHiem', 'mũ bảo hiểm', '#d6d6dc'],
  ['khanTang', 'khăn tang (khăn sô)', '#f0eee6'], ['muRom', 'mũ rơm', '#d9c58a'], ['nonQuaiThao', 'nón quai thao', '#3a2f34'], ['khanVan', 'khăn vấn', '#2a2026', {nam: false}],
  ['muPhot', 'mũ phớt', '#4a4a52'], ['muYTa', 'mũ y tá', '#f4f4f0', {nam: false, toc: DEN, kieuToc: 'bob'}], ['muPhauThuat', 'mũ phẫu thuật', '#4a9aa8'], ['voanDo', 'khăn voan đỏ', '#a8201f', {nam: false}],
  ['muBoDoi', 'mũ tai bèo', '#6a7344'], ['khanRan', 'khăn rằn', '#e8e4d4'], ['muNiSu', 'mũ ni sư', '#6a5a4a', {nam: false}], ['man', 'mấn', '#cdb98a', {nam: false}],
];
const RAU: [KieuRau[], string, string][] = [
  [['quaiNon'], 'râu quai nón', DEN], [['daiBac'], 'râu dài bạc thầy đồ', BAC], [['chuBat'], 'râu chữ bát', DEN], [['nganhTre'], 'râu ngạnh trê', '#3b3b44'],
];
const PHU: [KieuPhuDau, string, Partial<VaiPhang>?][] = [
  ['kinhTron', 'kính tròn gọng mảnh'], ['kinhVuong', 'kính vuông đen'], ['kinhRam', 'kính râm'], ['khauTrang', 'khẩu trang'],
  ['hoaTai', 'hoa tai', {nam: false, maHong: true, kieuToc: 'bob'}], ['kepToc', 'kẹp tóc', {nam: false, maHong: true, kieuToc: 'bob'}], ['bangDo', 'băng đô', {nam: false, maHong: true, kieuToc: 'bob'}], ['hoaCai', 'hoa cài tóc', {nam: false, maHong: true, kieuToc: 'bimMot'}],
  ['seo', 'sẹo'], ['notRuoi', 'nốt ruồi'], ['bangGac', 'băng gạc trên đầu'], ['mauTran', 'máu chảy trán (ma)', {da: '#a9b9bd', toc: '#15161d', kieuToc: 'daiUot', nam: false}],
];

const S = 0.62, W = 480, H = 300, COT = 5, GOC_Y = 120;
const QUAY = [-0.7, 0, 0.7];

// Chồng phụ kiện lên đầu theo cùng phép biến đổi như NguoiPhang (đứng, không nằm, không cúi)
const Chong: React.FC<{x: number; y: number; q: number; v: VaiPhang}> = ({x, y, q, v}) => {
  const g = tinhHinh(v, 'dung');
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 0, height: 0}}>
      <svg width={600} height={640} viewBox="-300 -560 600 640" style={{position: 'absolute', left: -300 * S, top: -560 * S, width: 600 * S, height: 640 * S, overflow: 'visible'}}>
        <g transform={`rotate(${q * 3} 0 ${g.sY + 2}) translate(0 ${g.face})`}>
          <PhuDau fx={q * 18} da={v.da} toc={v.toc} ds={v.phuDau} />
        </g>
      </svg>
    </div>
  );
};

const Cum: React.FC<{muc: Muc; i: number; dau: number}> = ({muc, i, dau}) => {
  const x0 = (i % COT) * W, y0 = dau + Math.floor(i / COT) * H;
  const g = tinhHinh(muc.vai, 'dung');
  const chan = GOC_Y - g.face * S; // chân đứng sao cho tâm mặt ở GOC_Y
  return (
    <div style={{position: 'absolute', left: x0, top: y0, width: W, height: H, overflow: 'hidden', borderRight: '1px solid #777', borderBottom: '1px solid #777', boxSizing: 'border-box'}}>
      {QUAY.map((q, k) => (
        <React.Fragment key={k}>
          <NguoiPhang x={80 + k * 160} y={chan} s={S} seed={`bt-${muc.nhan}-${k}`} vai={muc.vai} quay={q} />
          {!PHU_TRONG_NGUOI_PHANG && muc.vai.phuDau ? <Chong x={80 + k * 160} y={chan} q={q} v={muc.vai} /> : null}
        </React.Fragment>
      ))}
      <div style={{position: 'absolute', left: 0, top: H - 52, width: W, height: 52, background: NEN, textAlign: 'center', fontFamily: CHU, color: '#141414', lineHeight: 1.2}}>
        <div style={{fontSize: 21, fontWeight: 700}}>{muc.nhan}</div>
        <div style={{fontSize: 17}}>{muc.ten}</div>
      </div>
    </div>
  );
};

const Tieu: React.FC<{y: number; chu: string}> = ({y, chu}) => (
  <div style={{position: 'absolute', left: 16, top: y, fontFamily: CHU, fontSize: 34, fontWeight: 800, color: '#141414'}}>{chu}</div>
);

export const BangToc: React.FC<{trang?: 'tat' | 'toc' | 'mu' | 'rau' | 'phu'}> = ({trang = 'tat'}) => {
  const nhomToc: Muc[] = TOC.map(([k, t, o]) => ({nhan: k, ten: t, vai: goc({kieuToc: k, ...o})}));
  const nhomMu: Muc[] = MU.map(([k, t, m, o]) => ({nhan: k, ten: t, vai: goc({mu: k, mauMu: m, ...o})}));
  const nhomRau: Muc[] = RAU.map(([r, t, m]) => ({nhan: r[0], ten: t, vai: goc({rau: r, mauRau: m, toc: m === BAC ? BAC : DEN, tuoi: m === BAC ? 2 : 0, da: m === BAC ? DA_SAM : DA})}));
  const nhomPhu: Muc[] = PHU.map(([k, t, o]) => ({nhan: k, ten: t, vai: goc({phuDau: [k], ...o})}));
  const nhom: [string, Muc[]][] = [['Tóc (24 kiểu thêm)', nhomToc], ['Mũ và khăn (16)', nhomMu], ['Râu (4)', nhomRau], ['Phụ kiện đầu (12)', nhomPhu]];
  const chon = trang === 'tat' ? nhom : nhom.filter((_, j) => ['toc', 'mu', 'rau', 'phu'][j] === trang);
  let y = 10;
  return (
    <AbsoluteFill style={{backgroundColor: NEN}}>
      {chon.map(([tieu, ds]) => {
        const y0 = y;
        y += 50 + Math.ceil(ds.length / COT) * H + 10;
        return (
          <React.Fragment key={tieu}>
            <Tieu y={y0} chu={tieu} />
            {ds.map((m, i) => <Cum key={m.nhan} muc={m} i={i} dau={y0 + 50} />)}
          </React.Fragment>
        );
      })}
      <div style={{position: 'absolute', right: 10, top: 10, fontFamily: CHU, fontSize: 16, color: VIEN}}>ba đầu mỗi ô: quay -0,7 / 0 / 0,7</div>
    </AbsoluteFill>
  );
};
