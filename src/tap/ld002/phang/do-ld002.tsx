// Đồ vẽ riêng cho ld002 (Mượn mặt). Nét phẳng, viền #1b1414 như nhân vật, màu phẳng.
// Món nào dùng lại cho truyện khác thì chuyển vào kho (src/hoat-hinh/phang/kho-do/) sau khi duyệt.
import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {clamp, ease} from '../../../hoat-hinh/dong';
import {DAO_CU} from '../../../hoat-hinh/phang/dao-cu';
import {chuTay} from '../../../hoat-hinh/GiayViet';

export const V = '#1b1414';
const W = 1920, H = 1080;
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => (
  <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}>{children}</svg>
);

// ---------------------------------------------------------------- bàn ăn dài (gốc giữa đáy), mặt bàn ở y -170, bát đặt sẵn theo chỗ ngồi
// cho: danh sách x (tính từ tâm bàn) của các bát cháo
export const BanAn: React.FC<{cho?: number[]; rong?: number}> = ({cho = [], rong = 1560}) => (
  <g>
    <rect x={-rong / 2 + 40} y={-150} width={34} height={150} fill="#5a3b28" stroke={V} strokeWidth={4} />
    <rect x={rong / 2 - 74} y={-150} width={34} height={150} fill="#5a3b28" stroke={V} strokeWidth={4} />
    <rect x={-rong / 2} y={-178} width={rong} height={34} rx={6} fill="#7a5236" stroke={V} strokeWidth={5} />
    <rect x={-rong / 2 + 24} y={-144} width={rong - 48} height={26} fill="#5f3f2a" stroke={V} strokeWidth={4} />
    <path d={`M ${-rong / 2 + 120} -170 L ${-rong / 2 + 300} -170`} stroke="#4a2f1f" strokeWidth={3} />
    {cho.map((x, k) => (
      <g key={k} transform={`translate(${x} -176) scale(0.9)`}><DAO_CU.batChao /></g>
    ))}
  </g>
);

// ---------------------------------------------------------------- em Út còn ẵm ngửa: bọc tã trắng ngà, mặt bé (tron: mặt trơn)
export const EmBe: React.FC<{s?: number; tron?: number; ngu?: boolean}> = ({s = 1, tron = 0, ngu = true}) => (
  <g transform={`scale(${s})`}>
    <ellipse cx={0} cy={0} rx={62} ry={40} fill="#efe3c8" stroke={V} strokeWidth={5} />
    <path d="M -50 -8 Q 0 26 54 -4" fill="none" stroke="#c9b48c" strokeWidth={4} />
    <circle cx={-34} cy={-14} r={27} fill={tron > 0.5 ? '#eee8df' : '#f5d5b8'} stroke={V} strokeWidth={4} />
    {tron > 0.5 ? (
      <ellipse cx={-38} cy={-20} rx={8} ry={4} fill="#fff" opacity={0.6} />
    ) : ngu ? (
      <g>
        <path d="M -44 -14 q 4 4 8 0 M -30 -14 q 4 4 8 0" fill="none" stroke={V} strokeWidth={3} strokeLinecap="round" />
        <ellipse cx={-34} cy={-1} rx={3} ry={2} fill="#c46f6a" />
      </g>
    ) : (
      <g>
        <circle cx={-41} cy={-15} r={3.5} fill={V} /><circle cx={-27} cy={-15} r={3.5} fill={V} />
        <ellipse cx={-34} cy={-2} rx={3} ry={2} fill="#c46f6a" />
      </g>
    )}
  </g>
);

