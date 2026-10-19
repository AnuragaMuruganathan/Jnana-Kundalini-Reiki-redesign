"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** A photograph that drifts inside its frame as the page scrolls past it. */
export default function Parallax({
  src,
  alt,
  sizes = "100vw",
  className = "",
  amount = 12,
  priority,
  position,
}: {
  src: string;
  alt: string;
  sizes?: string;
  className?: string;
  amount?: number;
  priority?: boolean;
  /** object-position, so faces stay in frame */
  position?: string;
}) {
  const frame = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        inner.current,
        { yPercent: -amount / 2 },
        {
          yPercent: amount / 2,
          ease: "none",
          scrollTrigger: { trigger: frame.current, start: "top bottom", end: "bottom top", scrub: true },
        },
      );
    });
    return () => mm.revert();
  });

  return (
    <div ref={frame} className={`relative overflow-hidden ${className}`}>
      <div ref={inner} className="absolute -inset-y-[8%] inset-x-0">
        <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" style={position ? { objectPosition: position } : undefined} priority={priority} />
      </div>
    </div>
  );
}
