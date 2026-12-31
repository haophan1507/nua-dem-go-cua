// Bối cảnh riêng của hm001, nạp vào kho BOI_CANH khi import. Người đứng ở y 1030, s 1,2 nếu không ghi khác.
//   hm001-hop-dem         góc ghế xô pha cạnh nhà vệ sinh, quầy rượu bên phải, đèn hồng tím
//   hm001-hop-dem-xanh    như trên, chỉ còn đèn thoát hiểm xanh (lúc nó tới)
//   hm001-sanh            sảnh: cửa chính giữa, cửa thoát hiểm bên trái, nút báo cháy, vòi phun
//   hm001-sanh-xanh
//   hm001-san-quan        sân Bích Vân quán: tường, cửa điện, hòm công đức ngoài hiên, chổi
//   hm001-cong-quan       cổng Bích Vân quán nhìn từ ngoài đường
//   hm001-dien-chinh      điện chính: ba pho tượng tổ sư quay lưng (tranh Hắc Mẫu là BichHoa, chỉ thêm ở chương 8)
//   hm001-dien-chinh-mat  ba pho tượng đã xoay mặt lại
//   hm001-quang-truong    quảng trường: đồng hồ, cổng quán ở cuối, đèn đường
//   hm001-trong-xe        trong xe cách âm, ghế da, kính nhìn ra phố
//   hm001-tren-tran       lối trên trần hộp đêm: thang sắt, xà, đống đồ hỏng, thùng
//   hm001-ga-ra           ga ra biệt thự: xe phủ bạt, kệ đồ
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {BOI_CANH} from '../../../hoat-hinh/phang/canh/ds-canh';
import type {BoiCanh} from '../../../hoat-hinh/phang/canh/kieu';
import {BongTreo, QuangSang} from '../../../hoat-hinh/phang/canh/khoi/den';
import {Cot, San, TranGo, TuongTrong} from '../../../hoat-hinh/phang/canh/khoi/nha';
import {DayNhaXa, Troi} from '../../../hoat-hinh/phang/canh/khoi/ngoai';
import {Dat, Hcn, K, Ke, Mang, Tron} from '../../../hoat-hinh/phang/canh/khoi/ve';
import {M} from '../../../hoat-hinh/phang/canh/mau';

const SAN = 790;
const PHONT = 'Arial, "Segoe UI", sans-serif'; // Arial Black thiếu dấu tiếng Việt, bị lẫn hai phông

