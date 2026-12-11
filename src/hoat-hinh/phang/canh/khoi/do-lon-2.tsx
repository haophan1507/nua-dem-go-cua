// Đồ lớn đứng trong cảnh, lô 2 (2026-12-12): xe, đồ gia dụng, đồ tâm linh, đồ ngoài sân, đồ bệnh viện.
// Cùng quy ước với do-lon.tsx: gốc ở GIỮA ĐÁY chạm sàn, người đứng s 1,2 cao khoảng 516 px (khoảng 300 px một mét),
// màu gốc ban ngày qua M, viền mảnh NET 3. Ngoại lệ: chuông đồng treo gốc ở điểm móc. Đăng ký ở cuối file (DO_LON_2).
// Không import từ do-lon.tsx (do-lon.tsx gộp DO_LON_2 vào DO_LON, tránh vòng import).
import React, {useId} from 'react';
import {BangMau, M, useMau} from '../mau';
import {Hcn, K, Ke, Mang, Tron} from './ve';

const DA = '#a3a39a', DA_TOI = '#82827a';
const DONG = '#9a7434', DONG_TOI = '#6e5224';

// Ống kim loại hoặc tre: nét viền dày rồi nét màu mảnh hơn
const Ong: React.FC<{d: string; w?: number; f?: string}> = ({d, w = 7, f = M.kimToi}) => (
  <g><Ke d={d} w={w + 3} o={1} /><Ke d={d} w={w} f={f} o={1} /></g>
);
// Vành bánh xe có nan
const Vanh: React.FC<{cx: number; cy: number; r: number; w?: number; f?: string; nan?: number; hub?: boolean}> = ({cx, cy, r, w = 6, f = M.toi, nan = 0, hub = true}) => {
  const m = useMau();
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={m.vien} strokeWidth={w + 3} />
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={m(f)} strokeWidth={w} />
      {Array.from({length: nan}, (_, i) => {
        const a = (i / nan) * Math.PI;
        return <Ke key={i} d={`M ${cx - Math.cos(a) * r} ${cy - Math.sin(a) * r} L ${cx + Math.cos(a) * r} ${cy + Math.sin(a) * r}`} w={1.6} o={0.55} />;
      })}
      {hub ? <Tron cx={cx} cy={cy} r={Math.max(7, r * 0.1)} f={M.kim} net={2} /> : null}
    </g>
  );
};
const BanhXe: React.FC<{cx: number}> = ({cx}) => (
  <g>
    <Tron cx={cx} cy={-54} r={66} f={M.toi} khongVien />
    <Tron cx={cx} cy={-54} r={54} f="#17171c" />
    <Tron cx={cx} cy={-54} r={32} f="#8a8d94" net={2.5} />
    <Tron cx={cx} cy={-54} r={10} f="#5d6066" net={2.5} />
  </g>
);

// ================================================================ XE
// Xe đạp cũ, đầu xe sang phải. Dài 440, cao 300.
export const XeDapCu: React.FC = () => (
  <g>
    <Vanh cx={-150} cy={-100} r={100} w={6} nan={8} />
    <Vanh cx={150} cy={-100} r={100} w={6} nan={8} />
    <Hcn x={-190} y={-176} w={110} h={9} r={3} f={M.kimToi} net={2.5} />
    <Ong d="M -150 -100 L -60 -250 M -150 -100 L -28 -92 M -60 -250 L -28 -92 M -28 -92 L 112 -245 M -60 -250 L 112 -245" w={7} f={M.toi} />
    <Ong d="M 112 -245 L 150 -100" w={6} f={M.toi} />
    <Ke d="M -60 -250 L -66 -286" w={6} f={M.toi} o={1} />
    <K d="M -112 -290 Q -100 -304 -66 -296 L -30 -290 Q -60 -282 -112 -290 Z" f={M.toi} net={2.5} />
    <Ong d="M 112 -245 L 108 -284 Q 120 -300 144 -288" w={6} f={M.toi} />
    <Hcn x={134} y={-296} w={24} h={9} r={4} f={M.kimToi} net={2} />
    <Tron cx={-28} cy={-92} r={22} f="none" net={3} />
    <Tron cx={-28} cy={-92} r={9} f={M.kim} net={2.5} />
    <Hcn x={-52} y={-86} w={38} h={8} r={3} f={M.kimToi} net={2} />
    <Tron cx={136} cy={-254} r={10} f={M.vang} net={2.5} />
    <Tron cx={-84} cy={-196} r={22} ry={14} f="#8a4a2a" khongVien o={0.15} />
  </g>
);

// Xe máy cub cũ nhìn ngang, đầu xe sang phải. Dài 580, cao 350. `mau`: màu thân.
export const XeMayCub: React.FC<{mau?: string}> = ({mau = M.doToi}) => (
  <g>
    <Vanh cx={-195} cy={-80} r={80} w={20} f={M.toi} />
    <Vanh cx={195} cy={-80} r={80} w={20} f={M.toi} />
    <Tron cx={-195} cy={-80} r={34} f={M.kimToi} net={2.5} />
    <Tron cx={195} cy={-80} r={34} f={M.kimToi} net={2.5} />
    <Tron cx={-195} cy={-80} r={11} f={M.kim} net={2} />
    <Tron cx={195} cy={-80} r={11} f={M.kim} net={2} />
    {/* ống pô dọc bên hông, hộp máy giữa hai bánh */}
    <Ong d="M -30 -54 L -230 -60" w={14} f={M.kim} />
    <K d="M -100 -138 L 16 -138 L 24 -52 L -96 -48 Z" f={M.kimToi} />
    <Tron cx={-40} cy={-96} r={16} f={M.kim} net={2.5} />
    {/* chắn bùn sau và trước */}
    <K d="M -276 -104 Q -270 -182 -195 -182 Q -120 -182 -110 -104 L -122 -104 Q -134 -166 -195 -166 Q -256 -166 -264 -104 Z" f={mau} />
    <K d="M 120 -104 Q 128 -182 200 -182 Q 272 -180 280 -108 L 268 -108 Q 258 -166 200 -166 Q 142 -164 132 -104 Z" f={mau} />
    {/* thân sau ốp dưới yên, lõm xuống chỗ để chân, yếm trước cong dài từ cổ xuống sàn chân */}
    <K d="M -244 -236 L -6 -244 Q 14 -190 26 -160 Q 40 -138 70 -132 L -140 -118 Q -250 -128 -244 -236 Z" f={mau} />
    <K d="M 100 -306 L 142 -300 Q 150 -190 80 -132 L 28 -128 L 28 -140 Q 104 -190 100 -306 Z" f={mau} />
    {/* sàn để chân */}
    <Hcn x={18} y={-132} w={96} h={12} r={4} f={M.kimToi} net={2.5} />
    {/* yên dài */}
    <K d="M -240 -236 Q -246 -268 -210 -268 L -26 -270 Q 6 -268 4 -248 L -20 -238 Z" f={M.toi} />
    {/* đuôi và đèn hậu */}
    <Hcn x={-262} y={-218} w={14} h={22} r={3} f={M.do} net={2.5} />
    {/* cổ, tay lái, đèn pha tròn */}
    <Ong d="M 124 -300 L 196 -90" w={9} f={M.kim} />
    <Ong d="M 118 -304 L 108 -344 L 150 -352" w={7} f={M.toi} />
    <Hcn x={146} y={-360} w={26} h={12} r={5} f={M.toi} net={2.5} />
    <Tron cx={160} cy={-312} r={24} f="#ffe9a8" net={3} sang />
    <K d="M 130 -312 L 138 -318 L 138 -296 L 130 -298 Z" f={M.kimToi} net={2.5} />
    {/* bàn đạp khởi động và gác chân */}
    <Hcn x={-120} y={-52} w={60} h={8} r={3} f={M.kimToi} net={2} />
    <Mang d="M -244 -236 L -140 -236 L -140 -122 L -244 -134 Z" sang />
  </g>
);

// Xích lô, đầu xe sang phải: ghế khách (thùng có mui gấp) ở phía trước, bên trên bánh trước; người đạp ngồi yên xe phía sau, trên bánh sau. Dài 640, cao 440.
export const XichLo: React.FC = () => (
  <g>
    {/* khung xe đạp: bánh sau, yên, tay lái đặt sau lưng ghế khách */}
    <Vanh cx={-245} cy={-95} r={95} w={6} nan={8} />
    <Ong d="M -245 -95 L -140 -262 M -245 -95 L -130 -100 M -130 -100 L -140 -262 M -130 -100 L -26 -266 M -140 -262 L -26 -266" w={7} f={M.toi} />
    <Ong d="M -26 -266 L 40 -190 L 170 -95" w={8} f={M.toi} />
    <Ong d="M -26 -266 L -30 -310 Q -16 -322 12 -314" w={6} f={M.toi} />
    <K d="M -184 -276 Q -164 -290 -134 -282 L -98 -274 Q -140 -264 -184 -276 Z" f={M.toi} net={2.5} />
    <Tron cx={-130} cy={-100} r={11} f={M.kim} net={2.5} />
    <Hcn x={-150} y={-86} w={40} h={9} r={3} f={M.kimToi} net={2.5} />
    {/* thùng ghế khách ở phía trước, trên hai bánh trước */}
    <K d="M 44 -150 L 44 -256 L 322 -256 L 322 -196 Q 312 -150 268 -150 Z" f={M.tre} />
    <Ke d="M 70 -248 L 70 -156 M 106 -248 L 106 -156 M 142 -248 L 142 -156 M 178 -248 L 178 -156 M 214 -248 L 214 -156 M 250 -248 L 250 -156 M 286 -248 L 286 -170" w={2.5} f={M.treToi} o={0.6} />
    <Hcn x={44} y={-274} w={278} h={22} r={6} f={M.do} />
    <Hcn x={44} y={-340} w={20} h={70} r={5} f={M.do} />
    {/* mui gấp: vòng cung từ lưng ghế vươn lên và cong về phía sau, nan mui xếp chồng */}
    <K d="M 70 -334 Q 66 -444 -30 -438 Q -92 -424 -108 -352 L -66 -346 Q -52 -388 -22 -392 Q 22 -392 36 -334 Z" f={M.doToi} />
    <Ke d="M 54 -338 Q 48 -428 -26 -424 M 44 -336 Q 30 -408 -52 -410 M 40 -336 Q 14 -396 -76 -390" w={2.5} o={0.5} />
    {/* bánh trước nằm ngoài thùng, che một phần */}
    <Vanh cx={170} cy={-95} r={95} w={6} nan={8} />
    <Mang d="M 44 -256 L 80 -256 L 80 -150 L 44 -150 Z" sang />
  </g>
);

// Xe ba gác kéo tay: thùng gỗ trên một cặp bánh to, hai càng dài sang phải chống xuống đất. Dài 700, cao 330.
export const XeBaGac: React.FC = () => (
  <g>
    <Ke d="M 222 -196 L 420 -122" w={13} f={M.toi} o={1} />
    <Ke d="M 222 -196 L 420 -122" w={9} f={M.goToi} o={1} />
    <Ke d="M 410 -126 L 410 -2" w={8} f={M.goToi} o={1} />
    <Hcn x={-260} y={-212} w={500} h={16} r={3} f={M.go} />
    <Hcn x={-260} y={-252} w={500} h={42} f={M.goSang} />
    <Ke d="M -180 -252 V -210 M -100 -252 V -210 M -20 -252 V -210 M 60 -252 V -210 M 140 -252 V -210" w={2.5} o={0.5} />
    <Hcn x={228} y={-310} w={14} h={104} r={3} f={M.goToi} />
    <Hcn x={-266} y={-310} w={14} h={104} r={3} f={M.goToi} />
    <K d="M -210 -252 Q -222 -332 -158 -334 Q -100 -330 -108 -252 Z" f={M.giayToi} />
    <K d="M -120 -252 Q -130 -318 -76 -320 Q -26 -316 -32 -252 Z" f={M.giay} />
    <Ke d="M -190 -318 Q -160 -310 -130 -320 M -104 -306 Q -76 -300 -52 -308" w={2.5} o={0.5} />
    <Vanh cx={-20} cy={-100} r={100} w={9} f={M.goToi} nan={10} />
    <Ke d="M -20 -200 V -212" w={9} o={1} />
    <Mang d="M -260 -252 L -200 -252 L -200 -212 L -260 -212 Z" sang />
  </g>
);

