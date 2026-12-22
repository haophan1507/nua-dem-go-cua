// Đồ lớn đứng trong cảnh (không ai cầm), vẽ lại bằng code thay cho ảnh public/kho/dc/ (2026-12-11).
// Quy ước như khối bối cảnh (xem ve.tsx, tam-linh.tsx): gốc ở GIỮA ĐÁY chạm sàn, cỡ theo người đứng s 1,2 cao khoảng 516 px,
// màu gốc ban ngày qua M, viền mảnh NET 3, bảng màu tự đổi đêm. Ngoại lệ: đồ treo (áo dài cưới) gốc ở điểm móc, vẽ xuôi xuống.
// Dùng: <Dat x y><HinhNhanGiay /></Dat>. Bảng tra DO_LON ở cuối file (rong, cao theo px sân khấu) cho bảng duyệt BangDoLon.
import React, {useId} from 'react';
import {random, useCurrentFrame} from 'remotion';
import {M, useMau, NET} from '../mau';
import {Hcn, K, Ke, Mang, Tron} from './ve';
import {NguaGiay} from './tam-linh';
import {GheDau} from './noi-that';
import {LuHuong} from './le';
import {CotDien} from './lang';
import {Gieng, Rom} from './lang';
import {DO_LON_2, type DoLon2} from './do-lon-2';
import {CauDoi, GachLat, HangVoChai, LoKhoai, TiViCu, TuGuiDo} from './pha-an-2';
import {AoThoTreo, CuaThen, NapTrenNgua, QuanTaiMo, XeHomDen} from './pha-an';

// Một nan tre có viền: nét tối dày dưới, nét sáng mảnh trên
const Nan: React.FC<{d: string; w?: number}> = ({d, w = 7}) => (
  <g>
    <Ke d={d} f={M.treToi} w={w + 3} o={1} />
    <Ke d={d} f={M.tre} w={w} o={1} />
  </g>
);
// Vành rỗng (nan tre uốn tròn)
const NanTron: React.FC<{cx: number; cy: number; rx: number; ry: number; w?: number}> = ({cx, cy, rx, ry, w = 6}) => {
  const m = useMau();
  return (
    <g fill="none">
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} stroke={m(M.treToi)} strokeWidth={w + 3} />
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} stroke={m(M.tre)} strokeWidth={w} />
    </g>
  );
};

// ---------------------------------------------------------------- hình nhân giấy áo đỏ (bang-01-4)
// Gốc: giữa đáy que tre cắm xuống sàn. Cao 312, rộng 190: mũ đỏ, mặt giấy trắng, áo đỏ tay áo xòe cổ tay trắng, yếm trắng, que tre đỡ bên dưới.
export const HinhNhanGiay: React.FC<{ao?: string; mu?: string}> = ({ao = M.do, mu = M.do}) => (
  <g>
    <Hcn x={-5} y={-190} w={10} h={190} r={3} f={M.tre} />
    <Ke d="M -5 -120 h 10 M -5 -66 h 10 M -5 -22 h 10" w={2.5} o={0.8} />
    <K d="M -36 -262 L 36 -262 L 44 -146 L -44 -146 Z" f={ao} />
    <K d="M -34 -258 L -92 -240 L -88 -212 L -34 -228 Z" f={ao} />
    <K d="M 34 -258 L 92 -240 L 88 -212 L 34 -228 Z" f={ao} />
    <K d="M -92 -240 L -104 -236 L -100 -208 L -88 -212 Z" f={M.giay} />
    <K d="M 92 -240 L 104 -236 L 100 -208 L 88 -212 Z" f={M.giay} />
    <K d="M -24 -222 L 24 -222 L 40 -146 L -40 -146 Z" f={M.giay} />
    <K d="M -28 -150 L 28 -150 L 40 -76 L -40 -76 Z" f={ao} />
    <Ke d="M -26 -222 L 0 -190 L 26 -222" w={3} o={0.7} />
    <Mang d="M -36 -262 L -26 -262 L -34 -150 L -44 -146 Z" />
    <Hcn x={-17} y={-304} w={34} h={42} r={4} f={M.giay} />
    <Hcn x={-22} y={-318} w={44} h={26} r={4} f={mu} />
    <Tron cx={-7} cy={-286} r={2.4} f={M.toi} khongVien />
    <Tron cx={7} cy={-286} r={2.4} f={M.toi} khongVien />
    <Ke d="M -5 -272 q 5 3 10 0" w={2} o={0.8} />
  </g>
);