// ---------------------------------------------------------------- hộp đêm
const Neon: React.FC<{x: number; y: number; chu: string; mau: string; s?: number}> = ({x, y, chu, mau, s = 90}) => (
  <g>
    <text x={x} y={y} textAnchor="middle" fontFamily={PHONT} fontWeight={900} fontSize={s} fill="none" stroke={mau} strokeWidth={14} opacity={0.3}>{chu}</text>
    <text x={x} y={y} textAnchor="middle" fontFamily={PHONT} fontWeight={900} fontSize={s} fill="#fff4fb" stroke={mau} strokeWidth={4}>{chu}</text>
  </g>
);
const Loa: React.FC<{x: number; y: number}> = ({x, y}) => (
  <Dat x={x} y={y}>
    <Hcn x={-70} y={-330} w={140} h={330} r={10} f="#2a2430" />
    <Tron cx={0} cy={-240} r={40} f="#171319" /><Tron cx={0} cy={-240} r={16} f="#4a4450" />
    <Tron cx={0} cy={-110} r={56} f="#171319" /><Tron cx={0} cy={-110} r={22} f="#4a4450" />
  </Dat>
);
const Chai: React.FC<{x: number; y: number; mau: string; h?: number}> = ({x, y, mau, h = 62}) => (
  <K d={`M ${x - 13} ${y} V ${y - h * 0.6} Q ${x - 13} ${y - h * 0.72} ${x - 5} ${y - h * 0.76} V ${y - h} H ${x + 5} V ${y - h * 0.76} Q ${x + 13} ${y - h * 0.72} ${x + 13} ${y - h * 0.6} V ${y} Z`} f={mau} net={2.5} />
);
const BanCan: React.FC<{x: number}> = ({x}) => (
  <g>
    {[0, 1, 2].map((t) => (
      <g key={t}>
        <Hcn x={x - 190} y={300 + t * 100} w={380} h={14} f="#4a3550" />
        {Array.from({length: 9}, (_, i) => <Chai key={i} x={x - 160 + i * 40} y={300 + t * 100} mau={['#7fd0c4', '#e0a53a', '#c2456b', '#9a7ad8'][(i + t) % 4]} h={52 + ((i * 7 + t * 3) % 4) * 8} />)}
      </g>
    ))}
    <Hcn x={x - 230} y={640} w={460} h={170} r={10} f="#5a2f56" />
    <Hcn x={x - 250} y={622} w={500} h={30} r={8} f="#8a4a74" />
    {[-150, 0, 150].map((dx) => <Hcn key={dx} x={x + dx - 50} y={680} w={100} h={100} r={8} f="#6d3a66" />)}
  </g>
);
const GheXoPha: React.FC<{x: number; y: number; w?: number; mau?: string}> = ({x, y, w = 560, mau = '#8a2a58'}) => (
  <Dat x={x} y={y}>
    <Hcn x={-w / 2} y={-300} w={w} h={200} r={46} f={mau} />
    {Array.from({length: 4}, (_, i) => <Ke key={i} d={`M ${-w / 2 + (i + 1) * w / 5} -286 V -120`} o={0.45} w={3} />)}
    <Hcn x={-w / 2 + 6} y={-116} w={w - 12} h={90} r={24} f={mau} />
    <Mang d={`M ${-w / 2 + 6} -62 H ${w / 2 - 6} V -26 H ${-w / 2 + 6} Z`} o={0.2} />
    {[-1, 1].map((b) => <Hcn key={b} x={b * (w / 2) - 36} y={-180} w={72} h={160} r={30} f={mau} />)}
    {[-1, 1].map((b) => <Hcn key={b} x={b * (w / 2 - 60) - 10} y={-28} w={20} h={28} f="#241a22" />)}
  </Dat>
);
const CuaWc: React.FC<{x: number}> = ({x}) => (
  <g>
    <Hcn x={x - 130} y={250} w={260} h={540} f="#3a2b44" />
    <Hcn x={x - 108} y={272} w={216} h={518} f="#57406a" />
    <Tron cx={x + 76} cy={540} r={10} f="#d9b43a" />
    <Hcn x={x - 52} y={320} w={104} h={70} r={10} f="#e8e2d6" />
    <text x={x} y={371} textAnchor="middle" fontFamily={PHONT} fontWeight={900} fontSize={44} fill="#3a2b44">WC</text>
  </g>
);
const DenSan: React.FC<{xanh: boolean}> = ({xanh}) => {
  const f = useCurrentFrame();
  const mau = xanh ? ['#5dff9a', '#5dff9a', '#5dff9a'] : ['#ff4fa8', '#8a5cff', '#3fd8ff'];
  return (
    <g style={{mixBlendMode: 'screen'}}>
      {[380, 960, 1540].map((x, i) => {
        const lac = xanh ? 0 : Math.sin(f / 26 + i * 2.1) * 180;
        return <path key={x} d={`M ${x - 22} 60 L ${x + 22} 60 L ${x + 190 + lac} 1060 L ${x - 190 + lac} 1060 Z`} fill={mau[i]} opacity={xanh ? 0.06 : 0.11} />;
      })}
    </g>
  );
};
const hopDem = (xanh: boolean): BoiCanh => ({
  ten: `hm001: hộp đêm, ghế xô pha cạnh nhà vệ sinh, quầy rượu${xanh ? ', chỉ còn đèn xanh' : ''}`,
  trong: true, san: SAN, diem: {ghe: [760, 1030], quay: [1560, 1030], wc: [190, 1030], giua: [960, 1030]},
  Sau: () => (
    <g>
      <TuongTrong y1={SAN} mau={xanh ? '#1f3a34' : '#4a2a58'} mauToi={xanh ? '#162a26' : '#371f46'} seed="hm-hd" />
      {Array.from({length: 15}, (_, i) => <Hcn key={i} x={-90 + i * 140} y={120} w={66} h={670} f={xanh ? '#1b322d' : '#3f2350'} khongVien />)}
      <Hcn x={-100} y={-80} w={2120} h={170} f="#1a1222" />
      <San y={SAN} kieu="gach" mau={xanh ? '#1c2b28' : '#33223c'} />
      <CuaWc x={180} />
      <BanCan x={1620} />
      <Neon x={900} y={300} chu="KIM ĐỈNH" mau={xanh ? '#2b6b52' : '#ff4fa8'} s={110} />
      <Neon x={900} y={390} chu="♪ ♫ ♪" mau={xanh ? '#2b6b52' : '#3fd8ff'} s={56} />
      <Loa x={420} y={SAN + 20} /><Loa x={1290} y={SAN + 20} />
      <GheXoPha x={820} y={SAN + 120} />
      {/* bàn thấp trước ghế, lệch sang phải để không che người */}
      <Dat x={1330} y={SAN + 170}><Hcn x={-130} y={-90} w={260} h={20} r={8} f="#8fb8c8" /><Hcn x={-14} y={-70} w={28} h={70} f="#3a2f40" /><Chai x={-60} y={-90} mau="#5a8a4a" h={80} /><Chai x={20} y={-90} mau="#5a8a4a" h={80} /></Dat>
      {xanh ? <g><Hcn x={470} y={150} w={160} h={66} r={8} f="#1f8a52" sang /><text x={550} y={197} textAnchor="middle" fontFamily={PHONT} fontWeight={900} fontSize={40} fill="#eafff2">EXIT</text></g> : null}
    </g>
  ),
  Quang: () => (
    <g>
      <DenSan xanh={xanh} />
      {xanh ? <QuangSang x={550} y={190} r={620} mau="#5dff9a" muc={0.7} /> : <><QuangSang x={900} y={280} r={520} mau="#ff4fa8" muc={0.55} /><QuangSang x={1620} y={420} r={440} mau="#8a5cff" muc={0.55} /></>}
    </g>
  ),
});

