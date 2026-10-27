import { Itim } from "next/font/google";

/* Itim: the closest match to the rounded hand of the logo's "Jnana Kundalini Reiki" line, used for all text. */
export const itim = Itim({ weight: "400", subsets: ["latin"], variable: "--font-itim", display: "swap" });

/* Japanese text uses Klee One, Itim's hand-drawn match, loaded via a <link> only on /ja pages (see [locale]/layout.tsx). */
