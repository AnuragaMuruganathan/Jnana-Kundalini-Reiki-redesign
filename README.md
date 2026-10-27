# Jnana Kundalini Reiki — website

Next.js 15 (App Router) rebuild of jnanakundalinireikibali.com, in English (`/en`) and Japanese (`/ja`). It is a single page per language: the header links jump to its sections (`#reiki`, `#healing`, `#about`, `#faqs`, `#journal`, `#retreats`, `#contact`).

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Where things live

| What | File |
| --- | --- |
| Page sections, in order | `src/app/[locale]/page.tsx` |
| All page copy, English | `src/i18n/en.ts` |
| All page copy, Japanese | `src/i18n/ja.ts` (same shape as English, type-checked) |
| Phone, WhatsApp, socials, address, photo list | `src/lib/site.ts` |
| Journal articles | `src/content/articles.ts` |
| Colours, type sizes, buttons | `src/app/globals.css` (`@theme` block) |
| Fonts | `src/app/fonts.ts` (Itim); Japanese (Klee One) loads via `src/lib/jaFonts.ts` |
| Old URL redirects (GoDaddy pages and the former per-topic pages, now sections), language detection | `src/middleware.ts` |
| Photos: originals (original site assets, metadata stripped) | `assets/photos/` |
| Photos: resized WebP served by the site (generated, don't edit) | `public/images/`, listed in `src/lib/images.json` |

## Design notes

- Palette kept from the original site: charcoal `#161616`, light paper sections, wine `#7A4250` headings, mauve `#A86F7D` accent.
- One typeface everywhere: Itim, the closest web font to the rounded hand of the logo. Japanese text falls back to Klee One, its hand-drawn match.
- The contact card composes a WhatsApp message from the chosen session and place.
- Motion: GSAP ScrollTrigger reveals and parallax, Lenis smooth scroll, Motion for the menu, lightbox and composer. Everything respects `prefers-reduced-motion`.

## Images

Photos are resized ahead of time, so the site never uses the Vercel Image Optimization service (or its quota).

1. Put the original in `assets/photos/` and add it to `img` in `src/lib/site.ts` as `/images/<file>`.
2. Run `npm run images`. It writes WebP files at 128–1920 px wide into `public/images/` (never larger than the original), plus the 1200×630 `og.jpg` social card, and records the widths in `src/lib/images.json`.
3. Commit both. `image-loader.ts` points each `next/image` srcset entry at the right file, so `sizes` still decides what a phone or desktop downloads.

Resized files are cached for a year, so give a replaced photo a new filename.

## Adding a journal article

Add an entry to `src/content/articles.ts` with a `slug`, `date`, an image (a key from `img` in `src/lib/site.ts` or `{ src, w, h }`), and the title/body/alt in both languages. Articles appear in full in the Journal section, so keep them short. Itim has no accented letters such as ā, so write transliterations without them.