const sanh = (xanh: boolean): BoiCanh => ({
  ten: `hm001: sảnh hộp đêm, cửa chính, cửa thoát hiểm, nút báo cháy, vòi phun${xanh ? ' (đèn xanh)' : ''}`,
  trong: true, san: SAN, diem: {cua_chinh: [960, 1030], thoat_hiem: [260, 1030], nut: [1640, 1030]},
  Sau: () => (
    <g>
      <TuongTrong y1={SAN} mau={xanh ? '#1f3a34' : '#4a2a58'} mauToi={xanh ? '#162a26' : '#371f46'} seed="hm-sanh" />
      <Hcn x={-100} y={-80} w={2120} h={170} f="#1a1222" />
      <San y={SAN} kieu="gach" mau={xanh ? '#1c2b28' : '#33223c'} />
      {/* cửa chính hai cánh, ngoài là phố đêm */}
      <Hcn x={720} y={200} w={480} h={590} f="#c9a23a" />
      <Hcn x={744} y={224} w={432} h={566} f="#131a30" sang />
      <clipPath id="hm-sanh-cua"><rect x={744} y={224} width={432} height={566} /></clipPath><g clipPath="url(#hm-sanh-cua)"><DayNhaXa x0={750} x1={1170} y={790} cao={230} seed="hm-sanh" /></g>
      <Ke d="M 960 224 V 790" w={14} f="#c9a23a" o={1} />
      {[930, 990].map((x) => <Tron key={x} cx={x} cy={520} r={10} f="#f1d884" />)}
      <Neon x={960} y={170} chu="KIM ĐỈNH" mau={xanh ? '#2b6b52' : '#ff4fa8'} s={70} />
      {/* cửa thoát hiểm */}
      <Hcn x={130} y={270} w={260} h={520} f="#7a7f88" />
      <Hcn x={150} y={290} w={220} h={500} f="#9aa0a8" />
      <Hcn x={165} y={500} w={190} h={22} r={8} f="#c2362e" />
      <Hcn x={175} y={180} w={170} h={66} r={8} f="#1f8a52" sang />
      <text x={260} y={227} textAnchor="middle" fontFamily={PHONT} fontWeight={900} fontSize={40} fill="#eafff2">EXIT</text>
      {/* nút báo cháy */}
      <Hcn x={1580} y={420} w={110} h={120} r={10} f="#c2262e" />
      <Tron cx={1635} cy={478} r={28} f="#f1eee6" />
      <text x={1635} y={447} textAnchor="middle" fontFamily={PHONT} fontWeight={900} fontSize={20} fill="#fff">CHÁY</text>
      {/* ống và vòi phun trên trần */}
      <Ke d="M -100 108 H 2020" w={14} f="#b3262b" o={1} />
      {[320, 640, 1280, 1600].map((x) => <g key={x}><Hcn x={x - 8} y={108} w={16} h={34} f={M.kim} /><Tron cx={x} cy={148} r={24} ry={8} f={M.kimToi} /></g>)}
    </g>
  ),
  Quang: () => (
    <g>
      <DenSan xanh={xanh} />
      {xanh ? <QuangSang x={260} y={220} r={560} mau="#5dff9a" muc={0.75} /> : <QuangSang x={960} y={180} r={520} mau="#ff4fa8" muc={0.5} />}
    </g>
  ),
});

