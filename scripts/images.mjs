// Resizes the original photos in assets/photos into public/images, so the site never needs an
// image optimisation service. Run after adding or replacing a photo: npm run images
//
// Each photo gets a WebP at every width on the ladder below its own width, plus one at its own
// width (capped at the largest step). src/lib/images.json records which widths exist; the image
// loader (image-loader.ts) reads it to point each srcset entry at the right file.
import { mkdir, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const SRC = path.join(root, "assets/photos");
const OUT = path.join(root, "public/images");
const MANIFEST = path.join(root, "src/lib/images.json");

// Keep in step with images.deviceSizes + images.imageSizes in next.config.ts
const LADDER = [128, 384, 640, 1080, 1440, 1920];
const QUALITY = 74;

// Social preview card: 1200x630 JPEG, the format every platform accepts
const OG = { from: "hero-shiva.jpg", to: "og.jpg", w: 1200, h: 630 };

await rm(OUT, { recursive: true, force: true });
await mkdir(OUT, { recursive: true });

const files = (await readdir(SRC)).filter((f) => /\.(jpe?g|png|webp)$/i.test(f)).sort();
const manifest = {};
let total = 0;

for (const file of files) {
  const input = path.join(SRC, file);
  const { width } = await sharp(input).metadata();
  const base = path.parse(file).name;
  const top = Math.min(width, LADDER.at(-1));
  const widths = [...LADDER.filter((w) => w < top), top];

  for (const w of widths) {
    const info = await sharp(input)
      .rotate()
      .resize({ width: w, withoutEnlargement: true })
      .webp({ quality: QUALITY, effort: 6 })
      .toFile(path.join(OUT, `${base}-${w}.webp`));
    total += info.size;
  }
  manifest[`/images/${file}`] = { base: `/images/${base}`, widths };
}

const og = await sharp(path.join(SRC, OG.from))
  .rotate()
  .resize({ width: OG.w, height: OG.h, fit: "cover", position: sharp.strategy.attention })
  .jpeg({ quality: 80, mozjpeg: true })
  .toFile(path.join(OUT, OG.to));
total += og.size;

await writeFile(MANIFEST, JSON.stringify(manifest, null, 2) + "\n");
console.log(`${files.length} photos -> ${Object.values(manifest).reduce((n, m) => n + m.widths.length, 0) + 1} files, ${(total / 1024 / 1024).toFixed(1)} MB`);
