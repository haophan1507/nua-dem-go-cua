// Cảnh 22–26 (chương 7): ông Tần mời về phủ; khách phòng, hai người hầu; thầy Thạch đo người bằng chỉ đỏ;
// lò đốt sân sau, đế giày "Hạnh", bác Lương đưa giày và cuộn chỉ; tiếng chân trần trên sàn ướt.
import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {useCanh} from '../../hoat-hinh/cau';
import {Canh, type MocMay} from '../../hoat-hinh/Canh';
import {NhanVat} from '../../hoat-hinh/NhanVat';
import {Den, Lua, Tro, Vat} from '../../hoat-hinh/hieu-ung';
import {clamp, ease, theoMoc} from '../../hoat-hinh/dong';

const Y = 1040;
const TIEM = 'kho/nen/nen-tiem-chay-dem.webp';
const LOC_NGAY = 'brightness(1.75) saturate(0.55) sepia(0.25) contrast(0.92)';

export const Canh22: React.FC = () => {
  const {n, dur} = useCanh();
  const ha = n('Cô Hà cũng được');
  return (
    <Canh
      nen={TIEM} gio="ngay" locNen={LOC_NGAY}
      moc={[[0, 1.0, 960, 580], [n('Ông nói tiệm này'), 1.06, 1150, 560], [n('Tôi hiểu.'), 1.08, 700, 560], [n('Tôi thu dọn'), 1.04, 600, 600], [ha, 1.03, 1100, 600], [n('Người ta bảo'), 1.06, 960, 560], [dur, 1.1, 960, 540]]}
    >
      <NhanVat vai="dv-dai-gia" tt="4-2" x={[[0, 1700], [90, 1180]]} y={Y} cao={660} vao={0} />
      <NhanVat vai="dv-phu-nu-trung-nien" tt="1-1" lat x={1520} y={Y} cao={620} vao={ha} sang={0.95} giat={[n('Cô Hà không dám')]} />
      <NhanVat vai="dv-co-gai-tre" tt="1-1" lat chop x={680} y={Y} cao={680}
        mat={[[n('Tôi hiểu.'), 'nham'], [n('Ông đã biết'), 'lo'], [n('Đây là lúc'), 'dut-khoat'], [n('Tôi mỉm cười'), null]]} />
      <NhanVat vai="dv-ong-cu" tt="1-1" chop x={360} y={Y} cao={620} mat={[[n('Bác nhìn xuống đất'), 'nham']]} />
    </Canh>
  );
};

// Khách phòng hậu viện; hành lang có hai người hầu đứng xa, miệng cười, mắt không rời Đồng
const PHONG = 'kho/nen/nen-phong-ngu-dem.webp';
const HanhLang: React.FC = () => (
  <AbsoluteFill>
    <Img src={staticFile('kho/nen/nen-san-tiec-dem.webp')} style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.75) saturate(0.8)'}} />
    <NhanVat vai="dv-thieu-nu" tt="1-1" x={860} y={820} cao={400} sang={0.85} />
    <NhanVat vai="dv-dan-lang-nu" tt="1-1" x={1080} y={820} cao={400} sang={0.85} />
    <AbsoluteFill style={{background: 'rgba(18,26,58,1)', opacity: 0.22, mixBlendMode: 'multiply'}} />
  </AbsoluteFill>
);

export const Canh23: React.FC = () => {
  const {n, dur} = useCanh();
  return (
    <Canh
      nen={PHONG} mo={[true, false]}
      moc={[[0, 1.0, 960, 560], [dur, 1.05, 700, 600]]}
      canCanh={[{noi: <HanhLang />, tu: n('Nhưng mỗi lần tôi bước ra'), den: dur, s: [1.0, 1.06]}]}
    >
      <Den x={430} y={470} r={260} mau="rgba(255,190,110,0.8)" muc={0.4} seed="den-phong" />
      <NhanVat vai="dv-co-gai-tre" tt="3-1" lat chop x={520} y={930} cao={520} />
    </Canh>
  );
};

