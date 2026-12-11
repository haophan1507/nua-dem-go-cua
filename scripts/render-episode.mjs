// node scripts/render-episode.mjs ld001 [--only=cover|thumb] [--parts=1,3] [--out=dir]
// Chỉ render ảnh bìa (video hoạt hình do render-canh.mjs và tiktok-hoat-hinh.mjs làm):
//   thumb.png            ảnh bìa YouTube 1280×720
//   tiktok-NN-cover.png  bìa phần TikTok 1080×1920
//   --only=thumb|cover   chỉ bìa YouTube hoặc chỉ bìa TikTok (mặc định: cả hai)
//   --parts=1,3          chỉ các phần TikTok này (mặc định: mọi phần)
//   --out=dir            ghi ra thư mục khác thay vì out/ của tập
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import {epPaths, ROOT} from './lib/paths.mjs';
import {validateEpisode} from '../src/validate.ts';

const argv = process.argv.slice(2);
const flag = (name) => argv.find((a) => a.startsWith(`--${name}=`))?.slice(name.length + 3);
const E = epPaths(argv[0]);
const only = flag('only');
const parts = flag('parts')?.split(',').map(Number);
const fail = (msg) => { console.error(msg); process.exit(1); };

if (only && !['cover', 'thumb'].includes(only)) fail(`--only phải là cover hoặc thumb (nhận: ${only}). Video: render-canh.mjs, tiktok-hoat-hinh.mjs`);
if (parts?.some((n) => !Number.isInteger(n))) fail(`--parts phải là danh sách số, ví dụ --parts=1,3 (nhận: ${flag('parts')})`);

// theLoai (2 chữ đầu mã tập) chọn bảng màu bìa trong stories/genres.json
const base = {...JSON.parse(fs.readFileSync(E.json, 'utf8')), theLoai: argv[0].slice(0, 2).toLowerCase()};
// Bìa không cần audio hay mốc chương
const errors = validateEpisode(base, {needThumb: true}).filter((e) => !/startSec|audioSrc/.test(e));
if (errors.length) fail(`${E.json} chưa hợp lệ:\n- ${errors.join('\n- ')}`);
if (parts?.some((n) => n < 1 || n > base.parts.length)) fail(`--parts ngoài khoảng 1–${base.parts.length}`);

const outDir = flag('out') ? path.resolve(flag('out')) : E.out;
fs.mkdirSync(outDir, {recursive: true});

// Bundle trỏ link tới public/ (symlinkPublicDir). Thư mục tạm mang pid để dọn bundle của lượt chạy cũ bị treo hoặc kill -9.
const tmp = os.tmpdir();
const alive = (pid) => { try { process.kill(pid, 0); return true; } catch (e) { return e.code === 'EPERM'; } };
for (const d of fs.readdirSync(tmp)) {
  const m = d.match(/^linh-di-bundle-(\d+)$/);
  if (m && !alive(Number(m[1]))) fs.rmSync(path.join(tmp, d), {recursive: true, force: true});
}
const bundleDir = path.join(tmp, `linh-di-bundle-${process.pid}`);
const serveUrl = await bundle({entryPoint: path.join(ROOT, 'src', 'index.ts'), symlinkPublicDir: true, outDir: bundleDir});
const cleanup = () => { try { fs.rmSync(bundleDir, {recursive: true, force: true}); } catch {} };
process.on('exit', cleanup);
for (const sig of ['SIGINT', 'SIGTERM']) process.on(sig, () => process.exit(130));

if (!only || only === 'cover') {
  for (let n = 1; n <= base.parts.length; n++) {
    if (parts && !parts.includes(n)) continue;
    const props = {...base, part: n};
    const composition = await selectComposition({serveUrl, id: 'TikTokCover', inputProps: props});
    const file = `tiktok-${String(n).padStart(2, '0')}-cover.png`;
    await renderStill({composition, serveUrl, inputProps: props, output: path.join(outDir, file)});
    console.log(`xong ${file}`);
  }
}
if (!only || only === 'thumb') {
  const composition = await selectComposition({serveUrl, id: 'Thumbnail', inputProps: base});
  await renderStill({composition, serveUrl, inputProps: base, output: path.join(outDir, 'thumb.png')});
  console.log('xong thumb.png');
}
