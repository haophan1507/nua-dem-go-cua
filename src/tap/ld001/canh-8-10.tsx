// Cảnh 8–10 (chương 3): trở lại kho, chữ cha dưới màn kiệu; hồi ức cha đốt đồ năm Đồng sáu tuổi; kiệu rung ba tiếng, tiếng người ngoài kho.
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {useCanh} from '../../hoat-hinh/cau';
import {Canh} from '../../hoat-hinh/Canh';
import {NhanVat} from '../../hoat-hinh/NhanVat';
import {GiayViet} from '../../hoat-hinh/GiayViet';
import {Den, HoiTho, Lua, Tro, Vat, rungVat} from '../../hoat-hinh/hieu-ung';
import {theoMoc} from '../../hoat-hinh/dong';

const Y = 1010;
const KIEU = {x: 1270, cao: 640};
const DEN_DAU = 'kho/dc/bang-01-1.webp';
// Lớp lót trong màn kiệu: lụa ngà đã sẫm, chữ son của cha
const LOT = 'linear-gradient(160deg, #d8c09a, #bfa077 60%, #a8875f)';
const SON = '#9e1d16';

const Kieu: React.FC<{xoay?: number}> = ({xoay = 0}) => (
  <>
    <Den x={1270} y={760} r={550} mau="rgba(230,40,30,0.55)" muc={0.35} seed="kho-do" />
    <Vat src="ld001/kieu-hoa.webp" x={KIEU.x} y={Y} cao={KIEU.cao} xoay={xoay} bong={820} loc="brightness(0.85) saturate(0.9)" />
  </>
);
const DenTren: React.FC = () => <Den x={960} y={240} r={730} mau="rgba(255,165,65,0.85)" muc={0.6} seed="kho-tren" />;

export const Canh8: React.FC = () => {
  const frame = useCurrentFrame();
  const {n, dur} = useCanh();
  const vong = n('Tôi hít một hơi'), cui = n('Tôi cúi xuống'), denLai = n('Tôi cầm đèn dầu lại gần');
  const chu = n('Dòng chữ hiện ra'), khoc = n('Tôi đọc nó');
  const xDen = theoMoc(frame, [[denLai, 930], [denLai + 30, 1090]]);
  return (
    <Canh
      nen="kho/nen/nen-kho-dem.webp"
      moc={[[0, 1.05, 1000, 600], [vong, 1.04, 1050, 600], [n('Chiếc kiệu cháy mất'), 1.14, 1270, 640], [n('Nửa còn lành'), 1.1, 1150, 620], [cui, 1.12, 1100, 760], [khoc, 1.1, 1000, 700], [dur, 1.14, 980, 700]]}
      canCanh={[
        {src: 'ld001/cc-tay-man-kieu.webp', tu: n('Tôi đặt tay lên khung'), den: cui, s: [1.0, 1.06]},
        {noi: <GiayViet nen="ld001/cc-dong-chu.webp" giay={LOT} rong={1300} cao={620} xoay={-2.5} dong={[
          {neo: 'Đốt hàng mã phải', chu: 'Đốt hàng mã phải đốt cho hết.', mau: SON, co: 64},
          {neo: 'Chừa lại một mảnh', chu: 'Chừa lại một mảnh là chừa lại một đường về.', mau: SON, co: 64},
        ]} />, tu: chu, den: khoc + 20, s: [1.0, 1.05]},
      ]}
      truoc={<HoiTho x={theoMoc(frame, [[vong, 860], [vong + 60, 1000]]) + 40} y={445} tu={0} />}
    >
      <DenTren />
      <Den x={xDen} y={960} r={300} mau="rgba(255,170,70,0.9)" muc={0.6} seed="kho-den" />
      <Kieu xoay={rungVat(frame, n('Nhưng tấm màn'), 60, 0.25)} />
      <Vat src={DEN_DAU} x={xDen} y={1000} cao={120} bong={120} />
      <NhanVat vai="dv-co-gai-tre" tt="1-1" lat chop x={860} y={Y} cao={710} hien={[0, vong]} mat={[[n('Hai ngày sau'), 'nham'], [n('Hôm đó tôi nhận'), null], [n('Giờ tôi đứng trong kho'), 'dut-khoat']]} />
      <NhanVat vai="dv-co-gai-tre" tt="1-2" lat x={[[vong, 860], [vong + 60, 1000]]} y={Y} cao={710} hien={[vong, vong + 60]} />
      <NhanVat vai="dv-co-gai-tre" tt="1-1" lat chop x={1000} y={Y} cao={710} hien={[vong + 60, cui]} />
      <NhanVat vai="dv-co-gai-tre" tt="1-3" chop x={1000} y={Y} cao={500} hien={[cui, dur]} mat={[[khoc + 20, 'khoc']]} />
    </Canh>
  );
};

// Hồi ức: tiệm cũ của cha, ánh vàng úa. Cha khều giấy trong chậu lửa, Đồng sáu tuổi đứng nhìn.
export const Canh9: React.FC = () => {
  const {n, dur} = useCanh();
  return (
    <Canh
      nen="kho/nen/nen-tiem-hang-ma-dem.webp" gio="chieu" locNen="sepia(0.55) brightness(1.05) saturate(0.8)"
      moc={[[0, 1.0, 960, 600], [n('Ông nói: con ạ'), 1.06, 1150, 600], [n('Tôi nhớ mình hỏi'), 1.06, 800, 640], [dur, 1.1, 1200, 600]]}
      truoc={<AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, rgba(255,236,200,0) 55%, rgba(255,236,200,0.35) 100%)'}} />}
    >
      <Vat src="kho/dc/bang-08-3.webp" x={1430} y={1030} cao={190} bong={260} />
      <Lua x={1430} y={880} rong={120} seed="chau" />
      <Tro so={20} seed="tan-hoi-uc" vung={[1300, 400, 1560, 880]} mau="rgba(255,190,110,0.9)" />
      <NhanVat vai="dv-dan-ong-gay" tt="3-1" x={1130} y={1030} cao={690} />
      <NhanVat vai="dv-be-gai" tt="1-1" lat x={560} y={1030} cao={440} />
    </Canh>
  );
};

