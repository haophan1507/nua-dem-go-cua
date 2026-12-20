// Chương 6 ld002 (Đáy hồ), 2026-12-14: cảnh 23–27 theo bang-canh.md 6.1–6.7 (6.5 và 6.6 gộp vào cảnh 26, 6.7 là cảnh 27).
import React from 'react';
import {NguoiPhang} from '../../../hoat-hinh/phang/NguoiPhang';
import {CanhNhip, type DanCanh, type Nhip} from '../../../hoat-hinh/phang/nhip';
import {canMat, canVat, dungNoi} from '../../../hoat-hinh/phang/khuon';
import {DayChan, KeGuong, ManhGuong, MatGuong, NhaGuong, chuTroi, nhangGoc, ngat} from './do-ld002-b';
import {chu, TRANG, XANH, Y} from './chung';

const NHA = 'nha', BACH = 'bach', CO = 'co';
const W = 1920, H = 1080;

// Ngụp đầu trong chum nước sau bếp (cận nghiêng): mặt nước, tóc xõa, bọt nhỏ
const UpChum: React.FC<{len?: boolean}> = ({len}) => (
  <svg width={W} height={H} style={{position: 'absolute'}}>
    <rect width={W} height={H} fill="#2d2a26" />
    <path d="M 420 380 Q 960 300 1500 380 L 1440 1080 L 480 1080 Z" fill="#4a3a30" stroke="#1b1414" strokeWidth={10} />
    <ellipse cx={960} cy={390} rx={540} ry={90} fill="#2a4a52" stroke="#1b1414" strokeWidth={10} />
    {len ? (
      <g transform="translate(960 250)">
        <ellipse cx={0} cy={0} rx={150} ry={150} fill="#f2c9a5" stroke="#1b1414" strokeWidth={8} />
        <path d="M -150 -10 Q -150 -170 0 -170 Q 150 -170 150 -10 Q 110 -100 0 -110 Q -110 -100 -150 -10 Z" fill="#1f1a1f" />
        <path d="M -150 -10 L -170 220 M 150 -10 L 170 220" stroke="#1f1a1f" strokeWidth={30} />
        <circle cx={-50} cy={10} r={14} fill="#1b1414" /><circle cx={50} cy={10} r={14} fill="#1b1414" />
        <ellipse cx={0} cy={80} rx={26} ry={20} fill="#a0403a" />
        {[-120, -40, 60, 130].map((x, k) => <path key={k} d={`M ${x} 120 q 6 40 0 70`} stroke="#9fd4de" strokeWidth={6} fill="none" opacity={0.8} />)}
      </g>
    ) : (
      <g>
        <path d="M 640 160 Q 960 60 1280 160 L 1160 390 L 760 390 Z" fill="#7ea38f" stroke="#1b1414" strokeWidth={8} />
        <path d="M 800 390 Q 960 230 1120 390 Z" fill="#1f1a1f" stroke="#1b1414" strokeWidth={8} />
        {[880, 960, 1040].map((x, k) => <circle key={k} cx={x} cy={360 - k * 6} r={10} fill="none" stroke="#bfe6ee" strokeWidth={4} />)}
      </g>
    )}
  </svg>
);
// Chìm trong nước đen, theo sợi dây đỏ
const NuocDen: React.FC<{tho?: boolean}> = ({tho}) => (
  <>
    <svg width={W} height={H} style={{position: 'absolute'}}>
      <rect width={W} height={H} fill={tho ? '#0f2f38' : '#05090b'} />
      <path d="M 1010 0 Q 1040 300 990 560" stroke="#c2382f" strokeWidth={10} fill="none" />
      {tho ? <ellipse cx={960} cy={1080} rx={700} ry={260} fill="#5fb2c0" opacity={0.25} /> : null}
    </svg>
    <NguoiPhang x={960} y={980} s={1.3} vai="ld002-nha" seed="nha-chim" tu="treo" quay={0} nhin={0} bieu={[[0, tho ? 'thuong' : 'so']]} />
  </>
);
// Đám đông hàng trăm người mặt trơn, xếp lớp xa gần
const DamDong: React.FC = () => {
  const vai = ['ld002-nguoi-ho', 'ld002-co-toc-tet', 'ld002-que-be', 'ld002-nguoi-ho'];
  const hang = [{y: 760, s: 0.55, n: 14}, {y: 860, s: 0.72, n: 10}, {y: 990, s: 0.95, n: 7}];
  return (
    <>
      {hang.map((h, t) => Array.from({length: h.n}, (_, k) => (
        <NguoiPhang key={`${t}-${k}`} x={(k + 0.5 + (t % 2) * 0.3) * (W / h.n)} y={h.y} s={h.s} vai={vai[(k + t) % vai.length]} seed={`dd-${t}-${k}`} tron={1} quay={0} nhin={0} />
      )))}
    </>
  );
};