// ---------------------------------------------------------------- Bích Vân quán
const MaiNgoi: React.FC<{y: number; x0: number; x1: number}> = ({y, x0, x1}) => (
  <g>
    <K d={`M ${x0 - 70} ${y} Q ${x0 - 10} ${y - 10} ${x0 + 20} ${y - 100} H ${x1 - 20} Q ${x1 + 10} ${y - 10} ${x1 + 70} ${y} Z`} f="#4f6468" />
    {Array.from({length: Math.floor((x1 - x0) / 52)}, (_, i) => <Ke key={i} d={`M ${x0 + 26 + i * 52} ${y - 96} L ${x0 + 20 + i * 52} ${y - 4}`} w={6} f="#3c4e52" o={0.8} />)}
    <Hcn x={x0 + 10} y={y - 116} w={x1 - x0 - 20} h={22} f="#3c4e52" />
    {[x0 + 10, x1 - 10].map((x, i) => <K key={x} d={`M ${x} ${y - 112} q ${i ? 46 : -46} -6 ${i ? 40 : -40} -54 q ${i ? 2 : -2} 26 ${i ? -42 : 42} 32 Z`} f="#d9a23a" />)}
  </g>
);
const BienQuan: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g>
    <Hcn x={x - 190} y={y} w={380} h={92} r={8} f="#3a2a20" />
    <text x={x} y={y + 59} textAnchor="middle" fontFamily={PHONT} fontWeight={900} fontSize={38} fill="#e9c25a">BÍCH VÂN QUÁN</text>
  </g>
);
const CayThong: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <Dat x={x} y={y} s={s}>
    <Hcn x={-18} y={-150} w={36} h={150} f={M.goToi} />
    {[[-150, 150], [-260, 125], [-360, 95]].map(([dy, w], i) => <K key={i} d={`M ${-w} ${dy} Q 0 ${dy - 50} ${w} ${dy} L 0 ${dy - 160} Z`} f={i % 2 ? M.cay : M.cayToi} />)}
  </Dat>
);
const SanQuan: BoiCanh = {
  ten: 'hm001: sân Bích Vân quán, điện mái ngói, cửa đỏ, hòm công đức, chổi',
  trong: false, san: SAN, diem: {cua: [960, 1030], hom: [1420, 1030], giua: [960, 1030]},
  Sau: () => (
    <g>
      <Troi trang={[1720, 110]} />
      <CayThong x={140} y={SAN} /><CayThong x={1800} y={SAN} s={0.9} />
      <Hcn x={380} y={330} w={1160} h={460} f="#b9503c" />
      {[430, 720, 1200, 1490].map((x) => <Cot key={x} x={x} y0={330} y1={SAN} w={44} />)}
      <Hcn x={790} y={440} w={340} h={350} f="#2a1c18" />
      {[0, 1].map((b) => <g key={b}><Hcn x={800 + b * 165} y={450} w={155} h={340} f="#8a2a20" />{[0, 1, 2].map((i) => [0, 1].map((j) => <Tron key={`${i}${j}`} cx={840 + b * 165 + j * 75} cy={500 + i * 80} r={8} f="#e3b43c" />))}</g>)}
      {[570, 1350].map((x) => <g key={x}><Hcn x={x - 90} y={450} w={180} h={200} f="#3a2a20" />{[-45, 0, 45].map((d) => <Ke key={d} d={`M ${x + d} 450 V 650`} w={6} f="#8a5a34" o={1} />)}</g>)}
      <MaiNgoi y={350} x0={360} x1={1560} />
      <BienQuan x={960} y={352} />
      <San y={SAN} kieu="gach" mau="#9a9488" />
      <Dat x={1430} y={SAN + 50}>
        <Hcn x={-90} y={-170} w={180} h={170} r={8} f="#8a2a20" />
        <Hcn x={-100} y={-190} w={200} h={28} r={6} f={M.goToi} />
        <Hcn x={-40} y={-184} w={80} h={10} f="#160f0c" net={2} />
        <text x={0} y={-70} textAnchor="middle" fontFamily={PHONT} fontWeight={900} fontSize={24} fill="#e9c25a">CÔNG ĐỨC</text>
      </Dat>
      <Dat x={470} y={SAN + 40} xoay={12}><Hcn x={-7} y={-300} w={14} h={220} f={M.tre} /><K d="M -10 -90 L 10 -90 L 44 0 L -44 0 Z" f={M.giayToi} /></Dat>
    </g>
  ),
  Quang: () => <g><QuangSang x={570} y={550} r={260} muc={0.5} /><QuangSang x={1350} y={550} r={260} muc={0.5} /></g>,
};
const CongQuan: BoiCanh = {
  ten: 'hm001: cổng Bích Vân quán nhìn từ ngoài đường, tường bao, cửa gỗ',
  trong: false, san: SAN, diem: {cong: [960, 1030], giua: [960, 1030]},
  Sau: () => (
    <g>
      <Troi trang={[1700, 120]} />
      <CayThong x={260} y={600} s={0.8} /><CayThong x={1660} y={600} s={0.85} />
      <Hcn x={-100} y={470} w={2120} h={320} f={M.voi} />
      <Hcn x={-100} y={440} w={2120} h={40} f="#4f6468" />
      {Array.from({length: 24}, (_, i) => <Ke key={i} d={`M ${-80 + i * 90} 444 v 32`} w={6} f="#3c4e52" o={0.8} />)}
      <Hcn x={680} y={320} w={560} h={470} f="#b9503c" />
      <Hcn x={760} y={420} w={400} h={370} f="#1f1512" />
      {[0, 1].map((b) => <g key={b}><Hcn x={766 + b * 196} y={426} w={192} h={364} f="#8a2a20" /><Tron cx={930 + b * 66} cy={610} r={20} f="#e3b43c" /></g>)}
      <MaiNgoi y={340} x0={660} x1={1260} />
      <BienQuan x={960} y={330} />
      <San y={SAN} kieu="dat" />
      <Hcn x={720} y={SAN - 6} w={480} h={30} f="#a1998a" />
    </g>
  ),
};

