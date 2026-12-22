// Lời dẫn đầu video (edit-yeu-cau.md mục Đoạn mở): script/loi-dan.tts.txt, giọng audio/loi-dan.mp3.
// Chỉ bản cả tập YouTube có, đứng sau màn hình miễn trừ. Tập không có file chữ thì không có lời dẫn.
// Hình: public/<mã>/loi-dan.mp4 nếu có (bỏ tiếng, ngắn hơn giọng thì giữ khung cuối), không thì bìa out/thumb.png phóng chậm.
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {CHAPTER_GAP} from './paths.mjs';

export const LOI_DAN = 'loi-dan';

/** null nếu tập không có lời dẫn; thiếu giọng hoặc hình thì báo lỗi ngay, trước khi render cảnh. */
export function timLoiDan(E) {
  const chu = path.join(E.script, `${LOI_DAN}.tts.txt`);
  if (!fs.existsSync(chu)) return null;
  const giong = path.join(E.audio, `${LOI_DAN}.mp3`);
  if (!fs.existsSync(giong)) throw new Error(`Có ${chu} mà thiếu ${giong}: chạy node scripts/gen-voice.mjs ${E.id}`);
  const hinh = [path.join(E.pub, `${LOI_DAN}.mp4`), path.join(E.out, 'thumb.png')].find((f) => fs.existsSync(f));
  if (!hinh) throw new Error(`Lời dẫn chưa có hình: chạy node scripts/render-episode.mjs ${E.id} --only=thumb, hoặc đặt public/${E.id}/${LOI_DAN}.mp4`);
  return {giong, hinh};
}

/** Dựng clip có tiếng đúng chuẩn clip cảnh (1920×1080, H.264, 48 kHz stereo). Trả về độ dài hình (giây). */
export function dungLoiDan({giong, hinh}, {ra, fps, tempo = 1}) {
  const doDai = (f) => Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).toString());
  const khung = Math.ceil((doDai(giong) / tempo + CHAPTER_GAP) * fps);
  const giay = khung / fps;
  const anh = hinh.endsWith('.png');
  const vf = anh
    // phóng ảnh to trước rồi mới zoompan, không thì hình rung từng điểm ảnh
    ? `scale=3840:2160,zoompan=z='1+0.06*on/${khung}':x='(iw-iw/zoom)/2':y='(ih-ih/zoom)/2':d=${khung}:s=1920x1080:fps=${fps}`
    : `scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2,fps=${fps},tpad=stop_mode=clone:stop=-1`;
  execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', hinh, '-i', giong, '-filter_complex',
    `[0:v]${vf},setsar=1,format=yuv420p[v];[1:a]atempo=${tempo},loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000,aformat=channel_layouts=stereo,apad[a]`,
    '-map', '[v]', '-map', '[a]', '-frames:v', String(khung), '-t', String(giay), '-c:v', 'libx264', '-profile:v', 'high', '-crf', '18',
    '-video_track_timescale', '90000', '-c:a', 'aac', '-b:a', '192k', ra], {stdio: 'inherit'});
  return giay;
}