// ---------------------------------------------------------------- cận mặt trơn em Ba (khung lặp ở ch3, ch6): da trắng căng bóng, chỗ mũi lõm phồng, hai bím tóc dây đỏ
export const MatTronCan: React.FC<{chay?: boolean; s?: number; dx?: number}> = ({chay, s = 1, dx = 0}) => {
  const f = useCurrentFrame();
  const tho = Math.sin(f / 14);
  const giot = chay ? interpolate(f, [8, 70], [0, 1], {...clamp, easing: ease}) : 0;
  return (
    <Svg>
      <rect width={W} height={H} fill="rgba(18,14,12,0.35)" />
      <g transform={`translate(${960 + dx} 560) scale(${s})`}>
        {/* bím tóc */}
        {[-1, 1].map((b) => (
          <g key={b}>
            <path d={`M ${b * 210} -40 Q ${b * 290} 120 ${b * 250} 330`} fill="none" stroke={V} strokeWidth={86} strokeLinecap="round" />
            <path d={`M ${b * 210} -40 Q ${b * 290} 120 ${b * 250} 330`} fill="none" stroke="#1d1a1f" strokeWidth={74} strokeLinecap="round" />
            <rect x={b * 250 - 34} y={250} width={68} height={30} rx={10} fill="#c8282f" stroke={V} strokeWidth={5} />
          </g>
        ))}
        {/* cổ áo hoa */}
        <path d="M -260 560 Q -200 330 0 330 Q 200 330 260 560 Z" fill="#e58f9b" stroke={V} strokeWidth={8} />
        {[[-150, 450], [-60, 400], [70, 420], [160, 480], [0, 510], [-120, 520]].map(([x, y], k) => (
          <circle key={k} cx={x} cy={y} r={14} fill="#fbe3e6" stroke={V} strokeWidth={3} />
        ))}
        <rect x={-50} y={250} width={100} height={110} fill="#f0e8de" stroke={V} strokeWidth={8} />
        {/* mặt */}
        <ellipse cx={0} cy={0} rx={250} ry={270} fill="#eee8df" stroke={V} strokeWidth={10} />
        <path d="M -230 -60 Q -160 -300 0 -300 Q 160 -300 230 -60 Q 160 -200 0 -210 Q -160 -200 -230 -60 Z" fill="#1d1a1f" stroke={V} strokeWidth={10} />
        <ellipse cx={-80} cy={-80} rx={80} ry={40} fill="#fff" opacity={0.5} transform="rotate(-18 -80 -80)" />
        {/* chỗ lẽ ra là mũi: lõm vào, phồng lên */}
        <ellipse cx={0} cy={40} rx={26 + 10 * tho} ry={13 + 5 * tho} fill="#b9ad9f" opacity={0.5} />
        <ellipse cx={0} cy={34} rx={20 + 8 * tho} ry={6} fill="#fff" opacity={0.35 * Math.max(0, tho)} />
        {/* cháo chảy xuống chỗ lẽ ra là cằm */}
        {chay ? (
          <g opacity={Math.min(1, giot * 3)}>
            <path d={`M -70 190 Q -60 160 0 162 Q 60 160 74 192 Q 40 210 0 206 Q -40 212 -70 190 Z`} fill="#f7f4ea" stroke={V} strokeWidth={5} />
            <path d={`M -34 200 Q -36 ${220 + 90 * giot} -24 ${226 + 110 * giot} Q -12 ${220 + 90 * giot} -14 202 Z`} fill="#f7f4ea" stroke={V} strokeWidth={4} />
            <path d={`M 26 200 Q 24 ${214 + 50 * giot} 34 ${218 + 60 * giot} Q 44 ${214 + 50 * giot} 42 200 Z`} fill="#f7f4ea" stroke={V} strokeWidth={4} />
          </g>
        ) : null}
      </g>
    </Svg>
  );
};

