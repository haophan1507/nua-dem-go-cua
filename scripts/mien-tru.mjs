// node scripts/mien-tru.mjs [--gl=angle|swangle]
// Xuất màn hình miễn trừ (composition MienTru, chữ ở channel/channel.json mục mienTru) ra một file cố định
// public/brand/mien-tru.mp4: 1920×1080, 30 khung/giây, 5 giây, có tiếng gõ cửa và cửa kẽo kẹt (public/sfx/).
// render-canh dùng file này cho mọi tập; thiếu thì tự gọi lệnh này. Có thể thay file bằng bản dựng tay
// (giữ 16:9, có tiếng): render-canh tự đưa về đúng chuẩn trước khi nối. Sửa chữ trong channel.json thì chạy lại lệnh này.
import path from 'node:path';
import fs from 'node:fs';
import {bundle} from '@remotion/bundler';
import {renderMedia, selectComposition} from '@remotion/renderer';
import {GL_MAC_DINH} from './lib/may.mjs';

export const FILE_MIEN_TRU = path.join('public', 'brand', 'mien-tru.mp4');

const opt = Object.fromEntries(process.argv.slice(2).filter((a) => a.startsWith('--')).map((a) => a.slice(2).split('=')));
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts'), symlinkPublicDir: true});
process.on('exit', () => { try { fs.rmSync(serveUrl, {recursive: true, force: true}); } catch {} });
const comp = await selectComposition({serveUrl, id: 'MienTru', inputProps: {amThanh: true}});
await renderMedia({serveUrl, composition: comp, codec: 'h264', crf: 18, audioCodec: 'aac', audioBitrate: '192k',
  outputLocation: FILE_MIEN_TRU, inputProps: comp.props, chromiumOptions: {gl: opt.gl ?? GL_MAC_DINH}});
console.log(`đã ghi ${FILE_MIEN_TRU} (${(comp.durationInFrames / comp.fps).toFixed(1)} giây)`);