// Xe cút kít, bánh trước bên phải. Dài 440, cao 215.
export const XeCutKit: React.FC = () => (
  <g>
    <Ong d="M -300 -176 L -60 -122" w={10} f={M.go} />
    <Ong d="M -150 -146 L -160 -2" w={8} f={M.goToi} />
    <Ong d="M -190 -2 L -130 -2" w={8} f={M.goToi} />
    <K d="M -96 -178 L 176 -198 L 138 -100 L -48 -92 Z" f={M.kim} />
    <K d="M -90 -176 Q -40 -226 40 -206 Q 90 -222 160 -196 L -90 -176 Z" f={M.datNen} />
    <Ong d="M 0 -96 L 130 -76 M 150 -112 L 130 -76" w={7} f={M.goToi} />
    <Tron cx={132} cy={-74} r={72} f={M.toi} />
    <Tron cx={132} cy={-74} r={44} f={M.go} net={2.5} />
    <Ke d="M 132 -118 V -30 M 88 -74 H 176" w={2} o={0.5} />
    <Tron cx={132} cy={-74} r={9} f={M.kim} net={2} />
    <Mang d="M -96 -178 L 176 -198 L 170 -170 L -90 -150 Z" sang />
  </g>
);

// ================================================================ ĐỒ TRONG NHÀ
// Bàn gỗ tròn, mặt đường kính 280, cao 235.
export const BanGoTron: React.FC = () => (
  <g>
    <K d="M -100 -198 L -84 -198 L -112 -4 L -130 -4 Z" f={M.goToi} />
    <K d="M 100 -198 L 84 -198 L 112 -4 L 130 -4 Z" f={M.goToi} />
    <K d="M -12 -194 L 12 -194 L 16 -22 L -16 -22 Z" f={M.goToi} />
    <Tron cx={0} cy={-84} r={104} ry={10} f="none" net={4} />
    <Tron cx={0} cy={-206} r={140} ry={30} f={M.goToi} />
    <Hcn x={-140} y={-222} w={280} h={16} f={M.go} />
    <Tron cx={0} cy={-222} r={140} ry={30} f={M.goSang} />
    <Ke d="M -90 -226 Q 0 -214 90 -226 M -60 -236 Q 0 -230 60 -236" w={2} o={0.35} />
    <Mang d="M -140 -222 L 140 -222 L 140 -206 L -140 -206 Z" />
  </g>
);

// Ghế mây lưng tròn, nhìn chính diện. Rộng 190, cao 300.
export const GheMay: React.FC = () => (
  <g>
    <Hcn x={-76} y={-84} w={10} h={84} r={3} f={M.treToi} />
    <Hcn x={66} y={-84} w={10} h={84} r={3} f={M.treToi} />
    <Tron cx={0} cy={-206} r={80} ry={98} f={M.treToi} />
    <Tron cx={0} cy={-206} r={64} ry={82} f={M.tre} net={2.5} />
    <Ke d="M -60 -230 Q 0 -216 60 -230 M -62 -196 Q 0 -182 62 -196 M -52 -162 Q 0 -150 52 -162 M -22 -280 L -14 -130 M 22 -280 L 14 -130 M 0 -288 V -128" w={2.5} f={M.treToi} o={0.7} />
    <Hcn x={-86} y={-128} w={172} h={50} r={14} f={M.tre} />
    <Ke d="M -76 -112 H 76 M -76 -98 H 76" w={2.5} f={M.treToi} o={0.7} />
    <Tron cx={0} cy={-128} r={86} ry={20} f={M.tre} />
    <Tron cx={0} cy={-128} r={70} ry={14} f={M.treToi} net={2} />
    <Mang d="M -86 -128 H -50 V -78 H -86 Z" />
  </g>
);

// Tủ quần áo gỗ hai cánh. Rộng 376, cao 530.
export const TuQuanAoGo: React.FC = () => (
  <g>
    <Hcn x={-170} y={-34} w={30} h={34} f={M.goToi} />
    <Hcn x={140} y={-34} w={30} h={34} f={M.goToi} />
    <Hcn x={-176} y={-60} w={352} h={30} f={M.goToi} />
    <Hcn x={-172} y={-500} w={344} h={444} f={M.go} />
    <Hcn x={-188} y={-532} w={376} h={34} r={3} f={M.goSang} />
    <Hcn x={-156} y={-480} w={146} h={400} f={M.goSang} />
    <Hcn x={10} y={-480} w={146} h={400} f={M.goSang} />
    <Hcn x={-138} y={-452} w={110} h={150} f={M.go} net={2.5} />
    <Hcn x={28} y={-452} w={110} h={150} f={M.go} net={2.5} />
    <Hcn x={-138} y={-270} w={110} h={170} f={M.go} net={2.5} />
    <Hcn x={28} y={-270} w={110} h={170} f={M.go} net={2.5} />
    <Tron cx={-22} cy={-270} r={6} f={M.vang} net={2} />
    <Tron cx={22} cy={-270} r={6} f={M.vang} net={2} />
    <Ke d="M 0 -480 V -80" w={3} o={0.7} />
    <Mang d="M -172 -500 H -130 V -56 H -172 Z" sang />
  </g>
);

// Gương đứng lớn khung gỗ có chân, mặt gương hình bầu dục. Rộng 220, cao 450.
export const GuongDungLon: React.FC = () => (
  <g>
    <Hcn x={-96} y={-400} w={14} h={400} r={4} f={M.goToi} />
    <Hcn x={82} y={-400} w={14} h={400} r={4} f={M.goToi} />
    <Hcn x={-110} y={-14} w={42} h={14} r={3} f={M.goToi} />
    <Hcn x={68} y={-14} w={42} h={14} r={3} f={M.goToi} />
    <Tron cx={0} cy={-290} r={84} ry={128} f={M.go} net={3} />
    <Tron cx={0} cy={-290} r={68} ry={112} f="#a9bcc0" net={2.5} />
    <K d="M -34 -366 L -14 -372 L -48 -230 L -62 -236 Z" f="#fff" khongVien o={0.15} />
    <Tron cx={-89} cy={-290} r={9} f={M.vang} net={2} />
    <Tron cx={89} cy={-290} r={9} f={M.vang} net={2} />
    <Tron cx={-89} cy={-404} r={8} f={M.goSang} net={2} />
    <Tron cx={89} cy={-404} r={8} f={M.goSang} net={2} />
  </g>
);

// Đồng hồ quả lắc đứng. Rộng 128, cao 620.
export const DongHoQuaLac: React.FC = () => (
  <g>
    <Hcn x={-64} y={-44} w={128} h={44} f={M.goToi} />
    <Hcn x={-52} y={-456} w={104} h={414} f={M.go} />
    <Hcn x={-38} y={-430} w={76} h={340} f={M.toi} net={2.5} />
    <Ke d="M 0 -430 V -190" w={3} f={M.vang} o={1} />
    <Tron cx={0} cy={-166} r={22} f={M.vang} net={2.5} />
    <Ke d="M -30 -270 V -250" w={2} o={0.4} />
    <Hcn x={-60} y={-586} w={120} h={136} r={4} f={M.goSang} />
    <Tron cx={0} cy={-524} r={42} f={M.giay} net={2.5} />
    <Ke d="M 0 -524 V -556 M 0 -524 L 20 -514" w={3} o={0.9} />
    <Ke d="M 0 -562 v 6 M 0 -486 v -6 M -38 -524 h 6 M 38 -524 h -6" w={2.5} o={0.7} />
    <K d="M -70 -586 Q -40 -602 0 -640 Q 40 -602 70 -586 Z" f={M.goToi} />
    <Tron cx={0} cy={-644} r={8} f={M.vang} net={2} />
    <Mang d="M -52 -456 H -34 V -44 H -52 Z" sang />
  </g>
);

// Bàn thờ ông Địa: tủ thấp sơn đỏ, ô thờ có tượng bụng phệ, bát hương đặt trước. Rộng 190, cao 330.
export const BanThoOngDia: React.FC = () => (
  <g>
    <Hcn x={-76} y={-124} w={152} h={124} f={M.do} />
    <Hcn x={-64} y={-110} w={60} h={96} f={M.doToi} net={2.5} />
    <Hcn x={4} y={-110} w={60} h={96} f={M.doToi} net={2.5} />
    <Hcn x={-92} y={-138} w={184} h={16} r={3} f={M.vang} />
    <Hcn x={-72} y={-298} w={144} h={164} f={M.do} />
    <Hcn x={-56} y={-282} w={112} h={136} f={M.toi} net={2.5} />
    <K d="M -96 -298 L 0 -346 L 96 -298 Z" f={M.ngoi} />
    <Tron cx={0} cy={-190} r={38} ry={34} f={M.giayToi} net={2.5} />
    <Tron cx={0} cy={-242} r={18} f={M.giay} net={2.5} />
    <Ke d="M -9 -236 q 9 7 18 0" w={2} o={0.8} />
    <Tron cx={-7} cy={-246} r={1.8} f={M.toi} khongVien />
    <Tron cx={7} cy={-246} r={1.8} f={M.toi} khongVien />
    <K d="M -30 -158 L 30 -158 L 24 -146 L -24 -146 Z" f={M.vang} net={2} />
    <K d="M -44 -138 Q -40 -156 -26 -156 L -18 -138 Z" f={M.kim} net={2} />
    <Ke d="M -34 -156 V -186" w={2} f={M.doToi} o={1} />
    <Tron cx={46} cy={-146} r={8} f={M.do} net={2} />
  </g>
);

// Tủ lạnh cũ hai cánh, bản lề và tay cầm bạc màu. Rộng 180, cao 450.
export const TuLanhCu: React.FC = () => (
  <g>
    <Hcn x={-82} y={-18} w={22} h={18} f={M.toi} />
    <Hcn x={60} y={-18} w={22} h={18} f={M.toi} />
    <K d="M -90 -430 Q -90 -452 -66 -452 L 66 -452 Q 90 -452 90 -430 L 90 -18 L -90 -18 Z" f="#cfd2c8" />
    <Ke d="M -90 -316 H 90" w={3} o={0.7} />
    <Hcn x={62} y={-420} w={9} h={70} r={4} f={M.kim} net={2.5} />
    <Hcn x={62} y={-296} w={9} h={110} r={4} f={M.kim} net={2.5} />
    <Hcn x={-60} y={-426} w={34} h={10} r={3} f={M.kimToi} net={2} />
    <Tron cx={-50} cy={-64} r={22} ry={16} f="#a0623a" khongVien o={0.5} />
    <Mang d="M -90 -430 Q -90 -452 -66 -452 H -50 V -18 H -90 Z" sang />
  </g>
);

// Máy khâu đạp chân: bàn máy trên chân gang, bánh xe lớn dưới bàn. Rộng 290, cao 300.
export const MayKhauDap: React.FC = () => (
  <g>
    <Ong d="M 130 -234 L 130 -128" w={3} f={M.toi} />
    <K d="M -126 -190 L -106 -190 L -100 -16 L -132 -16 Z" f={M.toi} />
    <K d="M 126 -190 L 146 -190 L 152 -16 L 120 -16 Z" f={M.toi} />
    <Hcn x={-150} y={-14} w={60} h={14} r={3} f={M.toi} />
    <Hcn x={110} y={-14} w={60} h={14} r={3} f={M.toi} />
    <Hcn x={-90} y={-74} w={150} h={12} r={3} f={M.kimToi} />
    <Ong d="M -10 -62 L 130 -96" w={4} f={M.kimToi} />
    <Tron cx={130} cy={-84} r={48} f={M.toi} />
    <Tron cx={130} cy={-84} r={36} f={M.kimToi} net={2.5} />
    <Tron cx={130} cy={-84} r={9} f={M.kim} net={2} />
    <Hcn x={-150} y={-206} w={300} h={18} r={3} f={M.go} />
    <K d="M -118 -208 L -118 -270 Q -118 -300 -88 -300 L 70 -300 Q 96 -300 96 -276 L 96 -250 L 70 -250 L 70 -208 Z" f={M.toi} />
    <Ke d="M -108 -276 H 80" w={3} f={M.vang} o={0.9} />
    <Ke d="M -96 -250 L -96 -214" w={3} f={M.kim} o={1} />
    <Tron cx={116} cy={-266} r={22} f={M.kim} net={2.5} />
    <Tron cx={116} cy={-266} r={7} f={M.kimToi} net={2} />
    <Mang d="M -118 -300 H -90 V -208 H -118 Z" sang />
  </g>
);

// Giường hộp: thành gỗ đặc, đầu giường cao bên trái, nệm, gối, chăn. Dài 530, cao 210.
export const GiuongHop: React.FC = () => (
  <g>
    <Hcn x={-260} y={-84} w={520} h={84} f={M.go} />
    <Hcn x={-236} y={-70} w={210} h={52} f={M.goSang} net={2.5} />
    <Hcn x={-6} y={-70} w={210} h={52} f={M.goSang} net={2.5} />
    <Hcn x={-272} y={-212} w={30} h={212} r={4} f={M.goToi} />
    <Hcn x={238} y={-124} w={26} h={124} r={4} f={M.goToi} />
    <Hcn x={-244} y={-128} w={484} h={46} r={14} f={M.giay} />
    <Hcn x={-60} y={-148} w={296} h={44} r={14} f="#8a9aa6" />
    <Ke d="M -20 -140 V -108 M 40 -142 V -106 M 100 -142 V -106" w={2} o={0.35} />
    <Tron cx={-190} cy={-146} r={46} ry={20} f={M.giay} />
    <Mang d="M -260 -84 H -200 V 0 H -260 Z" sang />
  </g>
);

