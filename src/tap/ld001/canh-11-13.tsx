// Cảnh 11–13 (chương 4): rời phủ Tần lúc sáng sớm; nhà cô Hà (bác Lương hiện sau lưng, thầy Thạch đi ngang ngõ); hộp biên lai.
import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {useCanh} from '../../hoat-hinh/cau';
import {Canh, type MocMay} from '../../hoat-hinh/Canh';
import {NhanVat} from '../../hoat-hinh/NhanVat';
import {GiayViet} from '../../hoat-hinh/GiayViet';
import {Den} from '../../hoat-hinh/hieu-ung';

const Y = 1020;

export const Canh11: React.FC = () => {
  const {n, dur} = useCanh();
  return (
    <Canh
      nen="kho/nen/nen-pho-tran-dem.webp" locNen="brightness(1.3) saturate(0.6) hue-rotate(-8deg)"
      moc={[[0, 1.0, 600, 600], [n('Tôi gật đầu'), 1.03, 900, 600], [dur, 1.07, 1300, 580]]}
      toi={[[0, 0], [dur - 40, 0], [dur, 0.3]]}
    >
      <NhanVat vai="dv-co-gai-tre" tt="1-2" lat x={[[0, 160], [n('Tôi gật đầu'), 160], [dur, 1500]]} y={Y + 10} cao={620} vao={n('Tôi gật đầu')} huongVao={-1} />
    </Canh>
  );
};

// Nhà cô Hà: gian bếp có bàn, cô ngồi cầm bát thuốc bên phải; Đồng bước vào từ trái
const NEN_NHA = 'kho/nen/nen-bep-dem.webp';
const LOC_NHA = 'brightness(1.15) saturate(0.85)';
const HA = {x: 1330, cao: 560};
const MAY_NOI: MocMay = [0, 1.04, 1000, 620];

// Cảnh ngoài ngõ: thầy Thạch đi ngang, túi vải lúc lắc
const NgoNgoai: React.FC<{tu: number; den: number}> = ({tu, den}) => (
  <AbsoluteFill>
    <Img src={staticFile('kho/nen/nen-nha-ong-dem.webp')} style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.75) saturate(0.7)'}} />
    <NhanVat vai="dv-thay-cung" tt="1-2" x={[[tu, 1500], [den, 520]]} y={1040} cao={640} />
    <AbsoluteFill style={{background: 'rgba(18,26,58,1)', opacity: 0.25, mixBlendMode: 'multiply'}} />
  </AbsoluteFill>
);

export const Canh12: React.FC = () => {
  const frame = useCurrentFrame();
  const {n, dur} = useCanh();
  const vao = n('Cửa mở sẵn'), luong = n('Một bàn tay già'), quay = n('Tôi giật mình, quay lại');
  const ngo = n('Tôi liếc ra ngoài'), het = n('Đó là thầy Thạch'), buoc = n('Tôi bước lại bàn');
  return (
    <Canh
      nen={NEN_NHA} locNen={LOC_NHA} mo={[true, false]}
      moc={[[0, 1.0, 960, 560], [n('Cô ngồi bên bàn'), 1.06, 1250, 600], [n('Con muốn hỏi'), 1.03, 1000, 600], [n('Cô kể.'), 1.08, 1250, 580],
        [luong, 1.04, 700, 600], [n('Bác nhắm mắt'), 1.12, 500, 520], [het, 1.04, 1000, 600], [dur - 20, 1.04, 1000, 620], [dur, ...MAY_NOI.slice(1)] as MocMay]}
      canCanh={[{noi: <NgoNgoai tu={ngo} den={het} />, tu: ngo, den: het, s: [1.0, 1.04]}]}
    >
      <Den x={1050} y={880} r={380} mau="rgba(255,150,60,0.85)" muc={0.4} seed="bep-lua" />
      <NhanVat vai="dv-phu-nu-trung-nien" tt="4-1" lat chop x={HA.x} y={Y} cao={HA.cao}
        giat={[n('Cô đặt bát thuốc'), n('Cô Hà cố vươn')]}
        mat={[[n('Cô Hà nhìn tôi.'), null], [n('Cô nói đến đó thì ngừng'), 'nham'], [n('Sau đó thì sao'), null], [n('Cô cúi đầu'), 'nham']]} />
      <NhanVat vai="dv-co-gai-tre" tt="1-2" lat x={[[vao, 120], [vao + 90, 640]]} y={Y} cao={680} vao={vao} huongVao={-1} hien={[vao, vao + 90]} />
      <NhanVat vai="dv-co-gai-tre" tt="1-1" lat chop x={640} y={Y} cao={680} hien={[vao + 90, quay]}
        mat={[[n('Con muốn hỏi'), 'dut-khoat'], [n('Cô Hà, tôi nói'), null], [n('Mỗi dịp hàn y'), 'lo']]} />
      <NhanVat vai="dv-co-gai-tre" tt="1-1" chop x={640} y={Y} cao={680} hien={[quay, buoc]} giat={[quay]} mat={[[quay, 'lo'], [n('Tôi gỡ tay bác'), 'dut-khoat'], [n('Bác buông tay'), null]]} />
      <NhanVat vai="dv-co-gai-tre" tt="1-2" lat x={[[buoc, 640], [buoc + 60, 980]]} y={Y} cao={680} hien={[buoc, buoc + 60]} />
      <NhanVat vai="dv-co-gai-tre" tt="1-1" lat chop x={980} y={Y} cao={680} hien={[buoc + 60, dur]} />
      <NhanVat vai="dv-ong-cu" tt="1-1" chop x={420} y={Y} cao={640} vao={luong} huongVao={-1} hien={[luong, dur]}
        mat={[[n('Bác nhắm mắt'), 'nham'], [n('Bác buông tay'), null]]} />
    </Canh>
  );
};