// ======================================================================== cảnh 23: tập nín thở trong chum nước
const DAN23: DanCanh = {
  nen: 'bep', gio: 'chieu', y: Y, s: 1.2,
  nguoi: {nha: {vai: 'ld002-nha', x: 760, h: 1}},
  vat: {chum: {do: 'luNuocCoGao', x: 1100, y: Y, cao: 320}},
};

// @@canh 23
export const NHIP23: Nhip[] = [
  canMat({neo: 'Bà Bạch không nói thêm gì', ten: 'muốn biết nó là gì thì xuống đáy hồ; đêm nay trăng mười bốn', ai: NHA, phong: [2.0, 2.1],
    nguoi: {nha: {bieu: 'dutKhoat', nhin: 0.4}}, them: [chu('TRĂNG MƯỜI BỐN', 4.2, 6.6, 960, 190, 60, -2)], chuyen: {vao: 'den', dai: 0.5}}),
  dungNoi({neo: 'Thế là suốt buổi chiều', ten: 'suốt chiều tập nín thở bên chum nước sau bếp', tam: [NHA, 'chum'], phong: [1.1, 1.16],
    nguoi: {nha: {nhin: 1, nhinY: 0.6, di: {x: 900, tu: 0.3}, bieu: 'dutKhoat'}}}),
  canVat({neo: 'Trong chum nước sau bếp', ten: 'úp mặt xuống, đếm nhịp tim: 100, 150, 200', nen: 'bep', phong: [1.0, 1.08],
    vat: [{loai: 'node', node: <UpChum />}],
    them: [chu('100', 2.4, 3.6, 1500, 260, 90, 2), chu('150', 3.8, 4.6, 1500, 400, 90, -2), chu('200', 4.6, 5.6, 1500, 540, 100, 3)]}),
  canVat({neo: 'Phổi tôi bỏng rát', ten: 'phổi bỏng, tai ù, vẫn đếm', nen: 'bep', phong: [1.04, 1.1], cang: true,
    vat: [{loai: 'node', node: <UpChum />}], them: [ngat(0, 2.6)]}),
  canVat({neo: 'Mỗi lần ngẩng đầu khỏi nước', ten: 'ngẩng lên nhìn mảnh gương: mặt còn nguyên', nen: 'bep', phong: [1.0, 1.06],
    vat: [{loai: 'node', node: <UpChum len />}]}),
  canVat({neo: 'Mặt tôi còn nguyên', ten: 'mặt còn nguyên, phải giữ thật chặt', nen: 'bep', phong: [1.0, 1.04],
    vat: [{loai: 'node', node: <ManhGuong mat={<MatGuong vai="ld002-nha" cx={965} cy={785} r={190} s={1.8} dy={360} seed="nha-chum" />} />}], chuyen: {ra: 'den', dai: 0.6}}),
];
export const Canh23: React.FC = () => <CanhNhip dan={DAN23} nhip={NHIP23} />;

// ======================================================================== cảnh 24: giữa hồ, nén nhang, dây đỏ, dặn dò
const DAN24: DanCanh = {
  nen: 'tren-do', gio: 'dem', y: Y, s: 1.2,
  nguoi: {
    nha: {vai: 'ld002-nha', x: 680, h: 1},
    bach: {vai: 'ld002-ba-bach', x: 1180, h: -1, cam: {P: 'maiCheo'}},
  },
};