// Quạt cây (quạt đứng): đế tròn, cột, lồng quạt nhìn chính diện. Rộng 150, cao 450.
export const QuatCay: React.FC = () => (
  <g>
    <Tron cx={0} cy={-10} r={64} ry={13} f={M.kimToi} />
    <Hcn x={-6} y={-300} w={12} h={292} r={3} f={M.kim} />
    <Hcn x={-12} y={-210} w={24} h={16} r={3} f={M.kimToi} net={2.5} />
    <Hcn x={-24} y={-356} w={48} h={34} r={8} f={M.kimToi} />
    {[0, 120, 240].map((a) => (
      <g key={a} transform={`rotate(${a} 0 -378)`}>
        <K d="M 0 -378 Q 24 -420 6 -440 Q -26 -420 0 -378 Z" f="#b9d2d8" net={2} />
      </g>
    ))}
    <Tron cx={0} cy={-378} r={72} f="none" net={4} />
    <Tron cx={0} cy={-378} r={42} f="none" net={1.8} />
    <Ke d="M 0 -450 V -306 M -72 -378 H 72 M -51 -429 L 51 -327 M 51 -429 L -51 -327" w={1.6} o={0.5} />
    <Tron cx={0} cy={-378} r={13} f={M.kim} net={2.5} />
  </g>
);

// Ti vi đời mới (màn phẳng) đặt trên tủ thấp. `bat`: màn hình sáng. Rộng 310, cao 300.
export const TiviMoi: React.FC<{bat?: boolean}> = ({bat = false}) => (
  <g>
    <Hcn x={-140} y={-20} w={14} h={20} f={M.goToi} />
    <Hcn x={126} y={-20} w={14} h={20} f={M.goToi} />
    <Hcn x={-150} y={-120} w={300} h={100} f={M.go} />
    <Ke d="M 0 -120 V -20" w={3} o={0.6} />
    <Tron cx={-20} cy={-72} r={5} f={M.vang} net={2} />
    <Tron cx={20} cy={-72} r={5} f={M.vang} net={2} />
    <Hcn x={-14} y={-134} w={28} h={14} f={M.toi} net={2.5} />
    <Hcn x={-150} y={-304} w={300} h={172} r={6} f="#17171c" />
    <Hcn x={-142} y={-296} w={284} h={156} r={3} f={bat ? '#9fb7b4' : '#0f1316'} net={2} sang={bat} />
    <K d="M -100 -296 L -44 -296 L -96 -140 L -142 -140 L -142 -190 Z" f="#fff" khongVien o={0.12} />
    <Tron cx={128} cy={-146} r={2.5} f={M.toi} khongVien />
  </g>
);

// Máy giặt cửa trước. Rộng 190, cao 280.
export const MayGiat: React.FC = () => (
  <g>
    <Hcn x={-80} y={-12} w={24} h={12} f={M.toi} />
    <Hcn x={56} y={-12} w={24} h={12} f={M.toi} />
    <Hcn x={-94} y={-278} w={188} h={268} r={8} f="#dcdcd4" />
    <Hcn x={-86} y={-270} w={172} h={44} r={4} f="#c4c6c0" net={2.5} />
    <Tron cx={-56} cy={-248} r={11} f={M.kim} net={2.5} />
    <Tron cx={-18} cy={-248} r={11} f={M.kim} net={2.5} />
    <Hcn x={22} y={-260} w={56} h={22} r={3} f={M.toi} net={2} />
    <Tron cx={0} cy={-134} r={66} f={M.kim} net={4} />
    <Tron cx={0} cy={-134} r={52} f="#2b3336" net={3} />
    <Tron cx={0} cy={-134} r={30} f="#1c2224" khongVien />
    <Ke d="M -36 -160 Q -14 -176 14 -170" w={4} f="#fff" o={0.5} />
    <Mang d="M -94 -278 H -66 V -10 H -94 Z" sang />
  </g>
);

// Bếp ga đôi trên giá sắt, bình gas đỏ đứng bên phải. Rộng 290, cao 245.
export const BepGa: React.FC = () => (
  <g>
    <Hcn x={-112} y={-226} w={8} h={226} f={M.kimToi} />
    <Hcn x={104} y={-226} w={8} h={226} f={M.kimToi} />
    <Hcn x={-112} y={-92} w={224} h={10} f={M.kimToi} />
    <Hcn x={-112} y={-244} w={224} h={20} r={4} f={M.kim} />
    {[-54, 54].map((x) => (
      <g key={x}>
        <Tron cx={x} cy={-246} r={30} ry={7} f={M.toi} />
        <Tron cx={x} cy={-247} r={11} ry={3} f={M.kimToi} net={2} />
      </g>
    ))}
    {[-70, -35, 35, 70].map((x) => <Tron key={x} cx={x} cy={-228} r={5} f={M.toi} net={2} />)}
    <Ke d="M 112 -214 Q 150 -190 144 -150" w={4} f={M.toi} o={1} />
    <Hcn x={116} y={-150} w={58} h={150} r={24} f="#b7473c" />
    <Hcn x={134} y={-170} w={22} h={22} r={5} f={M.kimToi} net={2.5} />
    <Ke d="M 120 -90 H 170" w={3} o={0.4} />
    <Mang d="M 116 -150 H 134 V 0 H 116 Z" sang />
  </g>
);

// Bàn trang điểm: bàn có hai khối hộc kéo, gương bầu dục lớn phía trên, vài lọ trên mặt bàn. Rộng 310, cao 540.
export const BanTrangDiem: React.FC = () => (
  <g>
    <Hcn x={-146} y={-216} w={72} h={216} f={M.go} />
    <Hcn x={74} y={-216} w={72} h={216} f={M.go} />
    <Hcn x={-74} y={-216} w={148} h={26} f={M.goToi} />
    <Ke d="M -146 -146 H -74 M -146 -78 H -74 M 74 -146 H 146 M 74 -78 H 146" w={3} o={0.7} />
    {[-110, 110].flatMap((x) => [-182, -112, -44].map((y) => <Tron key={`${x}${y}`} cx={x} cy={y} r={5} f={M.vang} net={2} />))}
    <Hcn x={-160} y={-232} w={320} h={18} r={3} f={M.goSang} />
    <Hcn x={-8} y={-256} w={16} h={26} f={M.goToi} />
    <Tron cx={0} cy={-390} r={96} ry={140} f={M.goSang} net={3} />
    <Tron cx={0} cy={-390} r={80} ry={124} f="#a9bcc0" net={2.5} />
    <K d="M -44 -480 L -22 -486 L -56 -320 L -70 -326 Z" f="#fff" khongVien o={0.15} />
    <Hcn x={-126} y={-266} w={22} h={34} r={4} f="#8a9aa6" net={2.5} />
    <Hcn x={-92} y={-258} w={18} h={26} r={4} f={M.do} net={2.5} />
    <Hcn x={92} y={-250} w={44} h={18} r={4} f={M.giay} net={2.5} />
  </g>
);

// Hòm gỗ có khóa, đai sắt. Rộng 220, cao 135.
export const HomGoKhoa: React.FC = () => (
  <g>
    <Hcn x={-106} y={-100} w={212} h={100} r={4} f={M.go} />
    <Hcn x={-112} y={-136} w={224} h={38} r={6} f={M.goSang} />
    <Hcn x={-74} y={-136} w={14} h={136} f={M.kimToi} net={2.5} />
    <Hcn x={60} y={-136} w={14} h={136} f={M.kimToi} net={2.5} />
    <Hcn x={-17} y={-116} w={34} h={44} r={4} f={M.kim} net={2.5} />
    <Tron cx={0} cy={-98} r={4.5} f={M.toi} khongVien />
    {[-96, 96].map((x) => <Tron key={x} cx={x} cy={-122} r={4} f={M.kimToi} net={2} />)}
    <Mang d="M -106 -100 H -80 V 0 H -106 Z" sang />
  </g>
);

// Rương cũ nắp vòm, bốn đai sắt, khóa giữa. Rộng 280, cao 195.
export const RuongCu: React.FC = () => (
  <g>
    <Hcn x={-138} y={-112} w={276} h={112} r={4} f={M.go} />
    <K d="M -144 -110 Q -144 -194 0 -194 Q 144 -194 144 -110 Z" f={M.goSang} />
    {[-90, -30, 30, 90].map((x) => <Hcn key={x} x={x - 8} y={x === -90 || x === 90 ? -176 : -192} w={16} h={x === -90 || x === 90 ? 176 : 192} f={M.kimToi} net={2.5} />)}
    <Hcn x={-18} y={-128} w={36} h={46} r={4} f={M.kim} net={2.5} />
    <Tron cx={0} cy={-106} r={4.5} f={M.toi} khongVien />
    {[-126, 126].map((x) => <Tron key={x} cx={x} cy={-18} r={4.5} f={M.kimToi} net={2} />)}
    <Mang d="M -144 -110 Q -144 -194 -90 -194 H -100 L -100 0 H -138 Z" sang />
  </g>
);

// Tấm phản gỗ: tấm ván dày gác trên hai chân ngựa. Dài 540, cao 150.
export const TamPhanGo: React.FC = () => (
  <g>
    <K d="M -220 -104 L -186 -104 L -192 0 L -228 0 Z" f={M.goToi} />
    <K d="M 186 -104 L 220 -104 L 228 0 L 192 0 Z" f={M.goToi} />
    <Ke d="M -206 -70 L 206 -70" w={5} f={M.goToi} o={1} />
    <Hcn x={-270} y={-124} w={540} h={22} f={M.go} />
    <K d="M -240 -148 L 270 -148 L 270 -124 L -270 -124 Z" f={M.goSang} />
    <Ke d="M -150 -148 L -164 -124 M -60 -148 L -66 -124 M 30 -148 L 30 -124 M 120 -148 L 132 -124 M 210 -148 L 230 -124" w={2.5} o={0.5} />
    <Mang d="M -270 -124 H 270 V -108 H -270 Z" />
  </g>
);

// Thang tre dựa nghiêng. Cao khoảng 600, rộng 120.
export const ThangTre: React.FC = () => (
  <g transform="rotate(7)">
    <Ong d="M -34 0 L -34 -600" w={9} f={M.tre} />
    <Ong d="M 34 0 L 34 -600" w={9} f={M.tre} />
    {Array.from({length: 9}, (_, i) => <Ong key={i} d={`M -34 ${-50 - i * 62} H 34`} w={7} f={M.treToi} />)}
  </g>
);

// Cây chổi dựng, đầu chổi đót xòe xuống. Cao 430.
export const ChoiDung: React.FC = () => (
  <g transform="rotate(5)">
    <Hcn x={-4} y={-430} w={8} h={310} r={3} f={M.go} />
    <K d="M -12 -140 L 12 -140 L 44 0 L -44 0 Z" f={M.tre} />
    <Ke d="M -6 -134 L -26 -4 M 0 -134 L 0 -4 M 6 -134 L 26 -4 M -10 -100 L -34 -4 M 10 -100 L 34 -4" w={2} f={M.treToi} o={0.7} />
    <Hcn x={-14} y={-150} w={28} h={9} r={3} f={M.do} net={2} />
    <Hcn x={-16} y={-122} w={32} h={9} r={3} f={M.do} net={2} />
  </g>
);

// ================================================================ ĐỒ TÂM LINH, LỄ TANG, LÀNG
// Cây nêu ngày Tết: thân tre cao 900, nải lá ở ngọn, giỏ, dải giấy đỏ, bùa vàng treo lủng lẳng. Rộng 150, cao 940.
export const CayNeu: React.FC = () => (
  <g>
    <K d="M -54 0 Q -44 -28 0 -30 Q 44 -28 54 0 Z" f={M.datNen} />
    <Hcn x={-6} y={-900} w={12} h={880} r={4} f={M.tre} />
    {Array.from({length: 9}, (_, i) => <Ke key={i} d={`M -6 ${-90 - i * 96} h 12`} w={2.5} f={M.treToi} o={0.9} />)}
    {[-80, -48, -20, 18, 46, 78].map((a) => (
      <g key={a} transform={`rotate(${a} 0 -890)`}>
        <K d="M 0 -890 Q 22 -830 8 -750 Q -14 -830 0 -890 Z" f={M.cay} net={2.5} />
      </g>
    ))}
    <Ke d="M 0 -800 L -52 -760 M 0 -700 L 46 -668" w={2.5} o={0.9} />
    <K d="M -66 -760 Q -56 -738 -40 -740 L -38 -764 Z" f={M.tre} net={2.5} />
    <K d="M 46 -668 L 60 -668 L 62 -612 L 48 -610 Z" f={M.do} net={2.5} />
    <K d="M 6 -846 L 30 -842 L 28 -720 L 6 -726 Z" f={M.do} />
    <K d="M 6 -600 L 28 -598 L 26 -540 L 6 -544 Z" f={M.vang} net={2.5} />
    <Ke d="M 12 -586 H 22 M 12 -570 H 22" w={2} f={M.do} o={1} />
    <Tron cx={-30} cy={-756} r={5} f={M.do} net={2} />
  </g>
);

