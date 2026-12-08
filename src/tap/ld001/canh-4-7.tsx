// Cảnh 4–7: trước tiệm hàng mã cháy, ban ngày (nền đêm chỉnh sang ngày bằng code). Cùng một chỗ nên các cảnh nối liền,
// không mờ đen giữa chừng; máy quay cuối cảnh trước trùng đầu cảnh sau (MAY_NOI).
// 4: đôi giày giấy. 5: bác Lương. 6: ông Tần, phong bì. 7: nắm ngón út, đọc đơn.
import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {GiayViet} from '../../hoat-hinh/GiayViet';
import {useCanh} from '../../hoat-hinh/cau';
import {Canh, type MocMay} from '../../hoat-hinh/Canh';
import {NhanVat} from '../../hoat-hinh/NhanVat';
import {Den, Tro, Vat} from '../../hoat-hinh/hieu-ung';
import {clamp, ease, theoMoc} from '../../hoat-hinh/dong';

const NEN = 'kho/nen/nen-tiem-chay-dem.webp';
const LOC_NGAY = 'brightness(1.75) saturate(0.55) sepia(0.25) contrast(0.92)';
const MAY_NOI: MocMay = [0, 1.02, 900, 600];
const Y = 1040; // mặt đất trước bậc cửa
const GIAY = {x: 900, y: 1045};
const XE_X = 1920; // xe đỗ lấn mép phải, không che người

// Vệt nắng rọi qua lỗ mái
const Nang: React.FC = () => (
  <>
    <Den x={700} y={700} r={260} mau="rgba(255,250,235,0.8)" muc={0.35} seed="n1" />
    <Den x={1150} y={760} r={220} mau="rgba(255,250,235,0.8)" muc={0.3} seed="n2" />
    <Den x={1450} y={650} r={300} mau="rgba(255,250,235,0.7)" muc={0.25} seed="n3" />
  </>
);
const TiemChay: React.FC<Omit<React.ComponentProps<typeof Canh>, 'nen'>> = (p) => (
  <Canh gio="ngay" locNen={LOC_NGAY} sau={<Nang />} {...p} nen={NEN} />
);