// ---------------------------------------------------------------- ngựa giấy (bang-02-1 khung nan đen, ngua-giay-1 đỏ vàng có yên)
// Bọc NguaGiay (cao 204, rộng 240 khi phóng 1,45): gốc giữa đáy, nhìn sang phải.
const LuoiNan: React.FC<{mau: string}> = ({mau}) => (
  <g transform="scale(1.45)">
    <NguaGiay mau={mau} bom="#d9783f" />
    <g clipPath="none">
      <Ke d="M -66 -118 L -46 -70 M -46 -122 L -22 -68 M -20 -126 L 4 -68 M 8 -126 L 34 -66 M 38 -122 L 62 -68 M -66 -90 L 70 -108 M -60 -72 L 68 -86" f={M.giay} w={2.5} o={0.9} />
    </g>
  </g>
);
export const NguaGiayToi: React.FC = () => <LuoiNan mau="#3a3f66" />;
export const NguaGiayDo: React.FC = () => (
  <g transform="scale(1.45)">
    <NguaGiay mau={M.do} bom={M.vang} />
    <K d="M -66 -118 L -48 -122 L -52 -72 L -68 -76 Z" f={M.vang} net={2} />
    <K d="M 44 -112 L 64 -104 L 62 -76 L 40 -84 Z" f={M.vang} net={2} />
    <K d="M 80 -170 L 100 -166 L 96 -158 L 78 -160 Z" f={M.vang} net={2} />
    <Ke d="M -30 -126 L 30 -126" f={M.vang} w={3} o={1} />
  </g>
);

// ---------------------------------------------------------------- áo dài cưới đỏ thêu phượng treo móc (bang-02-4)
// ĐỒ TREO: gốc ở điểm móc dây, vẽ xuôi xuống. Dài 340 từ vai tới gấu, rộng 110 ở thân, tay áo buông hai bên.
export const AoDaiCuoi: React.FC = () => (
  <g>
    <Ke d="M 0 0 v 12" w={3} o={0.9} />
    <K d="M 0 12 Q 10 6 16 14" f="none" net={7} />
    <Ke d="M 0 12 Q 10 6 16 14" f={M.kim} w={3} o={1} />
    <K d="M -60 46 L 0 18 L 60 46" f="none" net={10} />
    <Ke d="M -60 46 L 0 18 L 60 46" f={M.goSang} w={5} o={1} />
    <K d="M -46 40 L 46 40 L 40 122 Q 58 230 56 340 L -56 340 Q -58 230 -40 122 Z" f={M.do} />
    <K d="M -46 40 L -80 62 L -96 176 L -68 182 L -52 104 Z" f={M.do} />
    <K d="M 46 40 L 80 62 L 96 176 L 68 182 L 52 104 Z" f={M.do} />
    <K d="M -96 176 L -68 182 L -70 192 L -98 186 Z" f={M.vang} net={2} />
    <K d="M 96 176 L 68 182 L 70 192 L 98 186 Z" f={M.vang} net={2} />
    <K d="M -16 36 Q 0 52 16 36 L 14 46 Q 0 60 -14 46 Z" f={M.vang} net={2.5} />
    <Ke d="M 0 54 L 0 340" w={2.5} o={0.5} />
    <K d="M -56 322 L 56 322 L 56 340 L -56 340 Z" f={M.vang} net={2.5} />
    {/* phượng thêu vàng: thân, cánh, đuôi */}
    <K d="M 20 130 Q 40 150 30 180 Q 22 204 38 232 Q 12 224 16 196 Q 6 164 20 130 Z" f={M.vang} net={2} />
    <K d="M 28 160 Q 50 150 52 176 Q 40 172 28 160 Z" f={M.vang} net={2} />
    <K d="M 24 238 Q 40 262 18 296 Q 22 270 10 252 Z" f={M.vang} net={2} />
    <K d="M 34 250 Q 50 272 40 300 Q 38 276 28 258 Z" f={M.vang} net={2} />
    <Tron cx={21} cy={134} r={3} f={M.vang} khongVien />
    <K d="M -34 180 Q -22 196 -30 220 Q -42 206 -34 180 Z" f={M.vang} net={2} />
    <K d="M 14 150 Q 2 156 -4 172 Q 10 168 18 158 Z" f={M.vang} net={2} />
    <K d="M 42 196 Q 54 210 46 232 Q 40 216 36 202 Z" f={M.vang} net={2} />
    <K d="M -22 240 Q -8 264 -26 298 Q -22 274 -34 254 Z" f={M.vang} net={2} />
    <K d="M -34 252 Q -48 272 -38 296 Q -40 276 -30 258 Z" f={M.vang} net={2} />
    <Mang d="M -46 40 L -34 40 Q -44 200 -46 340 L -56 340 Q -58 230 -40 122 Z" />
  </g>
);

