// Đường dẫn của một tập. Dùng: const E = epPaths(process.argv[2]);  // "ld001" hoặc "ld001-slug"
import fs from 'node:fs';
import path from 'node:path';
import {vanTay} from './soat.mjs';
import {boMoc} from './moc-am.mjs';

export const ROOT = path.resolve(import.meta.dirname, '../..');
export const CHANNEL = path.join(ROOT, 'channel'); // tài sản dùng chung cả kênh (intro.tts.txt, intro.mp3)
export const CHAPTER_GAP = 0.8; // nghỉ giữa hai chương khi tính startSec (scripts/build-audio.mjs)

// Thương hiệu và chữ cố định của kênh: nguồn duy nhất là channel/channel.json (src/brand.ts đọc cùng file này).
// Chuỗi mẫu dùng {name}, {n}, {total}.
const REQUIRED = ['name', 'introText', 'partLabel', 'chapterLabel', 'accent'];
export const channelConfig = () => {
  const c = JSON.parse(fs.readFileSync(path.join(CHANNEL, 'channel.json'), 'utf8'));
  const missing = REQUIRED.filter((k) => typeof c[k] !== 'string');
  if (missing.length) throw new Error(`channel/channel.json thiếu hoặc sai kiểu: ${missing.join(', ')}`);
  return c;
};
export const fill = (tpl, vars) => tpl.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m));
export const channelName = () => channelConfig().name;
export const introText = () => fill(channelConfig().introText, {name: channelName()}); // câu chào đọc ở đầu bản YouTube
export const chapterLabel = (n) => fill(channelConfig().chapterLabel, {n});            // tên chương mặc định

// Lời chuyển phần TikTok (đăng full truyện, edit-yeu-cau.md mục TikTok). Chữ lấy từ channel.json:
//   part-in-NN.mp3  đọc ở đầu phần NN (NN ≥ 2): "Tiếp tục với phần NN."
//   part-out-NN.mp3 đọc ở cuối phần NN-1: "Mời bạn sang phần NN để nghe tiếp."
//   part-end.mp3    đọc ở cuối phần cuối.
// gen-voice ghi vào episodes/<tập>/audio/, build-audio chỉnh tốc độ, độ to rồi ghi vào public/<tập>/bridge/.
export const bridgeLines = (nParts) => {
  const c = channelConfig();
  const nn = (n) => String(n).padStart(2, '0');
  const out = [];
  for (let n = 2; n <= nParts; n++) {
    if (c.partIntro) out.push({name: `part-in-${nn(n)}`, text: fill(c.partIntro, {n})});
    if (c.partOutro) out.push({name: `part-out-${nn(n)}`, text: fill(c.partOutro, {n})});
  }
  if (nParts > 1 && c.partEnd) out.push({name: 'part-end', text: fill(c.partEnd, {name: c.name})});
  return out;
};

// Thể loại: stories/genres.json {mã 2 chữ: {dir, name}}. Mã truyện/tập = mã thể loại + số, ví dụ ld001.
export const GENRES = JSON.parse(fs.readFileSync(path.join(ROOT, 'stories', 'genres.json'), 'utf8'));
export const ID_RE = /^[a-z]{2}[0-9]{3,}/;

// Các file chữ được gen-voice đọc thành giọng cho một tập, đúng thứ tự người nghe nghe:
// lời dẫn loi-dan.tts.txt (nếu có) rồi các chNN.tts.txt. Lệnh soát và chốt chặn gen giọng
// phải cùng dùng hàm này để tính vân tay trên đúng một danh sách.
export const tepKichBan = (scriptDir) => {
  const co = fs.existsSync(scriptDir) ? fs.readdirSync(scriptDir) : [];
  const chuong = co.filter((f) => /^ch\d+\.tts\.txt$/.test(f)).sort();
  const dan = co.includes('loi-dan.tts.txt') ? ['loi-dan.tts.txt'] : [];
  return [...dan, ...chuong].map((ten) => ({ten, noiDung: fs.readFileSync(path.join(scriptDir, ten), 'utf8')}));
};

// Cùng danh sách ấy ở dạng {f, text} mà lib/soat.mjs nhận. Đây là chỗ đổi khuôn duy nhất.
export const tepSoat = (scriptDir) => tepKichBan(scriptDir).map(({ten, noiDung}) => ({f: ten, text: noiDung}));

// Vân tay của kịch bản một tập, dùng chung cho lệnh soát và chốt chặn gen giọng. Chỉ tính chữ giọng đọc:
// mốc hiệu ứng [tên giây] được bỏ như gen-voice bỏ, khoảng trắng và dòng trống còn lại gộp làm một,
// nên thêm hay dời mốc khi dựng không bắt soát lại.
export const vanTayTap = (scriptDir) =>
  vanTay(tepSoat(scriptDir).map(({f, text}) => ({f, text: boMoc(text).replace(/\s+/g, ' ')})));

export function epPaths(arg) {
  const id = arg?.match(ID_RE)?.[0];
  if (!id) throw new Error(`Cần mã tập dạng ld001 (2 chữ thể loại + số), nhận được: ${arg ?? '(trống)'}`);
  const genre = GENRES[id.slice(0, 2)];
  if (!genre) throw new Error(`Mã thể loại "${id.slice(0, 2)}" chưa có trong stories/genres.json (có: ${Object.keys(GENRES).join(', ')})`);
  const base = path.join(ROOT, 'episodes', genre.dir);
  const name = (fs.existsSync(base) ? fs.readdirSync(base) : []).find((d) => d === id || d.startsWith(`${id}-`));
  if (!name) throw new Error(`Không có thư mục episodes/${genre.dir}/${id}-*`);
  const dir = path.join(base, name);
  return {
    id, name, dir, genre: genre.dir,
    script: path.join(dir, 'script'), // chNN.tts.txt (một file mỗi chương)
    audio: path.join(dir, 'audio'),   // chNN.mp3 từ TTS
    out: path.join(dir, 'out'),       // tiktok-NN.mp4, tiktok-NN-cover.png, thumb.png, chapters.txt
    json: path.join(dir, 'episode.json'),
    pub: path.join(ROOT, 'public', id), // file sinh ra cho Remotion (cau.json, giong.wav, tron.wav, bridge/)
    pubRel: id,                         // đường dẫn tương đối trong public/ cho staticFile
    tmp: path.join(ROOT, '.tmp', id),
  };
}
