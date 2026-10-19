"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { img, type ImgKey } from "@/lib/site";

const HOLD = 5600;

/** Signature move: the principal photograph quietly changes, like light shifting in a room. */
export default function HeroPhotos({ keys, alts, pauseLabel, playLabel }: { keys: ImgKey[]; alts: string[]; pauseLabel: string; playLabel: string }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  // Highest slide index allowed to mount. Only the first photo loads with the page; the next one
  // is fetched after the page has settled, so the other slides don't compete with the LCP image.
  const [reach, setReach] = useState(0);

  useEffect(() => {
    if (i > 0) setReach((r) => Math.max(r, Math.min(i + 1, keys.length - 1)));
  }, [i, keys.length]);

  useEffect(() => {
    const t = setTimeout(() => setReach((r) => Math.max(r, 1)), 2000);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setReduced(true);
      return;
    }
    if (paused) return;
    let t: ReturnType<typeof setInterval> | undefined;
    const start = () => {
      t = setInterval(() => setI((v) => (v + 1) % keys.length), HOLD);
    };
    const vis = () => {
      clearInterval(t);
      if (!document.hidden) start();
    };
    start();
    document.addEventListener("visibilitychange", vis);
    return () => {
      clearInterval(t);
      document.removeEventListener("visibilitychange", vis);
    };
  }, [keys.length, paused]);

  return (
    <>
      {keys.map((k, n) => n <= reach && (
        <Image
          key={k}
          src={img[k].src}
          alt={n === i ? alts[n] : ""}
          aria-hidden={n === i ? undefined : true}
          fill
          priority={n === 0}
          sizes="(min-width: 1024px) 50vw, 100vw"
          className={`object-cover transition-opacity duration-[1600ms] ease-in-out ${n === i ? "opacity-100" : "opacity-0"}`}
          style={n === i && !paused ? { animation: `drift ${HOLD + 1600}ms linear both` } : undefined}
        />
      ))}
      {!reduced && (
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          className="absolute right-3 top-3 z-10 flex size-11 items-center justify-center rounded-full bg-ground text-ink transition-colors hover:bg-raised"
        >
          <span className="sr-only">{paused ? playLabel : pauseLabel}</span>
          <svg aria-hidden viewBox="0 0 24 24" className="size-4" fill="currentColor">
            {paused ? <path d="M8 5v14l11-7z" /> : <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />}
          </svg>
        </button>
      )}
    </>
  );
}
