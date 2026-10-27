"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { href, type Locale } from "@/i18n/config";
import type { Dict } from "@/i18n/en";
import { img, site, waLink } from "@/lib/site";

export default function Header({ locale, t }: { locale: Locale; t: Dict["nav"] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    // While the menu is open the page behind it is inert, so Tab stays inside the menu
    const behind = [document.getElementById("main"), document.querySelector("footer")];
    document.documentElement.style.overflow = "hidden";
    behind.forEach((el) => el?.setAttribute("inert", ""));
    const esc = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    // The menu is phone/tablet only; close it if the window grows to desktop width
    const wide = window.matchMedia("(min-width: 1024px)");
    const onWide = () => wide.matches && setOpen(false);
    window.addEventListener("keydown", esc);
    wide.addEventListener("change", onWide);
    return () => {
      document.documentElement.style.overflow = "";
      behind.forEach((el) => el?.removeAttribute("inert"));
      window.removeEventListener("keydown", esc);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  const other: Locale = locale === "en" ? "ja" : "en";
  const switchHref = pathname.replace(/^\/(en|ja)(?=\/|$)/, `/${other}`) || `/${other}`;

  // Sections of the one page, in page order. Plain anchors so the jump stays on the page (and works from the 404 page too).
  const at = (id: string) => `${href(locale)}#${id}`;
  const links = [
    { href: at("reiki"), label: t.reiki },
    { href: at("healing"), label: t.healing },
    { href: at("about"), label: t.about },
    { href: at("faqs"), label: t.faqs },
    { href: at("journal"), label: t.journal },
  ];

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 bg-ground"
    >
      <div className="wrap flex h-16 items-center justify-between gap-6 md:h-[72px]">
        <Link href={href(locale)} className="group flex items-center gap-3" aria-label={site.name}>
          <span className="relative block size-10 overflow-hidden rounded-full md:size-11">
            <Image
              src={img.logo.src}
              alt=""
              fill
              sizes="44px"
              className="object-cover object-[50%_35%] transition-transform duration-700 group-hover:scale-110"
              priority
            />
          </span>
          <span translate="no" className="font-display text-lead leading-none tracking-[0.01em] max-[359px]:text-body">
            Jnana Kundalini Reiki
          </span>
        </Link>

        <nav aria-label={t.mainLabel} className="hidden items-center gap-7 lg:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="link font-display text-body transition-colors hover:text-accent-hi">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 md:gap-4">
          <Link
            href={switchHref}
            hrefLang={other}
            lang={other}
            onClick={() => { document.cookie = `NEXT_LOCALE=${other}; path=/; max-age=31536000; samesite=lax`; }}
            className="link hidden font-display text-body hover:text-accent-hi sm:inline"
          >
            {t.language}
          </Link>
          <a href={waLink()} target="_blank" rel="noopener" className="btn btn-wine btn-sm hidden md:inline-flex">
            {t.book}
          </a>
          <button
            type="button"
            ref={toggle}
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="flex size-11 items-center justify-center rounded-full transition-colors hover:bg-raised lg:hidden"
          >
            <span className="sr-only">{open ? t.close : t.menu}</span>
            <span aria-hidden className="relative block h-3 w-6">
              <span
                className={`absolute left-0 h-0.5 w-6 bg-ink transition-[top,transform] duration-300 ${open ? "top-1.5 rotate-45" : "top-0"}`}
              />
              <span
                className={`absolute left-0 h-0.5 w-6 bg-ink transition-[top,transform] duration-300 ${open ? "top-1.5 -rotate-45" : "top-3"}`}
              />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <m.nav
            id="mobile-menu"
            data-lenis-prevent
            aria-label={t.mainLabel}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
            transition={{ duration: 0.3 }}
            className="wrap fixed inset-x-0 bottom-0 top-16 flex flex-col justify-between overflow-y-auto overscroll-contain bg-ground pb-[max(24px,env(safe-area-inset-bottom))] pt-6 lg:hidden"
          >
            <ul className="flex flex-col gap-1">
              {[{ href: at("main"), label: t.home }, ...links, { href: at("retreats"), label: t.retreats }].map(
                (l, i) => (
                  <m.li
                    key={l.href}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 + i * 0.05, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <a href={l.href} onClick={() => setOpen(false)} className="block py-1.5 font-display text-sub leading-tight">
                      {l.label}
                    </a>
                  </m.li>
                ),
              )}
            </ul>
            <div className="mt-8 flex flex-col gap-3">
              <a href={waLink()} target="_blank" rel="noopener" className="btn btn-wine w-full">
                {t.book}
              </a>
              <Link href={switchHref} hrefLang={other} lang={other} onClick={() => { document.cookie = `NEXT_LOCALE=${other}; path=/; max-age=31536000; samesite=lax`; }} className="btn w-full bg-raised text-ink">
                {t.language}
              </Link>
            </div>
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