// @@canh 24
export const NHIP24: Nhip[] = [
  dungNoi({neo: 'Bà Bạch chèo đò ra giữa hồ', ten: 'chèo ra giữa hồ, trăng gần tròn treo thấp', tam: [960, 560], phong: [1.0, 1.06],
    nguoi: {bach: {nhin: 1, tayP: [[0, 40], [1.2, 80], [2.4, 40], [3.6, 80]]}, nha: {nhin: 1}}, them: [TRANG], chuyen: {vao: 'den', dai: 0.6}}),
  dungNoi({neo: 'Không có tiếng ếch', ten: 'không tiếng ếch, không tiếng gió; cả hồ nín thở', tam: [960, 600], phong: [1.06, 1.12],
    nguoi: {bach: {nhin: -1}, nha: {nhin: 1, bieu: 'lo'}}, them: [TRANG, chu('...', 0.2, 3.4, 960, 220, 90, 0)]}),
  dungNoi({neo: 'Bà chưa buộc dây ngay', ten: 'cắm nén nhang vào mạn đò, đốm đỏ giữa hồ', tam: [BACH], phong: [1.25, 1.3],
    doi: {bach: {cam: {P: null}}}, nguoi: {bach: {nhin: 1, nhinY: 0.8, tayP: [[0, 20], [1.6, 90], [3.4, 40]]}}, them: [TRANG, nhangGoc([1, 1])]}),
  dungNoi({neo: 'Con nghe cho kỹ, bà nói', ten: 'hồ này có cái tật: đuối hơi mà còn muốn sống thì thở được', tam: [NHA, BACH], phong: [1.15, 1.2],
    nguoi: {bach: {nhin: -1, noi: ['Con nghe cho kỹ', 'Người thường xuống tới đáy', 'Nhưng hồ này có một cái tật', 'Ai rơi xuống']}, nha: {nhin: 1}}, them: [TRANG, nhangGoc([1, 0.92])]}),
  dungNoi({neo: 'Vậy là hồ cứu người, bà', ten: 'hồ cứu người? hồ dụ người; nán lâu thì hồ đòi mặt', tam: [NHA, BACH], phong: [1.2, 1.26],
    nguoi: {nha: {nhin: 1, bieu: 'nghiNgo', noi: ['Vậy là hồ cứu người, bà']}, bach: {nhin: -1, bieu: 'buon', noi: ['Hồ dụ người', 'Thở được thì người ta mừng', 'Nán lâu rồi thì hồ đòi', 'Cái hồ đòi']}},
    them: [TRANG, nhangGoc([0.92, 0.84])]}),
  canMat({neo: 'Rồi mặt ấy đi đâu', ten: 'mặt lên kệ; kệ càng đầy bà Lục càng trẻ', ai: BACH, phong: [2.1, 2.2],
    nguoi: {bach: {nhin: -0.6, bieu: 'buon', noi: ['Lên kệ, bà đáp', 'Kệ càng đầy', 'Sáu mươi năm']}}, them: [TRANG]}),
  dungNoi({neo: 'Bà chỉ vào nén nhang', ten: 'hồ cho mượn trước, đòi sau: dài bằng một nén nhang', tam: [BACH], phong: [1.25, 1.3],
    nguoi: {bach: {nhin: 1, tayP: 80, noi: ['Hồ cho mượn trước, đòi sau', 'Khoảng hở', 'Bà biết']}}, them: [TRANG, nhangGoc([0.84, 0.76]), chu('MỘT NÉN NHANG', 2.0, 5.6, 960, 190, 64, -2)]}),
  canMat({neo: 'Nhang tàn mà con chưa lên', ten: 'nhang tàn mà chưa lên thì mặt con ở lại', ai: BACH, phong: [2.2, 2.35], cang: true,
    nguoi: {bach: {nhin: -0.6, bieu: 'so'}}}),
  canVat({neo: 'Bà buộc một sợi dây đỏ', ten: 'buộc dây đỏ vào cổ chân; dây không giữ được nhưng chỉ đường lên', nen: 'tren-do', phong: [1.0, 1.08],
    vat: [{loai: 'node', node: <DayChan />}]}),
  canVat({neo: 'Nhang gần tàn, bà giật ba cái', ten: 'nhang gần tàn bà giật ba cái; đừng ngoái lại, ai gọi tên cũng đừng đáp', nen: 'tren-do', phong: [1.0, 1.06],
    vat: [{loai: 'node', node: <DayChan giat={[0.4, 0.9, 1.4]} />}], them: [chu('GIẬT · GIẬT · GIẬT', 0.3, 2.2, 1400, 240, 56, 3), chu('ĐỪNG ĐÁP', 4.0, 6.6, 1400, 380, 66, -2)]}),
  dungNoi({neo: 'Con nhớ, tôi nói', ten: 'con nhớ; con có sợ không?', tam: [NHA, BACH], phong: [1.2, 1.26],
    doi: {bach: {x: 1180}}, nguoi: {nha: {nhin: 1, bieu: 'dutKhoat', noi: ['Con nhớ, tôi nói']}, bach: {nhin: -1, bieu: 'buon', noi: ['Con gái, con có sợ không']}}, them: [TRANG, nhangGoc([0.7, 0.66])]}),
  canMat({neo: 'Tôi cười, nụ cười thật', ten: 'nụ cười thật lần đầu: con sợ rồi, nhưng con vẫn xuống', ai: NHA, phong: [2.1, 2.2],
    nguoi: {nha: {bieu: 'cuoiTuoi', nhin: 0.5, noi: ['Con sợ rồi, tôi nói', 'Nhưng con vẫn xuống']}}, them: [TRANG]}),
  dungNoi({neo: 'Tôi hít một hơi thật sâu', ten: 'hít thật sâu, và nhảy', tam: [NHA], phong: [1.2, 1.3], cang: true,
    nguoi: {nha: {nhin: -1, di: {x: 300, tu: 0.8, den: 1.5}}}, them: [TRANG], chuyen: {ra: 'loe', dai: 0.3}}),
];
export const Canh24: React.FC = () => <CanhNhip dan={DAN24} nhip={NHIP24} />;