// Cận cảnh đôi giày giấy: keo hồ còn ướt, vệt bóng trôi chậm trên mặt giày
const CanGiay: React.FC<{tu: number}> = ({tu}) => {
  const frame = useCurrentFrame();
  const b = interpolate(frame - tu, [0, 240], [-30, 130], {...clamp, easing: ease});
  return (
    <AbsoluteFill style={{backgroundColor: '#1a1612'}}>
      <Img src={staticFile(NEN)} style={{width: '100%', height: '100%', objectFit: 'cover', filter: `${LOC_NGAY} blur(16px)`, scale: '1.4', transformOrigin: '45% 85%'}} />
      <div style={{position: 'absolute', left: 960, top: 930}}>
        <div style={{position: 'absolute', width: 1150, height: 90, translate: '-50% -50%', borderRadius: '50%', background: 'radial-gradient(closest-side, rgba(0,0,0,0.55), rgba(0,0,0,0))'}} />
        <div style={{position: 'absolute', translate: '-50% -100%'}}>
          <Img src={staticFile('ld001/giay-giay.webp')} style={{display: 'block', height: 760}} />
          <AbsoluteFill style={{background: `linear-gradient(105deg, rgba(255,255,255,0) ${b - 12}%, rgba(255,255,255,0.35) ${b}%, rgba(255,255,255,0) ${b + 12}%)`, mixBlendMode: 'screen',
            WebkitMaskImage: `url(${staticFile('ld001/giay-giay.webp')})`, WebkitMaskSize: '100% 100%'}} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Canh4: React.FC = () => {
  const frame = useCurrentFrame();
  const {n, dur} = useCanh();
  const cui = n('Rồi tôi cúi xuống');
  return (
    <TiemChay
      mo={[true, false]}
      moc={[[0, 1.0, 960, 540], [n('Tôi đứng ở ngưỡng cửa'), 1.05, 800, 620], [cui, 1.1, 820, 760], [n('Tôi nhìn quanh chợ'), 1.04, 1000, 600], [dur - 30, 1.02, 900, 600], MAY_NOI.map((v, k) => (k ? v : dur)) as MocMay]}
      canCanh={[{noi: <CanGiay tu={n('Giày giấy')} />, tu: n('Giày giấy'), den: n('Dân làm hàng mã'), s: [1.0, 1.06]}]}
    >
      <Vat src="ld001/giay-giay.webp" x={GIAY.x} y={GIAY.y} cao={62} bong={110} loc={`brightness(${theoMoc(frame, [[n('Trên bậc cửa'), 0.6], [n('Trên bậc cửa') + 30, 1]])})`} />
      <NhanVat vai="dv-co-gai-tre" tt="1-1" lat chop x={620} y={Y} cao={660} hien={[0, cui]}
        mat={[[n('Mười năm trước, cũng chính chỗ này', 1), 'nham'], [n('Rồi tôi cúi xuống') - 2, null]]} />
      <NhanVat vai="dv-co-gai-tre" tt="1-3" chop x={700} y={Y} cao={470} hien={[cui, dur]}
        mat={[[n('Và nó được đặt đúng chỗ', 2), 'nham'], [n('Tôi nhìn quanh chợ'), null]]} />
      <Tro so={25} mo={0.6} seed="bui-nang" vung={[500, 300, 1600, 1000]} mau="rgba(255,250,230,0.8)" />
    </TiemChay>
  );
};

export const Canh5: React.FC = () => {
  const frame = useCurrentFrame();
  const {n, dur} = useCanh();
  const dung = n('Bác đặt xô xuống');
  const nhat = n('Rồi bác cúi xuống'), di = n('Tôi chưa kịp hỏi');
  return (
    <TiemChay
      mo={[false, false]}
      moc={[MAY_NOI, [n('Bác Lương, sư bá'), 1.05, 1050, 600], [dung, 1.04, 900, 600], [n('Bác lật bàn tay'), 1.13, 800, 520], [n('Bác gật đầu'), 1.06, 850, 600], [di, 1.02, 1100, 600], [n('Tôi đứng im'), 1.08, 700, 560], [dur - 30, 1.02, 900, 600], [dur, ...MAY_NOI.slice(1)] as MocMay]}
    >
      <Vat src="ld001/giay-giay.webp" x={GIAY.x} y={GIAY.y} cao={62} bong={110} hien={[0, nhat + 12]} />
      {/* Đồng ngồi xổm, quay lại; bác tới thì đứng dậy */}
      <NhanVat vai="dv-co-gai-tre" tt="1-3" chop x={700} y={Y} cao={470} hien={[0, dung]} giat={[n('Tôi quay lại')]}
        mat={[[n('Bác Lương, tôi nói'), 'khoc'], [n('Bác đặt xô xuống') - 1, null]]} />
      <NhanVat vai="dv-co-gai-tre" tt="1-1" lat chop x={640} y={Y} cao={660} hien={[dung, dur]}
        mat={[[n('Tôi đứng im'), 'lo']]} />
      {/* Bác Lương: xách xô đi vào, đặt xô bước tới, cúi nhặt giày, quay đi */}
      <NhanVat vai="dv-ong-cu" tt="4-1" x={1330} y={Y} cao={600} vao={0} hien={[0, dung]} />
      <NhanVat vai="dv-ong-cu" tt="1-1" lat chop x={[[dung, 1330], [dung + 60, 960]]} y={Y} cao={600} hien={[dung, nhat]} giat={[n('Bác gật đầu')]} />
      <NhanVat vai="dv-ong-cu" tt="4-3" lat x={1010} y={Y} cao={560} hien={[nhat, di]} giat={[n('Tay bác run'), n('Tay bác run') + 14]} />
      <NhanVat vai="dv-ong-cu" tt="1-2" x={[[di, 1010], [di + 220, 2150]]} y={Y} cao={600} hien={[di, dur]} />
    </TiemChay>
  );
};

// Ghế gỗ tạm vẽ bằng code (kho chưa có dc ghế gỗ)
const Ghe: React.FC<{x: number; y: number; mo?: number}> = ({x, y, mo = 1}) => (
  <svg style={{position: 'absolute', left: x - 110, top: y - 230, opacity: mo}} width={220} height={240} viewBox="0 0 220 240">
    <g fill="#6b4a31" stroke="#2e1d12" strokeWidth={5} strokeLinejoin="round">
      <rect x={18} y={20} width={18} height={215} rx={4} />
      <rect x={20} y={30} width={18} height={40} rx={3} fill="#5a3d28" />
      <rect x={18} y={110} width={190} height={22} rx={5} />
      <rect x={30} y={132} width={16} height={103} rx={4} />
      <rect x={180} y={132} width={16} height={103} rx={4} />
      <rect x={26} y={190} width={174} height={10} rx={3} fill="#5a3d28" />
    </g>
  </svg>
);

export const Canh6: React.FC = () => {
  const frame = useCurrentFrame();
  const {n, dur} = useCanh();
  const xe = n('Chiếc xe đen chạy chậm'), qg = n('Người quản gia mở cửa'), tan = n('Một người đàn ông bước xuống');
  const vaoTiem = n('Ông bước vào tiệm'), ngoi = n('Ông ngồi xuống'), pb = n('Ông chìa ra');
  return (
    <TiemChay
      mo={[false, false]}
      moc={[MAY_NOI, [xe, 1.0, 1100, 600], [tan, 1.05, 1250, 560], [n('Ông cười, nụ cười'), 1.1, 1250, 520], [n('Tôi cúi chào'), 1.03, 950, 600],
        [ngoi, 1.04, 900, 620], [n('Tôi là người cha'), 1.1, 1050, 560], [pb, 1.08, 900, 700], [n('Tôi nhớ lời cha dạy'), 1.08, 700, 560], [n('Ông cười, lần đầu'), 1.12, 1050, 540], [dur - 30, 1.02, 900, 600], [dur, ...MAY_NOI.slice(1)] as MocMay]}
      rung={[n('Tiếng phanh xe')]}
    >
      <Vat src="kho/dc/bang-09-3.webp" x={theoMoc(frame, [[xe, 2900], [xe + 110, XE_X]])} y={Y + 5} cao={440} bong={1200} />
      <NhanVat vai="dv-co-gai-tre" tt="1-1" lat chop x={640} y={Y} cao={660} giat={[n('Tiếng phanh xe')]}
        mat={[[0, 'lo'], [n('Người quản gia mở cửa'), null], [n('Chờ tôi mười năm, nghe'), 'lo'], [n('Ông bước vào tiệm'), null], [n('Tôi không nhận tiền'), 'dut-khoat'], [n('Ông cười, lần đầu'), null]]} />
      <NhanVat vai="dv-quan-gia" tt="3-2" chop x={1460} y={Y} cao={640} vao={qg} huongVao={1} />
      <NhanVat vai="dv-dai-gia" tt="1-1" x={[[tan, 1250], [vaoTiem, 1250], [vaoTiem + 70, 1080]]} y={Y} cao={660} vao={tan} hien={[tan, ngoi]} />
      <Ghe x={1060} y={Y} mo={theoMoc(frame, [[ngoi - 40, 0], [ngoi - 20, 1]])} />
      <NhanVat vai="dv-dai-gia" tt="2-2" chop lat x={1080} y={Y - 4} cao={560} hien={[ngoi, dur]} bong={false} />
      <Vat src="kho/dc/bang-11-1.webp" x={870} y={Y + 10} cao={64} bong={160} mo={theoMoc(frame, [[pb + 20, 0], [pb + 34, 1]])} hien={[pb, dur]} />
    </TiemChay>
  );
};

// Tờ đơn đặt hàng: viết tay mực đen, từng dòng hiện khi lời kể đọc tới; dòng cô dâu đỏ dần khi Đồng đọc lại
const Don: React.FC = () => (
  <GiayViet nen={NEN} locNen={LOC_NGAY} tieuDe="Đơn đặt hàng" dong={[
    {neo: 'Kiệu hoa tám người khiêng', chu: 'Kiệu hoa tám người khiêng, màn đỏ lụa giấy: một chiếc'},
    {neo: 'Đồng nam đồng nữ', chu: 'Đồng nam đồng nữ: một đôi, cao một thước hai'},
    {neo: 'Vàng bạc, núi tiền', chu: 'Vàng bạc, núi tiền: hai cặp'},
    {neo: 'Cô dâu giấy', chu: 'Cô dâu giấy: một người, cao 1m62, vai gầy, ngón út bên trái cong', nhanNeo: 'Tôi đọc dòng ấy', cachTren: 70},
  ]} />
);

export const Canh7: React.FC = () => {
  const frame = useCurrentFrame();
  const {n, dur} = useCanh();
  const nhan = n('Tôi đưa tay nhận'), rut = n('Tôi rút tay ra'), len = n('Ông mỉm cười rồi lên xe');
  const quay = n('Chiếc xe đen quay đầu'), mo = n('Tôi đứng im rất lâu'), don = n('Một bản đơn đặt hàng');
  return (
    <TiemChay
      mo={[false, true]}
      moc={[MAY_NOI, [nhan, 1.08, 860, 560], [rut, 1.06, 860, 600], [quay, 1.02, 1100, 600], [mo, 1.1, 700, 560], [dur, 1.12, 700, 560]]}
      canCanh={[
        {src: 'ld001/cc-bat-tay.webp', tu: nhan, den: rut, s: [1.0, 1.14], tam: '48% 55%'},
        {noi: <Don />, tu: don, den: dur, s: [1.0, 1.08], tam: '50% 80%'},
      ]}
    >
      <Vat src="kho/dc/bang-09-3.webp" x={theoMoc(frame, [[quay + 20, XE_X], [quay + 160, 3100]])} lat={frame >= quay} y={Y + 5} cao={440} bong={1200} />
      <Vat src="kho/dc/bang-11-1.webp" x={870} y={Y + 10} cao={64} bong={160} />
      <Ghe x={1060} y={Y} />
      <NhanVat vai="dv-quan-gia" tt="3-2" chop x={1460} y={Y} cao={640} ra={n('Quản gia đóng cửa')} />
      <NhanVat vai="dv-dai-gia" tt="1-1" x={1020} y={Y} cao={660} ra={len} huongVao={1} />
      <NhanVat vai="dv-co-gai-tre" tt="1-1" lat chop x={640} y={Y} cao={660} hien={[0, mo]}
        mat={[[rut, 'lo'], [len, null]]} />
      <NhanVat vai="dv-co-gai-tre" tt="2-1" x={640} y={Y} cao={660} hien={[mo, dur]} />
      {frame >= mo ? <div style={{position: 'absolute', left: 640 - 62, top: Y - 660 * 0.5, width: 124, height: 92, background: 'linear-gradient(170deg, #efe4cc, #d9c8a4)', border: '2px solid #5b4630', borderRadius: 3, rotate: '-4deg',
        opacity: theoMoc(frame, [[mo + 20, 0], [mo + 34, 1]])}} /> : null}
    </TiemChay>
  );
};
