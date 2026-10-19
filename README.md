# Jnana Kundalini Reiki — website

Next.js 15 (App Router) rebuild of jnanakundalinireikibali.com, in English (`/en`) and Japanese (`/ja`).

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Where things live

| What | File |
| --- | --- |
| All page copy, English | `src/i18n/en.ts` |
| All page copy, Japanese | `src/i18n/ja.ts` (same shape as English, type-checked) |
| Phone, WhatsApp, socials, address, photo list | `src/lib/site.ts` |
| Journal articles | `src/content/articles.ts` |
| Colours, type sizes, buttons | `src/app/globals.css` (`@theme` block) |
| Fonts | `src/app/fonts.ts` (Itim, Sacramento, Libre Baskerville); Japanese faces load in `src/components/JaFonts.tsx` |
| Old GoDaddy URL redirects, language detection | `src/middleware.ts` |
| Photos (original site assets, metadata stripped) | `public/images/` |

## Design notes

- Palette kept from the original site: charcoal `#161616`, light paper sections, wine `#7A4250` headings, mauve `#A86F7D` accent.
- Display type is Itim, the closest web font to the rounded hand of the logo; Sacramento echoes the logo's looping "Reiki" in the hero tagline; Libre Baskerville (from the original site) sets reading text.
- The seven dots on the right edge (desktop) are the seven chakras: each lights as its section is reached and stays lit, as the attunement promises.
- The contact card composes a WhatsApp message from the chosen session and place.
- Motion: GSAP ScrollTrigger reveals and parallax, Lenis smooth scroll, Motion for the menu, lightbox and composer. Everything respects `prefers-reduced-motion`.

## Adding a journal article

Add an entry to `src/content/articles.ts` with a `slug`, `date`, an image (a key from `img` in `src/lib/site.ts` or `{ src, w, h }`), and the title/body/alt in both languages. The pages are generated at build time.