// ---------------------------------------------------------------- bát cháo, muỗng gõ thành bát hai tiếng
export const BatGo: React.FC = () => {
  const f = useCurrentFrame();
  const go = (t: number) => interpolate(f, [t - 6, t, t + 4], [0, 1, 0.2], clamp);
  const k = Math.max(go(8), go(19));
  return (
    <Svg>
      <rect width={W} height={H} fill="rgba(18,14,12,0.45)" />
      <g transform="translate(960 660) scale(3.2)"><DAO_CU.batChao /></g>
      <g transform={`translate(1130 ${430 + 40 * k}) rotate(${-38 + 14 * k})`}>
        <rect x={-14} y={-200} width={28} height={200} rx={12} fill="#e8e1d1" stroke={V} strokeWidth={7} />
        <ellipse cx={0} cy={10} rx={40} ry={30} fill="#e8e1d1" stroke={V} strokeWidth={7} />
      </g>
    </Svg>
  );
};

// ---------------------------------------------------------------- hai bàn tay run, kẹp giữa hai đầu gối dưới gầm bàn
export const TayKepGoi: React.FC = () => {
  const f = useCurrentFrame();
  const r = (k: number) => Math.sin(f * 2.1 + k) * 4;
  return (
    <Svg>
      <rect width={W} height={H} fill="#1f1714" />
      <rect x={0} y={0} width={W} height={150} fill="#4a3022" />
      <rect x={0} y={150} width={W} height={18} fill="#2f1f16" />
      {/* hai đầu gối quần nâu */}
      <ellipse cx={740} cy={940} rx={260} ry={170} fill="#5c4737" stroke={V} strokeWidth={8} />
      <ellipse cx={1180} cy={940} rx={260} ry={170} fill="#5c4737" stroke={V} strokeWidth={8} />
      {/* hai tay áo sage và nắm tay tròn kẹp giữa */}
      <path d="M 620 300 Q 820 560 920 760" fill="none" stroke={V} strokeWidth={96} strokeLinecap="round" />
      <path d="M 620 300 Q 820 560 920 760" fill="none" stroke="#8fa88a" strokeWidth={82} strokeLinecap="round" />
      <path d="M 1300 300 Q 1100 560 1000 760" fill="none" stroke={V} strokeWidth={96} strokeLinecap="round" />
      <path d="M 1300 300 Q 1100 560 1000 760" fill="none" stroke="#8fa88a" strokeWidth={82} strokeLinecap="round" />
      <circle cx={920 + r(0)} cy={790 + r(1)} r={60} fill="#f5d5b8" stroke={V} strokeWidth={8} />
      <circle cx={1000 + r(2)} cy={790 + r(3)} r={60} fill="#f5d5b8" stroke={V} strokeWidth={8} />
    </Svg>
  );
};

// ---------------------------------------------------------------- bàn tay nhỏ nắm chặt vạt áo
export const TayNamVat: React.FC = () => {
  const f = useCurrentFrame();
  const siet = interpolate(f, [4, 14], [0, 1], {...clamp, easing: ease});
  return (
    <Svg>
      <rect width={W} height={H} fill="rgba(18,14,12,0.4)" />
      <path d="M 560 120 L 1360 120 L 1440 1080 L 480 1080 Z" fill="#8fa88a" stroke={V} strokeWidth={9} />
      <path d={`M 900 620 Q 960 ${600 - 30 * siet} 1030 640`} fill="none" stroke="#6f8a6b" strokeWidth={10} />
      <path d="M 700 1080 Q 760 860 900 700" fill="none" stroke={V} strokeWidth={130} strokeLinecap="round" />
      <path d="M 700 1080 Q 760 860 900 700" fill="none" stroke="#c7737a" strokeWidth={114} strokeLinecap="round" />
      <circle cx={940} cy={650} r={86 - 6 * siet} fill="#f5d5b8" stroke={V} strokeWidth={9} />
    </Svg>
  );
};