// ======================================================================== cảnh 25: nước đen, ngạt, thở được
// @@canh 25
export const NHIP25: Nhip[] = [
  canVat({neo: 'Nước hồ lạnh buốt', ten: 'lạnh buốt; mở mắt: tối đặc như mực', nen: 'ho-sen', phong: [1.0, 1.06],
    vat: [{loai: 'node', node: <NuocDen />}], them: [chu('ÙM.', 0.0, 1.2, 960, 200, 110, -4)]}),
  canVat({neo: 'Tôi bơi xuống, theo sợi dây đỏ', ten: 'bơi theo sợi dây đỏ; hai trăm nhịp trong chum chẳng là gì', nen: 'ho-sen', phong: [1.06, 1.2],
    vat: [{loai: 'node', node: <NuocDen />}], them: [ngat(1.0, 5.0)]}),
  canVat({neo: 'Nước đè lên ngực tôi', ten: 'nước đè như cối đá, tai rít, nước tràn cổ họng: hết rồi', nen: 'ho-sen', phong: [1.2, 1.35], cang: true,
    vat: [{loai: 'node', node: <NuocDen />}], them: [ngat(0, 3.0), chu('HẾT RỒI.', 6.0, 8.0, 960, 190, 70, -2)]}),
  canVat({neo: 'Đúng lúc ấy, một luồng hơi mát', ten: 'luồng hơi mát lùa vào; tôi thở được, ngọt như nước sen', nen: 'ho-sen', phong: [1.0, 1.06],
    vat: [{loai: 'node', node: <NuocDen tho />}], them: [XANH]}),
  canMat({neo: 'Và tôi hiểu ngay vì sao', ten: 'hơi thở này biết dỗ người ta ở lại', ai: NHA, phong: [2.0, 2.1],
    nguoi: {nha: {bieu: 'nghiNgo', nhin: 0}}, them: [XANH]}),
];
const DAN25: DanCanh = {nen: 'ho-sen', gio: 'dem', y: Y, s: 1.2, sau: <NhaGuong sang={0.6} />, nguoi: {nha: {vai: 'ld002-nha', x: 960, h: 1}}};
export const Canh25: React.FC = () => <CanhNhip dan={DAN25} nhip={NHIP25} />;

// ======================================================================== cảnh 26: nhà gương, đám đông mặt trơn, cô gái tóc tết
const DAN26: DanCanh = {
  nen: 'ho-sen', gio: 'dem', y: Y, s: 1.2, sau: <NhaGuong />,
  nguoi: {
    nha: {vai: 'ld002-nha', x: 760, h: 1},
    co: {vai: 'ld002-co-toc-tet', x: 1160, h: -1, tron: 1, an: true},
  },
};

