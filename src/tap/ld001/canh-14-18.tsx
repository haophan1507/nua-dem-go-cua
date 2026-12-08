// Cảnh 14–18 (chương 5): sân sau tiệm cũ, bộ khung cô dâu; tờ canh thiếp; cô Hà quỳ kể chuyện Kiều Hạnh;
// bờ sông sương, bác Lương có chìa khóa; bác Lương viết lên cát.
import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {useCanh} from '../../hoat-hinh/cau';
import {Canh} from '../../hoat-hinh/Canh';
import {NhanVat} from '../../hoat-hinh/NhanVat';
import {GiayViet, chuTay} from '../../hoat-hinh/GiayViet';
import {Den, Tro, Vat} from '../../hoat-hinh/hieu-ung';
import {theoMoc} from '../../hoat-hinh/dong';

const Y = 1040;
const TIEM = 'kho/nen/nen-tiem-chay-dem.webp';
const LOC_NGAY = 'brightness(1.75) saturate(0.55) sepia(0.25) contrast(0.92)';
const KHUNG = 'kho/dc/bang-09-1.webp'; // bộ khung tre người (tạm cho dc-khung-co-dau)

export const Canh14: React.FC = () => {
  const frame = useCurrentFrame();
  const {n, dur} = useCanh();
  const quet = n('Bác Lương quét sân'), rach = n('Tôi lấy con dao rọc giấy'), khung = n('Đó là một bộ khung');
  return (
    <Canh
      nen={TIEM} gio="ngay" locNen={LOC_NGAY} mo={[true, false]}
      moc={[[0, 1.0, 960, 560], [khung, 1.08, 1150, 560], [n('Tôi đứng nhìn nó'), 1.04, 950, 600], [quet, 1.03, 700, 620], [rach, 1.1, 1100, 560], [dur, 1.16, 1130, 520]]}
    >
      <Vat src={KHUNG} x={1180} y={Y} cao={690} bong={240} mo={theoMoc(frame, [[0, 0], [20, 1]])} />
      <NhanVat vai="dv-quan-gia" tt="3-2" chop x={1560} y={Y} cao={640} ra={n('Tôi đứng nhìn nó')} />
      <NhanVat vai="dv-co-gai-tre" tt="1-1" lat chop x={680} y={Y} cao={680} hien={[0, rach]}
        mat={[[n('Dáng nó, nếu nhìn từ phía sau'), 'lo'], [quet, null], [n('Và theo luật nhà nghề'), 'dut-khoat'], [n('Cha tôi dạy'), null]]} />
      <NhanVat vai="dv-co-gai-tre" tt="1-2" lat x={[[rach, 680], [rach + 50, 960]]} y={Y} cao={680} hien={[rach, rach + 50]} />
      <NhanVat vai="dv-co-gai-tre" tt="1-1" lat chop x={960} y={Y} cao={680} hien={[rach + 50, dur]} mat={[[n('Tôi khựng lại'), 'lo']]} />
      <NhanVat vai="dv-ong-cu" tt="4-2" x={[[quet, 380], [quet + 300, 300], [quet + 600, 400], [quet + 900, 320]]} y={Y} cao={600} vao={quet} huongVao={-1} />
      <Tro so={22} mo={0.6} seed="bui-san" vung={[300, 300, 1600, 1000]} mau="rgba(255,250,230,0.8)" />
    </Canh>
  );
};

// Tờ canh thiếp: giấy đỏ viền vàng, chữ đen nét tròn mềm; dấu Tần Thị ở mặt ngoài
const GIAY_DO = 'linear-gradient(165deg, #b3261e, #8e1a14)';
export const Canh15: React.FC = () => {
  const {n, dur} = useCanh();
  return (
    <Canh nen={TIEM} gio="ngay" locNen={LOC_NGAY} mo={[false, true]}
      canCanh={[{noi: <GiayViet nen={TIEM} locNen={LOC_NGAY} tieuDe="Canh thiếp" rong={1050} cao={960} xoay={-1}
        giay={GIAY_DO} dau={{neo: 'Mặt ngoài in con dấu', chu: 'TẦN THỊ'}}
        dong={[
          {neo: 'Mạc Đồng', chu: 'Mạc Đồng', mau: '#120c0a', co: 64},
          {neo: 'Nữ', chu: 'Nữ', mau: '#120c0a'},
          {neo: 'Sinh giờ Tý', chu: 'Sinh giờ Tý, đêm mồng một tháng mười, năm Nhâm Ngọ', mau: '#120c0a', co: 50, nhanNeo: 'Đêm hàn y'},
          {neo: 'Và dòng ký tên', chu: 'Người viết: Mạc Hà', mau: '#120c0a', co: 46, cachTren: 70, run: true},
        ]} />, tu: 0, den: dur, s: [1.0, 1.07]}]}
    />
  );
};

