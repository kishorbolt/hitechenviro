import fs from "fs";
import path from "path";
import { createMediaToken } from "./mediaToken";

export type HlsQuality = "480p" | "720p" | "1080p";

export interface HlsBundle {
  masterUrl: string;
  masterPlaylist: string;
  variantPlaylists: Record<HlsQuality, string>;
  desktopInitialSegUrls: [string, string];
  mobileInitialSegUrls: [string, string];
  desktopMp4Url: string;
  mobileMp4Url: string;
}

const QUALITIES: HlsQuality[] = ["480p", "720p", "1080p"];
const SEGMENT_PATTERN = /^seg_\d{3}\.seg$/;

let cachedRawPlaylists: Record<HlsQuality, string> | null = null;

function getRawVariantPlaylists(): Record<HlsQuality, string> {
  if (cachedRawPlaylists) return cachedRawPlaylists;

  const result = {} as Record<HlsQuality, string>;
  for (const q of QUALITIES) {
    const p = path.join(
      /*turbopackIgnore: true*/ process.cwd(),
      "private-media",
      "hls",
      q,
      "index.m3u8"
    );
    result[q] = fs.readFileSync(/*turbopackIgnore: true*/ p, "utf8");
  }
  cachedRawPlaylists = result;
  return result;
}

export function buildSignedHlsBundle(): HlsBundle {
  // 4-hour TTL ensures active hero playback & looping never hit token expiry
  const { token: hlsToken } = createMediaToken("hls", 14400);
  const { token: desktopToken } = createMediaToken("desktop", 14400);
  const { token: mobileToken } = createMediaToken("mobile", 14400);

  const encHls = encodeURIComponent(hlsToken);
  const raw = getRawVariantPlaylists();

  const masterPlaylist = [
    "#EXTM3U",
    "#EXT-X-VERSION:3",
    "#EXT-X-INDEPENDENT-SEGMENTS",
    '#EXT-X-STREAM-INF:BANDWIDTH=1050000,AVERAGE-BANDWIDTH=850000,RESOLUTION=854x480,CODECS="avc1.4d401e",FRAME-RATE=30.000',
    `/api/media/hls/480p/index.m3u8?token=${encHls}`,
    '#EXT-X-STREAM-INF:BANDWIDTH=2200000,AVERAGE-BANDWIDTH=1800000,RESOLUTION=1280x720,CODECS="avc1.64001f",FRAME-RATE=30.000',
    `/api/media/hls/720p/index.m3u8?token=${encHls}`,
    '#EXT-X-STREAM-INF:BANDWIDTH=4000000,AVERAGE-BANDWIDTH=3400000,RESOLUTION=1920x1080,CODECS="avc1.640029",FRAME-RATE=30.000',
    `/api/media/hls/1080p/index.m3u8?token=${encHls}`,
    "",
  ].join("\n");

  const variantPlaylists = {} as Record<HlsQuality, string>;
  for (const q of QUALITIES) {
    variantPlaylists[q] = raw[q]
      .split(/\r?\n/)
      .map((line) => {
        const trimmed = line.trim();
        if (SEGMENT_PATTERN.test(trimmed)) {
          return `/api/media/hls/${q}/${trimmed}?token=${encHls}`;
        }
        return line;
      })
      .join("\n");
  }

  return {
    masterUrl: `/api/media/hls/master.m3u8?token=${encHls}`,
    masterPlaylist,
    variantPlaylists,
    desktopInitialSegUrls: [
      `/api/media/hls/720p/seg_000.seg?token=${encHls}`,
      `/api/media/hls/720p/seg_001.seg?token=${encHls}`,
    ],
    mobileInitialSegUrls: [
      `/api/media/hls/480p/seg_000.seg?token=${encHls}`,
      `/api/media/hls/480p/seg_001.seg?token=${encHls}`,
    ],
    desktopMp4Url: `/api/media/hero?token=${encodeURIComponent(desktopToken)}`,
    mobileMp4Url: `/api/media/hero?token=${encodeURIComponent(mobileToken)}`,
  };
}
