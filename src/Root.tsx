import {Composition, Still, staticFile, type CalculateMetadataFunction} from 'remotion';
import type {Caption} from '@remotion/captions';
import {Input, ALL_FORMATS, UrlSource} from 'mediabunny';
import {FPS} from './footagePlan';
import {Story} from './Story';
import {Clip} from './Clip';
import {Backdrop, Logo, Thumbnail, TikTokCover, TikTokKhung} from './Thumbnail';
import {Overlay} from './ui';
import {bridgeFor, bridgeSpan, partRange, type Bridge, type EpisodeProps, type FootageItem} from './types';
import {validateEpisode} from './validate';
import {ThuConRoi, CON_ROI_SECONDS} from './ThuConRoi';
import {HoatHinh, tinhHoatHinh, type HoatHinhProps} from './hoat-hinh/HoatHinh';
import {ThuPhang, tinhThuPhang} from './hoat-hinh/phang/ThuPhang';
import {ThuKhuon, tinhThuKhuon} from './hoat-hinh/phang/ThuKhuon';
import {BangDoanPhang, BangTuThePhang} from './hoat-hinh/phang/BangDoan';
import {BangDaoCu} from './hoat-hinh/phang/BangDaoCu';

const hoatHinhMacDinh: HoatHinhProps = {ma: 'ld001', canh: [], giong: 'ld001/giong.wav', amThanh: true, cau: []};

export {FPS};
// YouTube: khung ngang 16:9. TikTok: khung dọc 9:16. Ảnh bìa YouTube 1280×720.
export const YOUTUBE = {width: 1920, height: 1080};
export const TIKTOK = {width: 1080, height: 1920};

const audioSeconds = (src: string) =>
  new Input({formats: ALL_FORMATS, source: new UrlSource(src)}).computeDuration();
const getJson = async <T,>(p: string): Promise<T> => {
  const r = await fetch(staticFile(p));
  if (!r.ok) throw new Error(`Không tải được ${p} (HTTP ${r.status}). Đã chạy build-audio / prep-footage chưa?`);
  return r.json();
};

const loadEpisode: CalculateMetadataFunction<EpisodeProps> = async ({props}) => {
  const errors = validateEpisode(props);
  if (errors.length) throw new Error(`episode.json chưa hợp lệ:\n- ${errors.join('\n- ')}`);
  const [audioSec, manifest, captions] = await Promise.all([
    audioSeconds(staticFile(props.audioSrc)),
    getJson<FootageItem[]>('footage/manifest.json'),
    props.captionsSrc ? getJson<Caption[]>(props.captionsSrc) : Promise.resolve([] as Caption[]),
  ]);
  // Footage khác nhau theo máy: public/footage/choices.json (cục bộ) thắng footageTag trong episode.json
  const choices: Record<string, string> = await fetch(staticFile('footage/choices.json')).then((r) => (r.ok ? r.json() : {})).catch(() => ({}));
  const footageTag = choices[props.audioSrc.split('/')[0]] ?? props.footageTag;
  const tags: Record<string, {speed?: number; start?: number}> = await fetch(staticFile('footage/tags.json')).then((r) => (r.ok ? r.json() : {})).catch(() => ({}));
  const footage = manifest.filter((f) => f.tag === footageTag).map((f) => ({...f, speed: tags[footageTag]?.speed ?? 1, start: tags[footageTag]?.start ?? 0}));
  if (!footage.length) throw new Error(`Không có footage cho tag "${footageTag}" trên máy này. Tag đang có: ${[...new Set(manifest.map((f) => f.tag))].join(', ') || '(trống)'}. Chạy node scripts/footage-pick.mjs <mã tập> <tag>`);
  const full = {...props, footageTag, audioSec, footage, captions};
  const lastStart = props.chapters?.at(-1)?.startSec ?? 0;
  if (audioSec < lastStart) throw new Error(`audio.mp3 dài ${audioSec.toFixed(1)}s nhưng chương cuối bắt đầu ở ${lastStart.toFixed(1)}s: file audio cụt, chạy lại node scripts/build-audio.mjs`);
  // Lời chuyển phần TikTok: thiếu file thì bỏ qua (giống đường ffmpeg, render-episode in cảnh báo)
  if (props.part) {
    const names = bridgeFor(props.part, props.parts.length);
    const dir = props.audioSrc.split('/')[0];
    const sec = (name: string | null) => (name ? audioSeconds(staticFile(`${dir}/bridge/${name}.mp3`)).catch(() => 0) : Promise.resolve(0));
    const [inSec, outSec] = await Promise.all([sec(names.in), sec(names.out)]);
    const bridge: Bridge = {inSec, outSec};
    if (inSec > 0) bridge.inSrc = `${dir}/bridge/${names.in}.mp3`;
    if (outSec > 0) bridge.outSrc = `${dir}/bridge/${names.out}.mp3`;
    full.bridge = bridge;
  }
  const {startSec, endSec} = partRange(full);
  const {lead, tail: tailSec} = bridgeSpan(full.bridge);
  const tail = props.part ? 0 : FPS;
  return {props: full, durationInFrames: Math.ceil((lead + endSec - startSec + tailSec) * FPS) + tail};
};