// Kiệu cưới: cabin sơn đỏ nóc vàng cong, hai đòn dài gác trên hai chân đỡ. Dài 760, cao 500.
export const KieuCuoi: React.FC = () => (
  <g>
    <Hcn x={-264} y={-92} w={16} h={92} f={M.goToi} />
    <Hcn x={248} y={-92} w={16} h={92} f={M.goToi} />
    <Hcn x={-296} y={-12} w={80} h={12} f={M.goToi} />
    <Hcn x={216} y={-12} w={80} h={12} f={M.goToi} />
    <Hcn x={-380} y={-106} w={760} h={16} r={8} f={M.goToi} />
    <g transform="translate(0 106)">
    <Hcn x={-152} y={-412} w={304} h={200} f={M.do} />
    <Hcn x={-122} y={-388} w={244} h={118} r={6} f={M.doToi} net={2.5} />
    <Ke d="M -122 -360 H 122 M -122 -330 H 122 M -80 -388 V -270 M -40 -388 V -270 M 0 -388 V -270 M 40 -388 V -270 M 80 -388 V -270" w={2.5} f={M.vang} o={1} />
    <Hcn x={-142} y={-256} w={284} h={38} f={M.vang} net={2.5} />
    {[-90, -30, 30, 90].map((x) => <Tron key={x} cx={x} cy={-237} r={10} f={M.do} net={2} />)}
    <K d="M -216 -412 Q -126 -422 0 -490 Q 126 -422 216 -412 Q 246 -404 258 -380 L -258 -380 Q -246 -404 -216 -412 Z" f={M.vang} />
    <Ke d="M -190 -416 Q -90 -428 0 -478 Q 90 -428 190 -416" w={3} f={M.do} o={0.8} />
    <Tron cx={0} cy={-498} r={9} f={M.do} net={2.5} />
    <Ke d="M -258 -380 V -340 M 258 -380 V -340" w={3} f={M.do} o={1} />
    <Tron cx={-258} cy={-336} r={6} f={M.do} net={2} />
    <Tron cx={258} cy={-336} r={6} f={M.do} net={2} />
    <Mang d="M -152 -412 H -120 V -212 H -152 Z" sang />
    </g>
  </g>
);

// Kiệu rước (kiệu bát cống): ngai đặt giữa bốn cột vàng, mái vải xanh buông diềm, hai đòn dài. Dài 780, cao 470.
export const KieuRuoc: React.FC = () => (
  <g>
    <Hcn x={-264} y={-92} w={16} h={92} f={M.goToi} />
    <Hcn x={248} y={-92} w={16} h={92} f={M.goToi} />
    <Hcn x={-296} y={-12} w={80} h={12} f={M.goToi} />
    <Hcn x={216} y={-12} w={80} h={12} f={M.goToi} />
    <Hcn x={-390} y={-106} w={780} h={16} r={8} f={M.goToi} />
    <g transform="translate(0 86)">
    <Hcn x={-160} y={-232} w={320} h={44} r={4} f={M.do} />
    <Ke d="M -160 -210 H 160" w={2.5} f={M.vang} o={1} />
    <Hcn x={-118} y={-364} w={236} h={130} f={M.doToi} net={2.5} />
    <Hcn x={-92} y={-340} w={184} h={98} r={4} f={M.vang} net={2.5} />
    {[-148, 140].map((x) => <Hcn key={x} x={x} y={-420} w={10} h={228} f={M.vang} />)}
    <K d="M -190 -422 L 190 -422 L 214 -392 L -214 -392 Z" f={M.xanh} />
    <Ke d="M -190 -392 V -372 M -150 -392 V -366 M -110 -392 V -372 M -70 -392 V -366 M -30 -392 V -372 M 10 -392 V -366 M 50 -392 V -372 M 90 -392 V -366 M 130 -392 V -372 M 170 -392 V -366" w={3} f={M.vang} o={1} />
    <K d="M -120 -422 L -80 -462 L 80 -462 L 120 -422 Z" f={M.vang} />
    <Tron cx={0} cy={-470} r={9} f={M.do} net={2.5} />
    <Mang d="M -214 -392 L -190 -422 H -60 L -60 -392 Z" sang />
    </g>
  </g>
);

// Linh xa (xe tang): xe tải thấp đầu xe sang phải, thùng có đình vàng đỏ chạm nóc hai tầng. Dài 880, cao 390.
export const LinhXa: React.FC = () => (
  <g>
    <Hcn x={-440} y={-130} w={880} h={34} r={4} f={M.toi} />
    <Hcn x={-440} y={-162} w={620} h={34} f={M.doToi} />
    <K d="M 200 -130 L 200 -270 Q 204 -308 250 -308 L 350 -308 Q 396 -306 424 -250 L 440 -130 Z" f={M.toi} />
    <K d="M 222 -282 Q 230 -294 250 -294 L 340 -294 Q 372 -292 394 -252 L 222 -252 Z" f="#2a3446" />
    <K d="M 422 -166 L 440 -160 L 438 -142 L 418 -148 Z" f="#ffe9a8" net={2.5} sang />
    <Hcn x={-426} y={-312} w={14} h={150} f={M.do} />
    <Hcn x={160} y={-312} w={14} h={150} f={M.do} />
    <Hcn x={-412} y={-290} w={572} h={128} f={M.do} />
    <Hcn x={-388} y={-274} w={524} h={96} f={M.vang} net={2.5} />
    {[-320, -230, -140, -50, 40].map((x) => <Hcn key={x} x={x} y={-268} w={60} h={84} r={4} f={M.doToi} net={2.5} />)}
    <K d="M -450 -312 Q -430 -330 -340 -346 L 90 -346 Q 180 -330 200 -312 Z" f={M.vang} />
    <K d="M -300 -346 L -250 -396 L 50 -396 L 110 -346 Z" f={M.do} net={3} />
    <Ke d="M -270 -362 H 80 M -250 -378 H 24" w={2.5} f={M.vang} o={1} />
    <Tron cx={-100} cy={-404} r={9} f={M.vang} net={2.5} />
    <BanhXe cx={-300} />
    <BanhXe cx={-110} />
    <BanhXe cx={310} />
  </g>
);

// Mộ xây có mái che: bệ đá, hòm mộ, bia đứng, bốn trụ đỡ mái ngói. Rộng 430, cao 400.
export const MoXayCoMai: React.FC = () => (
  <g>
    <Hcn x={-214} y={-26} w={428} h={26} f={DA_TOI} />
    <K d="M -176 -26 L -176 -126 L 176 -126 L 176 -26 Z" f={DA} />
    <Ke d="M -176 -76 H 176" w={2.5} o={0.5} />
    <Hcn x={-180} y={-138} w={360} h={14} r={3} f={DA_TOI} />
    <Hcn x={-178} y={-340} w={20} h={204} f={M.vua} />
    <Hcn x={158} y={-340} w={20} h={204} f={M.vua} />
    <K d="M -226 -338 Q -170 -346 -108 -408 L 108 -408 Q 170 -346 226 -338 L 226 -328 L -226 -328 Z" f={M.ngoi} />
    <Ke d="M -130 -392 Q -150 -352 -190 -340 M -60 -402 L -72 -336 M 0 -404 V -336 M 60 -402 L 72 -336 M 130 -392 Q 150 -352 190 -340" w={2.5} f={M.ngoiToi} o={1} />
    <Hcn x={-120} y={-416} w={240} h={10} r={3} f={M.ngoiToi} />
    <K d="M -44 -138 L -44 -246 Q -44 -280 0 -280 Q 44 -280 44 -246 L 44 -138 Z" f={DA} />
    <Ke d="M -22 -240 V -170 M 0 -250 V -164 M 22 -240 V -170" w={2.5} o={0.5} />
    <K d="M -26 -154 L -20 -176 L 20 -176 L 26 -154 Z" f={M.kim} net={2} />
    <Mang d="M 20 -126 H 176 V -26 H 20 Z" />
  </g>
);

// Bia đá lớn, đỉnh vòm, khắc chữ dọc, đứng trên hai bậc đá. Rộng 250, cao 360.
export const BiaDaLon: React.FC = () => (
  <g>
    <Hcn x={-124} y={-30} w={248} h={30} f={DA_TOI} />
    <Hcn x={-104} y={-54} w={208} h={26} f={DA} />
    <K d="M -90 -54 L -90 -300 Q -90 -358 0 -358 Q 90 -358 90 -300 L 90 -54 Z" f={DA} />
    <Tron cx={0} cy={-312} r={20} f="none" net={2.5} />
    <Ke d="M -52 -270 V -90 M -26 -272 V -130 M 0 -272 V -100 M 26 -272 V -150 M 52 -270 V -110" w={2.5} o={0.5} />
    <Mang d="M 40 -358 Q 90 -358 90 -300 V -54 H 40 Z" />
  </g>
);

// Tượng đá con nghê ngồi chồm trên bệ, nhìn sang phải: đầu to ngẩng, miệng há, bờm xoăn từng cụm, đuôi xòe xoăn. Rộng 320, cao 300.
export const TuongNghe: React.FC = () => (
  <g>
    <Hcn x={-116} y={-34} w={232} h={34} f={DA_TOI} />
    <Hcn x={-98} y={-52} w={196} h={18} f={DA} />
    {/* chân trước xa */}
    <Hcn x={12} y={-190} w={24} h={140} r={8} f={DA_TOI} />
    {/* đuôi xòe xoăn */}
    {[[-100, -96, 20], [-118, -124, 19], [-110, -152, 18], [-88, -172, 16], [-64, -182, 13]].map(([x, y, r], i) => <Tron key={i} cx={x} cy={y} r={r} f={DA_TOI} net={2.5} />)}
    <Ke d="M -98 -96 q 6 -8 0 -12 M -114 -120 q 6 -8 0 -12 M -108 -146 q 6 -8 0 -12" w={2.5} o={0.6} />
    {/* thân */}
    <K d="M -96 -112 Q -98 -176 -34 -200 L 40 -214 L 62 -150 Q 44 -104 4 -56 L -64 -56 Z" f={DA} />
    {/* đùi sau và bàn chân sau */}
    <Tron cx={-48} cy={-100} r={46} ry={42} f={DA} />
    <Hcn x={-62} y={-62} w={84} h={12} r={6} f={DA} />
    {/* chân trước gần chống thẳng */}
    <Hcn x={40} y={-194} w={26} h={144} r={8} f={DA} />
    <Hcn x={32} y={-62} w={50} h={12} r={6} f={DA} />
    {/* bờm xoăn từng cụm dọc cổ và lưng */}
    {[[26, -286, 21], [2, -262, 21], [-10, -232, 20], [-14, -202, 19], [-36, -182, 18], [-62, -166, 17], [40, -256, 15], [22, -226, 15]].map(([x, y, r], i) => (
      <g key={i}><Tron cx={x} cy={y} r={r} f={DA_TOI} net={2.5} /><Tron cx={x} cy={y} r={r * 0.4} f={DA} net={2} /></g>
    ))}
    {/* đầu to ngẩng, miệng há */}
    <K d="M 34 -196 Q 28 -262 78 -286 Q 128 -298 158 -272 Q 178 -264 194 -252 Q 202 -236 186 -228 L 100 -228 Q 70 -218 58 -196 Z" f={DA} />
    <K d="M 98 -228 L 186 -228 L 178 -204 L 102 -204 Z" f={M.toi} net={2.5} />
    {[110, 126, 142, 158, 172].map((x) => <K key={x} d={`M ${x} -228 L ${x + 6} -228 L ${x + 3} -218 Z`} f="#e8e6dc" net={1.5} />)}
    <K d="M 92 -206 L 178 -206 Q 192 -198 178 -186 L 110 -186 Q 82 -192 92 -206 Z" f={DA} />
    <K d="M 64 -280 Q 58 -312 82 -316 Q 86 -298 92 -288 Z" f={DA_TOI} />
    <Tron cx={128} cy={-262} r={15} f="#e8e6dc" net={2.5} />
    <Tron cx={131} cy={-262} r={6} f={M.toi} khongVien />
    <Ke d="M 108 -282 Q 130 -292 150 -276" w={3.5} o={0.8} />
    <Tron cx={186} cy={-244} r={3.5} f={M.toi} khongVien />
    <Mang d="M -96 -112 Q -98 -176 -34 -200 L -4 -208 L -30 -56 L -64 -56 Z" sang />
  </g>
);