// Thầy Thạch đo người bằng chỉ đỏ; Đồng đứng chịu, rồi ngồi xuống giường
export const Canh24: React.FC = () => {
  const frame = useCurrentFrame();
  const {n, dur} = useCanh();
  const vao = n('Ông bước vào, đặt túi'), do_ = n('Ông bước lại, quấn'), di = n('Ông cất chỉ'), ngoi = n('Tôi ngồi xuống giường');
  return (
    <Canh
      nen={PHONG} mo={[false, true]}
      moc={[[0, 1.05, 700, 600], [n('Ông ta cao, gầy'), 1.1, 1400, 480], [vao, 1.03, 1100, 600], [do_, 1.1, 1000, 520], [n('Ông đo cả ngón út'), 1.16, 950, 600], [di, 1.04, 1000, 600], [ngoi, 1.06, 600, 600], [n('Đêm ấy, tôi không ngủ'), 1.12, 560, 560], [dur, 1.16, 560, 540]]}
      toi={[[0, 0], [n('Đêm ấy, tôi không ngủ'), 0], [n('Đêm ấy, tôi không ngủ') + 40, 0.3], [dur, 0.35]]}
    >
      <Den x={430} y={470} r={260} mau="rgba(255,190,110,0.8)" muc={0.4} seed="den-phong" />
      <NhanVat vai="dv-thay-cung" tt="1-2" x={[[0, 1900], [vao, 1350]]} y={Y} cao={700} hien={[0, vao]} vao={0} />
      <NhanVat vai="dv-thay-cung" tt="1-1" x={1350} y={Y} cao={700} hien={[vao, do_]} />
      <NhanVat vai="dv-thay-cung" tt="4-1" x={1120} y={Y} cao={700} hien={[do_, di]} />
      <NhanVat vai="dv-thay-cung" tt="1-2" x={[[di, 1150], [di + 120, 2100]]} y={Y} cao={700} hien={[di, ngoi]} lat />
      <NhanVat vai="dv-co-gai-tre" tt="1-1" lat chop x={780} y={Y} cao={680} hien={[0, ngoi]} giat={[n('Mỗi lần ông kéo chỉ')]}
        mat={[[n('Ông không chờ'), 'lo'], [n('Ông lẩm bẩm'), null], [n('Cong thật'), 'lo']]} />
      {/* sợi chỉ đỏ hằn trên cổ tay */}
      <NhanVat vai="dv-co-gai-tre" tt="3-1" lat chop x={520} y={930} cao={520} hien={[ngoi, dur]} mat={[[n('Đêm ấy, tôi không ngủ'), 'nham'], [n('Tôi tính'), null]]} />
      <div style={{position: 'absolute', left: 1140, top: Y - 700 * 0.6, width: 0, height: 0, opacity: frame >= do_ && frame < di ? 1 : 0}}>
        <div style={{position: 'absolute', left: -330, top: 0, width: 330, height: 3, background: '#c51f1f', boxShadow: '0 0 4px rgba(255,60,60,0.8)', rotate: `${Math.sin(frame / 9) * 2}deg`, transformOrigin: '100% 50%'}} />
      </div>
    </Canh>
  );
};

// Sân sau phủ Tần đêm trăng, lò đốt đồ cúng bằng gạch (kho/dc/bang-10-2)
const SAN = 'kho/nen/nen-ho-sen-dem.webp';
const MAY_NOI: MocMay = [0, 1.12, 950, 640];
const LO = {x: 1420, y: 1030, cao: 300};

// Dấu chân trần ướt hiện dần từ xa lại gần
const DauChan: React.FC<{tu: number}> = ({tu}) => {
  const frame = useCurrentFrame();
  return (
    <>
      {Array.from({length: 8}, (_, k) => {
        const f = tu + k * 14;
        const o = interpolate(frame, [f, f + 6], [0, 0.55], {...clamp, easing: ease});
        const p = k / 7;
        return (
          <div key={k} style={{position: 'absolute', left: 300 + p * 560 + (k % 2) * 40, top: 860 + p * 150, width: 42 + p * 30, height: 78 + p * 44, rotate: '-20deg', opacity: o * 1.6}}>
            <div style={{position: 'absolute', inset: 0, borderRadius: '50% 50% 45% 45%', background: 'radial-gradient(closest-side, rgba(10,16,28,0.95) 55%, rgba(10,16,28,0))'}} />
            <div style={{position: 'absolute', left: '20%', top: '15%', width: '45%', height: '35%', borderRadius: '50%', background: 'rgba(190,210,240,0.55)', filter: 'blur(3px)'}} />
          </div>
        );
      })}
    </>
  );
};

const LoDot: React.FC = () => (
  <>
    <Den x={1450} y={200} r={700} mau="rgba(170,190,255,0.7)" muc={0.3} seed="trang" />
    <Vat src="kho/dc/bang-10-2.webp" x={LO.x} y={LO.y} cao={LO.cao} bong={340} />
    <Lua x={LO.x} y={LO.y - 70} rong={70} muc={0.25} seed="than-lo" />
  </>
);