// ---------------------------------------------------------------- quan tài gỗ (bang-03-4, vẽ lại 2026-12-12)
// Gốc: giữa đáy. Dài 600, cao 230, nhìn ngang: đầu bên trái cao, đuôi bên phải thấp, nắp vồng, thành bên có hoa văn tròn vàng và hai quai đồng, hai chân kê.
export const QuanTai: React.FC = () => (
  <g>
    <Hcn x={-210} y={-34} w={64} h={34} f={M.goToi} />
    <Hcn x={150} y={-34} w={64} h={34} f={M.goToi} />
    <K d="M -290 -34 L -290 -150 L 290 -112 L 290 -34 Z" f={M.go} />
    <K d="M -300 -150 L 300 -112 L 300 -88 L -300 -128 Z" f={M.goSang} />
    <K d="M -302 -128 Q -300 -176 -250 -200 Q -120 -240 20 -226 Q 190 -214 302 -112 Z" f={M.goToi} />
    <Ke d="M -270 -166 Q -130 -226 20 -210 Q 170 -198 280 -118" w={3} f={M.goSang} o={0.9} />
    <Ke d="M -290 -92 L 290 -66" w={2.5} o={0.4} />
    <Tron cx={0} cy={-84} r={34} f={M.vang} net={2.5} />
    <Tron cx={0} cy={-84} r={22} f={M.do} net={2.5} />
    {[0, 90, 180, 270].map((a) => <Tron key={a} cx={Math.cos((a * Math.PI) / 180) * 12} cy={-84 + Math.sin((a * Math.PI) / 180) * 12} r={7} f={M.vang} net={1.5} />)}
    <Tron cx={-170} cy={-92} r={9} f={M.kim} net={2.5} />
    <Tron cx={170} cy={-78} r={9} f={M.kim} net={2.5} />
    <Hcn x={-304} y={-150} w={14} h={116} f={M.goToi} />
    <Tron cx={-232} cy={-96} r={11} f="none" net={2.5} />
    <Mang d="M -300 -150 L -250 -200 L -120 -224 L -120 -140 Z" sang />
  </g>
);

// ---------------------------------------------------------------- nôi tre (bang-06-3, vẽ lại 2026-12-12)
// Gốc: giữa đáy. Rộng 290, cao 260: hai thanh trượt cong, thân đan nan thô, lòng nôi tối, mui tre đan thưa che nửa phải (mở về bên trái).
export const NoiTre: React.FC = () => (
  <g>
    <K d="M -146 -36 Q 0 32 146 -36 L 138 -46 Q 0 14 -138 -46 Z" f={M.goToi} />
    <Hcn x={-104} y={-60} w={9} h={26} f={M.goToi} />
    <Hcn x={95} y={-60} w={9} h={26} f={M.goToi} />
    <K d="M -134 -136 Q -128 -56 -60 -50 L 60 -50 Q 128 -56 134 -136 Z" f={M.tre} />
    <Ke d="M -110 -112 Q 0 -96 110 -112 M -98 -84 Q 0 -70 98 -84" w={4} f={M.treToi} o={0.8} />
    <Ke d="M -100 -132 L -84 -54 M -62 -128 L -50 -50 M -24 -126 L -18 -50 M 18 -126 L 14 -50 M 56 -128 L 48 -50 M 94 -132 L 80 -54" w={3.5} f={M.treToi} o={0.8} />
    <Tron cx={0} cy={-136} r={136} ry={18} f={M.treToi} />
    <Tron cx={0} cy={-136} r={116} ry={12} f={M.toi} net={2} />
    <K d="M -8 -136 Q -4 -238 70 -252 Q 132 -242 136 -136 Z" f={M.tre} />
    <K d="M -8 -136 Q -4 -238 70 -252 Q 26 -216 22 -136 Z" f={M.toi} net={2} />
    <Ke d="M 70 -252 L 40 -138 M 70 -252 L 78 -138 M 70 -252 L 112 -138" w={4} f={M.treToi} o={0.9} />
    <Ke d="M 14 -196 Q 70 -210 128 -194 M 20 -166 Q 76 -176 132 -164" w={3.5} f={M.treToi} o={0.8} />
    <Ke d="M 52 -249 l -6 -12 M 72 -253 l 2 -13 M 92 -249 l 8 -10 M 112 -240 l 10 -8" w={2.5} f={M.treToi} o={1} />
    <K d="M -8 -136 Q -4 -238 70 -252 Q 132 -242 136 -136" f="none" net={4.5} />
    <Mang d="M -134 -136 Q -128 -56 -60 -50 L -44 -50 Q -110 -56 -116 -136 Z" />
  </g>
);

