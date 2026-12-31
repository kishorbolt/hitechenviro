import fs from "fs";
import path from "path";
import { Readable } from "stream";
import { verifyMediaToken } from "@/lib/mediaToken";

export const runtime = "nodejs";

const ALLOWED_QUALITIES = new Set(["1080p", "720p", "480p"]);
const SEGMENT_PATTERN = /^seg_\d{3}\.ts$/;

export async function GET(
  request: Request,
  context: { params: Promise<{ slug: string[] }> }
) {
  const fetchSite = request.headers.get("sec-fetch-site");
  if (fetchSite === "cross-site") {
    return new Response("Forbidden", { status: 403 });
  }

  const { searchParams } = new URL(request.url);
  const token = searchParams.get("token");
  const verification = verifyMediaToken(token);

  if (!verification.valid || !token) {
    return new Response("Unauthorized or expired playback token", {
      status: 401,
      headers: { "Cache-Control": "no-store" },
    });
  }

  const { slug } = await context.params;
  const encodedToken = encodeURIComponent(token);

  const securityHeaders = {
    "Cache-Control": "private, max-age=3600",
    "X-Content-Type-Options": "nosniff",
    "X-Robots-Tag": "noindex, noarchive",
  };

  // 1. Master adaptive playlist
  if (slug.length === 1 && slug[0] === "master.m3u8") {
    const masterPlaylist = [
      "#EXTM3U",
      "#EXT-X-VERSION:3",
      "#EXT-X-INDEPENDENT-SEGMENTS",
      '#EXT-X-STREAM-INF:BANDWIDTH=2400000,AVERAGE-BANDWIDTH=2000000,RESOLUTION=1280x720,CODECS="avc1.64001f",FRAME-RATE=30.000',
      `/api/media/hls/720p/index.m3u8?token=${encodedToken}`,
      '#EXT-X-STREAM-INF:BANDWIDTH=4800000,AVERAGE-BANDWIDTH=4200000,RESOLUTION=1920x1080,CODECS="avc1.640029",FRAME-RATE=30.000',
      `/api/media/hls/1080p/index.m3u8?token=${encodedToken}`,
      '#EXT-X-STREAM-INF:BANDWIDTH=1150000,AVERAGE-BANDWIDTH=950000,RESOLUTION=854x480,CODECS="avc1.4d401e",FRAME-RATE=30.000',
      `/api/media/hls/480p/index.m3u8?token=${encodedToken}`,
      "",
    ].join("\n");

    return new Response(masterPlaylist, {
      status: 200,
      headers: {
        ...securityHeaders,
        "Content-Type": "application/vnd.apple.mpegurl; charset=utf-8",
        "Content-Disposition": "inline",
      },
    });
  }

  // 2. Quality variant playlist
  if (
    slug.length === 2 &&
    ALLOWED_QUALITIES.has(slug[0]) &&
    slug[1] === "index.m3u8"
  ) {
    const quality = slug[0];
    const playlistPath = path.join(
      /*turbopackIgnore: true*/ process.cwd(),
      "private-media",
      "hls",
      quality,
      "index.m3u8"
    );

    if (!fs.existsSync(/*turbopackIgnore: true*/ playlistPath)) {
      return new Response("Playlist not found", { status: 404 });
    }

    const raw = fs.readFileSync(/*turbopackIgnore: true*/ playlistPath, "utf8");
    const signed = raw
      .split(/\r?\n/)
      .map((line) => {
        const trimmed = line.trim();
        if (SEGMENT_PATTERN.test(trimmed)) {
          return `/api/media/hls/${quality}/${trimmed}?token=${encodedToken}`;
        }
        return line;
      })
      .join("\n");

    return new Response(signed, {
      status: 200,
      headers: {
        ...securityHeaders,
        "Content-Type": "application/vnd.apple.mpegurl; charset=utf-8",
        "Content-Disposition": "inline",
      },
    });
  }

  // 3. Individual 2-second MPEG-TS segment
  if (
    slug.length === 2 &&
    ALLOWED_QUALITIES.has(slug[0]) &&
    SEGMENT_PATTERN.test(slug[1])
  ) {
    const quality = slug[0];
    const segmentName = slug[1];
    const segPath = path.join(
      /*turbopackIgnore: true*/ process.cwd(),
      "private-media",
      "hls",
      quality,
      segmentName
    );

    if (!fs.existsSync(/*turbopackIgnore: true*/ segPath)) {
      return new Response("Segment not found", { status: 404 });
    }

    const stat = fs.statSync(/*turbopackIgnore: true*/ segPath);
    const nodeStream = fs.createReadStream(/*turbopackIgnore: true*/ segPath);
    request.signal?.addEventListener(
      "abort",
      () => {
        nodeStream.destroy();
      },
      { once: true }
    );
    const webStream = Readable.toWeb(nodeStream) as ReadableStream;

    return new Response(webStream, {
      status: 200,
      headers: {
        ...securityHeaders,
        "Content-Type": "video/mp2t",
        "Content-Length": String(stat.size),
        "Content-Disposition": "inline",
      },
    });
  }

  return new Response("Not found", { status: 404 });
}