// ---------------------------------------------------------------- gương đồng úp, mẹ đẩy trượt trên mặt bàn về phía Nha
export const GuongTruot: React.FC<{truot?: boolean; tay?: boolean}> = ({truot = true, tay = true}) => {
  const f = useCurrentFrame();
  const t = truot ? interpolate(f, [6, 46], [0, 1], {...clamp, easing: ease}) : 0;
  const x = 700 + 560 * t;
  return (
    <Svg>
      <rect width={W} height={H} fill="#3a271c" />
      <rect x={0} y={300} width={W} height={780} fill="#7a5236" />
      <path d="M 0 520 L 1920 500 M 0 760 L 1920 790" stroke="#5f3f2a" strokeWidth={6} />
      <path d="M 300 640 L 620 660" stroke="#4a2f1f" strokeWidth={5} />
      {/* mặt sau gương: đồng xỉn, viền búp sen */}
      <g transform={`translate(${x} 640)`}>
        <ellipse cx={0} cy={20} rx={190} ry={60} fill="rgba(0,0,0,0.35)" />
        <ellipse cx={0} cy={0} rx={190} ry={120} fill="#9a7a3e" stroke={V} strokeWidth={9} />
        <ellipse cx={0} cy={-4} rx={150} ry={92} fill="#7f6330" stroke={V} strokeWidth={4} />
        {Array.from({length: 10}, (_, k) => {
          const a = (k / 10) * Math.PI * 2;
          return <path key={k} d="M 0 -16 Q 10 0 0 14 Q -10 0 0 -16 Z" transform={`translate(${Math.cos(a) * 170} ${Math.sin(a) * 106}) rotate(${(a * 180) / Math.PI + 90})`} fill="#c39a4e" stroke={V} strokeWidth={3} />;
        })}
        <circle cx={0} cy={-4} r={22} fill="#c39a4e" stroke={V} strokeWidth={4} />
        {tay ? <circle cx={-220} cy={-10} r={70} fill="#f5d5b8" stroke={V} strokeWidth={8} /> : null}
      </g>
    </Svg>
  );
};

// ---------------------------------------------------------------- gương đồng trong lòng tay: ấm (quầng cam), nghe tiếng nước (vòng sóng)
export const GuongTrongTay: React.FC<{song?: boolean}> = ({song}) => {
  const f = useCurrentFrame();
  return (
    <Svg>
      <rect width={W} height={H} fill="rgba(18,14,12,0.5)" />
      <circle cx={960} cy={560} r={330} fill="rgba(255,160,70,0.18)" />
      <ellipse cx={960} cy={760} rx={330} ry={150} fill="#f5d5b8" stroke={V} strokeWidth={9} />
      <g transform="translate(960 600) scale(4.2)"><DAO_CU.guongDong /></g>
      {song ? [0, 1, 2].map((k) => {
        const t = ((f + k * 18) % 54) / 54;
        return <ellipse key={k} cx={960} cy={560} rx={60 + 280 * t} ry={40 + 180 * t} fill="none" stroke="#bfe0f0" strokeWidth={6} opacity={0.7 * (1 - t)} />;
      }) : null}
    </Svg>
  );
};

// ---------------------------------------------------------------- chậu nước nhìn từ trên: bát, tay Nha; bóng người đổ lên mặt nước
export const ChauNuoc: React.FC<{bong?: boolean}> = ({bong}) => {
  const f = useCurrentFrame();
  const b = bong ? interpolate(f, [6, 40], [0, 1], {...clamp, easing: ease}) : 0;
  const gon = Math.sin(f / 9) * 6;
  return (
    <Svg>
      <rect width={W} height={H} fill="#6d5a47" />
      <circle cx={960} cy={560} r={430} fill="#8c8f93" stroke={V} strokeWidth={12} />
      <circle cx={960} cy={560} r={380} fill="#9dc2cf" stroke={V} strokeWidth={6} />
      <ellipse cx={900} cy={470} rx={120 + gon} ry={30} fill="#fff" opacity={0.35} />
      <g transform="translate(1080 650) scale(2.4)"><DAO_CU.batChao /></g>
      {/* bóng một người đứng sau lưng, dài dần trên mặt nước */}
      <g opacity={0.6 * b} clipPath="url(#lc-chau)">
        <ellipse cx={760} cy={300 + 240 * b} rx={130} ry={150} fill="#1d2a33" />
        <ellipse cx={760} cy={130 + 240 * b} rx={70} ry={80} fill="#1d2a33" />
        <circle cx={760} cy={60 + 240 * b} r={40} fill="#1d2a33" />
      </g>
      <defs><clipPath id="lc-chau"><circle cx={960} cy={560} r={380} /></clipPath></defs>
    </Svg>
  );
};