const defaults: EpisodeProps = {
  title: 'Tiêu đề tập',
  audioSrc: 'xx000/audio.mp3', captionsSrc: '', footageTag: 'mau',
  dim: 0.15,
  chapters: [{title: 'Chương 1', startSec: 0}], parts: [{chapters: [1], hook: 'Hook phần 1'}],
  thumbText: 'Quỷ giả dạng *thần tài*', thumbBg: 'xx000/thumb-bg.jpg', thumbTag: 'Truyện linh dị',
  series: {name: 'Mệnh Thiên Sát', no: 2},
  part: 0, introSec: 0, audioSec: 0, footage: [], captions: [],
};

export const Root = () => (
  <>
    <Composition id="Episode" component={Story} fps={FPS} {...YOUTUBE}
      durationInFrames={FPS * 60} defaultProps={defaults} calculateMetadata={loadEpisode} />
    <Composition id="HoatHinh" component={HoatHinh} fps={FPS} {...YOUTUBE} durationInFrames={FPS * 60}
      defaultProps={hoatHinhMacDinh} calculateMetadata={tinhHoatHinh} />
    <Composition id="ThuPhang" component={ThuPhang} fps={FPS} {...YOUTUBE} durationInFrames={FPS * 60} defaultProps={{cau: []}} calculateMetadata={tinhThuPhang} />
    <Composition id="ThuKhuon" component={ThuKhuon} fps={FPS} {...YOUTUBE} durationInFrames={FPS * 60} defaultProps={{cau: []}} calculateMetadata={tinhThuKhuon} />
    <Composition id="ThuConRoi" component={ThuConRoi} fps={FPS} {...YOUTUBE} durationInFrames={Math.round(CON_ROI_SECONDS * FPS)} />
    <Composition id="Clip" component={Clip} fps={FPS} {...TIKTOK}
      durationInFrames={FPS * 60} defaultProps={{...defaults, part: 1}} calculateMetadata={loadEpisode} />
    <Still id="BangDoanPhang" component={BangDoanPhang} width={2400} height={1600} />
    <Still id="BangTuThePhang" component={BangTuThePhang} width={2400} height={2560} />
    <Still id="BangDaoCu" component={BangDaoCu} width={2400} height={4840} />
    <Still id="Thumbnail" component={Thumbnail} width={1280} height={720} defaultProps={defaults} />
    <Still id="TikTokKhung" component={TikTokKhung} {...TIKTOK} defaultProps={{text: 'Tên truyện', part: 1, total: 3}} />
    <Still id="TikTokCover" component={TikTokCover} {...TIKTOK} defaultProps={{...defaults, part: 1}} />
    <Still id="BackdropYoutube" component={Backdrop} {...YOUTUBE} defaultProps={{portrait: false}} />
    <Still id="BackdropTiktok" component={Backdrop} {...TIKTOK} defaultProps={{portrait: true}} />
    <Still id="Logo" component={Logo} width={800} height={800} defaultProps={{bg: false}} />
    <Still id="Avatar" component={Logo} width={800} height={800} defaultProps={{bg: true}} />
    <Still id="OverlayYoutube" component={Overlay} {...YOUTUBE} defaultProps={{part: 0, total: 0}} />
    <Still id="OverlayTiktok" component={Overlay} {...TIKTOK} defaultProps={{part: 1, total: 3}} />
  </>
);