// ---------------------------------------------------------------- thuyền nan (bang-07-1)
// Gốc: giữa đáy thuyền (mặt nước). Dài 560, cao 190 kể cả mui, mũi nhọn nhô lên ở bên phải, mui đan nan phía giữa, mái chèo gác ở đuôi.
export const ThuyenNan: React.FC = () => (
  <g>
    <Ke d="M -190 -66 L -330 -8" w={9} f={M.goToi} o={1} />
    <K d="M -270 -84 Q -4 -44 284 -112 Q 244 -22 140 -4 L -150 -4 Q -250 -14 -270 -84 Z" f={M.go} />
    <Ke d="M -256 -52 Q 0 -22 260 -76 M -224 -30 Q 0 -12 226 -40" w={2.5} o={0.5} />
    <Mang d="M -270 -84 Q -4 -44 284 -112 L 270 -88 Q 0 -30 -262 -60 Z" sang />
    <K d="M -270 -84 Q -4 -44 284 -112" f="none" net={5} />
    <K d="M -136 -66 Q -140 -194 -34 -196 Q 76 -194 80 -54 Z" f={M.treToi} />
    <Ke d="M -124 -70 L -60 -190 M -92 -68 L -20 -192 M -60 -62 L 18 -194 M -26 -58 L 56 -188 M 8 -56 L 76 -150 M -134 -112 L -84 -78 M -126 -152 L -30 -76 M -92 -184 L 20 -70 M -32 -196 L 70 -90" w={2.5} o={0.5} />
    <K d="M -136 -66 Q -140 -194 -34 -196 Q 76 -194 80 -54" f="none" net={4.5} />
    <Mang d="M -136 -66 Q -140 -194 -34 -196 L -30 -170 Q -100 -160 -112 -66 Z" />
    <Tron cx={202} cy={-62} r={9} f="none" net={4} />
  </g>
);

// ---------------------------------------------------------------- vòng hoa tang có giá (bang-08-2)
// Gốc: giữa chân giá. Cao 392, rộng 200: giá ba chân gỗ, vòng lá xanh đường kính 200, hoa cúc, sen trắng, dải băng trắng buông xuống.
export const VongHoaTang: React.FC = () => {
  const m = useMau();
  const cy = -292, R = 98;
  const dsHoa = Array.from({length: 14}, (_, i) => {
    const a = (i / 14) * Math.PI * 2 + 0.2;
    return {x: Math.sin(a) * (R - 4), y: cy - Math.cos(a) * (R - 4), sen: i % 3 === 0};
  });
  return (
    <g>
      <Ke d="M -84 0 L -22 -200" w={11} f={M.goToi} o={1} />
      <Ke d="M 84 0 L 22 -200" w={11} f={M.goToi} o={1} />
      <Ke d="M -84 0 L -22 -200" w={6} f={M.go} o={1} />
      <Ke d="M 84 0 L 22 -200" w={6} f={M.go} o={1} />
      <Ke d="M -58 -80 L 58 -80" w={5} f={M.goToi} o={1} />
      <path d={`M ${-R - 16} ${cy} a ${R + 16} ${R + 16} 0 1 0 ${(R + 16) * 2} 0 a ${R + 16} ${R + 16} 0 1 0 ${-(R + 16) * 2} 0 Z M ${-R + 18} ${cy} a ${R - 18} ${R - 18} 0 1 0 ${(R - 18) * 2} 0 a ${R - 18} ${R - 18} 0 1 0 ${-(R - 18) * 2} 0 Z`}
        fillRule="evenodd" fill={m(M.cay)} stroke={m.vien} strokeWidth={NET} />
      {dsHoa.map((h, i) => (
        <g key={i}>
          <Tron cx={h.x} cy={h.y} r={h.sen ? 24 : 19} f="#f4f4f0" />
          <Tron cx={h.x} cy={h.y} r={h.sen ? 14 : 10} f="#e9e6d8" net={2} />
          <Tron cx={h.x} cy={h.y} r={4} f="#e6cf7a" khongVien />
        </g>
      ))}
      <K d="M -52 -184 L 52 -184 L 52 -164 L -52 -164 Z" f="#f4f4f0" />
      <Ke d="M -40 -174 h 22 M -8 -174 h 16 M 20 -174 h 20" w={4} o={0.8} f="#2a2630" />
      <K d="M -52 -164 L -38 -164 L -46 -120 L -58 -124 Z M 52 -164 L 38 -164 L 46 -120 L 58 -124 Z" f="#f4f4f0" net={2.5} />
    </g>
  );
};