// Tượng tổ sư ngồi trên bệ. quayMat: đã xoay mặt ra.
const Tuong: React.FC<{x: number; quayMat: boolean; s?: number}> = ({x, quayMat, s = 1}) => (
  <Dat x={x} y={SAN - 20} s={s}>
    <Hcn x={-130} y={-70} w={260} h={70} r={8} f={M.goToi} />
    <Hcn x={-150} y={-96} w={300} h={30} r={6} f={M.go} />
    <K d="M -120 -96 Q -130 -240 -60 -300 H 60 Q 130 -240 120 -96 Z" f="#b08a3a" />
    <Tron cx={0} cy={-350} r={62} f="#c39c45" />
    <Tron cx={0} cy={-412} r={28} f="#8c6c2a" />
    {quayMat ? (
      <g>
        <Ke d="M -34 -354 q 12 -8 24 0 M 10 -354 q 12 -8 24 0 M -18 -316 q 18 8 36 0" w={6} f="#3a2a14" o={1} />
        <K d="M -40 -318 Q -30 -230 0 -220 Q 30 -230 40 -318 Q 0 -292 -40 -318 Z" f="#e6dcc0" />
        <Ke d="M -60 -290 L 0 -200 L 60 -290" w={5} f="#8c6c2a" o={0.9} />
      </g>
    ) : (
      <g>
        <Ke d="M 0 -290 V -110 M -60 -270 Q -80 -180 -74 -100 M 60 -270 Q 80 -180 74 -100" w={5} f="#8c6c2a" o={0.8} />
        <Ke d="M -44 -340 Q 0 -318 44 -340" w={5} f="#8c6c2a" o={0.9} />
      </g>
    )}
  </Dat>
);
// Bích họa nữ thần mặt đen sáu tay trên trần (vẽ phẳng, dịu dàng)
export const BichHoa: React.FC<{x: number; y: number; s?: number; mo?: number; tayBay?: boolean}> = ({x, y, s = 1, mo = 1, tayBay = false}) => (
  <Dat x={x} y={y} s={s}>
    <g opacity={mo}>
      <Tron cx={0} cy={0} r={120} f="#3f6c7a" />
      <Tron cx={0} cy={0} r={104} f="#d9c38a" />
      {[[-150, -20], [-140, 50], [-96, 100], [150, -20], [140, 50], [96, 100]].map(([hx, hy], i) => (
        <g key={i}><Ke d={`M ${hx < 0 ? -30 : 30} 24 Q ${hx * 0.7} ${hy + 30} ${hx} ${hy}`} w={17} f="#4a3f5c" o={1} /><Tron cx={hx} cy={hy} r={13} f="#4a3f5c" /></g>
      ))}
      {tayBay ? <Ke d="M 20 40 Q 60 130 40 160" w={12} f="#6a4a5c" o={0.9} /> : null}
      <K d="M -52 90 Q -40 10 0 6 Q 40 10 52 90 Z" f="#6b2a5a" />
      <Tron cx={0} cy={-30} r={40} f="#4a3f5c" />
      <K d="M -34 -58 L -20 -92 L 0 -68 L 20 -92 L 34 -58 Z" f="#e3b43c" />
      <Ke d="M -22 -34 q 9 7 18 0 M 4 -34 q 9 7 18 0 M -10 -12 q 10 8 20 0" w={4} f="#f1dcc0" o={1} />
    </g>
  </Dat>
);
const dienChinh = (quayMat: boolean): BoiCanh => ({
  ten: `hm001: điện chính Bích Vân quán, ba pho tượng tổ sư ${quayMat ? 'đã xoay mặt lại' : 'quay lưng'}`,
  trong: true, san: SAN, diem: {giua: [960, 1030], tuong: [960, SAN]},
  Sau: () => (
    <g>
      <TuongTrong y1={SAN} mau="#a8704a" mauToi="#8c5636" seed="hm-dc" />
      <TranGo y={90} />
      {[150, 640, 1280, 1770].map((x) => <Cot key={x} x={x} y0={90} y1={SAN} w={60} />)}
      {[395, 1525].map((x) => <g key={x}><Hcn x={x - 56} y={190} w={112} h={440} f="#8a2a20" /><Ke d={`M ${x} 230 v 60 m -24 30 h 48 m -30 40 v 70 m -20 50 h 40 m -22 40 v 50`} w={9} f="#e9c25a" o={1} /></g>)}
      <Tuong x={960} quayMat={quayMat} s={1.05} />
      <Tuong x={440} quayMat={quayMat} s={0.82} />
      <Tuong x={1480} quayMat={quayMat} s={0.82} />
      <San y={SAN} kieu="go" />
      {/* hai đôi nến */}
      {[250, 1670].map((x) => <Dat key={x} x={x} y={SAN + 30}><Hcn x={-30} y={-170} w={60} h={170} f={M.goToi} /><Hcn x={-10} y={-250} w={20} h={80} f="#c2362e" /><ellipse cx={0} cy={-268} rx={9} ry={18} fill="#ffcf5a" /></Dat>)}
    </g>
  ),
  Quang: () => <g><QuangSang x={250} y={520} r={380} lua seed="n1" /><QuangSang x={1670} y={520} r={380} lua seed="n2" /></g>,
});