// Hộp biên lai: cận cảnh tờ biên lai, rồi trở lại gian bếp, cô Hà ngồi bất động; đầu chương 5 cô xin một đêm, Đồng bỏ đi
export const Canh13: React.FC = () => {
  const {n, dur} = useCanh();
  const ngoi = n('Cô Hà ngồi bất động');
  return (
    <Canh
      nen={NEN_NHA} locNen={LOC_NHA} mo={[false, true]}
      moc={[MAY_NOI, [ngoi, 1.04, 1000, 620], [n('Tôi nghe tiếng thở'), 1.14, 1250, 560], [n('Cô Hà không trả lời'), 1.08, 1150, 580], [dur, 1.04, 900, 600]]}
      canCanh={[{noi: <GiayViet nen={NEN_NHA} locNen={LOC_NHA} tieuDe="Biên lai" rong={1150} cao={920} xoay={1.5}
        giay="linear-gradient(170deg, #e8d8b0, #d2bd8c)"
        dau={{neo: 'Tôi nhón lấy', chu: 'TẦN THỊ'}}
        dong={[
          {neo: 'Số tiền', chu: 'Số tiền: hai mươi triệu đồng'},
          {neo: 'Người nhận', chu: 'Người nhận: Mạc Hà'},
          {neo: 'Chữ ký bên dưới', chu: 'Ký nhận: Hà', run: true, co: 46},
          {neo: 'Tôi nhìn ngày ký', chu: 'Ngày mồng một tháng chín', nhanNeo: 'Biên lai này ký trước', cachTren: 40},
        ]} />, tu: 0, den: ngoi, s: [1.0, 1.06]}]}
    >
      <Den x={1050} y={880} r={380} mau="rgba(255,150,60,0.85)" muc={0.4} seed="bep-lua" />
      <NhanVat vai="dv-phu-nu-trung-nien" tt="4-1" lat chop x={HA.x} y={Y} cao={HA.cao} mat={[[n('Tôi nghe tiếng thở'), 'nham']]} giat={[n('Cô nói, giọng khô khốc')]} />
      <NhanVat vai="dv-co-gai-tre" tt="1-1" lat chop x={980} y={Y} cao={680} hien={[0, n('Tôi để cô ở đó', 2)]} mat={[[n('Cô, tôi nói'), 'lo'], [n('Cô Hà không trả lời'), 'nham'], [n('Tôi để cô ở đó'), null]]} />
      <NhanVat vai="dv-co-gai-tre" tt="1-2" x={[[n('Tôi để cô ở đó', 2), 980], [dur, 120]]} y={Y} cao={680} hien={[n('Tôi để cô ở đó', 2), dur]} ra={dur - 20} huongVao={-1} />
      <NhanVat vai="dv-ong-cu" tt="1-1" chop x={420} y={Y} cao={640} />
    </Canh>
  );
};
