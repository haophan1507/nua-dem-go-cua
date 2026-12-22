// Gom file để đăng vào out/<mã>/youtube/ và out/<mã>/tiktok/.
// Video và bìa là hardlink (không tốn thêm ổ đĩa), file gốc giữ nguyên chỗ cũ.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const goc = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const chiMa = process.argv.slice(2);

const lienKet = (nguon, dich) => {
  if (!fs.existsSync(nguon)) return false;
  fs.mkdirSync(path.dirname(dich), {recursive: true});
  fs.rmSync(dich, {force: true});
  fs.linkSync(nguon, dich);
  return true;
};

// Lấy các mục "## <tên>" trong dang-bai.md
const muc = (chu, tens) =>
  chu
    .split(/^(?=## )/m)
    .filter((m) => tens.some((t) => m.startsWith(`## ${t}`)))
    .join('')
    .trim();

const ghi = (file, noiDung) => {
  if (!noiDung) return;
  fs.mkdirSync(path.dirname(file), {recursive: true});
  fs.writeFileSync(file, noiDung + '\n');
};

const episodes = path.join(goc, 'episodes');
for (const theLoai of fs.readdirSync(episodes, {withFileTypes: true}).filter((d) => d.isDirectory())) {
  for (const ten of fs.readdirSync(path.join(episodes, theLoai.name))) {
    const ma = ten.split('-')[0];
    if (chiMa.length && !chiMa.includes(ma)) continue;
    const tap = path.join(episodes, theLoai.name, ten);
    const out = path.join(tap, 'out');
    if (!fs.existsSync(out)) continue;

    const youtube = path.join(goc, 'out', ma, 'youtube');
    const tiktok = path.join(goc, 'out', ma, 'tiktok');
    // Không xóa cả thư mục: video ở đây có thể là bản duy nhất sau khi đã dọn file render

    const dangBai = path.join(tap, 'dang-bai.md');
    const chu = fs.existsSync(dangBai) ? fs.readFileSync(dangBai, 'utf8') : '';

    const coPhim = lienKet(path.join(goc, 'out', ma, 'hoat-hinh.mp4'), path.join(youtube, `${ma}-youtube.mp4`));
    lienKet(path.join(out, 'thumb.png'), path.join(youtube, `${ma}-bia.png`));
    ghi(path.join(youtube, 'tieu-de-mo-ta.txt'), muc(chu, ['Tiêu đề YouTube', 'Mô tả YouTube', 'YouTube Short']));
    for (const [, short] of chu.matchAll(/File: `out\/short\/([^`]+)`/g)) {
      lienKet(path.join(out, 'short', short), path.join(youtube, 'short', short));
    }

    let phan = 0;
    for (const f of fs.readdirSync(out)) {
      const m = f.match(/^tiktok-(\d+)(-cover)?\.(mp4|png)$/);
      if (!m) continue;
      const so = Number(m[1]);
      lienKet(path.join(out, f), path.join(tiktok, `${ma}-phan-${so}${m[2] ? '-bia' : ''}.${m[3]}`));
      if (m[3] === 'mp4') phan++;
    }
    ghi(path.join(tiktok, 'caption.txt'), muc(chu, ['Caption TikTok']));

    console.log(`${ma}: phim YouTube ${coPhim ? 'có' : 'CHƯA CÓ'}, TikTok ${phan} phần`);
  }
}