// ---------------------------------------------------------------- quảng trường
const DongHoLon: React.FC<{x: number; gio: number; phut: number}> = ({x, gio, phut}) => {
  const a = (v: number) => (v / 60) * Math.PI * 2;
  const g = a(((gio % 12) + phut / 60) * 5), p = a(phut);
  return (
    <g>
      <Hcn x={x - 56} y={300} w={112} h={490} f="#8f8a7e" />
      <Hcn x={x - 90} y={150} w={180} h={170} r={14} f="#6f6a60" />
      <K d={`M ${x - 110} 152 L ${x} 70 L ${x + 110} 152 Z`} f="#4f6468" />
      <Tron cx={x} cy={235} r={66} f="#f4efdc" sang />
      {Array.from({length: 12}, (_, i) => <Ke key={i} d={`M ${x + Math.sin(a(i * 5)) * 52} ${235 - Math.cos(a(i * 5)) * 52} L ${x + Math.sin(a(i * 5)) * 60} ${235 - Math.cos(a(i * 5)) * 60}`} w={4} o={0.9} />)}
      <path d={`M ${x} 235 L ${x + Math.sin(g) * 34} ${235 - Math.cos(g) * 34} M ${x} 235 L ${x + Math.sin(p) * 52} ${235 - Math.cos(p) * 52}`} stroke="#24202a" strokeWidth={7} strokeLinecap="round" />
    </g>
  );
};
const DenDuong: React.FC<{x: number}> = ({x}) => (
  <g>
    <Hcn x={x - 8} y={330} w={16} h={470} f={M.kimToi} />
    <Tron cx={x} cy={320} r={26} f="#ffe7a8" sang />
  </g>
);
export const quangTruong = (gio = 11, phut = 40): BoiCanh => ({
  ten: `hm001: quảng trường Thạch Kiều, đồng hồ ${gio}:${String(phut).padStart(2, '0')}, cổng Bích Vân quán ở cuối`,
  trong: false, san: 760, diem: {giua: [960, 1030], dong_ho: [430, 780], cong: [1340, 760]},
  Sau: () => (
    <g>
      <Troi trang={[1720, 110]} />
      <DayNhaXa y={690} cao={300} seed="hm-qt" />
      {/* cổng quán ở cuối quảng trường */}
      <Hcn x={1210} y={560} w={300} h={180} f="#b9503c" />
      <Hcn x={1320} y={620} w={80} h={120} f="#3a1c16" />
      <MaiNgoi y={580} x0={1220} x1={1500} />
      <DongHoLon x={430} gio={gio} phut={phut} />
      <Hcn x={-100} y={736} w={2120} h={420} f="#a89e8c" khongVien />
      {[0, 1, 2, 3, 4].map((j) => <Ke key={j} d={`M -100 ${760 + j * j * 18 + j * 26} H 2020`} o={0.2} />)}
      {Array.from({length: 15}, (_, i) => <Ke key={i} d={`M ${-60 + i * 146} 736 L ${(-60 + i * 146 - 960) * 2.1 + 960} 1140`} o={0.16} />)}
      <DenDuong x={150} /><DenDuong x={1760} />
    </g>
  ),
  Quang: () => (
    <g>
      <QuangSang x={150} y={340} r={520} muc={0.8} seed="qt1" />
      <QuangSang x={1760} y={340} r={520} muc={0.8} seed="qt2" />
      <QuangSang x={960} y={980} r={620} muc={0.35} seed="qt3" />
    </g>
  ),
});

