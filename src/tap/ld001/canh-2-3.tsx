// Cảnh 2: tiệm hàng mã ở thành phố, cuộc gọi của cô Hà. Cảnh 3: đầu trấn, xe đen, quản gia, nhãn "Tần Thị".
import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {loadFont} from '@remotion/google-fonts/BeVietnamPro';
import {useCanh} from '../../hoat-hinh/cau';
import {Canh} from '../../hoat-hinh/Canh';
import {NhanVat} from '../../hoat-hinh/NhanVat';
import {Den, Tro, Vat} from '../../hoat-hinh/hieu-ung';
import {theoMoc} from '../../hoat-hinh/dong';

const {fontFamily} = loadFont('normal', {weights: ['800'], subsets: ['vietnamese', 'latin']});

export const Canh2: React.FC = () => {
  const {n, dur} = useCanh();
  const rung = n('Ba ngày trước', 5.2); // "thì điện thoại rung"
  return (
    <Canh
      nen="kho/nen/nen-tiem-hang-ma-dem.webp"
      moc={[[0, 1.0, 960, 600], [n('Đồng à'), 1.06, 760, 560], [n('Tôi nghe tiếng thở'), 1.1, 700, 520], [dur, 1.12, 700, 520]]}
      toi={[[0, 0], [n('Tôi nghe tiếng thở'), 0], [n('Tôi nghe tiếng thở') + 60, 0.25], [dur, 0.35]]}
      rung={[rung]}
    >
      <Den x={1250} y={480} r={520} mau="rgba(255,170,80,0.9)" muc={0.55} seed="tp-den" />
      <NhanVat vai="dv-co-gai-tre" tt="5-3" x={600} y={1060} cao={700} giat={[rung]}
        mat={[]} />
      <Tro so={18} mo={0.5} seed="bui-tp" vung={[900, 200, 1600, 900]} mau="rgba(255,220,170,0.7)" />
    </Canh>
  );
};

// Xe đen nhìn ngang, đầu xe bên trái. Kính chắn gió và nhãn "Tần Thị" vẽ bằng code.
const XE = 'kho/dc/bang-09-3.webp';
const NHAN = {fontFamily, fontWeight: 800, color: '#e2b65a', letterSpacing: 2};

const CanXe: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: '#20232a'}}>
    <Img src={staticFile('kho/nen/nen-pho-tran-ngay.webp')} style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'blur(14px) brightness(0.8)'}} />
    <div style={{position: 'absolute', left: -700, top: 30, height: 1350 / 1}}>
      <Img src={staticFile(XE)} style={{height: 1350, display: 'block'}} />
      {/* nhãn dán góc dưới phải kính trước (ảnh xe nhìn ngang, không thấy kính chắn gió) */}
      <div style={{position: 'absolute', left: 1880, top: 372, padding: '8px 18px', background: '#0d0d0f', border: '2px solid #6b5426', borderRadius: 4, transform: 'skewX(-8deg)'}}>
        <div style={{...NHAN, fontSize: 34}}>TẦN THỊ</div>
      </div>
    </div>
  </AbsoluteFill>
);

export const Canh3: React.FC = () => {
  const frame = useCurrentFrame();
  const {n, e, dur} = useCanh();
  const toi = n('Ở đầu trấn');
  const qg = n('Người đàn ông lái xe');
  const kinh = n('Tôi liếc lên'), het = n('Cả trấn Lạc Hà chỉ có');
  return (
    <Canh
      nen="kho/nen/nen-pho-tran-ngay.webp" gio="ngay"
      moc={[[0, 1.0, 700, 600], [toi, 1.02, 960, 600], [qg, 1.06, 1050, 620], [het, 1.06, 900, 600], [dur, 1.1, 820, 560]]}
      canCanh={[{noi: <CanXe />, tu: kinh, den: het, s: [1.0, 1.06], tam: '62% 40%'}]}
    >
      <Vat src={XE} x={1560} y={1030} cao={470} bong={1300} mo={theoMoc(frame, [[toi - 20, 0], [toi + 10, 1]])} />
      {/* Đồng đi bộ vào (xe ôm thả ở đầu đường), tới đầu trấn thì đứng */}
      <NhanVat vai="dv-co-gai-tre" tt="1-2" lat x={[[0, 160], [toi, 470]]} y={1035} cao={640} vao={0} huongVao={-1} hien={[0, toi]} />
      <NhanVat vai="dv-co-gai-tre" tt="1-1" lat chop x={470} y={1035} cao={640} hien={[toi, dur]}
        mat={[[n('Tôi chỉ nói'), 'dut-khoat'], [e('Tôi chỉ nói', 1), null]]} />
      <NhanVat vai="dv-quan-gia" tt="3-1" x={[[qg, 1080], [qg + 45, 930]]} y={1035} cao={650} vao={qg} huongVao={1}
        giat={[n('Người đàn ông gật đầu')]} />
    </Canh>
  );
};
