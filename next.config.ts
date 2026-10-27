import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Photos are resized ahead of time (npm run images) and served as static files, so no request
    // goes through the Vercel Image Optimization service or counts against its quota. The custom
    // loader keeps responsive srcset/sizes working, which `unoptimized: true` would drop.
    loader: "custom",
    loaderFile: "./image-loader.ts",
    // The widths prepared by scripts/images.mjs (its LADDER); keep the two in step.
    deviceSizes: [640, 1080, 1440, 1920],
    imageSizes: [128, 384],
  },
  async headers() {
    return [
      {
        // Resized files never change in place (a new photo gets a new filename), so cache for a year.
        source: "/images/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default nextConfig;
