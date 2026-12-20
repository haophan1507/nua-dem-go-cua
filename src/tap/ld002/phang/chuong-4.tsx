// Chương 4 ld002 (Cậu con trai), 2026-12-14: cảnh 14–17 theo bang-canh.md 4.1–4.5 (4.4 và 4.5 gộp thành cảnh 17).
import React from 'react';
import {CanhNhip, type DanCanh, type Nhip} from '../../../hoat-hinh/phang/nhip';
import {canMat, canVat, dungNoi} from '../../../hoat-hinh/phang/khuon';
import {EmBe} from './do-ld002';
import {MatBao, VanBung} from './do-ld002-b';
import {chu, DEN_DAU, DEN_SANG, TRANG, Y} from './chung';

const NHA = 'nha', ME = 'me', LUC = 'luc', HAI = 'hai', CHA = 'cha', DO = 'do';
const BeTay: React.FC<{ngu?: boolean}> = ({ngu = true}) => <g transform="translate(10 -20)"><EmBe s={0.9} ngu={ngu} /></g>;
const BonLung: React.FC = () => (
  <svg width={1920} height={1080} style={{position: 'absolute'}}>
    <rect width={1920} height={1080} fill="#211c22" />
    {['#c7737a', '#e58f9b', '#efb08f', '#efe3c8'].map((m, k) => (
      <g key={k} transform={`translate(${420 + k * 360} 640)`}>
        <ellipse cx={0} cy={-170} rx={110} ry={110} fill="#1f1a1f" stroke="#1b1414" strokeWidth={6} />
        <path d="M -130 -60 Q 0 -110 130 -60 L 150 240 L -150 240 Z" fill={m} stroke="#1b1414" strokeWidth={6} />
        {[-60, 0, 60].map((x) => <circle key={x} cx={x} cy={60 + (x === 0 ? 40 : 0)} r={12} fill="#fff" opacity={0.6} />)}
      </g>
    ))}
    <rect x={0} y={860} width={1920} height={220} fill="#4a3a30" />
  </svg>
);
const GuongDoPhu: React.FC = () => (
  <g>
    <rect x={-150} y={-420} width={300} height={380} rx={20} fill="#9a2a22" stroke="#1b1414" strokeWidth={8} />
    <path d="M -170 -440 L 170 -440 L 150 -150 Q 0 -120 -150 -150 Z" fill="#141114" stroke="#1b1414" strokeWidth={6} />
  </g>
);

// ======================================================================== cảnh 14: hai đêm, em Hai trong chum gạo, em Út, bụng mẹ lớn
const DAN14: DanCanh = {
  nen: 'bep', gio: 'dem', y: Y, s: 1.2,
  nguoi: {
    nha: {vai: 'ld002-nha', x: 700, h: 1},
    hai: {vai: 'ld002-em-hai', x: 1080, h: -1},
    luc: {vai: 'ld002-di-luc', x: 1500, h: -1, an: true},
  },
  vat: {chum: {do: 'luNuocCoGao', x: 1080, y: Y, cao: 330, an: true, truoc: true}, guong: {C: () => <GuongDoPhu />, x: 1180, y: Y, an: true}},
};