// ---------------------------------------------------------------- trong xe
const TrongXe: BoiCanh = {
  ten: 'hm001: trong xe cách âm, ghế da sau, kính nhìn ra phố câm (người ngồi tu ghe, y ~ 940)',
  trong: true, san: 1030, diem: {trai: [620, 940], phai: [1300, 940]},
  Sau: () => (
    <g>
      <rect x={-100} y={-80} width={2120} height={1240} fill="#14141a" />
      {/* kính sau: phố */}
      <Troi x={240} y={120} w={1440} h={430} />
      <DayNhaXa x0={260} x1={1660} y={550} cao={300} seed="hm-xe" />
      <K d="M -100 -80 H 2020 V 1160 H -100 Z M 300 130 Q 260 140 250 180 L 230 500 Q 232 550 290 550 H 1630 Q 1690 550 1690 500 L 1670 180 Q 1660 140 1620 130 Z" f="#26242c" />
      <Ke d="M 960 130 V 550" w={30} f="#26242c" o={1} />
      <Ke d="M 300 170 L 520 160 M 1180 170 L 1300 166" w={9} f="#fff" o={0.14} />
      {/* lưng ghế da */}
      {[620, 1300].map((x) => (
        <g key={x}>
          <Hcn x={x - 300} y={500} w={600} h={520} r={90} f="#4a3328" />
          <Hcn x={x - 120} y={420} w={240} h={130} r={48} f="#4a3328" />
          <Ke d={`M ${x - 150} 540 V 990 M ${x + 150} 540 V 990`} w={5} o={0.5} />
        </g>
      ))}
      <Hcn x={-100} y={930} w={2120} h={220} f="#3a281f" />
      <Ke d="M -100 960 H 2020" w={5} o={0.4} />
      {/* cửa hai bên */}
      {[-60, 1800].map((x) => <g key={x}><Hcn x={x} y={560} w={180} h={600} r={30} f="#2e2c35" /><Hcn x={x + 50} y={700} w={80} h={26} r={10} f={M.kim} /></g>)}
    </g>
  ),
  Quang: () => <QuangSang x={960} y={60} r={700} muc={0.35} />,
};

// ---------------------------------------------------------------- lối trên trần
const TrenTran: BoiCanh = {
  ten: 'hm001: lối trên trần hộp đêm, xà gỗ, ống gió, đống đồ hỏng, thang sắt',
  trong: true, san: SAN, diem: {dong_do: [1420, 960], giua: [960, 1030], thang: [220, 1030]},
  Sau: () => (
    <g>
      <rect x={-100} y={-80} width={2120} height={1240} fill="#17131a" />
      <K d="M -100 800 V 330 L 960 40 L 2020 330 V 800 Z" f="#4a3a34" />
      {[-1, 1].map((b) => [0, 1, 2, 3, 4].map((i) => <Ke key={`${b}${i}`} d={`M 960 ${60 + i * 92} L ${960 + b * 1100} ${360 + i * 92}`} w={24} f="#6a4a32" o={1} />))}
      {[300, 960, 1620].map((x) => <Hcn key={x} x={x - 24} y={x === 960 ? 46 : 224} w={48} h={x === 960 ? 750 : 570} f="#5e3d24" />)}
      {/* ống gió */}
      <Hcn x={-100} y={300} w={2120} h={60} f="#7c8088" />
      {Array.from({length: 14}, (_, i) => <Ke key={i} d={`M ${-70 + i * 160} 300 v 60`} w={6} o={0.5} />)}
      <San y={SAN} kieu="go" mau="#5a4030" />
      {/* khe sàn hắt đèn hộp đêm */}
      {[520, 1120, 1760].map((x, i) => <path key={x} d={`M ${x - 90} ${900 + i * 40} h 180 l 4 10 h -188 Z`} fill={['#ff4fa8', '#8a5cff', '#3fd8ff'][i]} opacity={0.75} />)}
      {/* đống đồ hỏng: loa thủng, ghế gãy chân, quả cầu gương vỡ, thùng, dây rối */}
      <Dat x={1500} y={SAN + 80}>
        <Dat x={-190} y={0} xoay={-9}><Hcn x={-70} y={-220} w={140} h={220} r={10} f="#2a2430" /><Tron cx={0} cy={-150} r={42} f="#171319" /><Ke d="M -22 -168 L 8 -140 L -4 -128 L 24 -112" w={6} f="#8a8490" o={1} /><Tron cx={0} cy={-60} r={30} f="#171319" /></Dat>
        <Hcn x={-90} y={-110} w={190} h={110} f={M.go} /><Ke d="M -90 -110 L 100 0 M 100 -110 L -90 0" w={6} o={0.4} />
        <Dat x={10} y={-110} xoay={16}><Hcn x={-60} y={-52} w={120} h={20} r={8} f="#8a2a58" /><Hcn x={-60} y={-150} w={22} h={110} r={8} f="#8a2a58" /><Hcn x={-52} y={-34} w={14} h={34} f={M.kimToi} /></Dat>
        <Tron cx={160} cy={-62} r={62} f="#a9b3c2" />
        <Ke d="M 104 -86 H 216 M 98 -62 H 222 M 104 -38 H 216 M 136 -116 Q 118 -62 136 -8 M 184 -116 Q 202 -62 184 -8" w={4} f="#5c6676" o={0.9} />
        <Ke d="M -240 6 q 60 -40 120 -4 t 130 -6 t 120 8 t 100 -14" w={9} f="#141018" o={1} />
      </Dat>
      <Dat x={1860} y={SAN + 60}><Hcn x={-80} y={-150} w={160} h={150} f={M.go} /><Ke d="M -80 -150 L 80 0 M 80 -150 L -80 0" w={6} o={0.4} /></Dat>
      {/* thang sắt */}
      <g>{[150, 290].map((x) => <Hcn key={x} x={x - 9} y={640} w={18} h={280} f={M.kim} />)}{[680, 750, 820, 890].map((y) => <Hcn key={y} x={150} y={y} w={140} h={14} f={M.kim} />)}</g>
      <Dat x={700} y={60}><BongTreo dai={240} /></Dat>
    </g>
  ),
  Quang: () => <g><QuangSang x={700} y={340} r={560} muc={0.8} /><QuangSang x={1120} y={940} r={260} mau="#8a5cff" muc={0.5} /></g>,
};

