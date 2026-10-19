import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // One output format and a short size ladder keep Vercel's optimised-image cache small:
    // every format x width x quality combination is a separate stored transformation.
    formats: ["image/webp"],
    deviceSizes: [640, 828, 1080, 1440, 1920],
    imageSizes: [64, 128, 256, 384],
    qualities: [75],
    // Photos never change in place (a new photo gets a new filename), so cache for a year.
    minimumCacheTTL: 31536000,
  },
};

export default nextConfig;
