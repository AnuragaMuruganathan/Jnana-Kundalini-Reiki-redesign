import type Lenis from "lenis";

/** The page's smooth-scroll instance, shared so other components scroll through it instead of fighting it. */
export const scroller: { lenis: Lenis | null } = { lenis: null };
