import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: false,
  },
  outputFileTracingIncludes: {
    "/": ["./private-media/hls/**/*.m3u8"],
    "/api/media/hero": ["./private-media/videos/*.mp4"],
    "/api/media/hls/[...slug]": [
      "./private-media/hls/**/*.m3u8",
      "./private-media/hls/**/*.ts",
    ],
  },
};

export default nextConfig;
