import {Composition, Still} from 'remotion';
import {Logo, Thumbnail, TikTokCover, TikTokKhung} from './Thumbnail';
import {FPS, type EpisodeProps} from './types';
import {HoatHinh, tinhHoatHinh, type HoatHinhProps} from './hoat-hinh/HoatHinh';
import {MienTru, DAI_MIEN_TRU} from './MienTru';
import {BannerKenh, BANNER} from './BannerKenh';
import {BangDoanPhang, BangTuThePhang, BangAo, BangBieuCam, tinhBangDoan} from './hoat-hinh/phang/BangDoan';
import {BangToc} from './hoat-hinh/phang/BangToc';
import {BangDaoCu, tinhBangDaoCu} from './hoat-hinh/phang/BangDaoCu';
import {BangDoLon} from './hoat-hinh/phang/canh/BangDoLon';
import {BangCanh, ThuNenCode} from './hoat-hinh/phang/canh/BangCanh';

const hoatHinhMacDinh: HoatHinhProps = {ma: 'ld001', canh: [], giong: 'ld001/giong.wav', amThanh: true, cau: []};

export {FPS};
// YouTube: khung ngang 16:9. TikTok: khung dọc 9:16. Ảnh bìa YouTube 1280×720.
export const YOUTUBE = {width: 1920, height: 1080};
export const TIKTOK = {width: 1080, height: 1920};

const defaults: EpisodeProps = {
  title: 'Tiêu đề tập',
  chapters: [{title: 'Chương 1', startSec: 0}], parts: [{chapters: [1], hook: 'Hook phần 1'}],
  thumbText: 'Quỷ giả dạng *thần tài*', thumbBg: 'xx000/thumb-bg.jpg', thumbTag: 'Truyện linh dị',
  series: {name: 'Mệnh Thiên Sát', no: 2},
  part: 0, introSec: 0,
};

export const Root = () => (
  <>
    <Composition id="HoatHinh" component={HoatHinh} fps={FPS} {...YOUTUBE} durationInFrames={FPS * 60}
      defaultProps={hoatHinhMacDinh} calculateMetadata={tinhHoatHinh} />
    <Composition id="MienTru" component={MienTru} fps={FPS} {...YOUTUBE} durationInFrames={DAI_MIEN_TRU}
      defaultProps={{amThanh: true}} />
    <Still id="BangDoanPhang" component={BangDoanPhang} width={2400} height={1600} defaultProps={{nhom: 'cu'}} calculateMetadata={tinhBangDoan} />
    <Still id="BangTuThePhang" component={BangTuThePhang} width={2400} height={3800} />
    <Still id="BangAo" component={BangAo} width={2400} height={2300} />
    <Still id="BangBieuCam" component={BangBieuCam} width={2400} height={1300} />
    <Still id="BangToc" component={BangToc} width={2400} height={3900} defaultProps={{trang: 'tat' as const}} />
    <Still id="BangDaoCu" component={BangDaoCu} width={2400} height={4840} defaultProps={{nhom: 'tat-ca'}} calculateMetadata={tinhBangDaoCu} />
    <Still id="BangDoLon" component={BangDoLon} width={3720} height={6400} defaultProps={{}} />
    <Still id="BangCanh" component={BangCanh} width={1920} height={1140} defaultProps={{ma: 'tiem-hang-ma', suong: false}} />
    <Still id="ThuNenCode" component={ThuNenCode} {...YOUTUBE} defaultProps={{ma: 'tiem-hang-ma', gio: 'dem' as const, tt: 'quang' as const}} />
    <Still id="Thumbnail" component={Thumbnail} width={1280} height={720} defaultProps={defaults} />
    <Still id="TikTokKhung" component={TikTokKhung} {...TIKTOK} defaultProps={{text: 'Tên truyện', part: 1, total: 3}} />
    <Still id="TikTokCover" component={TikTokCover} {...TIKTOK} defaultProps={{...defaults, part: 1}} />
    <Still id="Logo" component={Logo} width={800} height={800} defaultProps={{bg: false}} />
    <Still id="Avatar" component={Logo} width={800} height={800} defaultProps={{bg: true}} />
    <Still id="BannerKenh" component={BannerKenh} {...BANNER} defaultProps={{khungAnToan: false}} />
  </>
);
