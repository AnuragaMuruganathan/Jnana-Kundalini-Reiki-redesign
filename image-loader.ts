import manifest from "./src/lib/images.json";

type Entry = { base: string; widths: number[] };
const photos: Record<string, Entry> = manifest;

/**
 * next/image loader for photos resized ahead of time by scripts/images.mjs.
 * Kept at the project root: on Windows, Turbopack cannot resolve a loaderFile path in a subfolder.
 * Picks the smallest prepared width that covers the requested one, so srcset and sizes still work
 * without the Vercel Image Optimization service.
 */
export default function imageLoader({ src, width }: { src: string; width: number; quality?: number }) {
  const p = photos[src];
  if (!p) return src;
  const w = p.widths.find((x) => x >= width) ?? p.widths[p.widths.length - 1];
  return `${p.base}-${w}.webp`;
}
