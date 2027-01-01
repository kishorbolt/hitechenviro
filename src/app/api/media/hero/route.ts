import fs from "fs";
import fsPromises from "fs/promises";
import path from "path";
import { Readable } from "stream";
import { verifyMediaToken, type VideoVariant } from "@/lib/mediaToken";

export const runtime = "nodejs";

function resolveVideoFileName(variant: VideoVariant): string {
  switch (variant) {
    case "mobile-360":
      return "hitech-aerial-360p.mp4";
    case "mobile-480":
      return "hitech-aerial-480p.mp4";
    case "mobile":
      return "hitech-aerial-720p.mp4";
    default:
      return "hitech-aerial-1080p.mp4";
  }
}

async function handleHeroMediaRequest(request: Request, headOnly: boolean) {
  const fetchSite = request.headers.get("sec-fetch-site");
  if (fetchSite === "cross-site") {
    return new Response("Forbidden", { status: 403 });
  }

  const { searchParams } = new URL(request.url);
  const token = searchParams.get("token");
  const verification = verifyMediaToken(token);

  if (!verification.valid) {
    return new Response("Unauthorized or expired playback token", {
      status: 401,
      headers: {
        "Cache-Control": "no-store",
      },
    });
  }

  const fileName = resolveVideoFileName(verification.variant);
  const filePath = path.join(
    /*turbopackIgnore: true*/ process.cwd(),
    "private-media",
    "videos",
    fileName
  );

  let stat;
  try {
    stat = await fsPromises.stat(/*turbopackIgnore: true*/ filePath);
  } catch {
    return new Response("Media not found", { status: 404 });
  }

  const fileSize = stat.size;
  const rangeHeader = request.headers.get("range");

  const commonHeaders: Record<string, string> = {
    "Content-Type": "video/mp4",
    "Accept-Ranges": "bytes",
    "Content-Disposition": "inline",
    "Cache-Control":
      "public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400",
    "X-Content-Type-Options": "nosniff",
    "X-Robots-Tag": "noindex, noarchive",
  };

  if (headOnly) {
    return new Response(null, {
      status: 200,
      headers: {
        ...commonHeaders,
        "Content-Length": String(fileSize),
      },
    });
  }

  let start = 0;
  let requestedEnd = fileSize - 1;
  let status = 200;

  if (rangeHeader) {
    const match = /^bytes=(\d+)-(\d*)$/.exec(rangeHeader.trim());
    if (!match) {
      return new Response("Invalid Range", {
        status: 416,
        headers: {
          "Content-Range": `bytes */${fileSize}`,
        },
      });
    }

    start = Number(match[1]);
    requestedEnd = match[2] ? Number(match[2]) : fileSize - 1;
    status = 206;

    if (start >= fileSize || start > requestedEnd) {
      return new Response("Range Not Satisfiable", {
        status: 416,
        headers: {
          "Content-Range": `bytes */${fileSize}`,
        },
      });
    }
  } else if (fileSize > 3.5 * 1024 * 1024) {
    status = 206;
  }

  // Smaller initial range chunk on 360p/480p (~600 KB) and 720p/1080p (~1.2 MB)
  // for fast first-frame decode, while keeping all chunks under Vercel's 4.5 MB limit.
  const isCompactVariant =
    verification.variant === "mobile-360" ||
    verification.variant === "mobile-480";
  const chunkLimit =
    start === 0
      ? Math.floor((isCompactVariant ? 0.6 : 1.2) * 1024 * 1024)
      : Math.floor(3.0 * 1024 * 1024);
  const end = Math.min(requestedEnd, start + chunkLimit - 1, fileSize - 1);
  const chunkSize = end - start + 1;

  const nodeStream = fs.createReadStream(/*turbopackIgnore: true*/ filePath, {
    start,
    end,
    highWaterMark: 128 * 1024,
  });

  request.signal?.addEventListener(
    "abort",
    () => {
      nodeStream.destroy();
    },
    { once: true }
  );

  const webStream = Readable.toWeb(nodeStream) as ReadableStream;

  return new Response(webStream, {
    status,
    headers: {
      ...commonHeaders,
      ...(status === 206
        ? { "Content-Range": `bytes ${start}-${end}/${fileSize}` }
        : {}),
      "Content-Length": String(chunkSize),
    },
  });
}

export async function GET(request: Request) {
  return handleHeroMediaRequest(request, false);
}

export async function HEAD(request: Request) {
  return handleHeroMediaRequest(request, true);
}