// ---------------------------------------------------------------- ga ra
const XePhuBat: React.FC<{x: number; y: number}> = ({x, y}) => (
  <Dat x={x} y={y}>
    <K d="M -330 -20 Q -340 -130 -230 -150 Q -150 -260 0 -262 Q 150 -260 230 -150 Q 340 -134 330 -20 Q 260 -50 200 -20 Q 100 -50 0 -20 Q -100 -50 -200 -20 Q -260 -50 -330 -20 Z" f="#7d8a8c" />
    <Ke d="M -200 -140 Q -180 -80 -220 -40 M 40 -250 Q 20 -140 60 -40 M 220 -140 Q 200 -90 240 -40" w={5} o={0.45} />
    {[-210, 210].map((b) => <g key={b}><Tron cx={b} cy={-24} r={50} f="#201d22" /><Tron cx={b} cy={-24} r={20} f={M.kim} /></g>)}
  </Dat>
);
const GaRa: BoiCanh = {
  ten: 'hm001: ga ra biệt thự, cửa cuốn, xe phủ bạt, kệ đồ, đèn tuýp',
  trong: true, san: SAN, diem: {thung: [1180, 1030], giua: [960, 1030], cua: [320, 1030]},
  Sau: () => (
    <g>
      <TuongTrong y1={SAN} mau="#8f9298" mauToi="#767a82" seed="hm-gr" />
      <Hcn x={80} y={220} w={620} h={570} f="#6f747c" />
      {Array.from({length: 14}, (_, i) => <Ke key={i} d={`M 80 ${260 + i * 38} H 700`} w={4} o={0.6} />)}
      <Hcn x={860} y={130} w={360} h={34} r={12} f="#eef6ff" sang />
      {[360, 500, 640].map((y) => <g key={y}><Hcn x={1500} y={y} w={460} h={18} f={M.kimToi} />{[0, 1, 2].map((i) => <Hcn key={i} x={1530 + i * 145} y={y - 70 - (i % 2) * 24} w={110} h={70 + (i % 2) * 24} r={6} f={[M.go, M.xanh, M.giayToi][(i + y) % 3]} />)}</g>)}
      {[1500, 1940].map((x) => <Hcn key={x} x={x} y={270} w={20} h={520} f={M.kimToi} />)}
      <San y={SAN} kieu="gach" mau="#77767a" />
      <XePhuBat x={420} y={SAN + 70} />
      <Mang d="M 1250 940 q 60 -26 130 0 q -40 30 -130 0 Z" o={0.22} />
    </g>
  ),
  Quang: () => <QuangSang x={1040} y={180} r={640} mau="#dfefff" muc={0.55} />,
};

Object.assign(BOI_CANH, {
  'hm001-hop-dem': hopDem(false),
  'hm001-hop-dem-xanh': hopDem(true),
  'hm001-sanh': sanh(false),
  'hm001-sanh-xanh': sanh(true),
  'hm001-san-quan': SanQuan,
  'hm001-cong-quan': CongQuan,
  'hm001-dien-chinh': dienChinh(false),
  'hm001-dien-chinh-mat': dienChinh(true),
  'hm001-quang-truong': quangTruong(11, 40),
  'hm001-quang-truong-12': quangTruong(12, 0),
  'hm001-trong-xe': TrongXe,
  'hm001-tren-tran': TrenTran,
  'hm001-ga-ra': GaRa,
});
export const NEN_HM001 = ['hm001-hop-dem', 'hm001-hop-dem-xanh', 'hm001-sanh', 'hm001-sanh-xanh', 'hm001-san-quan', 'hm001-cong-quan', 'hm001-dien-chinh', 'hm001-dien-chinh-mat', 'hm001-quang-truong', 'hm001-quang-truong-12', 'hm001-trong-xe', 'hm001-tren-tran', 'hm001-ga-ra'];