// Chuông đồng lớn treo: gốc ở điểm móc, vẽ xuôi xuống. Rộng 190, cao 290.
export const ChuongDongLon: React.FC = () => (
  <g>
    <Hcn x={-90} y={-16} w={180} h={16} r={3} f={M.goToi} />
    <Ke d="M 0 0 V 30" w={6} f={M.goToi} o={1} />
    <Tron cx={0} cy={36} r={13} f="none" net={5} />
    <K d="M -22 48 Q -24 80 -46 138 Q -70 196 -86 272 L 86 272 Q 70 196 46 138 Q 24 80 22 48 Z" f={DONG} />
    <Hcn x={-92} y={252} w={184} h={24} r={3} f={DONG_TOI} />
    <Ke d="M -34 118 H 34 M -60 206 H 60" w={6} f={DONG_TOI} o={1} />
    <Hcn x={-30} y={134} w={60} h={64} f="none" net={2.5} />
    <Tron cx={0} cy={166} r={8} f={DONG_TOI} net={2} />
    <Mang d="M -22 48 Q -24 80 -46 138 Q -70 196 -86 272 H -60 Q -40 196 -22 120 Z" sang />
  </g>
);

// Trống đình: thùng trống đỏ nằm ngang trên giá gỗ, mặt da bên phải, đinh tán và đai vàng. Rộng 370, cao 310.
export const TrongDinh: React.FC = () => (
  <g>
    <Hcn x={-176} y={-40} w={352} h={40} r={4} f={M.goToi} />
    <K d="M -168 -40 Q -126 -92 -112 -128 L 124 -128 Q 142 -92 172 -40 Z" f={M.go} />
    <K d="M -140 -282 Q 0 -310 140 -282 Q 172 -222 140 -150 Q 0 -128 -140 -150 Q -172 -222 -140 -282 Z" f={M.do} />
    <Ke d="M -92 -296 Q -106 -216 -92 -134 M 8 -302 Q -4 -216 8 -128" w={7} f={M.vang} o={1} />
    {[-210, -188, -166, -144, -222, -200].map((y, i) => <Tron key={i} cx={-99 + (i % 2) * -4} cy={y} r={3.5} f={M.vang} net={1.5} />)}
    <Tron cx={144} cy={-216} r={30} ry={68} f="#d9c99a" net={3} />
    <Tron cx={144} cy={-216} r={22} ry={55} f="none" net={1.8} />
    {Array.from({length: 8}, (_, i) => {
      const a = (i / 8) * Math.PI * 2;
      return <Tron key={i} cx={144 + Math.cos(a) * 27} cy={-216 + Math.sin(a) * 63} r={3} f={M.do} net={1.5} />;
    })}
    <Mang d="M -140 -282 Q 0 -310 60 -300 L 60 -134 Q 0 -128 -140 -150 Q -172 -222 -140 -282 Z" sang />
  </g>
);

// Bàn đá có ván cờ, hai ghế đá hai bên. Rộng 520, cao 225.
export const VanCoBanDa: React.FC = () => (
  <g>
    <Hcn x={-100} y={-14} w={200} h={14} f={DA_TOI} />
    <K d="M -42 -170 L 42 -170 L 52 -14 L -52 -14 Z" f={DA} />
    <Hcn x={-152} y={-190} w={304} h={22} f={DA_TOI} />
    <K d="M -126 -214 L 126 -214 L 152 -190 L -152 -190 Z" f="#b5b5ab" />
    <K d="M -94 -208 L 94 -208 L 114 -194 L -114 -194 Z" f="#d8c28a" net={2} />
    {[0, 1, 2, 3, 4, 5, 6].map((i) => <Ke key={i} d={`M ${-94 + i * 31.3} -208 L ${-114 + i * 38} -194`} w={1.5} o={0.55} />)}
    {[-205, -201, -197].map((y, i) => <Ke key={i} d={`M ${-100 - i * 4} ${y} H ${100 + i * 4}`} w={1.5} o={0.55} />)}
    {[[-40, -203, 0], [-10, -200, 1], [24, -204, 0], [58, -199, 1], [-62, -197, 1], [8, -197, 0]].map(([x, y, b], i) => <Tron key={i} cx={x} cy={y} r={4.6} ry={3} f={b ? M.giay : M.toi} net={1.5} />)}
    {[-236, 236].map((x) => (
      <g key={x}>
        <Hcn x={x - 32} y={-112} w={64} h={112} r={10} f={DA} />
        <Tron cx={x} cy={-112} r={32} ry={9} f="#b5b5ab" />
      </g>
    ))}
    <Mang d="M -42 -170 H -20 L -26 -14 H -52 Z" sang />
  </g>
);

// Bàn thiên (bàn thờ ngoài trời): trụ xi măng cao, ô thờ mái ngói nhỏ, bát hương và nén nhang. Rộng 180, cao 510.
export const BanThien: React.FC = () => (
  <g>
    <Hcn x={-46} y={-24} w={92} h={24} f={DA_TOI} />
    <Hcn x={-34} y={-340} w={68} h={318} f="#a9a69c" />
    <Hcn x={-84} y={-362} w={168} h={24} r={3} f={M.goSang} />
    <Hcn x={-60} y={-446} w={120} h={84} f={M.giayToi} />
    <Hcn x={-44} y={-432} w={88} h={58} f={M.toi} net={2.5} />
    <K d="M -92 -446 L 0 -508 L 92 -446 Z" f={M.ngoi} />
    <Ke d="M -60 -466 L -34 -490 M 60 -466 L 34 -490" w={2.5} f={M.ngoiToi} o={1} />
    <Tron cx={0} cy={-378} r={18} ry={9} f={M.kim} net={2.5} />
    <Ke d="M -6 -384 V -428 M 0 -386 V -432 M 6 -384 V -428" w={2} f={M.do} o={1} />
    <K d="M -80 -338 L -66 -338 L -64 -270 L -80 -272 Z" f={M.do} net={2.5} />
    <Mang d="M -34 -340 H -14 V -24 H -34 Z" sang />
  </g>
);

// Người nằm phủ khăn trắng trên chiếu (cách điệu, không thấy mặt). Dài 540, cao 125.
export const XacPhuVai: React.FC = () => (
  <g>
    <Hcn x={-272} y={-18} w={544} h={18} r={3} f={M.tre} />
    <Ke d="M -240 -9 H 240" w={2.5} f={M.treToi} o={0.6} />
    <K d="M -250 -18 Q -254 -70 -226 -84 Q -202 -122 -168 -92 Q -150 -88 -130 -78 Q -40 -100 90 -82 L 160 -76 Q 196 -96 214 -72 Q 226 -92 240 -66 Q 252 -56 252 -18 Z" f={M.giay} />
    <Ke d="M -150 -82 Q -100 -50 -60 -22 M -20 -84 Q 20 -52 10 -22 M 70 -80 Q 110 -50 120 -22" w={2.5} o={0.4} />
    <K d="M -254 -18 L 256 -18 L 248 0 Q 0 8 -248 0 Z" f={M.giayToi} net={2.5} />
    <Mang d="M -226 -84 Q -202 -122 -168 -92 L -130 -78 L -130 -20 L -250 -18 Q -254 -70 -226 -84 Z" sang />
  </g>
);

// ================================================================ ĐỒ NGOÀI SÂN, RUỘNG VƯỜN
// Cổng sắt hai cánh giữa hai trụ gạch, xích và ổ khóa ở giữa. Rộng 720, cao 450.
export const CongSat: React.FC = () => (
  <g>
    {[-1, 1].map((s) => (
      <g key={s}>
        <Hcn x={s * 320 - 30} y={-420} w={60} h={420} f={M.gach} />
        <Hcn x={s * 320 - 40} y={-442} w={80} h={22} r={3} f={M.vua} />
        <Ke d={`M ${s * 320 - 30} -300 H ${s * 320 + 30} M ${s * 320 - 30} -180 H ${s * 320 + 30} M ${s * 320 - 30} -60 H ${s * 320 + 30}`} w={2} o={0.45} />
      </g>
    ))}
    {[-1, 1].map((s) => (
      <g key={s}>
        {Array.from({length: 10}, (_, i) => {
          const x = s * (14 + i * 27);
          return (
            <g key={i}>
              <Ke d={`M ${x} -20 V -352`} w={6} f={M.kimToi} o={1} />
              <K d={`M ${x - 6} -352 L ${x} -388 L ${x + 6} -352 Z`} f={M.kimToi} net={2} />
            </g>
          );
        })}
        <Hcn x={s < 0 ? -292 : 4} y={-340} w={288} h={10} f={M.kimToi} net={2.5} />
        <Hcn x={s < 0 ? -292 : 4} y={-190} w={288} h={10} f={M.kimToi} net={2.5} />
        <Hcn x={s < 0 ? -292 : 4} y={-48} w={288} h={10} f={M.kimToi} net={2.5} />
      </g>
    ))}
    <Ke d="M -26 -196 Q 0 -170 26 -196" w={4} f={M.kim} o={1} />
    <Hcn x={-11} y={-196} w={22} h={28} r={3} f={M.vang} net={2.5} />
    <Tron cx={-100} cy={-120} r={30} ry={22} f="#8a4a2a" khongVien o={0.15} />
  </g>
);

// Lu nước có gáo dừa gác miệng. Rộng 250, cao 260.
export const LuNuocCoGao: React.FC = () => (
  <g>
    <K d="M -80 -192 Q -114 -150 -110 -90 Q -104 -20 -60 0 L 60 0 Q 104 -20 110 -90 Q 114 -150 80 -192 Z" f="#8a5a3c" />
    <Tron cx={0} cy={-196} r={88} ry={17} f="#7a4a30" />
    <Tron cx={0} cy={-196} r={72} ry={10} f="#34444c" net={2} />
    <Ke d="M -104 -112 Q 0 -90 104 -112 M -96 -60 Q 0 -42 96 -60" w={3} o={0.4} />
    <Ke d="M 56 -206 L 168 -262" w={7} f={M.goToi} o={1} />
    <Tron cx={46} cy={-206} r={28} ry={14} f={M.goToi} net={2.5} />
    <Tron cx={46} cy={-208} r={20} ry={8} f="#3a2a1c" khongVien />
    <Mang d="M -80 -192 Q -114 -150 -110 -90 Q -104 -20 -60 0 H -40 Q -80 -40 -84 -100 Q -86 -150 -60 -190 Z" sang />
  </g>
);

// Cối xay lúa Việt: thân tròn đan tre trát đất, thớt trên chồng thớt dưới, tay quay gỗ nằm ngang gắn vào thớt trên bằng một thanh, máng dưới hứng gạo. Rộng 370, cao 306.
export const CoiXayLua: React.FC = () => (
  <g>
    {/* máng dưới */}
    <Tron cx={0} cy={-12} r={124} ry={14} f={M.goToi} />
    <K d="M -100 -18 L -154 -6 L -150 6 L -96 4 Z" f={M.go} net={2.5} />
    {/* thớt dưới */}
    <K d="M -80 -176 L -80 -26 Q 0 -8 80 -26 L 80 -176 Z" f={M.datNen} />
    <Ke d="M -80 -140 Q 0 -122 80 -140 M -80 -104 Q 0 -86 80 -104 M -80 -68 Q 0 -50 80 -68" w={3} f={M.goToi} o={0.5} />
    <Ke d="M -54 -132 V -34 M -26 -126 V -30 M 0 -122 V -26 M 26 -126 V -30 M 54 -132 V -34" w={2} f={M.goToi} o={0.35} />
    {/* thớt trên */}
    <K d="M -76 -292 L -76 -178 Q 0 -160 76 -178 L 76 -292 Z" f={M.datNen} />
    <Ke d="M -76 -252 Q 0 -234 76 -252 M -76 -214 Q 0 -196 76 -214" w={3} f={M.goToi} o={0.5} />
    <Ke d="M -52 -244 V -190 M -26 -238 V -184 M 0 -236 V -180 M 26 -238 V -184 M 52 -244 V -190" w={2} f={M.goToi} o={0.35} />
    <Hcn x={-86} y={-186} w={172} h={10} r={4} f={M.goToi} net={2.5} />
    <Tron cx={0} cy={-292} r={76} ry={16} f={M.voiToi} />
    <Tron cx={-4} cy={-292} r={26} ry={7} f={M.toi} />
    {/* thanh gắn và tay quay gỗ nằm ngang */}
    <Hcn x={70} y={-258} w={18} h={46} r={4} f={M.go} net={2.5} />
    <Hcn x={78} y={-244} w={190} h={12} r={4} f={M.goSang} net={2.5} />
    <Hcn x={256} y={-286} w={12} h={96} r={4} f={M.go} net={2.5} />
    <Mang d="M -80 -176 L -64 -176 L -64 -24 L -80 -26 Z" sang />
    <Mang d="M -76 -292 L -60 -292 L -60 -178 L -76 -178 Z" sang />
  </g>
);