export const Canh25: React.FC = () => {
  const frame = useCurrentFrame();
  const {n, dur} = useCanh();
  const cui = n('Tôi cúi xuống, bới'), de = n('Và trong lớp tro'), quay = n('Tôi quay phắt lại'), luong = n('Dưới ánh trăng');
  const giay = n('Rồi bác làm một việc'), chi = n('Rồi bác đưa tay vào trong ngực'), nhan = n('Cuộn chỉ ấy nặng');
  const nong = n('Tôi siết cuộn chỉ');
  const doChi = theoMoc(frame, [[nhan, 0], [nhan + 20, 0.35], [nong, 0.35], [nong + 90, 1]]);
  return (
    <Canh
      nen={SAN} locNen="brightness(1.05) saturate(0.8)" mo={[true, false]}
      moc={[[0, 1.0, 960, 560], [n('Lò đốt, nhưng'), 1.08, 1350, 640], [cui, 1.1, 1250, 700], [quay, 1.04, 900, 620], [giay, 1.1, 800, 600], [n('Tôi hiểu.'), 1.06, 850, 600],
        [chi, 1.1, 800, 600], [nong, 1.14, 900, 600], [dur - 20, 1.14, 950, 620], [dur, ...MAY_NOI.slice(1)] as MocMay]}
      canCanh={[{src: 'ld001/cc-de-giay.webp', tu: de, den: n('Tôi nín thở') + 20, s: [1.0, 1.08], tam: '55% 65%'}]}
    >
      <LoDot />
      <Tro so={14} mo={theoMoc(frame, [[cui, 0], [cui + 30, 0.8]])} seed="tro-lo" vung={[1150, 700, 1550, 1030]} mau="rgba(200,190,180,0.8)" />
      <NhanVat vai="dv-co-gai-tre" tt="1-2" lat x={[[0, 300], [n('Lò đốt, nhưng'), 1080]]} y={Y} cao={680} hien={[0, n('Lò đốt, nhưng')]} />
      <NhanVat vai="dv-co-gai-tre" tt="1-1" lat chop x={1080} y={Y} cao={680} hien={[n('Lò đốt, nhưng'), cui]} />
      <NhanVat vai="dv-co-gai-tre" tt="1-3" chop x={1150} y={Y} cao={490} hien={[cui, quay]} mat={[[n('Tôi nín thở'), 'nham'], [n('Tôi bới thêm'), null]]} />
      <NhanVat vai="dv-co-gai-tre" tt="1-1" chop x={1080} y={Y} cao={680} hien={[quay, nhan]} giat={[quay]} mat={[[quay, 'lo'], [n('Bác Lương.'), null], [n('Cô ấy là gì'), 'lo'], [n('Bác nhìn tôi, nước mắt'), null]]} />
      <NhanVat vai="dv-co-gai-tre" tt="2-1" x={1080} y={Y} cao={680} hien={[nhan, dur]} giat={[nong + 60]} />
      {/* cuộn chỉ đỏ trong lòng bàn tay: ấm rồi nóng rực */}
      <Den x={1080} y={Y - 680 * 0.47} r={60 + 200 * doChi} mau="rgba(255,80,40,0.95)" muc={doChi} seed="chi-nong" />
      <NhanVat vai="dv-ong-cu" tt="1-1" chop x={[[luong, 300], [luong + 60, 640]]} y={Y} cao={620} sang={0.8} vao={luong} huongVao={-1} hien={[luong, giay]} mat={[[n('Bác đưa ngón tay lên môi'), null]]} />
      <NhanVat vai="dv-ong-cu" tt="5-1" x={680} y={Y} cao={620} sang={0.8} hien={[giay, n('Tôi hiểu.')]} />
      <NhanVat vai="dv-ong-cu" tt="1-1" chop x={640} y={Y} cao={620} sang={0.8} hien={[n('Tôi hiểu.'), chi]} mat={[[n('Bác nhìn tôi, nước mắt'), 'nham']]} />
      <NhanVat vai="dv-ong-cu" tt="5-1" x={680} y={Y} cao={620} sang={0.8} hien={[chi, nhan]} />
      <NhanVat vai="dv-ong-cu" tt="1-1" chop x={640} y={Y} cao={620} sang={0.8} hien={[nhan, dur]} />
      {/* đôi giày giấy trên tay bác */}
      <Vat src="ld001/giay-giay.webp" x={680 - 150 + 0.85 * 300} y={Y - 620 * 0.53} cao={62} hien={[giay + 10, n('Tôi hiểu.')]} />
    </Canh>
  );
};

// Tiếng chân trần trên sàn ướt: Đồng đứng sững, cuộn chỉ nóng rực, dấu chân ướt hiện dần, hết chương 7
export const Canh26: React.FC = () => {
  const frame = useCurrentFrame();
  const {n, dur} = useCanh();
  const tran = n('Tiếng chân trần');
  return (
    <Canh
      nen={SAN} locNen="brightness(1.05) saturate(0.8)" mo={[false, true]}
      moc={[MAY_NOI, [tran, 1.06, 700, 760], [dur, 1.12, 560, 800]]}
      toi={[[0, 0.05], [30, 0.2], [dur, 0.35]]}
      truoc={<DauChan tu={tran} />}
    >
      <LoDot />
      <NhanVat vai="dv-co-gai-tre" tt="2-3" lat x={1080} y={Y} cao={680} giat={[0, tran]} />
      <Den x={1065} y={Y - 680 * 0.66} r={220 + Math.sin(frame / 5) * 20} mau="rgba(255,80,40,0.95)" muc={1} seed="chi-nong" />
      <NhanVat vai="dv-ong-cu" tt="1-1" chop x={640} y={Y} cao={620} sang={0.8} ra={20} />
    </Canh>
  );
};
