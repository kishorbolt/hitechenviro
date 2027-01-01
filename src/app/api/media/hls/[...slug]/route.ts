import fs from "fs/promises";
import path from "path";
import { verifyMediaToken } from "@/lib/mediaToken";

export const runtime = "nodejs";

const ALLOWED_QUALITIES = new Set(["1080p", "720p", "480p"]);
const SEGMENT_PATTERN = /^seg_\d{3}\.seg$/;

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
    "Cache-Control": "public, max-age=3600, s-maxage=3600",
    "X-Content-Type-Options": "nosniff",
    "X-Robots-Tag": "noindex, noarchive",
  };

  // 1. Master adaptive playlist (ordered ascending: 480p -> 720p -> 1080p)
  if (slug.length === 1 && slug[0] === "master.m3u8") {
    const masterPlaylist = [
      "#EXTM3U",
      "#EXT-X-VERSION:3",
      "#EXT-X-INDEPENDENT-SEGMENTS",
      '#EXT-X-STREAM-INF:BANDWIDTH=1050000,AVERAGE-BANDWIDTH=850000,RESOLUTION=854x480,CODECS="avc1.4d401e",FRAME-RATE=30.000',
      `/api/media/hls/480p/index.m3u8?token=${encodedToken}`,
      '#EXT-X-STREAM-INF:BANDWIDTH=2200000,AVERAGE-BANDWIDTH=1800000,RESOLUTION=1280x720,CODECS="avc1.64001f",FRAME-RATE=30.000',
      `/api/media/hls/720p/index.m3u8?token=${encodedToken}`,
      '#EXT-X-STREAM-INF:BANDWIDTH=4000000,AVERAGE-BANDWIDTH=3400000,RESOLUTION=1920x1080,CODECS="avc1.640029",FRAME-RATE=30.000',
      `/api/media/hls/1080p/index.m3u8?token=${encodedToken}`,
      "",
    ].join("\n");

    const body = Buffer.from(masterPlaylist, "utf8");
    return new Response(body, {
      status: 200,
      headers: {
        ...securityHeaders,
        "Content-Type": "application/vnd.apple.mpegurl; charset=utf-8",
        "Content-Length": String(body.byteLength),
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

    let raw: string;
    try {
      raw = await fs.readFile(/*turbopackIgnore: true*/ playlistPath, "utf8");
    } catch {
      return new Response("Playlist not found", { status: 404 });
    }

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

    const body = Buffer.from(signed, "utf8");
    return new Response(body, {
      status: 200,
      headers: {
        ...securityHeaders,
        "Content-Type": "application/vnd.apple.mpegurl; charset=utf-8",
        "Content-Length": String(body.byteLength),
        "Content-Disposition": "inline",
      },
    });
  }

  // 3. Individual 2-second MPEG-TS segment (.seg extension for Vercel NFT tracing)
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

    let segmentBytes: Buffer;
    try {
      segmentBytes = await fs.readFile(/*turbopackIgnore: true*/ segPath);
    } catch {
      return new Response("Segment not found", { status: 404 });
    }

    return new Response(new Uint8Array(segmentBytes), {
      status: 200,
      headers: {
        ...securityHeaders,
        "Content-Type": "video/mp2t",
        "Content-Length": String(segmentBytes.byteLength),
        "Content-Disposition": "inline",
      },
    });
  }

  return new Response("Not found", { status: 404 });
}