// Cối giã gạo đạp chân: đòn dài gác trên trụ, chày ở đầu phải rơi xuống cối đá, bàn đạp ở đầu trái. Dài 600, cao 235.
export const CoiGiaGao: React.FC = () => (
  <g>
    <K d="M 84 -66 Q 94 0 126 0 L 174 0 Q 206 0 216 -66 Z" f={DA} />
    <Tron cx={150} cy={-66} r={66} ry={11} f={DA_TOI} />
    <Tron cx={150} cy={-66} r={52} ry={7} f={M.toi} khongVien />
    <Hcn x={-66} y={-176} w={16} h={176} f={M.goToi} />
    <Hcn x={-30} y={-176} w={16} h={176} f={M.goToi} />
    <Ong d="M -306 -204 L 176 -124" w={18} f={M.go} />
    <Tron cx={-40} cy={-160} r={9} f={M.kim} net={2.5} />
    <Hcn x={-336} y={-224} w={74} h={14} r={3} f={M.goSang} net={2.5} />
    <K d="M 134 -130 L 170 -122 L 164 -66 L 136 -66 Z" f={M.goSang} />
    <Mang d="M 84 -66 H 120 V 0 H 126 Q 94 0 84 -66 Z" sang />
  </g>
);

// Chuồng gà gỗ nan đứng trên bốn chân thấp, mái tôn, cửa và ván dốc. Rộng 370, cao 300.
export const ChuongGa: React.FC = () => (
  <g>
    <Hcn x={-134} y={-64} w={14} h={64} f={M.goToi} />
    <Hcn x={118} y={-64} w={14} h={64} f={M.goToi} />
    <Hcn x={-142} y={-236} w={284} h={174} f={M.toi} />
    {Array.from({length: 13}, (_, i) => <Ke key={i} d={`M ${-126 + i * 21} -228 V -68`} w={7} f={M.tre} o={1} />)}
    <Hcn x={-142} y={-236} w={284} h={174} f="none" net={4.5} />
    <Hcn x={-142} y={-148} w={284} h={9} f={M.goSang} net={2.5} />
    <Hcn x={44} y={-200} w={72} h={124} f="none" net={3.5} />
    <Tron cx={50} cy={-140} r={4} f={M.kim} net={2} />
    <K d="M -176 -232 L 0 -296 L 176 -232 Z" f="#7a8a8c" />
    <Ke d="M -100 -250 L -60 -280 M -20 -256 L 0 -274 M 60 -250 L 90 -270" w={2.5} o={0.5} />
    <K d="M 132 -66 L 214 -6 L 202 -2 L 124 -56 Z" f={M.goSang} />
    <Ke d="M 150 -52 L 154 -42 M 174 -34 L 178 -24" w={3} f={M.goToi} o={1} />
    <Mang d="M -142 -236 H -124 V -62 H -142 Z" sang />
  </g>
);

// Thùng phi sắt có hai gờ đai, nắp tròn, vết gỉ. Rộng 180, cao 285.
export const ThungPhi: React.FC = () => (
  <g>
    <Hcn x={-90} y={-270} w={180} h={270} r={8} f="#3f5a73" />
    <Hcn x={-92} y={-200} w={184} h={11} f="#35495c" net={2.5} />
    <Hcn x={-92} y={-86} w={184} h={11} f="#35495c" net={2.5} />
    <Tron cx={0} cy={-270} r={90} ry={16} f="#35495c" />
    <Tron cx={0} cy={-270} r={74} ry={11} f="#2a3a4a" net={2} />
    <Tron cx={36} cy={-268} r={7} ry={3} f={M.kimToi} net={2} />
    <Tron cx={-44} cy={-52} r={24} ry={34} f="#8a4a2a" khongVien o={0.15} />
    <Mang d="M -90 -270 H -62 V 0 H -90 Z" sang />
  </g>
);

// Đống gạch: các lớp gạch xếp so le, vài viên rơi bên cạnh. Rộng 380, cao 125.
export const DongGach: React.FC = () => (
  <g>
    {[[7, -182], [6, -156], [4, -104], [2, -54]].map(([n, x0], j) => (
      <g key={j}>
        {Array.from({length: n}, (_, i) => <Hcn key={i} x={x0 + i * 52} y={-(j + 1) * 22} w={52} h={22} f={(i + j) % 3 === 0 ? M.gachToi : M.gach} net={2.5} />)}
      </g>
    ))}
    <g transform="translate(214 -10) rotate(-12)"><Hcn x={0} y={-20} w={52} h={20} f={M.gach} net={2.5} /></g>
    <g transform="translate(262 0) rotate(8)"><Hcn x={-26} y={-20} w={52} h={20} f={M.gachToi} net={2.5} /></g>
    <Mang d="M -182 -22 H 182 V 0 H -182 Z" />
  </g>
);

// ================================================================ ĐỒ BỆNH VIỆN
// Xe đẩy bệnh nhân: giường thấp có nệm, gối, chăn, bốn bánh nhỏ, tay đẩy bên trái, cột truyền dịch bên phải. Dài 600, cao 450.
export const XeDayBenhVien: React.FC = () => (
  <g>
    <Ong d="M 262 -140 V -440 M 262 -440 H 226" w={6} f={M.kim} />
    <K d="M 214 -440 Q 208 -384 226 -354 Q 244 -384 238 -440 Z" f="#cfe8e4" net={2.5} />
    <Ong d="M 226 -354 V -300" w={3} f={M.kimToi} />
    <Ong d="M -270 -160 L -296 -272 H -250" w={8} f={M.kimToi} />
    <Hcn x={-200} y={-140} w={10} h={96} f={M.kimToi} />
    <Hcn x={190} y={-140} w={10} h={96} f={M.kimToi} />
    <Hcn x={-236} y={-58} w={472} h={12} r={3} f={M.kimToi} />
    <Tron cx={-200} cy={-22} r={22} f={M.toi} />
    <Tron cx={-200} cy={-22} r={8} f={M.kim} net={2} />
    <Tron cx={196} cy={-22} r={22} f={M.toi} />
    <Tron cx={196} cy={-22} r={8} f={M.kim} net={2} />
    <Hcn x={-272} y={-160} w={544} h={14} r={3} f={M.kim} />
    <Hcn x={-266} y={-190} w={532} h={30} r={12} f="#e4e4dc" />
    <Hcn x={-250} y={-214} w={84} h={28} r={12} f="#e4e4dc" />
    <Hcn x={-110} y={-206} w={350} h={26} r={10} f="#8a9aa6" />
    <Ke d="M -60 -200 V -182 M 40 -200 V -182 M 140 -200 V -182" w={2} o={0.35} />
    <Mang d="M -272 -160 H -230 V -44 H -272 Z" sang />
  </g>
);

// Cáng cứu thương: hai đòn gỗ, tấm vải bạt chùng giữa, hai chân đỡ. Dài 600, cao 110.
export const Cang: React.FC = () => (
  <g>
    <Hcn x={-206} y={-90} w={10} h={90} f={M.goToi} />
    <Hcn x={196} y={-90} w={10} h={90} f={M.goToi} />
    <Hcn x={-232} y={-10} w={62} h={10} r={3} f={M.goToi} />
    <Hcn x={170} y={-10} w={62} h={10} r={3} f={M.goToi} />
    <K d="M -262 -104 Q 0 -66 262 -104 L 262 -88 Q 0 -50 -262 -88 Z" f="#6f7660" />
    <Ong d="M -300 -96 H 300" w={11} f={M.go} />
    <Hcn x={-304} y={-104} w={34} h={16} r={5} f={M.goSang} net={2.5} />
    <Hcn x={270} y={-104} w={34} h={16} r={5} f={M.goSang} net={2.5} />
  </g>
);

// Xe lăn, nhìn ngang, đầu xe sang phải. Rộng 280, cao 300.
export const XeLan: React.FC = () => (
  <g>
    <Ong d="M -96 -300 H -134" w={9} f={M.toi} />
    <K d="M -92 -112 L -98 -300 L -76 -300 L -64 -112 Z" f="#2a2630" />
    <Hcn x={-84} y={-122} w={168} h={16} r={4} f={M.xanh} />
    <Ong d="M -84 -190 H 60 M 60 -190 L 66 -120" w={6} f={M.toi} />
    <Ong d="M 74 -110 L 130 -50 M 130 -50 V -24" w={7} f={M.kimToi} />
    <Ong d="M 98 -92 L 164 -56" w={7} f={M.kimToi} />
    <Hcn x={142} y={-60} w={46} h={9} r={3} f={M.kimToi} net={2.5} />
    <Vanh cx={-16} cy={-92} r={90} w={5} f={M.toi} nan={12} />
    <Tron cx={-16} cy={-92} r={78} f="none" net={2} />
    <Tron cx={130} cy={-24} r={24} f={M.toi} />
    <Tron cx={130} cy={-24} r={8} f={M.kim} net={2} />
    <Mang d="M -92 -300 H -76 V -112 H -92 Z" sang />
  </g>
);

// Tủ thuốc kính chân thấp: khung sắt trắng, hai cánh kính, thuốc bày trên các giá, biển chữ thập đỏ. Rộng 200, cao 480.
export const TuThuocKinh: React.FC = () => (
  <g>
    <Hcn x={-84} y={-70} w={12} h={70} f={M.kimToi} />
    <Hcn x={72} y={-70} w={12} h={70} f={M.kimToi} />
    <Hcn x={-96} y={-410} w={192} h={344} f="#dfe4e0" />
    <Hcn x={-102} y={-428} w={204} h={20} r={3} f={M.kim} />
    <Hcn x={-82} y={-396} w={78} h={316} f="#b8d0d2" net={2.5} />
    <Hcn x={4} y={-396} w={78} h={316} f="#b8d0d2" net={2.5} />
    {[-330, -262, -194, -126].map((y) => <Ke key={y} d={`M -80 ${y} H 80`} w={3} f={M.kimToi} o={1} />)}
    {[-330, -262, -194, -126].map((y, j) => (
      <g key={y}>
        <Hcn x={-66} y={y - 34} w={14} h={34} r={2} f={['#8a5a3c', '#3f6c5a', '#c4a23c', '#8a9aa6'][j]} net={2} />
        <Hcn x={-42} y={y - 26} w={20} h={26} r={2} f={M.giay} net={2} />
        <Hcn x={14} y={y - 30} w={14} h={30} r={2} f={['#3f6c5a', '#8a5a3c', '#8a9aa6', '#c4a23c'][j]} net={2} />
        <Hcn x={38} y={y - 22} w={28} h={22} r={2} f={M.giayToi} net={2} />
      </g>
    ))}
    <Tron cx={-9} cy={-240} r={3.5} f={M.kimToi} net={1.5} />
    <Tron cx={9} cy={-240} r={3.5} f={M.kimToi} net={1.5} />
    <Hcn x={-20} y={-466} w={40} h={38} f={M.giay} net={2.5} />
    <Ke d="M 0 -460 V -434 M -13 -447 H 13" w={7} f={M.do} o={1} />
    <Mang d="M -96 -410 H -80 V -66 H -96 Z" sang />
  </g>
);

// Bình oxy trên xe đẩy hai bánh: thân xanh, vai trắng, van đồng và đồng hồ áp. Rộng 120, cao 370.
export const BinhOxy: React.FC = () => (
  <g>
    <Hcn x={-52} y={-44} w={104} h={14} r={3} f={M.toi} />
    <Tron cx={-40} cy={-16} r={16} f={M.toi} />
    <Tron cx={-40} cy={-16} r={6} f={M.kim} net={2} />
    <Tron cx={40} cy={-16} r={16} f={M.toi} />
    <Tron cx={40} cy={-16} r={6} f={M.kim} net={2} />
    <Hcn x={-50} y={-190} w={8} h={150} f={M.kimToi} />
    <Hcn x={42} y={-190} w={8} h={150} f={M.kimToi} />
    <Hcn x={-34} y={-300} w={68} h={256} f={M.xanh} />
    <K d="M -34 -296 Q -34 -334 0 -340 Q 34 -334 34 -296 Z" f={M.giay} />
    <Hcn x={-34} y={-210} w={68} h={30} f={M.giay} net={2.5} />
    <Hcn x={-8} y={-368} w={16} h={30} r={3} f={M.vang} net={2.5} />
    <Hcn x={-20} y={-376} w={40} h={10} r={3} f={M.vang} net={2.5} />
    <Tron cx={28} cy={-346} r={13} f={M.giay} net={2.5} />
    <Ke d="M 28 -346 L 34 -352" w={2} o={0.9} />
    <Ke d="M -50 -150 H 50" w={3.5} f={M.kimToi} o={1} />
    <Mang d="M -34 -300 H -16 V -44 H -34 Z" sang />
  </g>
);

