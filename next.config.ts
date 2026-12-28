import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: false,
  },
  outputFileTracingIncludes: {
    "/api/media/hero": [
      "./private-media/videos/*.mp4",
    ],
  },
};

export default nextConfig;