// @@canh 26
export const NHIP26: Nhip[] = [
  dungNoi({neo: 'Phía dưới, có ánh sáng', ten: 'ánh xanh nhạt run rẩy; càng xuống càng rõ', tam: [960, 500], phong: [1.2, 1.05], an: [NHA],
    them: [XANH]}),
  dungNoi({neo: 'Một ngôi nhà bằng gương', ten: 'ngôi nhà bằng gương giữa đáy hồ; mỗi mặt soi một góc nhà tôi', tam: [960, 540], phong: [1.0, 1.08], an: [NHA],
    them: [XANH, chu('BẾP', 4.4, 9.0, 260, 400, 44, -3), chu('GIẾNG', 5.0, 9.0, 660, 300, 44, 2), chu('GIƯỜNG MẸ', 5.6, 9.0, 1320, 300, 44, -2), chu('GÓC RƠM', 6.2, 9.0, 1680, 420, 44, 3)]}),
  dungNoi({neo: 'Tôi chạm chân xuống nền', ten: 'chạm chân xuống nền, quay lại', tam: [NHA], phong: [1.25, 1.3],
    nguoi: {nha: {nhin: -1, bieu: 'lo'}}, them: [XANH]}),
  canVat({neo: 'Hàng trăm', ten: 'hàng trăm người đàn bà đứng im, áo đủ thời, quay về phía tôi', nen: 'ho-sen', phong: [1.0, 1.1],
    vat: [{loai: 'node', node: <><NhaGuong /><DamDong /></>}], them: [XANH]}),
  canVat({neo: 'Họ đứng quay mặt về phía tôi', ten: 'không có mặt, chỉ khoảng da trắng nhẵn từ trán tới cằm', nen: 'ho-sen', phong: [1.3, 1.6], tam: [960, 640], cang: true,
    vat: [{loai: 'node', node: <><NhaGuong /><DamDong /></>}], them: [XANH]}),
  canMat({neo: 'Hàng trăm khoảng da trắng', ten: 'chấp chới như bên miệng giếng; bám khung cửa; chạy', ai: NHA, phong: [2.1, 2.3], cang: true,
    nguoi: {nha: {bieu: 'so', run: true, nhin: 0.4}}, them: [XANH, chu('CHẠY.', 9.0, 11.0, 960, 190, 90, -3)]}),
  dungNoi({neo: 'Nhưng rồi tôi thấy người đứng gần nhất', ten: 'cô gái gần nhất: tóc tết, ngón tay co, áo vá vụng', tam: [NHA, CO], phong: [1.15, 1.2],
    doi: {co: {an: false}}, nguoi: {co: {nhin: -1}, nha: {nhin: 1, bieu: 'buon'}}, them: [XANH]}),
  dungNoi({neo: 'Tôi nhận ra họ không phải ma', ten: 'không phải ma, là những cô gái bị tước quyền được nhớ', tam: [NHA, CO], phong: [1.2, 1.26],
    nguoi: {co: {nhin: -1}, nha: {nhin: 1, bieu: 'buon'}}, them: [XANH, chu('KHÔNG PHẢI MA.', 0.2, 2.4, 960, 190, 64, -2)]}),
  dungNoi({neo: 'Tôi đưa tay chạm vào tay cô gái', ten: 'tay cô lạnh mềm như nước; chị xin lỗi, chị đến muộn', tam: [NHA, CO], phong: [1.3, 1.36],
    doi: {nha: {x: 860}}, nguoi: {nha: {nhin: 1, bieu: 'khoc', tayP: [[0, 8], [1.0, 38]], noi: ['Chị xin lỗi, tôi nói', 'Chị đến muộn']}, co: {nhin: -1, tayT: [[0.6, 8], [1.4, 38]]}}, them: [XANH]}),
];
export const Canh26: React.FC = () => <CanhNhip dan={DAN26} nhip={NHIP26} />;