// @@canh 14
export const NHIP14: Nhip[] = [
  dungNoi({neo: 'Hai đêm sau đó trôi qua', ten: 'hai đêm trôi qua như hai lần ngã xuống giếng', tam: [960, 600], phong: [1.0, 1.06], an: [NHA, HAI],
    them: [chu('ĐÊM 11', 0.3, 2.0, 960, 220, 72, -3)], chuyen: {vao: 'den', dai: 0.5}}),
  dungNoi({neo: 'Đêm kế tiếp, tôi giấu em Hai', ten: 'giấu em Hai trong chum gạo rỗng sau bếp', tam: [NHA, HAI], phong: [1.15, 1.2],
    nguoi: {nha: {nhin: 1, bieu: 'dutKhoat', tayP: 50}, hai: {nhin: -1, bieu: 'so'}}}),
  dungNoi({neo: 'Chưa tới nửa đêm, bà dì Lục', ten: 'bà dì bước vào, gõ ba tiếng lên nắp chum', tam: [NHA, 'chum', LUC], phong: [1.05, 1.1], cang: true,
    doi: {chum: {an: false}, hai: {an: true}, luc: {an: false}},
    nguoi: {luc: {nhin: -1, bieu: 'cuoiGuong', di: {x: 1340, tu: 0.2, den: 2.0}, tayT: [[2.6, 10], [3.0, 60], [3.4, 50], [3.8, 60], [4.2, 50]]}, nha: {nhin: 1, bieu: 'so'}},
    them: [chu('CỘC. CỘC. CỘC.', 3.0, 5.6, 1200, 240, 66, 4), DEN_DAU(300, 600)]}),
  dungNoi({neo: 'Đêm ấy em Hai mất mặt', ten: 'em Hai mất mặt, tôi vẫn cầm gương', nen: 'phong-ngu', gio: 'dem', tam: {mat: HAI}, phong: [1.8, 1.9],
    doi: {hai: {an: false, x: 1000, tron: 1}, chum: {an: true}, luc: {an: true}, nha: {x: 640, cam: {T: 'guongDong'}}}, nguoi: {hai: {nhin: -0.4}}, them: [DEN_DAU(1600, 600)]}),
  dungNoi({neo: 'Đêm sau nữa, bà dì Lục bế em Út', ten: 'bà dì bế em Út; tôi nhắm mắt đúng một lần', nen: 'phong-ngu', gio: 'dem', an: [HAI], tam: [NHA, LUC], phong: [1.15, 1.2],
    doi: {luc: {an: false, x: 1040, cam: {T: <BeTay />}}}, nguoi: {luc: {nhin: 1, nhinY: 0.6, tayT: 70, tayP: 70}, nha: {nhin: 1, bieu: [[0, 'lo'], [2.9, 'nham']]}},
    them: [DEN_DAU(1600, 600), chu('ĐÊM 12', 0.3, 2.2, 960, 200, 72, -3)]}),
  canVat({neo: 'Sáng hôm sau, cả nhà tôi', ten: 'cả nhà không còn đứa con gái nào nguyên mặt, trừ tôi; bốn lưng áo hoa', nen: 'phong-ngu', phong: [1.0, 1.06],
    vat: [{loai: 'node', node: <BonLung />}]}),
  canVat({neo: 'Bụng mẹ lớn nhanh', ten: 'bụng mẹ lớn như ao đầy nước, bốn vân mặt', nen: 'phong-ngu', phong: [1.0, 1.1],
    vat: [{loai: 'node', node: <VanBung so={4} />}], them: [chu('4', 0.2, 6.0, 1700, 200, 120, 0)]}),
  dungNoi({neo: 'Bà dì Lục treo trước cửa buồng', ten: 'treo tấm gương đỏ phủ vải đen trước cửa buồng', nen: 'san-nha-que', gio: 'chieu', an: [NHA, HAI], tam: [LUC, 'guong'], phong: [1.15, 1.2],
    doi: {luc: {x: 800, cam: {T: null}}, guong: {an: false}},
    nguoi: {luc: {nhin: 1, tayP: [[0, 20], [1.4, 110]]}}}),
];
export const Canh14: React.FC = () => <CanhNhip dan={DAN14} nhip={NHIP14} />;

// ======================================================================== cảnh 15: Bảo ra đời, mười ba cân
const DAN15: DanCanh = {
  nen: 'phong-ngu', gio: 'ngay', y: Y, s: 1.2,
  nguoi: {
    me: {vai: 'ld002-me', x: 760, tu: 'boGoi', h: 1},
    do: {vai: 'ld002-ba-do', x: 1120, h: -1},
    nha: {vai: 'ld002-nha', x: 1480, h: -1, cam: {P: 'noiNhom'}},
  },
};