// ---------------------------------------------------------------- cái bọc nhỏ dưới đống rơm: hai triệu đồng, giấy báo trúng tuyển, đôi giày chưa mang
export const BocVai: React.FC<{mo?: boolean}> = ({mo = true}) => {
  const f = useCurrentFrame();
  const k = mo ? interpolate(f, [4, 28], [0, 1], {...clamp, easing: ease}) : 1;
  return (
    <Svg>
      <rect width={W} height={H} fill="#5b4a2e" />
      {Array.from({length: 40}, (_, i) => (
        <path key={i} d={`M ${(i * 97) % 1920} ${(i * 53) % 1080} l ${60 + (i % 5) * 20} ${-10 + (i % 7) * 4}`} stroke="#c9a85a" strokeWidth={6} strokeLinecap="round" opacity={0.7} />
      ))}
      <ellipse cx={960} cy={600} rx={560} ry={330} fill="#7d6a52" stroke={V} strokeWidth={9} />
      <g opacity={k}>
        {/* xấp tiền */}
        <g transform="translate(700 560) rotate(-8)">
          {[0, 1, 2].map((j) => <rect key={j} x={-120 + j * 6} y={-60 - j * 8} width={240} height={120} rx={6} fill="#b6c99a" stroke={V} strokeWidth={5} />)}
          <text x={10} y={10} textAnchor="middle" fontSize={40} fontWeight={800} fill="#3d5a2e" style={{fontFamily: chuTay}}>2.000.000</text>
        </g>
        {/* giấy báo trúng tuyển */}
        <g transform="translate(1010 520) rotate(4)">
          <rect x={-130} y={-170} width={260} height={340} fill="#f3eddc" stroke={V} strokeWidth={6} />
          <text x={0} y={-110} textAnchor="middle" fontSize={26} fontWeight={800} fill="#3a2a22" style={{fontFamily: chuTay}}>GIẤY BÁO</text>
          <text x={0} y={-76} textAnchor="middle" fontSize={26} fontWeight={800} fill="#3a2a22" style={{fontFamily: chuTay}}>TRÚNG TUYỂN</text>
          {[0, 1, 2, 3].map((j) => <path key={j} d={`M -95 ${-20 + j * 40} H 95`} stroke="#9c8f7a" strokeWidth={5} />)}
          <circle cx={60} cy={120} r={30} fill="none" stroke="#b3322f" strokeWidth={5} />
        </g>
        {/* đôi giày vải mới */}
        <g transform="translate(1290 640)">
          {[0, 1].map((j) => (
            <g key={j} transform={`translate(${j * 90} ${j * 20})`}>
              <path d="M -60 0 Q -60 -50 0 -55 Q 50 -50 70 0 Z" fill="#2f3d52" stroke={V} strokeWidth={6} />
              <rect x={-66} y={-4} width={140} height={18} rx={8} fill="#efe6d2" stroke={V} strokeWidth={5} />
            </g>
          ))}
        </g>
      </g>
    </Svg>
  );
};

