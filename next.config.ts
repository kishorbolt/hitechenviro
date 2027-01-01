import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: false,
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "hitechengineeringandenvirosolutionspvtltd.com",
          },
        ],
        destination: "https://www.hitechengineeringandenvirosolutionspvtltd.com/:path*",
        permanent: true,
      },
    ];
  },
  outputFileTracingIncludes: {
    "/": ["./private-media/hls/**/*.m3u8"],
    "/api/media/hero": ["./private-media/videos/*.mp4"],
    "/api/media/hls/**": [
      "./private-media/hls/**/*.m3u8",
      "./private-media/hls/**/*.seg",
    ],
  },
};

export default nextConfig;