// @@canh 15
export const NHIP15: Nhip[] = [
  dungNoi({neo: 'Mẹ nằm thở dốc', ten: 'mẹ thở dốc, môi tái, mắt sáng rực; tôi đun nước', tam: [ME, DO], phong: [1.05, 1.1],
    nguoi: {me: {nhin: 1, bieu: 'met', run: true}, do: {nhin: -1, bieu: 'lo'}}, them: [DEN_SANG, chu('MƯỜI BA', 0.2, 2.2, 1500, 220, 60, 3)], chuyen: {vao: 'den', dai: 0.5}}),
  dungNoi({neo: 'Tôi nghe, tôi nhìn', ten: 'tôi làm như con ngốc', tam: {mat: NHA}, phong: [1.8, 1.9],
    nguoi: {nha: {nhin: -1, bieu: 'cuoiGuong'}}}),
  canMat({neo: 'Tôi chưa thấy mẹ đau', ten: 'mẹ cắn khăn, không rên, khóe mắt chảy nước', ai: ME, phong: [2.1, 2.2], cang: true,
    nguoi: {me: {bieu: 'khoc', nhin: 0}}}),
  dungNoi({neo: 'Mười ba cân', ten: 'mười ba cân, bà đỡ lùi ra như thấy thứ không nên thấy', tam: [ME, DO], phong: [1.15, 1.22], cang: true,
    nguoi: {do: {nhin: -1, bieu: 'so', cam: {T: <BeTay ngu={false} />}, tayT: 70, di: {x: 1180, tu: 2.0}}, me: {nhin: 1}},
    them: [chu('MƯỜI BA CÂN.', 0.1, 2.6, 960, 200, 96, -3), DEN_SANG]}),
  dungNoi({neo: 'Đứa trẻ khóc rất to', ten: 'khóc rất to, rất khỏe, đỏ hỏn mập mạp', tam: [DO], phong: [1.5, 1.6],
    nguoi: {do: {nhin: -0.5, nhinY: 0.6, bieu: 'so', cam: {T: <BeTay ngu={false} />}, tayT: 70}}, them: [DEN_SANG, chu('OÀ... OÀ...', 0.2, 2.0, 1400, 280, 60, 4)]}),
  canVat({neo: 'Nó mở mắt ngay lập tức', ten: 'mở mắt ngay, mắt không vẩn đục, nhìn thẳng', nen: 'phong-ngu', phong: [1.0, 1.12],
    vat: [{loai: 'node', node: <MatBao />}]}),
  dungNoi({neo: 'Mẹ bật khóc, vừa cười vừa khóc', ten: 'con trai, con trai rồi, con trai của mẹ', tam: {mat: ME}, phong: [1.6, 1.7],
    doi: {do: {an: true}, me: {cam: {T: <BeTay ngu={false} />}}},
    nguoi: {me: {nhin: 0.6, nhinY: 0.6, bieu: [[0, 'khoc'], [2.6, 'cuoiGuong']], tayT: 70, tayP: 70, noi: ['Con trai, bà thì thầm', 'Con trai rồi', 'Con trai của mẹ']}}, them: [DEN_SANG]}),
];
export const Canh15: React.FC = () => <CanhNhip dan={DAN15} nhip={NHIP15} />;

// ======================================================================== cảnh 16: cha về, ra giếng nói với cha
const DAN16: DanCanh = {
  nen: 'phong-ngu', gio: 'chieu', y: Y, s: 1.2,
  nguoi: {
    cha: {vai: 'ld002-cha', x: 520, h: 1},
    me: {vai: 'ld002-me', x: 1100, tu: 'boGoi', h: -1, cam: {T: <BeTay ngu={false} />}},
    nha: {vai: 'ld002-nha', x: 1500, h: -1},
  },
};
const DAN16B = {nen: 'gieng', gio: 'dem' as const};

