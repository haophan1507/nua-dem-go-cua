// Cảnh 1: trong kho, kiệu rung, tiếng ho (chương 1, từ câu đầu tới "Muốn hiểu vì sao..."). Một khung liền, kiệu chìm trong tối từ đầu.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {useCanh} from '../../hoat-hinh/cau';
import {Canh} from '../../hoat-hinh/Canh';
import {NhanVat} from '../../hoat-hinh/NhanVat';
import {Den, HoiTho, Tro, Vat, rungVat} from '../../hoat-hinh/hieu-ung';
import {theoMoc} from '../../hoat-hinh/dong';

const DONG = {vai: 'dv-co-gai-tre', tt: '1-1', y: 1010, cao: 710, lat: true, chop: true};

export const Canh1: React.FC = () => {
  const frame = useCurrentFrame();
  const {n, e, dur} = useCanh();
  const sap = n('Đêm thứ ba', 0.4); // cửa kho sập
  const lo = n('Giữa kho là');
  const tay = n('Tôi áp tay'), cach = n('Cạch');
  const ho1 = n('Khụ'), ho2 = n('Khụ#2');
  const man = n('Rồi tấm màn kiệu'), muiThuoc = n('Không phải thứ thuốc lào');
  const buoc = n('Tôi bước thêm');
  const lanh = n('Nhiệt độ trong kho');
  // kiệu: lộ ra khi lời kể nhắc tới; rung khi "tự rung", khi ho; nghiêng trái ở "Cạch"
  const hien = theoMoc(frame, [[lo - 6, 0], [lo + 40, 1]]);
  const nghieng = theoMoc(frame, [[cach, 0], [cach + 8, -2.2], [n('Mấy sợi tua'), -2.2], [n('Mấy sợi tua') + 30, 0]]);
  const xoay = nghieng + rungVat(frame, n('Nó tự rung'), 60) + rungVat(frame, ho1, 20, 0.5) + rungVat(frame, ho2, 24, 0.6);
  const xDong = theoMoc(frame, [[buoc, 560], [buoc + 40, 640]]);
  return (
    <Canh
      nen="kho/nen/nen-kho-dem.webp"
      rung={[sap]}
      toi={[[0, 0.15], [sap, 0.15], [sap + 3, 0.35], [lo - 6, 0.35], [lo + 30, 0.1], [n('Muốn hiểu vì sao'), 0.1], [dur, 0.5]]}
      moc={[
        [0, 1, 960, 600], [lo, 1.03, 1000, 600], [tay, 1.06, 1050, 600],
        [cach, 1.04, 1000, 600], [n('Trong kho chỉ còn'), 1.04, 1000, 600], [n('Mùi giấy ẩm'), 1.08, 860, 700],
        [buoc, 1.06, 900, 600], [n('Nhà tôi làm hàng mã'), 1.06, 760, 520], [n('Mãi đến lúc này'), 1.14, 700, 480], [dur, 1.05, 900, 540],
      ]}
      canCanh={[
        {src: 'ld001/cc-tay-man-kieu.webp', tu: tay, den: cach, s: [1.0, 1.08], tam: '40% 55%'},
        {src: 'ld001/cc-dong-chu.webp', tu: man, den: muiThuoc, s: [1.04, 1.1]},
      ]}
      truoc={<>
        <Tro so={30} mo={theoMoc(frame, [[n('Và dưới hai mùi'), 0], [n('Và dưới hai mùi') + 60, 0.8]])} seed="tro-kho" />
        <HoiTho x={xDong + 40} y={445} tu={lanh} />
      </>}
    >
      <Den x={960} y={240} r={650 + 80 * hien} mau="rgba(255,165,65,0.85)" muc={0.5 + 0.1 * hien} seed="kho-tren" />
      <Den x={920} y={960} r={260} mau="rgba(255,170,70,0.9)" muc={theoMoc(frame, [[n('Trong kho chỉ còn'), 0.3], [n('Trong kho chỉ còn') + 30, 0.6]])} seed="kho-den" />
      <div style={{opacity: hien}}><Den x={1270} y={760} r={550} mau="rgba(230,40,30,0.55)" muc={0.35} seed="kho-do" /></div>
      <Vat src="ld001/kieu-hoa.webp" x={1270} y={1010} cao={640} xoay={xoay} bong={820} loc={`brightness(${0.22 + 0.63 * hien}) saturate(${0.4 + 0.5 * hien})`} />
      <Vat src="kho/dc/bang-01-1.webp" x={930} y={1000} cao={120} bong={120} />
      <NhanVat {...DONG} x={[[0, 560], [buoc, 560], [buoc + 40, 640]]}
        giat={[sap, cach]}
        mat={[
          [n('Bên trong có người ho'), 'lo'], [n('Tiếng ho ấy tôi nhớ', 1), 'nham'], [e('Tiếng ho ấy tôi nhớ'), null],
          [cach - 2, 'lo'], [n('Tôi đứng im'), null], [ho1, 'lo'], [n('Tôi ngửi thấy mùi'), null],
          [n('Đốt hàng mã phải'), 'nham'], [n('Hồi nhỏ tôi tưởng'), null], [n('Mãi đến lúc này', 1.5), 'dut-khoat'],
        ]}
      />
    </Canh>
  );
};
