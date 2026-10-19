"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Props = React.HTMLAttributes<HTMLElement> & {
  as?: "section" | "div" | "header" | "article" | "aside" | "li";
  /** data-chakra index (1–7) marks a section on the chakra rail */
  chakra?: number;
};

/**
 * Staggers every child marked [data-r] (heading, then text, then picture) as the block enters.
 * Content is rendered visible on the server; the hidden state is only applied once JS runs.
 * Children marked [data-wipe] enter with a clip-path wipe from the bottom instead.
 */
export default function Reveal({ as: Tag = "section", chakra, children, ...rest }: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const items = el.querySelectorAll<HTMLElement>("[data-r]");
        if (items.length) {
          gsap.from(items, {
            y: 28,
            opacity: 0,
            duration: 0.9,
            ease: "power3.out",
            stagger: 0.08,
            scrollTrigger: { trigger: el, start: "top 82%", once: true },
          });
        }
        el.querySelectorAll<HTMLElement>("[data-wipe]").forEach((w) => {
          gsap.fromTo(
            w,
            { clipPath: "inset(100% 0 0 0)" },
            {
              clipPath: "inset(0% 0 0 0)",
              duration: 1.1,
              ease: "power3.inOut",
              scrollTrigger: { trigger: w, start: "top 88%", once: true },
            },
          );
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref as never} data-chakra={chakra} {...rest}>
      {children}
    </Tag>
  );
}