// @@canh 16
export const NHIP16: Nhip[] = [
  dungNoi({neo: 'Cha về chiều hôm đó', ten: 'cha về, sơ mi nhăn, mùi thuốc lào và bụi đường', tam: [CHA], phong: [1.25, 1.3],
    nguoi: {cha: {nhin: 1, di: {x: 640, tu: 0.2, den: 3.0}}}, chuyen: {vao: 'den', dai: 0.5}}),
  dungNoi({neo: 'Ông đứng ở ngưỡng cửa buồng', ten: 'đứng ở ngưỡng cửa nhìn đứa con trai, khóc', tam: [CHA, ME], phong: [1.1, 1.16],
    doi: {cha: {x: 640}}, nguoi: {cha: {nhin: 1, bieu: 'khoc'}, me: {nhin: -1, bieu: 'cuoiGuong'}}}),
  dungNoi({neo: 'Ông không hỏi vì sao', ten: 'không hỏi vì sao bốn đứa mặt trắng; chỉ nghe hai chữ con trai', tam: {mat: CHA}, phong: [1.6, 1.7],
    nguoi: {cha: {nhin: 1, bieu: 'khoc'}}, them: [chu('CON TRAI', 1.4, 4.4, 960, 200, 80, -3)]}),
  dungNoi({neo: 'Tôi chờ cho ông khóc xong', ten: 'tôi còn mười bảy, còn tin người lớn; cha là người lớn duy nhất', tam: [CHA, NHA], tam1: [NHA], phong: [1.0, 1.3],
    nguoi: {nha: {nhin: -1, bieu: 'lo'}}}),
  dungNoi({neo: 'Tối đó, khi cha ra giếng', ten: 'cha hút thuốc bên giếng, tôi đi theo', ...DAN16B, an: [ME], tam: [CHA, NHA], phong: [1.1, 1.16],
    doi: {cha: {x: 760, h: 1}, nha: {x: 1200}}, nguoi: {cha: {nhin: -1, tayP: [[0, 20], [1.0, 100], [2.0, 30]]}, nha: {nhin: -1, di: {x: 1100, tu: 1.0}}}, them: [TRANG]}),
  canMat({neo: 'Tôi bỏ nụ cười ngờ nghệch', ten: 'bỏ nụ cười ngờ nghệch xuống đất', ai: NHA, phong: [2.1, 2.2],
    nguoi: {nha: {bieu: [[0, 'cuoiGuong'], [1.0, 'dutKhoat']], nhin: -0.6}}}),
  dungNoi({neo: 'Cha, tôi nói, giọng run', ten: 'cha, các em con mất mặt rồi; bà dì Lục làm, mẹ cho phép', ...DAN16B, an: [ME], tam: [CHA, NHA], phong: [1.25, 1.3],
    doi: {nha: {x: 1100}}, nguoi: {nha: {nhin: -1, bieu: 'lo', noi: ['Cha, tôi nói', 'Con có chuyện này', 'Các em con', 'Bốn em mất mặt rồi', 'Là bà dì Lục làm']}, cha: {nhin: 1}}, them: [TRANG]}),
  canMat({neo: 'Cha nhìn tôi', ten: 'cha nhìn tôi, điếu thuốc cháy dở', ai: CHA, phong: [2.1, 2.2],
    nguoi: {cha: {nhin: 0.6, bieu: 'lo', tayP: 100}}}),
  dungNoi({neo: 'Tôi chờ ông hỏi', ten: 'chờ ông chạy vào buồng; ông chỉ dụi thuốc vào thành giếng', ...DAN16B, an: [ME], tam: [700, 700], phong: [1.3, 1.36],
    nguoi: {cha: {nhin: -1, nhinY: 0.7, tayP: [[0, 100], [2.6, 40]]}, nha: {nhin: -1, bieu: 'lo'}}, them: [TRANG, chu('xèo.', 3.0, 4.4, 700, 400, 54, -4)]}),
  dungNoi({neo: 'Nha, ông nói, đừng có nói bậy', ten: 'đừng nói bậy; có con trai là phúc; đừng làm mẹ con buồn', ...DAN16B, an: [ME], tam: [CHA, NHA], phong: [1.2, 1.26],
    nguoi: {cha: {nhin: 1, bieu: 'buon', noi: ['Nha, ông nói', 'Mẹ con vất vả', 'Có con trai là phúc', 'Đừng làm mẹ con buồn']}, nha: {nhin: -1, bieu: 'so'}}, them: [TRANG]}),
  dungNoi({neo: 'Cha, con nói thật mà', ten: 'con nói thật mà; con bé này ngốc mãi không khôn', ...DAN16B, an: [ME], tam: [CHA, NHA], phong: [1.25, 1.3],
    nguoi: {nha: {nhin: -1, bieu: 'khoc', noi: ['Cha, con nói thật mà']}, cha: {nhin: -0.5, noi: ['Con bé này, ông nói']}}, them: [TRANG]}),
  dungNoi({neo: 'Ông bỏ đi, và đôi vai', ten: 'ông bỏ đi, vai vẫn thụp xuống', ...DAN16B, an: [ME], tam: [NHA], phong: [1.15, 1.2],
    nguoi: {cha: {di: {x: -300, tu: 0.3}}, nha: {nhin: -1, bieu: 'buon'}}, them: [TRANG]}),
  dungNoi({neo: 'Tôi đứng đó rất lâu', ten: 'cô đơn có mùi: nước giếng lạnh, thuốc lá đã tắt', ...DAN16B, an: [ME, CHA], tam: [900, 640], phong: [1.0, 1.08],
    nguoi: {nha: {nhin: -1, nhinY: 0.5, bieu: 'buon'}}, them: [TRANG, {loai: 'mui', tu: 0.6, x0: 700, y0: 700, x1: 900, y1: 300, mau: 'rgba(200,200,200,0.6)', day: 8, so: 2}]}),
  canMat({neo: 'Ông không tin tôi, hay ông biết', ten: 'không tin, hay biết? người lớn đã chọn', ai: NHA, phong: [2.0, 2.1],
    nguoi: {nha: {bieu: 'nghiNgo', nhin: 0.3}}}),
  canMat({neo: 'Không ai trong nhà này', ten: 'không ai cứu bốn đứa; không ai ngoài tôi', ai: NHA, phong: [2.2, 2.35], cang: true,
    nguoi: {nha: {bieu: 'dutKhoat', nhin: 0}}, them: [chu('KHÔNG AI NGOÀI TÔI.', 1.8, 3.2, 960, 190, 64, -2)], chuyen: {ra: 'den', dai: 0.6}}),
];
export const Canh16: React.FC = () => <CanhNhip dan={DAN16} nhip={NHIP16} />;