// Sân nhà cô Hà: cô ngồi trước thềm với bát thuốc nguội, rồi quỳ xuống giữa sân
const SAN = 'kho/nen/nen-san-nha-que-ngay.webp';
export const Canh16: React.FC = () => {
  const {n, dur} = useCanh();
  const quy = n('Cô quỳ xuống'), dung = n('Cô Hà đang ngồi');
  return (
    <Canh
      nen={SAN} gio="chieu" locNen="brightness(0.95) saturate(0.75)"
      moc={[[0, 1.0, 960, 560], [dung, 1.04, 1200, 600], [quy, 1.04, 1000, 620], [n('Cô nợ, cô nói'), 1.1, 1250, 640], [n('Tôi lặng đi'), 1.06, 800, 580],
        [n('Cô gục đầu'), 1.14, 1250, 700], [n('Tôi đứng đó, giữa sân'), 1.06, 950, 580], [dur, 1.1, 820, 560]]}
      toi={[[0, 0], [dur - 40, 0], [dur, 0.3]]}
    >
      <NhanVat vai="dv-co-gai-tre" tt="1-2" lat x={[[0, 120], [dung, 640]]} y={Y} cao={680} hien={[0, dung]} vao={0} huongVao={-1} />
      <NhanVat vai="dv-co-gai-tre" tt="1-1" lat chop x={640} y={Y} cao={680} hien={[dung, dur]}
        mat={[[n('Cô, tôi nói'), 'dut-khoat'], [n('Kiều Hạnh'), 'lo'], [n('Tôi chờ cô nói tiếp'), null], [n('Tôi đứng đó, giữa sân'), 'nham'], [n('Tôi đứng đó, giữa sân', 4), null]]} />
      <NhanVat vai="dv-phu-nu-trung-nien" tt="4-1" lat chop x={1280} y={Y} cao={560} hien={[0, quy]} giat={[n('Cô đặt bát xuống đất')]} />
      <NhanVat vai="dv-phu-nu-trung-nien" tt="2-3" lat x={1250} y={Y} cao={520} hien={[quy, dur]}
        mat={[[n('Cô ngẩng lên'), 'khoc']]} giat={[n('Cô gục đầu')]} />
    </Canh>
  );
};

// Bờ sông rạng sáng, sương mù trắng đục: bác Lương đi lẩn từ phải sang, tay cầm chùm chìa; Đồng nấp bên gốc cây
const Suong: React.FC<{muc?: number}> = ({muc = 1}) => {
  const frame = useCurrentFrame();
  return (
    <>
      {[0, 1, 2].map((k) => (
        <AbsoluteFill key={k} style={{opacity: muc * (0.35 - k * 0.08), translate: `${((frame * (0.4 + k * 0.25)) % 1920) - 960 * k}px 0`,
          background: `radial-gradient(ellipse 900px 220px at ${30 + k * 25}% ${62 + k * 10}%, rgba(225,232,240,0.9), rgba(225,232,240,0))`}} />
      ))}
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(210,220,232,0.35), rgba(210,220,232,0.15) 60%, rgba(210,220,232,0.3))', opacity: muc}} />
    </>
  );
};
export const Canh17: React.FC = () => {
  const frame = useCurrentFrame();
  const {n, dur} = useCanh();
  const luong = n('Từ phía xa'), nup = n('Tôi núp sau'), ngang = n('Bác đi ngang chỗ tôi');
  const xL = theoMoc(frame, [[luong, 1750], [nup, 1450], [ngang + 120, 650], [n('Chùm chìa khóa.'), 650], [n('Hóa ra từ đầu'), -200]]);
  return (
    <Canh
      nen="kho/nen/nen-ben-song-dem.webp" locNen="brightness(1.25) saturate(0.55)"
      moc={[[0, 1.0, 960, 560], [luong, 1.06, 1400, 600], [ngang, 1.04, 900, 600], [n('Chùm chìa khóa.'), 1.14, 700, 640], [n('Một cơn lạnh'), 1.08, 400, 600], [dur, 1.1, 400, 580]]}
      truoc={<Suong />}
    >
      <NhanVat vai="dv-ong-cu" tt="1-2" lat x={xL} y={1060} cao={560} sang={0.85} />
      <Vat src="kho/dc/bang-11-3.webp" x={xL - 70} y={1060 - 230} cao={70} xoay={Math.sin(frame / 4) * 8} hien={[luong, n('Hóa ra từ đầu')]} />
      <NhanVat vai="dv-co-gai-tre" tt="1-2" lat x={[[0, 200], [nup - 20, 330]]} y={1060} cao={660} hien={[0, nup]} />
      <NhanVat vai="dv-co-gai-tre" tt="2-3" x={330} y={1060} cao={640} hien={[nup, dur]} sang={0.8} giat={[n('Một cơn lạnh')]} />
    </Canh>
  );
};