// ================================================================ KIỆU HOA GIẤY CHÁY NỬA (ld001)
// Kiệu hoa giấy cưới nhìn ngang: thân đỏ khung tre, mái vòm, cửa sổ rèm, hai đòn tre chìa ra hai phía. Rộng 560, cao 640.
// Cháy lan từ phải sang trái: `chay` 0 nguyên vẹn, 0,5 cháy nửa phải, 1 trơ khung. `rem`: 'buoc' rèm buộc hai bên, 'buong' rèm buông kín.
const CHAY = '#352a26', CHAY2 = '#4a3a34', CHAY_LOT = '#16110f', LUA = '#ff7a2a';

// Hoa năm cánh: cánh thành từng elip xoay quanh tâm
const Hoa: React.FC<{cx: number; cy: number; r: number; f?: string; tam?: string}> = ({cx, cy, r, f = M.vang, tam = M.do}) => (
  <g>
    {[0, 1, 2, 3, 4].map((i) => (
      <g key={i} transform={`rotate(${i * 72} ${cx} ${cy})`}><Tron cx={cx} cy={cy - r * 0.56} r={r * 0.44} ry={r * 0.58} f={f} net={2} /></g>
    ))}
    <Tron cx={cx} cy={cy} r={r * 0.3} f={tam} net={2} />
  </g>
);
// Mảng rách lởm chởm quanh một tâm: n đỉnh, bán kính lúc to lúc nhỏ theo hạt giống
const Rach = (cx: number, cy: number, rx: number, ry: number, n: number, hat: number, s = 1): string => {
  const p: string[] = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const k = (i % 2 ? 0.78 : 1) * (0.9 + 0.2 * Math.sin(i * 2.7 + hat));
    p.push(`${(cx + Math.cos(a) * rx * k * s).toFixed(1)} ${(cy + Math.sin(a) * ry * k * s).toFixed(1)}`);
  }
  return `M ${p.join(' L ')} Z`;
};
// Đường lửa ăn: từ trên xuống, lởm chởm, hơi nghiêng; bx là hoành độ trung bình
const bienChay = (bx: number): [number, number][] => {
  const d: [number, number][] = [];
  for (let y = -660, i = 0; y <= 30; y += 23, i++) {
    d.push([bx + (y + 300) * 0.09 + (i % 2 ? 11 : -11) + 9 * Math.sin(i * 1.9), y]);
  }
  return d;
};

const Nguyen: React.FC<{rem: 'buoc' | 'buong'}> = ({rem}) => (
  <g>
    {/* hai đòn khiêng chạy suốt, nằm sau thân ở phía trong */}
    <Ong d="M -280 -112 L 280 -112" w={14} f={M.tre} />
    <Tron cx={-280} cy={-112} r={8} ry={8} f={M.treToi} net={2.5} />
    <Tron cx={280} cy={-112} r={8} ry={8} f={M.treToi} net={2.5} />
    {/* thân giấy đỏ */}
    <Hcn x={-186} y={-432} w={372} h={392} f={M.do} />
    <Ke d="M -186 -400 H 186 M -186 -72 H 186" w={3} f={M.vang} o={1} />
    {/* cửa sổ */}
    <K d="M -148 -190 L -148 -378 Q -84 -410 -20 -378 L -20 -190 Z" f={M.vang} net={3} />
    <K d="M -138 -198 L -138 -372 Q -84 -400 -30 -372 L -30 -198 Z" f={M.doToi} net={2.5} />
    <Ke d="M -138 -300 H -30 M -138 -250 H -30 M -108 -390 V -198 M -84 -396 V -198 M -60 -390 V -198" w={3} f={M.treToi} o={1} />
    {rem === 'buoc' ? (
      <g>
        <K d="M -140 -386 L -98 -386 Q -108 -330 -114 -282 Q -98 -240 -100 -190 L -146 -190 Q -140 -240 -126 -282 Q -134 -330 -140 -386 Z" f={M.do} net={2.5} />
        <K d="M -28 -386 L -70 -386 Q -60 -330 -54 -282 Q -70 -240 -68 -190 L -22 -190 Q -28 -240 -42 -282 Q -34 -330 -28 -386 Z" f={M.do} net={2.5} />
        <Ke d="M -122 -380 Q -118 -300 -120 -280 M -112 -378 Q -108 -300 -108 -284 M -46 -380 Q -50 -300 -48 -280 M -56 -378 Q -60 -300 -60 -284" w={2} f={M.doToi} o={0.9} />
        <Hcn x={-132} y={-290} w={26} h={12} r={5} f={M.vang} net={2.5} />
        <Hcn x={-62} y={-290} w={26} h={12} r={5} f={M.vang} net={2.5} />
      </g>
    ) : (
      <g>
        <K d="M -140 -386 Q -84 -408 -28 -386 L -28 -192 Q -42 -200 -56 -192 Q -70 -184 -84 -192 Q -98 -200 -112 -192 Q -126 -184 -140 -192 Z" f={M.do} net={2.5} />
        <Ke d="M -112 -392 V -196 M -84 -398 V -190 M -56 -392 V -196" w={2.5} f={M.doToi} o={0.9} />
        <Ke d="M -140 -300 H -28" w={2} f={M.vang} o={0.8} />
      </g>
    )}
    {/* hoa văn vàng trên thân */}
    <Hoa cx={100} cy={-232} r={36} />
    <Ke d="M 52 -232 Q 70 -270 100 -270 M 148 -232 Q 130 -194 100 -194 M 60 -196 Q 40 -170 62 -150 M 140 -270 Q 168 -300 150 -330" w={2.5} f={M.vang} o={1} />
    <Hoa cx={150} cy={-352} r={17} />
    <Hoa cx={56} cy={-352} r={17} />
    <Hoa cx={-84} cy={-126} r={28} />
    <Ke d="M -128 -126 Q -112 -150 -92 -146 M -40 -126 Q -56 -102 -76 -106 M -150 -110 Q -166 -96 -150 -84" w={2.5} f={M.vang} o={1} />
    <Hoa cx={160} cy={-120} r={20} />
    <Hoa cx={0} cy={-126} r={14} />
    {/* mái vòm */}
    <K d="M -204 -430 Q -200 -444 -172 -474 Q -112 -574 0 -586 Q 112 -574 172 -474 Q 200 -444 204 -430 Z" f={M.do} />
    <K d="M -168 -454 Q -110 -540 0 -552 Q 110 -540 168 -454 Q 110 -470 0 -476 Q -110 -470 -168 -454 Z" f={M.doToi} net={2.5} />
    <Ke d="M -150 -464 Q -80 -482 0 -484 Q 80 -482 150 -464" w={2.5} f={M.vang} o={1} />
    <Hoa cx={0} cy={-518} r={26} />
    <Hoa cx={-84} cy={-504} r={16} />
    <Hoa cx={84} cy={-504} r={16} />
    <Ke d="M -52 -500 Q -64 -520 -56 -532 M 52 -500 Q 64 -520 56 -532 M -130 -480 Q -122 -500 -108 -506 M 130 -480 Q 122 -500 108 -506" w={2.5} f={M.vang} o={1} />
    <Ke d="M -60 -574 Q -30 -430 -64 -430 M 60 -574 Q 30 -430 64 -430" w={3} f={M.treToi} o={0.7} />
    {/* khung tre: bốn cột, thanh ngang trên dưới */}
    {[-186, 172].map((x) => (
      <g key={x}>
        <Hcn x={x} y={-436} w={14} h={420} r={4} f={M.tre} net={2.5} />
        <Ke d={`M ${x} -330 H ${x + 14} M ${x} -226 H ${x + 14} M ${x} -122 H ${x + 14}`} w={2} f={M.treToi} o={0.9} />
      </g>
    ))}
    <Hcn x={-200} y={-440} w={400} h={12} r={5} f={M.tre} net={2.5} />
    <Hcn x={-200} y={-52} w={400} h={12} r={5} f={M.tre} net={2.5} />
    <Hcn x={-190} y={-40} w={20} h={40} r={3} f={M.treToi} net={2.5} />
    <Hcn x={170} y={-40} w={20} h={40} r={3} f={M.treToi} net={2.5} />
    {/* đòn khiêng phía trước, buộc dây vào cột */}
    <Ong d="M -280 -96 L 280 -96" w={14} f={M.tre} />
    {[-179, 179].map((x) => <Hcn key={x} x={x - 12} y={-106} w={24} h={22} r={4} f={M.vang} net={2.5} />)}
    {[-190, 190].map((x) => <Ke key={x} d={`M ${x - 10} -112 L ${x + 10} -80`} w={3} f={M.treToi} o={1} />)}
    <Tron cx={-280} cy={-96} r={8} f={M.treToi} net={2.5} />
    <Tron cx={280} cy={-96} r={8} f={M.treToi} net={2.5} />
    {/* ba bông hoa đỏ ở góc mái */}
    <Hoa cx={-204} cy={-446} r={24} f={M.do} tam={M.doToi} />
    <Hoa cx={204} cy={-446} r={24} f={M.do} tam={M.doToi} />
    <Hoa cx={0} cy={-592} r={24} f={M.do} tam={M.doToi} />
    <Mang d="M -186 -432 H -150 V -40 H -186 Z" sang />
  </g>
);

const Chay: React.FC<{chay: number; idHo: string}> = ({chay, idHo}) => {
  const s = Math.min(1.25, chay * 1.35);
  const ho = Rach(0, -240, 172, 176, 22, 1.3, s);
  const hoMai = Rach(10, -510, 120, 60, 16, 0.7, Math.min(1.3, chay * 1.5));
  return (
    <g>
      {/* lòng kiệu tối, thấy qua chỗ giấy cháy thủng */}
      <Hcn x={-186} y={-432} w={372} h={392} f={CHAY_LOT} khongVien />
      {/* giấy cháy đen phủ thân và mái */}
      <Hcn x={-186} y={-432} w={372} h={392} f={CHAY} khongVien />
      <K d="M -204 -430 Q -200 -444 -172 -474 Q -112 -574 0 -586 Q 112 -574 172 -474 Q 200 -444 204 -430 Z" f={CHAY2} />
      <Ke d="M 20 -400 Q 70 -380 100 -330 M 120 -420 Q 150 -360 140 -300 M 60 -110 Q 110 -90 150 -100" w={3} f={CHAY2} o={0.9} />
      <Mang d="M 40 -420 L 120 -420 L 150 -330 L 60 -300 Z" />
      {/* lỗ thủng thân: thấy lòng kiệu và song cửa */}
      <clipPath id={idHo}><path d={ho} /></clipPath>
      <K d={ho} f={CHAY_LOT} net={3} />
      <g clipPath={`url(#${idHo})`}>
        <Ke d="M -160 -300 H 200 M -160 -230 H 200 M -160 -160 H 200 M -60 -420 V -50 M 20 -420 V -50 M 100 -420 V -50 M 160 -420 V -50" w={5} f={M.goToi} o={0.7} />
      </g>
      <path d={ho} fill="none" stroke={LUA} strokeWidth={3.5} strokeLinejoin="round" opacity={0.85} />
      <K d={hoMai} f={CHAY_LOT} net={3} />
      <path d={hoMai} fill="none" stroke={LUA} strokeWidth={3} strokeLinejoin="round" opacity={0.8} />
      {/* xương mái tre cháy */}
      <Ke d="M -190 -436 Q -130 -560 0 -584 Q 130 -560 190 -436" w={9} f={CHAY2} o={1} />
      <Ke d="M -60 -574 Q -30 -480 -64 -436 M 60 -574 Q 30 -480 64 -436 M 0 -584 V -436" w={7} f={CHAY2} o={1} />
      {/* khung tre cháy đen */}
      {[-186, 172].map((x) => <Hcn key={x} x={x} y={-436} w={14} h={420} r={4} f={CHAY2} net={2.5} />)}
      <Hcn x={-200} y={-440} w={400} h={12} r={5} f={CHAY2} net={2.5} />
      <Hcn x={-200} y={-52} w={400} h={12} r={5} f={CHAY2} net={2.5} />
      <Hcn x={-190} y={-40} w={20} h={40} r={3} f={CHAY2} net={2.5} />
      <Hcn x={170} y={-40} w={20} h={40} r={3} f={CHAY2} net={2.5} />
      <Ke d="M 0 -436 V -52 M -90 -436 V -52 M 90 -436 V -52" w={6} f={CHAY2} o={0.9} />
      {/* mảnh giấy cháy quăn lủng lẳng và dải ruy băng cháy ở góc mái */}
      {chay < 0.8 ? (
        <g>
          <K d="M 160 -300 Q 190 -270 176 -230 Q 160 -250 140 -236 Q 150 -270 160 -300 Z" f={CHAY} net={2.5} />
          <K d="M 120 -440 Q 150 -400 138 -370 Q 118 -388 100 -380 Q 112 -410 120 -440 Z" f={CHAY} net={2.5} />
          <Ke d="M 160 -300 Q 190 -270 176 -230 M 120 -440 Q 150 -400 138 -370" w={2.5} f={LUA} o={0.85} />
        </g>
      ) : null}
      <K d="M 196 -456 Q 226 -500 240 -470 Q 222 -452 232 -420 Q 206 -430 196 -440 Z" f={CHAY} net={2.5} />
      <Hoa cx={204} cy={-446} r={22} f={CHAY2} tam={CHAY_LOT} />
      {/* đòn khiêng cháy sém */}
      <Ong d="M -280 -112 L 280 -112" w={14} f={CHAY2} />
      <Ong d="M -280 -96 L 280 -96" w={14} f={CHAY2} />
      {[-179, 179].map((x) => <Hcn key={x} x={x - 12} y={-106} w={24} h={22} r={4} f={CHAY} net={2.5} />)}
      <Tron cx={280} cy={-96} r={8} f={CHAY_LOT} net={2.5} />
      <Tron cx={280} cy={-112} r={8} f={CHAY_LOT} net={2.5} />
      {/* than hồng âm ỉ trên khung */}
      {[[176, -330], [180, -120], [90, -440], [-30, -52], [240, -96]].map(([x, y], i) => <Tron key={i} cx={x} cy={y} r={4} ry={3} f={LUA} khongVien o={0.7} />)}
    </g>
  );
};