// ---------------------------------------------------------------- bếp than tổ ong (bang-08-3)
// Gốc: giữa đáy. Cao 88, rộng 120 kể cả quai: thân đất nung, miệng đầy than, cửa gió phía dưới. `chay`: than hồng.
export const BepThanToOng: React.FC<{chay?: boolean}> = ({chay = true}) => {
  const m = useMau();
  const frame = useCurrentFrame();
  const nhay = 0.8 + 0.2 * Math.sin(frame * 0.2) + (random(`bep-${Math.floor(frame / 4)}`) - 0.5) * 0.1;
  return (
    <g>
      <K d="M -62 -30 Q -74 -38 -66 -50" f="none" net={6} />
      <K d="M 62 -30 Q 74 -38 66 -50" f="none" net={6} />
      <K d="M -52 -84 Q -58 -34 -42 0 L 42 0 Q 58 -34 52 -84 Z" f="#7a4a38" />
      <Mang d="M -52 -84 Q -58 -34 -42 0 L -30 0 Q -44 -34 -40 -84 Z" />
      <K d="M -18 -36 L 18 -36 L 18 -6 L -18 -6 Z" f={M.toi} />
      <Ke d="M -18 -22 L 18 -22" w={2} o={0.5} />
      <Tron cx={0} cy={-84} r={56} ry={13} f="#5e3626" />
      <Tron cx={0} cy={-85} r={44} ry={9} f="#2a2630" />
      {[[-26, -86], [-8, -90], [12, -88], [28, -85], [-16, -82], [6, -82], [20, -92]].map(([x, y], i) => (
        <ellipse key={i} cx={x} cy={y} rx={9} ry={5} fill={chay && i % 2 === 0 ? m.sang('#e0501e') : '#17151a'} stroke={m.vien} strokeWidth={2} opacity={chay && i % 2 === 0 ? nhay : 1} />
      ))}
    </g>
  );
};

// ---------------------------------------------------------------- hình nhân khung nan tre (bang-09-1)
// Gốc: giữa đáy bàn chân. Cao 424 (người lớn cỡ s 1,2 thì cao hơn người một chút): đầu lồng đan, thân sườn tre, tay chân nan đơn, bàn tay bàn chân hồng.
export const HinhNhanTre: React.FC = () => (
  <g>
    <NanTron cx={0} cy={-392} rx={30} ry={34} w={5} />
    <Nan d="M 0 -426 L 0 -358 M -30 -392 L 30 -392 M -20 -414 Q 0 -400 20 -414 M -20 -370 Q 0 -384 20 -370" w={4} />
    <Nan d="M 0 -358 L 0 -340" w={6} />
    <Nan d="M -60 -338 L 60 -338" w={7} />
    <Nan d="M 0 -340 L 0 -214" w={6} />
    <Nan d="M -54 -338 L -36 -226 M 54 -338 L 36 -226 M -36 -226 L 36 -226 M -50 -312 L 50 -312 M -46 -286 L 46 -286 M -42 -258 L 42 -258" w={5} />
    <Nan d="M -54 -338 L 36 -226 M 54 -338 L -36 -226 M -46 -286 L 36 -226 M 46 -286 L -36 -226" w={4} />
    <Nan d="M -36 -226 L -32 -194 L 32 -194 L 36 -226" w={6} />
    <Nan d="M -60 -338 Q -92 -290 -96 -180 M 60 -338 Q 92 -290 96 -180" w={6} />
    <Nan d="M -78 -280 L -88 -276 M 78 -280 L 88 -276 M -92 -226 L -100 -226 M 92 -226 L 100 -226" w={4} />
    <Nan d="M -26 -196 L -30 -96 L -30 -14 M 26 -196 L 30 -96 L 30 -14" w={6} />
    <Nan d="M -30 -150 h 12 M 30 -150 h -12 M -30 -56 h 12 M 30 -56 h -12" w={4} />
    <Nan d="M -30 -14 L -52 -6 L -22 -6 M 30 -14 L 52 -6 L 22 -6" w={5} />
    <Tron cx={-96} cy={-172} r={11} ry={14} f="#e3b0a8" />
    <Tron cx={96} cy={-172} r={11} ry={14} f="#e3b0a8" />
    <Tron cx={-38} cy={-5} r={14} ry={6} f="#e3b0a8" />
    <Tron cx={38} cy={-5} r={14} ry={6} f="#e3b0a8" />
  </g>
);