// Chữ bác Lương viết lên cát (đè lên cận cảnh cc-chu-tren-cat)
const ChuCat: React.FC<{tu: number}> = ({tu}) => {
  const frame = useCurrentFrame();
  const chu = 'Cha con tự đốt';
  return (
    <AbsoluteFill>
      <Img src={staticFile('ld001/cc-chu-tren-cat.webp')} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
      <div style={{position: 'absolute', left: 300, top: 640, transform: 'perspective(900px) rotateX(48deg) rotate(-6deg)', fontFamily: chuTay, fontWeight: 700, fontSize: 120, color: 'rgba(70,48,28,0.8)',
        textShadow: '0 2px 0 rgba(255,235,200,0.5)', whiteSpace: 'pre'}}>
        {[...chu].map((c, k) => <span key={k} style={{opacity: theoMoc(frame, [[tu + k * 7, 0], [tu + k * 7 + 6, 1]])}}>{c}</span>)}
      </div>
    </AbsoluteFill>
  );
};

// Bậc cửa tiệm cũ: Đồng ngồi chờ, bác Lương về, ngồi xổm viết lên cát, rồi đưa chìa khóa
export const Canh18: React.FC = () => {
  const {n, dur} = useCanh();
  const ve = n('Một lúc sau, bác Lương về'), viet = n('Bác chỉ cúi xuống'), doc = n('Tôi đọc');
  const dung = n('Bác đứng dậy');
  return (
    <Canh
      nen={TIEM} gio="ngay" locNen="brightness(1.4) saturate(0.5) sepia(0.2)"
      moc={[[0, 1.0, 960, 600], [ve, 1.04, 1000, 620], [viet, 1.1, 900, 680], [dung, 1.04, 900, 600], [n('Ông canh kho giùm'), 1.1, 1000, 560], [dur, 1.12, 1000, 560]]}
      canCanh={[{noi: <ChuCat tu={doc + 10} />, tu: doc, den: n('Bác Lương không giải thích'), s: [1.0, 1.06]}]}
    >
      <NhanVat vai="dv-co-gai-tre" tt="6-4" lat chop x={700} y={Y} cao={520} mat={[[doc + 40, 'nham'], [dung, null]]} />
      <NhanVat vai="dv-ong-cu" tt="1-2" lat x={[[ve, 1750], [ve + 90, 1180]]} y={Y} cao={600} hien={[ve, ve + 90]} />
      <NhanVat vai="dv-ong-cu" tt="1-1" lat chop x={1180} y={Y} cao={600} hien={[ve + 90, viet]} />
      <NhanVat vai="dv-ong-cu" tt="4-4" x={1150} y={Y} cao={470} hien={[viet, dung]} />
      <NhanVat vai="dv-ong-cu" tt="5-1" lat x={1100} y={Y} cao={600} hien={[dung, dur]} giat={[n('Tôi hiểu: ba hồi')]} />
      <Den x={960} y={700} r={500} mau="rgba(255,240,215,0.7)" muc={0.25} seed="sang-som" />
    </Canh>
  );
};
