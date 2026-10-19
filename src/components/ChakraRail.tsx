"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { scroller } from "@/lib/lenis";

/**
 * Seven chakras on the right edge, one per section of the page.
 * As in the attunement, a chakra once opened does not close again:
 * dots light as their section is reached and stay lit when scrolling back up.
 */
export default function ChakraRail({ names, label }: { names: string[]; label: string }) {
  const pathname = usePathname();
  const [sections, setSections] = useState<HTMLElement[]>([]);
  const [opened, setOpened] = useState(0);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    setOpened(0);
    setCurrent(0);
    const found = Array.from(document.querySelectorAll<HTMLElement>("[data-chakra]")).sort(
      (a, b) => Number(a.dataset.chakra) - Number(b.dataset.chakra),
    );
    setSections(found);
    if (!found.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const n = Number((e.target as HTMLElement).dataset.chakra);
          setCurrent(n);
          setOpened((o) => Math.max(o, n));
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    found.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [pathname]);

  if (sections.length < 3) return null;

  const go = (n: number) => {
    const el = sections.find((s) => Number(s.dataset.chakra) === n);
    if (!el) return;
    if (scroller.lenis) scroller.lenis.scrollTo(el, { offset: -72 });
    else el.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
  };

  return (
    <nav
      aria-label={label}
      aria-hidden={current <= 1 || undefined}
      inert={current <= 1 || undefined}
      className={`fixed right-3 top-1/2 z-40 hidden -translate-y-1/2 transition-opacity duration-500 lg:block xl:right-5 ${current <= 1 ? "pointer-events-none opacity-0" : "opacity-100"}`}
    >
      <ol className="flex flex-col-reverse items-center gap-3 rounded-full bg-sunk/70 px-2 py-3">
        {names.slice(0, sections.length).map((name, i) => {
          const n = i + 1;
          const lit = n <= opened;
          const here = n === current;
          return (
            <li key={name} className="group relative flex">
              <button
                type="button"
                onClick={() => go(n)}
                aria-current={here ? "true" : undefined}
                className="flex size-6 items-center justify-center rounded-full"
              >
                <span className="sr-only">{name}</span>
                <span
                  aria-hidden
                  className={`block rounded-full transition-[width,height,background-color] duration-700 ease-out-soft ${
                    here ? "size-3.5" : "size-2"
                  } ${lit ? "bg-accent-hi" : "bg-ink/25"} group-hover:bg-accent`}
                />
              </button>
              <span
                aria-hidden
                className="pointer-events-none absolute right-8 top-1/2 -translate-y-1/2 translate-x-1 whitespace-nowrap rounded-full bg-raised px-3 py-1 font-display text-small opacity-0 transition-[opacity,transform] duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-within:opacity-100"
              >
                {name}
              </span>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