// ---------------------------------------------------------------- bàn tay dài, nhẵn của bà dì Lục (ngón tay là chi tiết truyện nên vẽ ngón)
export const TayDiLuc: React.FC = () => {
  const f = useCurrentFrame();
  const t = interpolate(f, [0, 40], [0, 1], {...clamp, easing: ease});
  return (
    <Svg>
      <rect width={W} height={H} fill="rgba(18,14,12,0.5)" />
      {/* cằm Nha */}
      <path d="M 640 1080 Q 640 760 960 720 Q 1280 760 1280 1080 Z" fill="#f5d5b8" stroke={V} strokeWidth={9} />
      <path d="M 900 860 Q 960 880 1020 860" fill="none" stroke={V} strokeWidth={8} strokeLinecap="round" />
      <g transform={`translate(${1500 - 160 * t} ${520 - 20 * t}) rotate(${-14 + 6 * t})`}>
        <path d="M 360 120 L 120 60" stroke={V} strokeWidth={110} strokeLinecap="round" />
        <path d="M 360 120 L 120 60" stroke="#77767f" strokeWidth={96} strokeLinecap="round" />
        <ellipse cx={40} cy={40} rx={110} ry={80} fill="#f4e0d0" stroke={V} strokeWidth={8} />
        {[-40, -10, 20, 50].map((dy, j) => (
          <rect key={j} x={-260} y={dy - 2} width={240} height={30} rx={15} fill="#f4e0d0" stroke={V} strokeWidth={6} />
        ))}
      </g>
    </Svg>
  );
};

// ---------------------------------------------------------------- tờ luật làng
export const LuatLang: React.FC = () => {
  const f = useCurrentFrame();
  const o1 = interpolate(f, [4, 16], [0, 1], clamp), o2 = interpolate(f, [40, 52], [0, 1], clamp);
  return (
    <Svg>
      <rect width={W} height={H} fill="rgba(18,14,12,0.55)" />
      <g transform="translate(960 540) rotate(-2)">
        <rect x={-420} y={-280} width={840} height={560} rx={8} fill="#efe3c4" stroke={V} strokeWidth={9} />
        <text x={0} y={-180} textAnchor="middle" fontSize={64} fontWeight={800} fill="#8a1f1f" style={{fontFamily: chuTay}}>LUẬT LÀNG</text>
        <text x={0} y={-40} textAnchor="middle" fontSize={50} fontWeight={700} fill="#2a1d17" opacity={o1} style={{fontFamily: chuTay}}>Nhà không con trai nối dõi</text>
        <text x={0} y={60} textAnchor="middle" fontSize={50} fontWeight={700} fill="#2a1d17" opacity={o2} style={{fontFamily: chuTay}}>ruộng sen trả về họ nội</text>
        <circle cx={300} cy={180} r={60} fill="none" stroke="#b3322f" strokeWidth={8} opacity={o2} />
      </g>
    </Svg>
  );
};

// ---------------------------------------------------------------- ba việc trong một ngày, hiện dần từng dòng
export const BaViec: React.FC<{hien: number[]}> = ({hien}) => {
  const f = useCurrentFrame();
  const dong = ['1. Biết bà dì Lục làm gì trong buồng', '2. Đưa em Tư đi trước khi trời tối', '3. Nếu hỏng: việc thứ tư ?'];
  return (
    <Svg>
      <rect width={W} height={H} fill="rgba(18,14,12,0.55)" />
      <g transform="translate(960 540) rotate(-1.5)">
        <rect x={-560} y={-300} width={1120} height={600} rx={8} fill="#efe6d0" stroke={V} strokeWidth={9} />
        <text x={0} y={-200} textAnchor="middle" fontSize={60} fontWeight={800} fill="#8a1f1f" style={{fontFamily: chuTay}}>MỘT NGÀY</text>
        {dong.map((d, k) => (
          <text key={k} x={-480} y={-80 + k * 120} fontSize={52} fontWeight={700} fill="#1d1a17" opacity={interpolate(f, [hien[k], hien[k] + 10], [0, 1], clamp)} style={{fontFamily: chuTay}}>{d}</text>
        ))}
      </g>
    </Svg>
  );
};
