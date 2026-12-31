import fs from "fs";
import path from "path";
import { Readable } from "stream";
import { verifyMediaToken } from "@/lib/mediaToken";

export const runtime = "nodejs";

export async function GET(request: Request) {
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

  const fileName =
    verification.variant === "mobile"
      ? "hitech-aerial-720p.mp4"
      : "hitech-aerial-1080p.mp4";
  const filePath = path.join(
    /*turbopackIgnore: true*/ process.cwd(),
    "private-media",
    "videos",
    fileName
  );

  if (!fs.existsSync(/*turbopackIgnore: true*/ filePath)) {
    return new Response("Media not found", { status: 404 });
  }

  const stat = fs.statSync(/*turbopackIgnore: true*/ filePath);
  const fileSize = stat.size;
  const rangeHeader = request.headers.get("range");

  const commonHeaders: Record<string, string> = {
    "Content-Type": "video/mp4",
    "Accept-Ranges": "bytes",
    "Content-Disposition": "inline",
    "Cache-Control": "private, max-age=3600",
    "X-Content-Type-Options": "nosniff",
    "X-Robots-Tag": "noindex, noarchive",
  };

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

    const start = Number(match[1]);
    const requestedEnd = match[2] ? Number(match[2]) : fileSize - 1;
    // Keep chunks under 3.5 MB so Vercel Serverless 4.5 MB response limit is never hit
    const maxChunk = Math.floor(3.5 * 1024 * 1024) - 1;
    const end = Math.min(requestedEnd, start + maxChunk, fileSize - 1);

    if (start >= fileSize || start > end) {
      return new Response("Range Not Satisfiable", {
        status: 416,
        headers: {
          "Content-Range": `bytes */${fileSize}`,
        },
      });
    }

    const chunkSize = end - start + 1;
    const nodeStream = fs.createReadStream(/*turbopackIgnore: true*/ filePath, {
      start,
      end,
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
      status: 206,
      headers: {
        ...commonHeaders,
        "Content-Range": `bytes ${start}-${end}/${fileSize}`,
        "Content-Length": String(chunkSize),
      },
    });
  }

  const nodeStream = fs.createReadStream(/*turbopackIgnore: true*/ filePath);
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
      ...commonHeaders,
      "Content-Length": String(fileSize),
    },
  });
}