// Khe cửa kho: vệt sáng hắt vào, bóng người đi ngang che vệt sáng
const KheCua: React.FC<{tu: number; den: number}> = ({tu, den}) => {
  const frame = useCurrentFrame();
  const bong = frame > tu && frame < den ? Math.max(0, 1 - Math.abs(theoMoc(frame, [[tu, -1], [den, 2]]) - 0.5) * 2.2) : 0;
  const hien = theoMoc(frame, [[tu - 20, 0], [tu + 10, 1]]); // khe cửa chỉ sáng lên khi có người ngoài kho
  return (
    <>
      <div style={{position: 'absolute', left: 150, top: 360, width: 16, height: 640, background: 'linear-gradient(180deg, rgba(255,190,110,0.1), rgba(255,190,110,0.75) 40%, rgba(255,190,110,0.3))', filter: 'blur(2px)', opacity: hien * (1 - 0.85 * bong)}} />
      <Den x={300} y={900} r={260} mau="rgba(255,180,100,0.6)" muc={0.35 * hien * (1 - 0.8 * bong)} seed="khe" />
    </>
  );
};

export const Canh10: React.FC = () => {
  const frame = useCurrentFrame();
  const {n, dur} = useCanh();
  const chu = n('Dưới câu luật'), sung = n('Tôi đứng sững');
  const lui = n('Tôi lùi lại'), bit = n('Tôi bịt miệng');
  const ngoai = n('Ngoài kho'), xa = n('Tiếng chân đi xa');
  const go = (f: number) => [0, 12, 24].reduce((a, d) => a + rungVat(frame, f + d, 10, 0.8), 0);
  const xoay = go(n('Rung, rung, rung')) + go(n('Rung, rung, rung#2')) + go(n('Rung, rung, rung#3')) + rungVat(frame, n('Tấm màn lụa đỏ'), 40, 0.3);
  const xDong = theoMoc(frame, [[lui, 1000], [lui + 25, 900]]);
  const run = frame >= lui && frame < bit ? Math.sin(frame * 2.1) * 3 : 0;
  return (
    <Canh
      nen="kho/nen/nen-kho-dem.webp"
      moc={[[0, 1.14, 980, 700], [sung, 1.06, 1050, 600], [lui, 1.04, 1000, 600], [n('Cha, tôi thì thầm'), 1.1, 1100, 560], [bit, 1.06, 950, 560], [ngoai, 1.08, 500, 600], [xa, 1.06, 700, 600], [dur, 1.12, 1100, 560]]}
      canCanh={[{noi: <GiayViet nen="ld001/cc-dong-chu.webp" giay={LOT} rong={1300} cao={720} xoay={-2.5} dong={[
        {neo: 'Tôi lau mặt', chu: 'Đốt hàng mã phải đốt cho hết.', mau: SON, co: 60},
        {neo: 'Tôi lau mặt', chu: 'Chừa lại một mảnh là chừa lại một đường về.', mau: SON, co: 60},
        {neo: 'Đồng, đừng đốt', chu: 'Đồng, đừng đốt.', mau: SON, co: 44, cachTren: 50, run: true},
        {neo: 'Chừa lại cho cha', chu: 'Chừa lại cho cha.', mau: SON, co: 44, run: true},
      ]} />, tu: chu, den: sung, s: [1.0, 1.06]}]}
      toi={[[0, 0.1], [ngoai, 0.1], [ngoai + 30, 0.25], [dur - 60, 0.25], [dur, 0.5]]}
    >
      <DenTren />
      <KheCua tu={ngoai} den={xa} />
      <Kieu xoay={xoay} />
      {frame < lui || frame >= bit ? <Vat src={DEN_DAU} x={frame < lui ? 1090 : 960} y={1000} cao={120} bong={120} /> : null}
      <Den x={frame < lui ? 1090 : frame < bit ? xDong + 75 + run : 960} y={frame < lui || frame >= bit ? 960 : 560} r={300} mau="rgba(255,170,70,0.9)" muc={0.6} seed="kho-den" />
      <NhanVat vai="dv-co-gai-tre" tt="1-3" chop x={1000} y={Y} cao={500} hien={[0, sung]} />
      <NhanVat vai="dv-co-gai-tre" tt="2-3" lat x={1000} y={Y} cao={700} hien={[sung, lui]} giat={[n('Rung, rung, rung')]} />
      <NhanVat vai="dv-co-gai-tre" tt="5-2" lat chop x={xDong + run * 0.3} y={Y} cao={710} hien={[lui, bit]} mat={[[n('Cha, tôi thì thầm'), 'nham'], [n('Cha nghe con'), null]]} giat={[n('Rung, rung, rung#2')]} />
      <NhanVat vai="dv-co-gai-tre" tt="6-1" lat x={900} y={Y} cao={710} hien={[bit, dur]} giat={[ngoai]} />
    </Canh>
  );
};