// ---------------------------------------------------------------- ô tô con đen (bang-09-3)
// Gốc: giữa đáy xe (mặt đường). Nhìn ngang, đầu xe hướng PHẢI. Dài 800, cao 206 (xe con cỡ hơi thu nhỏ so với người).
// Đèn pha và đèn hậu dùng màu nguồn sáng (không đổi theo giờ).
const BanhXe: React.FC<{cx: number}> = ({cx}) => (
  <g>
    <Tron cx={cx} cy={-54} r={66} f={M.toi} khongVien />
    <Tron cx={cx} cy={-54} r={54} f="#17171c" />
    <Tron cx={cx} cy={-54} r={32} f="#8a8d94" net={2.5} />
    {[0, 72, 144, 216, 288].map((a) => <path key={a} d={`M ${cx} -54 L ${cx + Math.sin((a * Math.PI) / 180) * 30} ${-54 - Math.cos((a * Math.PI) / 180) * 30}`} stroke="#44474e" strokeWidth={5} strokeLinecap="round" />)}
    <Tron cx={cx} cy={-54} r={10} f="#5d6066" net={2.5} />
  </g>
);
export const OToDen: React.FC = () => (
  <g>
    <K d="M -396 -46 L -400 -98 Q -398 -122 -372 -128 L -250 -134 Q -200 -140 -160 -192 Q -140 -206 -100 -206 L 70 -206 Q 110 -206 134 -176 L 190 -132 L 360 -118 Q 398 -112 400 -92 L 398 -46 Z" f="#1b1b21" />
    <K d="M -218 -141 L -158 -190 Q -148 -196 -130 -196 L -18 -196 L -18 -141 Z" f="#2a3446" />
    <K d="M 6 -196 L 72 -196 Q 100 -196 116 -176 L 160 -141 L 6 -141 Z" f="#2a3446" />
    <Ke d="M -18 -141 L -18 -52 M 6 -141 L 6 -52 M 176 -130 L 180 -62 M -214 -134 L -216 -60" w={2.5} o={0.55} />
    <Hcn x={-60} y={-112} w={30} h={7} r={3} f="#44474e" net={2} />
    <Hcn x={40} y={-110} w={30} h={7} r={3} f="#44474e" net={2} />
    <K d="M 150 -150 L 176 -148 L 168 -136 L 150 -138 Z" f="#1b1b21" net={2.5} />
    <Hcn x={-400} y={-70} w={800} h={12} f="#101014" net={2} />
    <Mang d="M -150 -141 L -108 -141 L -66 -196 L -130 -196 Q -140 -192 -150 -184 Z" sang />
    <K d="M 364 -118 L 398 -104 L 396 -90 L 358 -98 Z" f="#ffe9a8" sang />
    <K d="M -400 -100 L -398 -118 L -382 -116 L -384 -98 Z" f="#c4262c" sang />
    <BanhXe cx={-252} />
    <BanhXe cx={254} />
  </g>
);

// ---------------------------------------------------------------- giường tre (bang-09-4)
// Gốc: giữa đáy. Dài 600, cao 196: bốn chân tre, hai đầu có trụ cao, thành giường nan dọc, mặt cói phẳng, nhìn ngang.
export const GiuongTre: React.FC = () => (
  <g>
    {[-286, -100, 100, 286].map((x) => <Hcn key={x} x={x - 9} y={-92} w={18} h={92} r={6} f={M.treToi} />)}
    <Hcn x={-300} y={-196} w={20} h={200} r={8} f={M.tre} />
    <Hcn x={282} y={-150} w={20} h={154} r={8} f={M.tre} />
    <Tron cx={-290} cy={-198} r={11} f={M.treToi} />
    <Tron cx={292} cy={-152} r={11} f={M.treToi} />
    <Hcn x={-300} y={-60} w={600} h={14} r={6} f={M.tre} />
    {Array.from({length: 22}, (_, i) => <Ke key={i} d={`M ${-270 + i * 25} -78 v 18`} w={5} f={M.treToi} o={1} />)}
    <Hcn x={-300} y={-96} w={600} h={20} r={8} f={M.tre} />
    <K d="M -286 -96 L 286 -96 L 280 -112 L -280 -112 Z" f={M.giayToi} />
    <Ke d="M -250 -104 H 250" w={2} o={0.4} />
    <Mang d="M -300 -96 L 300 -96 L 300 -86 L -300 -86 Z" sang />
  </g>
);

// ---------------------------------------------------------------- hũ sành kèm giấy vàng và nhang (bang-10-1)
// Gốc: giữa đáy hũ. Hũ cao 100, rộng 120; xấp giấy vàng nằm lệch bên phải sát chân hũ; một cây nhang cắm trong hũ cao tới 190.
export const HuSanh: React.FC = () => (
  <g transform="scale(1.3)">
    <Ke d="M 12 -84 L 16 -192" w={4} f={M.goToi} o={1} />
    <Hcn x={11} y={-200} w={8} h={14} f={M.do} net={2} />
    <K d="M -46 -78 Q -70 -52 -58 -14 Q -52 0 -32 0 L 32 0 Q 52 0 58 -14 Q 70 -52 46 -78 Z" f="#b9743e" />
    <Mang d="M -46 -78 Q -70 -52 -58 -14 Q -52 0 -34 0 L -26 0 Q -50 -20 -48 -60 Z" />
    <Tron cx={0} cy={-80} r={48} ry={10} f="#a2622f" />
    <Tron cx={0} cy={-80} r={37} ry={7} f="#2a2630" />
    <K d="M 62 -2 L 134 -2 L 128 -22 L 56 -22 Z" f={M.vang} net={2.5} />
    <K d="M 54 -14 L 128 -14 L 138 -6 L 66 -6 Z" f="#d6b13e" net={2.5} />
    <K d="M 60 -24 L 130 -28 L 122 -10 L 52 -8 Z" f="#e8cd5a" net={2.5} />
    <Ke d="M 70 -18 L 112 -20" w={2} o={0.5} />
  </g>
);

