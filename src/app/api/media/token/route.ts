import { NextResponse } from "next/server";
import { createMediaToken, type VideoVariant } from "@/lib/mediaToken";

export async function GET(request: Request) {
  const fetchSite = request.headers.get("sec-fetch-site");
  if (fetchSite === "cross-site") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { searchParams } = new URL(request.url);
  const requested = searchParams.get("v");
  const variant: VideoVariant =
    requested === "mobile"
      ? "mobile"
      : requested === "hls"
      ? "hls"
      : "desktop";

  const { token, expiresAt } = createMediaToken(variant, 7200);
  const encoded = encodeURIComponent(token);

  const url =
    variant === "hls"
      ? `/api/media/hls/master.m3u8?token=${encoded}`
      : `/api/media/hero?token=${encoded}`;

  return NextResponse.json(
    {
      url,
      expiresAt,
      variant,
    },
    {
      headers: {
        "Cache-Control": "no-store, no-cache, must-revalidate, private",
        "X-Content-Type-Options": "nosniff",
      },
    }
  );
}