// Kiệu là vật chính của ld001: ban đêm không để bảng màu đêm dìm thành đen, mà lấy màu giờ chiều (như được đèn lồng, lửa hắt lên), giữ đỏ.
export const KieuHoa: React.FC<{chay?: number; rem?: 'buoc' | 'buong'}> = (p) => {
  const m = useMau();
  if (m.gio !== 'dem') return <KieuHoaVe {...p} />;
  return <BangMau gio="chieu" tt={m.tt}><KieuHoaVe {...p} /></BangMau>;
};
const KieuHoaVe: React.FC<{chay?: number; rem?: 'buoc' | 'buong'}> = ({chay = 0.5, rem = 'buoc'}) => {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '');
  const c = Math.max(0, Math.min(1, chay));
  if (c <= 0) return <Nguyen rem={rem} />;
  const b = bienChay(320 - 640 * c);
  const duong = b.map(([x, y], i) => `${i ? 'L' : 'M'} ${x.toFixed(1)} ${y}`).join(' ');
  const [, y0] = b[0], [, y1] = b[b.length - 1];
  const trai = `${duong} L -420 ${y1} L -420 ${y0} Z`;
  const phai = `${duong} L 420 ${y1} L 420 ${y0} Z`;
  return (
    <g>
      <clipPath id={`${id}t`}><path d={trai} /></clipPath>
      <clipPath id={`${id}v`}><path d="M -206 -600 H 206 V 0 H -206 Z M -292 -122 H 292 V -86 H -292 Z" /></clipPath>
      <clipPath id={`${id}p`}><path d={phai} /></clipPath>
      <g clipPath={`url(#${id}t)`}><Nguyen rem={rem} /></g>
      <g clipPath={`url(#${id}p)`}><Chay chay={c} idHo={`${id}h`} /></g>
      <g clipPath={`url(#${id}v)`}>
      {/* vệt cháy sém và đường lửa âm ỉ dọc mép */}
      <path d={duong} fill="none" stroke={CHAY_LOT} strokeWidth={16} strokeLinejoin="round" opacity={0.35} transform="translate(-6 0)" />
      <path d={duong} fill="none" stroke={LUA} strokeWidth={4} strokeLinejoin="round" opacity={0.9} />
      <path d={duong} fill="none" stroke="#ffd36b" strokeWidth={1.5} strokeLinejoin="round" opacity={0.8} />
      </g>
    </g>
  );
};

export type DoLon2 = {C: React.FC; nhan: string; rong: number; cao: number; treo?: boolean; nhom: string};
export const DO_LON_2 = {
  xeDapCu: {C: () => <XeDapCu />, nhan: 'xe đạp cũ', rong: 450, cao: 300, nhom: 'xe'},
  xeMayCub: {C: () => <XeMayCub />, nhan: 'xe máy cub cũ', rong: 580, cao: 350, nhom: 'xe'},
  xichLo: {C: () => <XichLo />, nhan: 'xích lô', rong: 640, cao: 440, nhom: 'xe'},
  xeBaGac: {C: () => <XeBaGac />, nhan: 'xe ba gác kéo tay', rong: 700, cao: 335, nhom: 'xe'},
  xeCutKit: {C: () => <XeCutKit />, nhan: 'xe cút kít', rong: 440, cao: 215, nhom: 'xe'},
  banGoTron: {C: () => <BanGoTron />, nhan: 'bàn gỗ tròn', rong: 280, cao: 240, nhom: 'nha'},
  gheMay: {C: () => <GheMay />, nhan: 'ghế mây lưng tròn', rong: 190, cao: 300, nhom: 'nha'},
  tuQuanAoGo: {C: () => <TuQuanAoGo />, nhan: 'tủ quần áo gỗ', rong: 376, cao: 532, nhom: 'nha'},
  guongDungLon: {C: () => <GuongDungLon />, nhan: 'gương đứng lớn', rong: 220, cao: 420, nhom: 'nha'},
  dongHoQuaLac: {C: () => <DongHoQuaLac />, nhan: 'đồng hồ quả lắc đứng', rong: 140, cao: 650, nhom: 'nha'},
  banThoOngDia: {C: () => <BanThoOngDia />, nhan: 'bàn thờ ông Địa', rong: 190, cao: 346, nhom: 'nha'},
  tuLanhCu: {C: () => <TuLanhCu />, nhan: 'tủ lạnh cũ', rong: 180, cao: 452, nhom: 'nha'},
  mayKhauDap: {C: () => <MayKhauDap />, nhan: 'máy khâu đạp chân', rong: 300, cao: 300, nhom: 'nha'},
  giuongHop: {C: () => <GiuongHop />, nhan: 'giường hộp', rong: 540, cao: 212, nhom: 'nha'},
  quatCay: {C: () => <QuatCay />, nhan: 'quạt cây', rong: 150, cao: 450, nhom: 'nha'},
  tiviMoi: {C: () => <TiviMoi />, nhan: 'ti vi đời mới (tắt)', rong: 310, cao: 304, nhom: 'nha'},
  mayGiat: {C: () => <MayGiat />, nhan: 'máy giặt', rong: 190, cao: 280, nhom: 'nha'},
  bepGa: {C: () => <BepGa />, nhan: 'bếp ga đôi, bình gas', rong: 290, cao: 250, nhom: 'nha'},
  banTrangDiem: {C: () => <BanTrangDiem />, nhan: 'bàn trang điểm có gương', rong: 320, cao: 535, nhom: 'nha'},
  homGoKhoa: {C: () => <HomGoKhoa />, nhan: 'hòm gỗ có khóa', rong: 224, cao: 136, nhom: 'nha'},
  ruongCu: {C: () => <RuongCu />, nhan: 'rương cũ nắp vòm', rong: 290, cao: 195, nhom: 'nha'},
  tamPhanGo: {C: () => <TamPhanGo />, nhan: 'tấm phản gỗ', rong: 540, cao: 150, nhom: 'nha'},
  thangTre: {C: () => <ThangTre />, nhan: 'thang tre dựa nghiêng', rong: 200, cao: 620, nhom: 'nha'},
  choiDung: {C: () => <ChoiDung />, nhan: 'cây chổi dựng', rong: 100, cao: 432, nhom: 'nha'},
  cayNeu: {C: () => <CayNeu />, nhan: 'cây nêu', rong: 160, cao: 940, nhom: 'tl'},
  kieuCuoi: {C: () => <KieuCuoi />, nhan: 'kiệu cưới', rong: 760, cao: 405, nhom: 'tl'},
  kieuRuoc: {C: () => <KieuRuoc />, nhan: 'kiệu rước', rong: 780, cao: 395, nhom: 'tl'},
  linhXa: {C: () => <LinhXa />, nhan: 'linh xa (xe tang)', rong: 890, cao: 410, nhom: 'tl'},
  moXayCoMai: {C: () => <MoXayCoMai />, nhan: 'mộ xây có mái', rong: 460, cao: 420, nhom: 'tl'},
  biaDaLon: {C: () => <BiaDaLon />, nhan: 'bia đá lớn', rong: 250, cao: 360, nhom: 'tl'},
  tuongNghe: {C: () => <TuongNghe />, nhan: 'tượng đá con nghê', rong: 320, cao: 300, nhom: 'tl'},
  chuongDongLon: {C: () => <ChuongDongLon />, nhan: 'chuông đồng lớn treo (gốc ở móc)', rong: 190, cao: 290, treo: true, nhom: 'tl'},
  trongDinh: {C: () => <TrongDinh />, nhan: 'trống đình', rong: 370, cao: 310, nhom: 'tl'},
  vanCoBanDa: {C: () => <VanCoBanDa />, nhan: 'ván cờ trên bàn đá', rong: 540, cao: 225, nhom: 'tl'},
  banThien: {C: () => <BanThien />, nhan: 'bàn thiên (thờ ngoài trời)', rong: 190, cao: 510, nhom: 'tl'},
  xacPhuVai: {C: () => <XacPhuVai />, nhan: 'người nằm phủ khăn trắng trên chiếu', rong: 544, cao: 125, nhom: 'tl'},
  congSat: {C: () => <CongSat />, nhan: 'cổng sắt giữa hai trụ gạch', rong: 720, cao: 445, nhom: 'ngoai'},
  luNuocCoGao: {C: () => <LuNuocCoGao />, nhan: 'lu nước có gáo dừa', rong: 250, cao: 265, nhom: 'ngoai'},
  coiXayLua: {C: () => <CoiXayLua />, nhan: 'cối xay lúa', rong: 370, cao: 306, nhom: 'ngoai'},
  coiGiaGao: {C: () => <CoiGiaGao />, nhan: 'cối giã gạo đạp chân', rong: 600, cao: 240, nhom: 'ngoai'},
  kieuHoa: {C: () => <KieuHoa />, nhan: 'kiệu hoa giấy cháy nửa', rong: 560, cao: 640, nhom: 'tl'},
  kieuHoaNguyen: {C: () => <KieuHoa chay={0} />, nhan: 'kiệu hoa giấy nguyên vẹn', rong: 560, cao: 640, nhom: 'tl'},
  kieuHoaChayHet: {C: () => <KieuHoa chay={0.9} />, nhan: 'kiệu hoa giấy cháy gần hết', rong: 560, cao: 640, nhom: 'tl'},
  chuongGa: {C: () => <ChuongGa />, nhan: 'chuồng gà', rong: 370, cao: 300, nhom: 'ngoai'},
  thungPhi: {C: () => <ThungPhi />, nhan: 'thùng phi sắt', rong: 184, cao: 288, nhom: 'ngoai'},
  dongGach: {C: () => <DongGach />, nhan: 'đống gạch', rong: 380, cao: 125, nhom: 'ngoai'},
  xeDayBenhVien: {C: () => <XeDayBenhVien />, nhan: 'xe đẩy bệnh nhân', rong: 600, cao: 450, nhom: 'bv'},
  cang: {C: () => <Cang />, nhan: 'cáng cứu thương', rong: 610, cao: 110, nhom: 'bv'},
  xeLan: {C: () => <XeLan />, nhan: 'xe lăn', rong: 280, cao: 300, nhom: 'bv'},
  tuThuocKinh: {C: () => <TuThuocKinh />, nhan: 'tủ thuốc kính', rong: 204, cao: 480, nhom: 'bv'},
  binhOxy: {C: () => <BinhOxy />, nhan: 'bình oxy trên xe đẩy', rong: 110, cao: 380, nhom: 'bv'},
} satisfies Record<string, DoLon2>;
