import { NextResponse } from "next/server";
import { createMediaToken, type VideoVariant } from "@/lib/mediaToken";

export async function GET(request: Request) {
  const fetchSite = request.headers.get("sec-fetch-site");
  if (fetchSite === "cross-site") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { searchParams } = new URL(request.url);
  const requested = searchParams.get("v");

  let variant: VideoVariant = "desktop";
  if (requested === "mobile-360" || requested === "360p") {
    variant = "mobile-360";
  } else if (requested === "mobile-480" || requested === "480p") {
    variant = "mobile-480";
  } else if (requested === "mobile" || requested === "720p") {
    variant = "mobile";
  } else if (requested === "hls") {
    variant = "hls";
  }

  const { token, expiresAt } = createMediaToken(variant, 14400);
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