// ======================================================================== cảnh 27: tiếng gọi, kệ gương, hốc chữ Nha
// @@canh 27
export const NHIP27: Nhip[] = [
  canVat({neo: 'Những khoảng da trắng khẽ động', ten: 'những khoảng da trắng khẽ động, tiếng thở dài lan qua', nen: 'ho-sen', phong: [1.06, 1.12], tam: [960, 620],
    vat: [{loai: 'node', node: <><NhaGuong /><DamDong /></>}], them: [XANH]}),
  canVat({neo: 'Rồi từ khắp sân gương có tiếng thì thầm', ten: 'thì thầm khắp sân: Nha... Nha ơi', nen: 'ho-sen', phong: [1.0, 1.1], cang: true,
    vat: [{loai: 'node', node: <><NhaGuong /><DamDong /></>}], them: [XANH, chuTroi('Nha... Nha ơi', 'rgba(200,235,240,0.8)', 7)]}),
  dungNoi({neo: 'Tôi cắn môi, không đáp', ten: 'cắn môi không đáp; chị ơi... vẫn không ngoái', tam: {mat: NHA}, phong: [1.8, 1.9],
    an: [CO], nguoi: {nha: {nhin: 1, bieu: 'ngui'}}, them: [XANH, chuTroi('chị ơi...', 'rgba(200,235,240,0.7)', 3)]}),
  dungNoi({neo: 'Tôi buông tay cô gái', ten: 'bước giữa những khuôn trắng, họ lặng lẽ nhường lối', tam: [NHA], phong: [1.15, 1.2], an: [CO],
    doi: {nha: {x: 500}}, nguoi: {nha: {nhin: 1, di: {x: 1400, tu: 0.3}}}, them: [XANH]}),
  canVat({neo: 'Ở giữa sân có một cái kệ gương', ten: 'kệ gương rất cao xếp toàn mặt thật, mắt khép hờ, thỉnh thoảng chớp', nen: 'ho-sen', phong: [1.0, 1.1],
    vat: [{loai: 'node', node: <KeGuong nha={0} />}], them: [chu('MẶT THẬT.', 4.4, 6.0, 960, 120, 60, -2)]}),
  canVat({neo: 'Ở tầng thấp nhất, tôi thấy bốn khuôn mặt', ten: 'tầng thấp nhất: em Ba, em Tư, em Hai, em Út', nen: 'ho-sen', phong: [1.3, 1.5], tam: [520, 860],
    vat: [{loai: 'node', node: <KeGuong moi nha={0} />}],
    them: [chu('EM BA', 2.0, 7.0, 250, 680, 40, -3), chu('EM TƯ', 2.7, 7.0, 430, 680, 40, 2), chu('EM HAI', 3.4, 7.0, 620, 680, 40, -2), chu('EM ÚT', 4.1, 7.0, 800, 680, 40, 3)]}),
  canMat({neo: 'Tôi đưa tay ra, rồi rụt lại', ten: 'đưa tay rồi rụt lại; hy vọng giờ cách tay một gang', ai: NHA, phong: [2.0, 2.15],
    nguoi: {nha: {bieu: [[0, 'buon'], [3.0, 'khoc']], nhin: 0.3, tayP: [[0, 20], [0.5, 90], [1.2, 30]]}}, them: [XANH]}),
  canVat({neo: 'Rồi tôi thấy cái thứ nằm cạnh', ten: 'sát bên em Út một hốc gương lõm, vừa đúng một khuôn mặt', nen: 'ho-sen', phong: [1.4, 1.7], tam: [1520, 840], cang: true,
    vat: [{loai: 'node', node: <KeGuong moi nha={0.15} />}]}),
  canVat({neo: 'Trên mặt gương của hốc ấy', ten: 'mờ như hơi thở trên kính, một chữ: Nha', nen: 'ho-sen', phong: [1.8, 2.0], tam: [1520, 820], cang: true,
    vat: [{loai: 'node', node: <KeGuong moi nha={1} />}], them: [chu('NHA.', 3.4, 4.6, 960, 160, 110, -2)]}),
  canMat({neo: 'Bà dì Lục chưa bao giờ quên tôi', ten: 'bà dì chưa bao giờ quên tôi, bà chỉ để dành', ai: NHA, phong: [2.2, 2.4], cang: true,
    nguoi: {nha: {bieu: 'so', nhin: 0}}, them: [XANH, chu('ĐỂ DÀNH.', 1.3, 2.6, 960, 190, 80, -3)], chuyen: {ra: 'den', dai: 0.8}}),
];
export const Canh27: React.FC = () => <CanhNhip dan={DAN26} nhip={NHIP27} />;