// ---------------------------------------------------------------- lò hóa vàng xây gạch (bang-10-2)
// Gốc: giữa đáy lò. Cao 312, rộng 221 (đã phóng 1,3): thân gạch đỏ vòm cung, ô lò vòm đen khói bám, vỉ sắt, lửa trong lò khi `chay`.
export const LoHoaVang: React.FC<{chay?: boolean}> = ({chay = true}) => {
  const m = useMau();
  const frame = useCurrentFrame();
  const f = (i: number) => 0.85 + 0.15 * Math.sin(frame * 0.3 + i * 2) + (random(`lo-${i}-${Math.floor(frame / 3)}`) - 0.5) * 0.12;
  const hang = Array.from({length: 11}, (_, i) => -i * 22);
  const id = `lo-${useId().replace(/:/g, '')}`;
  return (
    <g transform="scale(1.3)">
      <defs><clipPath id={id}><path d="M -85 0 L -85 -150 Q -85 -240 0 -240 Q 85 -240 85 -150 L 85 0 Z" /></clipPath></defs>
      <K d="M -85 0 L -85 -150 Q -85 -240 0 -240 Q 85 -240 85 -150 L 85 0 Z" f={M.gach} />
      <g clipPath={`url(#${id})`}>
      {hang.map((y, i) => <Ke key={i} d={`M -85 ${y - 22} H 85`} w={2} o={0.45} />)}
      {hang.map((y, i) => [-60, -20, 20, 60].map((x) => <Ke key={`${i}-${x}`} d={`M ${x + (i % 2 ? 20 : 0)} ${y} v -22`} w={2} o={0.4} />))}
      <Mang d="M -60 -230 Q 0 -250 60 -230 Q 80 -200 80 -150 Q 0 -190 -80 -150 Q -80 -200 -60 -230 Z" o={0.22} />
      </g>
      <K d="M -85 0 L -85 -150 Q -85 -240 0 -240 Q 85 -240 85 -150 L 85 0 Z" f="none" />
      <K d="M -42 0 L -42 -90 Q -42 -154 0 -154 Q 42 -154 42 -90 L 42 0 Z" f={M.toi} />
      <K d="M -44 -92 Q -44 -158 0 -158 Q 44 -158 44 -92" f="none" net={6} />
      <Hcn x={-34} y={-20} w={68} h={8} f="#50545a" net={2} />
      {[-24, -8, 8, 24].map((x) => <Ke key={x} d={`M ${x} -20 v -20`} w={3} f="#50545a" o={1} />)}
      {chay ? (
        <g>
          <path d={`M -30 -22 Q -34 ${-58 * f(0)} -18 ${-90 * f(0)} Q -6 ${-56 * f(1)} 0 ${-100 * f(1)} Q 8 ${-60 * f(2)} 20 ${-84 * f(2)} Q 34 ${-50 * f(3)} 30 -22 Z`} fill={m.sang('#ff8a2a')} />
          <path d={`M -16 -22 Q -18 ${-40 * f(1)} -4 ${-62 * f(1)} Q 6 ${-40 * f(2)} 16 ${-46 * f(2)} Q 20 -30 14 -22 Z`} fill={m.sang('#ffe08a')} />
        </g>
      ) : null}
    </g>
  );
};

