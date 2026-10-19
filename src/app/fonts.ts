import { Itim, Sacramento, Libre_Baskerville } from "next/font/google";

/* Itim: the closest match to the rounded hand of the logo's "Jnana Kundalini Reiki" line.
   Sacramento: the looping monoline of the logo's "Reiki", used once as the hero wordmark.
   Libre Baskerville: the original site's serif, kept for reading text. */
export const itim = Itim({ weight: "400", subsets: ["latin"], variable: "--font-itim", display: "swap" });
// Used only by the home hero wordmark, so it is not preloaded on every page.
export const sacramento = Sacramento({ weight: "400", subsets: ["latin"], variable: "--font-sacramento", display: "swap", preload: false });
export const baskerville = Libre_Baskerville({
  weight: "400",
  style: "normal",
  subsets: ["latin"],
  variable: "--font-baskerville",
  display: "swap",
});

/* Japanese faces (Klee One, Zen Old Mincho) come from Google Fonts via a <link> rendered only on /ja pages (see [locale]/layout.tsx). */
