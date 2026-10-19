"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "motion/react";
import Reveal from "./Reveal";
import type { Dict } from "@/i18n/en";
import { img } from "@/lib/site";

/* Six photographs, none repeated from earlier on the page. Spans close flush:
   phone 2 columns (first and last tiles full width), desktop 12 columns × 3 rows. */
const spans = [
  "col-span-2 row-span-2 md:col-span-7 md:row-span-2",
  "col-span-1 row-span-1 md:col-span-5 md:row-span-1",
  "col-span-1 row-span-1 md:col-span-5 md:row-span-1",
  "col-span-1 row-span-1 md:col-span-4 md:row-span-1",
  "col-span-1 row-span-1 md:col-span-4 md:row-span-1",
  "col-span-2 row-span-1 md:col-span-4 md:row-span-1",
];
const sizes = [
  "(min-width: 768px) 58vw, 100vw",
  "(min-width: 768px) 42vw, 50vw",
  "(min-width: 768px) 42vw, 50vw",
  "(min-width: 768px) 33vw, 50vw",
  "(min-width: 768px) 33vw, 50vw",
  "(min-width: 768px) 33vw, 100vw",
];

export default function Gallery({ t, chakra }: { t: Dict["gallery"]; chakra?: number }) {
  const [open, setOpen] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const n = t.items.length;

  const show = (i: number) => {
    lastFocus.current = document.activeElement as HTMLElement;
    setOpen(i);
  };
  const close = useCallback(() => {
    setOpen(null);
    lastFocus.current?.focus();
  }, []);
  const step = useCallback((d: number) => setOpen((v) => (v === null ? v : (v + d + n) % n)), [n]);

  useEffect(() => {
    if (open === null) return;
    closeRef.current?.focus();
    document.documentElement.style.overflow = "hidden";
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "Tab" && dialogRef.current) {
        const f = dialogRef.current.querySelectorAll<HTMLElement>("button");
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", key);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", key);
    };
  }, [open, close, step]);

  const cur = open === null ? null : t.items[open];

  return (
    <Reveal chakra={chakra} className="section bg-ground">
      <ul className="wrap grid grid-flow-row-dense auto-rows-[44vw] grid-cols-2 gap-4 md:auto-rows-[clamp(200px,18vw,300px)] md:grid-cols-12 md:gap-5">
        {t.items.map((it, i) => (
          <li key={it.img} className={`group relative overflow-hidden bg-raised ${spans[i % spans.length]}`}>
            <button
              type="button"
              onClick={() => show(i)}
              aria-label={`${t.open}: ${it.cap}`}
              className="absolute inset-0 block size-full cursor-zoom-in focus-visible:outline-offset-[-3px]"
            >
              <span data-wipe className="absolute inset-0 block">
                <Image
                  src={img[it.img].src}
                  alt=""
                  fill
                  sizes={sizes[i % sizes.length]}
                  className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-105"
                />
              </span>
              <span
                aria-hidden
                className="absolute bottom-0 left-0 max-w-full translate-y-full bg-ground px-3 py-2 text-left text-small text-ink transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-y-0 group-focus-visible:translate-y-0"
              >
                {it.cap}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <AnimatePresence>
        {cur && open !== null && (
          <m.div
            role="dialog"
            aria-modal="true"
            aria-label={cur.cap}
            data-lenis-prevent
            ref={dialogRef}
            className="fixed inset-0 z-[90] flex flex-col overscroll-contain bg-sunk"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
            onClick={close}
          >
            <div className="wrap flex h-16 shrink-0 items-center justify-between">
              <span className="tnum font-display text-ink">
                {open + 1} / {n}
              </span>
              <button ref={closeRef} type="button" onClick={close} className="btn btn-sm bg-raised text-ink">
                {t.close}
              </button>
            </div>
            <div className="relative min-h-0 flex-1" onClick={(e) => e.stopPropagation()}>
              <AnimatePresence initial={false}>
                <m.div
                  key={cur.img}
                  className="absolute inset-0"
                  initial={{ opacity: 0, scale: 0.985 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Image src={img[cur.img].src} alt={cur.cap} fill sizes="100vw" className="object-contain" />
                </m.div>
              </AnimatePresence>
            </div>
            <div
              className="wrap flex h-20 shrink-0 items-center justify-between gap-4"
              onClick={(e) => e.stopPropagation()}
            >
              <button type="button" onClick={() => step(-1)} className="btn btn-sm bg-raised text-ink" aria-label={t.prev}>
                <Arrow dir={-1} />
              </button>
              <p className="text-center text-body text-ink">{cur.cap}</p>
              <button type="button" onClick={() => step(1)} className="btn btn-sm bg-raised text-ink" aria-label={t.next}>
                <Arrow dir={1} />
              </button>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </Reveal>
  );
}

function Arrow({ dir }: { dir: 1 | -1 }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={`size-5 ${dir < 0 ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
