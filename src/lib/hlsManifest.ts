import fs from "fs";
import path from "path";
import { createMediaToken } from "./mediaToken";

export type HlsQuality = "360p" | "480p" | "720p" | "1080p";

export interface HlsBundle {
  masterUrl: string;
  masterPlaylist: string;
  variantPlaylists: Record<HlsQuality, string>;
  standardInitialSegUrls: [string, string];
  lowInitialSegUrls: [string, string];
  desktopMp4Url: string;
  mobileMp4Url: string;
  sdMp4Url: string;
  lowMp4Url: string;
}

const QUALITIES: HlsQuality[] = ["360p", "480p", "720p", "1080p"];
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

export function buildMasterPlaylist(encodedHlsToken: string): string {
  return [
    "#EXTM3U",
    "#EXT-X-VERSION:3",
    "#EXT-X-INDEPENDENT-SEGMENTS",
    '#EXT-X-STREAM-INF:BANDWIDTH=720000,AVERAGE-BANDWIDTH=500000,RESOLUTION=640x360,CODECS="avc1.4d401e",FRAME-RATE=30.000',
    `/api/media/hls/360p/index.m3u8?token=${encodedHlsToken}`,
    '#EXT-X-STREAM-INF:BANDWIDTH=1150000,AVERAGE-BANDWIDTH=820000,RESOLUTION=854x480,CODECS="avc1.4d401e",FRAME-RATE=30.000',
    `/api/media/hls/480p/index.m3u8?token=${encodedHlsToken}`,
    '#EXT-X-STREAM-INF:BANDWIDTH=2150000,AVERAGE-BANDWIDTH=1520000,RESOLUTION=1280x720,CODECS="avc1.64001f",FRAME-RATE=30.000',
    `/api/media/hls/720p/index.m3u8?token=${encodedHlsToken}`,
    '#EXT-X-STREAM-INF:BANDWIDTH=4280000,AVERAGE-BANDWIDTH=2800000,RESOLUTION=1920x1080,CODECS="avc1.640029",FRAME-RATE=30.000',
    `/api/media/hls/1080p/index.m3u8?token=${encodedHlsToken}`,
    "",
  ].join("\n");
}

export function buildSignedHlsBundle(): HlsBundle {
  // 4-hour TTL ensures active hero playback & looping never hit token expiry
  const { token: hlsToken } = createMediaToken("hls", 14400);
  const { token: desktopToken } = createMediaToken("desktop", 14400);
  const { token: mobileToken } = createMediaToken("mobile", 14400);
  const { token: sdToken } = createMediaToken("mobile-480", 14400);
  const { token: lowToken } = createMediaToken("mobile-360", 14400);

  const encHls = encodeURIComponent(hlsToken);
  const raw = getRawVariantPlaylists();

  const masterPlaylist = buildMasterPlaylist(encHls);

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
    standardInitialSegUrls: [
      `/api/media/hls/480p/seg_000.seg?token=${encHls}`,
      `/api/media/hls/480p/seg_001.seg?token=${encHls}`,
    ],
    lowInitialSegUrls: [
      `/api/media/hls/360p/seg_000.seg?token=${encHls}`,
      `/api/media/hls/360p/seg_001.seg?token=${encHls}`,
    ],
    desktopMp4Url: `/api/media/hero?token=${encodeURIComponent(desktopToken)}`,
    mobileMp4Url: `/api/media/hero?token=${encodeURIComponent(mobileToken)}`,
    sdMp4Url: `/api/media/hero?token=${encodeURIComponent(sdToken)}`,
    lowMp4Url: `/api/media/hero?token=${encodeURIComponent(lowToken)}`,
  };
}