// ======================================================================== cảnh 17: Bảo trong nôi, mặt đổi, mắt em Út
const DAN17: DanCanh = {
  nen: 'phong-ngu', gio: 'ngay', y: Y, s: 1.2,
  nguoi: {
    me: {vai: 'ld002-me', x: 560, h: 1},
    nha: {vai: 'ld002-nha', x: 1300, h: -1},
  },
  vat: {noi: {do: 'noiTre', x: 940, y: Y, cao: 230}},
};

// @@canh 17
export const NHIP17: Nhip[] = [
  dungNoi({neo: 'Sáng hôm sau, mẹ đặt Bảo', ten: 'mẹ đặt Bảo vào nôi, bảo tôi trông', tam: [ME, 'noi', NHA], phong: [1.0, 1.06],
    nguoi: {me: {nhin: 1, bieu: 'cuoiGuong', noi: ['Bà bảo tôi trông nó']}, nha: {nhin: -1, bieu: 'cuoiGuong'}}, them: [DEN_SANG, chu('BẢO: 1 THÁNG', 0.4, 3.6, 960, 200, 60, -2)], chuyen: {vao: 'den', dai: 0.5}}),
  canMat({neo: 'Không phải vì bà tin tôi', ten: 'vì tôi là đứa duy nhất còn mắt để trông', ai: NHA, phong: [2.0, 2.1],
    nguoi: {nha: {bieu: 'buon', nhin: -0.4}}}),
  canVat({neo: 'Tôi nhìn Bảo trong nôi', ten: 'Bảo nằm im, mắt đen mở to nhìn trần', nen: 'phong-ngu', phong: [1.0, 1.06],
    vat: [{loai: 'node', node: <MatBao />}]}),
  canVat({neo: 'Nó có vẻ lớn hơn hôm qua', ten: 'má đầy hơn, cổ có nếp: một ngày lớn bằng cả tháng', nen: 'phong-ngu', phong: [1.06, 1.16],
    vat: [{loai: 'node', node: <MatBao />}], them: [chu('1 NGÀY = 1 THÁNG', 2.8, 6.0, 960, 160, 56, -2)]}),
  canVat({neo: 'Trên khuôn mặt nó', ten: 'mặt mà cả làng khen đổi theo ánh sáng: mũi em Ba, cằm em Tư, môi em Hai', nen: 'phong-ngu', phong: [1.1, 1.2],
    vat: [{loai: 'node', node: <MatBao kieu="doi" />}], them: [chu('EM BA', 6.6, 8.0, 500, 300, 50, -3), chu('EM TƯ', 8.2, 9.6, 960, 180, 50, 2), chu('EM HAI', 9.6, 11.0, 1420, 300, 50, -2)]}),
  canMat({neo: 'Cả làng khen đẹp', ten: 'cả làng khen đẹp, chỉ tôi biết là mặt các em', ai: NHA, phong: [2.0, 2.1],
    nguoi: {nha: {bieu: 'buon', nhin: -0.6, nhinY: 0.6}}}),
  dungNoi({neo: 'Tôi cúi xuống nôi', ten: 'cúi thật thấp: mày là ai?', tam: {mat: NHA}, phong: [1.5, 1.56],
    doi: {me: {an: true}, nha: {x: 1200, tu: 'khom'}}, nguoi: {nha: {nhin: -1, nhinY: 0.8, bieu: 'nghiNgo', noi: ['Mày là ai']}}}),
  canVat({neo: 'Đứa bé quay đầu', ten: 'quay đầu chậm như con rối có dây giật từ trên', nen: 'phong-ngu', phong: [1.0, 1.2], cang: true,
    vat: [{loai: 'node', node: <MatBao quay={[0.2, 3.0]} />}]}),
  canVat({neo: 'Đó là mắt của em Út', ten: 'mắt em Út: tròn, nâu sẫm, nốt ruồi đuôi mắt trái', nen: 'phong-ngu', phong: [1.3, 1.5], tam: [880, 540],
    vat: [{loai: 'node', node: <MatBao kieu="ut" />}], them: [chu('EM ÚT', 0.6, 2.4, 1420, 260, 64, 3)]}),
  canVat({neo: 'Nó chớp mắt', ten: 'nó chớp mắt và mỉm cười nụ cười của em Út', nen: 'phong-ngu', phong: [1.3, 1.45], tam: [960, 560], cang: true,
    vat: [{loai: 'node', node: <MatBao kieu="ut" cuoi={0.8} />}], chuyen: {ra: 'den', dai: 1.0}}),
];
export const Canh17: React.FC = () => <CanhNhip dan={DAN17} nhip={NHIP17} />;