export type DoLon = {C: React.FC; nhan: string; rong: number; cao: number; treo?: boolean; nhom?: string};
export const DO_LON = {
  hinhNhanGiay: {C: () => <g transform="scale(1.35)"><HinhNhanGiay /></g>, nhan: 'hình nhân giấy áo đỏ (cỡ người)', rong: 284, cao: 432},
  nguaGiayToi: {C: () => <NguaGiayToi />, nhan: 'ngựa giấy khung nan đen', rong: 250, cao: 300},
  nguaGiayDo: {C: () => <NguaGiayDo />, nhan: 'ngựa giấy đỏ vàng có yên', rong: 250, cao: 300},
  aoDaiCuoi: {C: () => <AoDaiCuoi />, nhan: 'áo dài cưới đỏ treo móc', rong: 200, cao: 340, treo: true},
  quanTai: {C: () => <QuanTai />, nhan: 'quan tài gỗ nắp vồng', rong: 610, cao: 230},
  noiTre: {C: () => <NoiTre />, nhan: 'nôi tre mui thô', rong: 290, cao: 260},
  thuyenNan: {C: () => <ThuyenNan />, nhan: 'thuyền nan', rong: 620, cao: 200},
  vongHoaTang: {C: () => <VongHoaTang />, nhan: 'vòng hoa tang có giá', rong: 200, cao: 400},
  bepThanToOng: {C: () => <BepThanToOng />, nhan: 'bếp than tổ ong', rong: 150, cao: 100},
  hinhNhanTre: {C: () => <HinhNhanTre />, nhan: 'hình nhân khung tre', rong: 210, cao: 430},
  oToDen: {C: () => <OToDen />, nhan: 'ô tô con đen (đầu xe sang phải)', rong: 800, cao: 210},
  giuongTre: {C: () => <GiuongTre />, nhan: 'giường tre', rong: 620, cao: 200},
  huSanh: {C: () => <HuSanh />, nhan: 'hũ sành, giấy vàng, nhang', rong: 260, cao: 260},
  loHoaVang: {C: () => <LoHoaVang />, nhan: 'lò hóa vàng xây gạch (có lửa)', rong: 230, cao: 312},
} satisfies Record<string, DoLon>;
// Khối bối cảnh có sẵn, bọc lại để dùng như đồ lớn (không vẽ lại)
const DO_LON_BOC = {
  hinhNhanAoXanh: {C: () => <g transform="scale(1.35)"><HinhNhanGiay ao={M.xanh} mu={M.tim} /></g>, nhan: 'hình nhân giấy áo xanh (cỡ người)', rong: 284, cao: 432},
  gheDau: {C: () => <g transform="scale(1.5)"><GheDau /></g>, nhan: 'ghế đẩu gỗ', rong: 120, cao: 120, nhom: 'nha'},
  luHuongDat: {C: () => <LuHuong />, nhan: 'lư hương lớn đặt đất (có khói)', rong: 230, cao: 450, nhom: 'tl'},
  cotDienGo: {C: () => <CotDien h={640} den={false} />, nhan: 'cột điện gỗ', rong: 150, cao: 640, nhom: 'ngoai'},
  giengKhoi: {C: () => <Gieng gau={false} />, nhan: 'giếng khơi (không gàu)', rong: 250, cao: 320, nhom: 'ngoai'},
  dongRom: {C: () => <Rom w={340} />, nhan: 'đống rơm', rong: 340, cao: 330, nhom: 'ngoai'},
  // series Tiếng Gõ Nửa Đêm
  xeHomDen: {C: () => <XeHomDen />, nhan: 'xe hòm đen đuôi dài (đầu xe sang phải)', rong: 910, cao: 226, nhom: 'pha-an'},
  quanTaiMo: {C: () => <QuanTaiMo />, nhan: 'quan tài chưa đậy nắp', rong: 630, cao: 196, nhom: 'pha-an'},
  napTrenNgua: {C: () => <NapTrenNgua />, nhan: 'nắp quan tài trên ngựa gỗ, sáu đinh mồi', rong: 620, cao: 200, nhom: 'pha-an'},
  aoThoTreo: {C: () => <AoThoTreo />, nhan: 'áo thọ gấm đen treo móc', rong: 190, cao: 330, treo: true, nhom: 'pha-an'},
  cuaThen: {C: () => <CuaThen />, nhan: 'cửa cài then, khe sáng liền', rong: 300, cao: 524, nhom: 'pha-an'},
  cuaThenChuaNap: {C: () => <CuaThen napChai={false} />, nhan: 'cửa cài then, chưa treo nắp chai', rong: 300, cao: 524, nhom: 'pha-an'},
  tiViCu: {C: () => <TiViCu />, nhan: 'ti vi cũ trên xe đẩy (đang bật)', rong: 330, cao: 560, nhom: 'pha-an-2'},
  tuGuiDo: {C: () => <TuGuiDo />, nhan: 'dãy tủ gửi đồ bến xe', rong: 620, cao: 450, nhom: 'pha-an-2'},
  hangVoChai: {C: () => <HangVoChai />, nhan: 'hàng vỏ chai xếp theo màu', rong: 560, cao: 130, nhom: 'pha-an-2'},
  loKhoai: {C: () => <LoKhoai />, nhan: 'lò khoai nướng', rong: 230, cao: 330, nhom: 'pha-an-2'},
  gachLat: {C: () => <GachLat />, nhan: 'viên gạch nền nhấc lên', rong: 340, cao: 130, nhom: 'pha-an-2'},
  cauDoi: {C: () => <CauDoi />, nhan: 'đôi câu đối chữ hiếu', rong: 560, cao: 400, treo: true, nhom: 'pha-an-2'},
  cuaThenBong: {C: () => <CuaThen bong />, nhan: 'cửa cài then, khe sáng đứt ba khúc', rong: 300, cao: 524, nhom: 'pha-an'},
} satisfies Record<string, DoLon & {nhom?: string}>;
export const DO_LON_TAT_CA = {...DO_LON, ...DO_LON_BOC, ...DO_LON_2} as Record<string, DoLon | DoLon2>;
export type TenDoLon = keyof typeof DO_LON | keyof typeof DO_LON_BOC | keyof typeof DO_LON_2;
