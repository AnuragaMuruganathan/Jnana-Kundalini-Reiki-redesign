import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { href, type Locale } from "@/i18n/config";
import type { Dict } from "@/i18n/en";
import { img, site, waLink } from "@/lib/site";

function Arrow({ up = false }: { up?: boolean }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 16 16"
      className={`size-[0.8em] shrink-0 transition-transform duration-300 ease-out-soft ${
        up ? "-rotate-90 group-hover:-translate-y-0.5" : "-rotate-45 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      }`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M2 8h12M9 3l5 5-5 5" />
    </svg>
  );
}

const icon = {
  whatsapp: (
    <path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3Zm-3.1 5.2c.2 0 .4 0 .5.4l.7 1.6c.1.2 0 .4-.1.6l-.5.6c-.1.1-.2.3 0 .5a7 7 0 0 0 3.5 3c.2.1.4.1.5-.1l.7-.8c.1-.2.3-.2.5-.1l1.6.8c.2.1.3.2.3.4 0 .9-.6 1.8-1.6 2-.9.2-2.4 0-4.5-1.6a10 10 0 0 1-2.8-3.4c-.6-1.2-.4-2.3.3-3.1.3-.4.6-.4.9-.4Z" />
  ),
  instagram: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" />
    </>
  ),
  tiktok: <path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5M14 3c.4 2.6 2.1 4.2 4.5 4.5" />,
  line: (
    <>
      <path d="M12 4C7 4 3 7.2 3 11.1c0 3.5 3.1 6.4 7.4 7l-.4 2.4 3.6-2.4C18 17.5 21 14.6 21 11.1 21 7.2 17 4 12 4Z" />
      <path d="M7.5 9.5v3.2h1.8M10.8 9.5v3.2M12.6 12.7V9.5l2.2 3.2V9.5M18 9.5h-1.8v3.2H18M16.2 11.1H18" strokeWidth="1.1" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" />
      <circle cx="12" cy="10" r="2.3" />
    </>
  ),
};

function Icon({ children, className = "size-6", filled = false }: { children: ReactNode; className?: string; filled?: boolean }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className={className}
      fill={filled ? "currentColor" : "none"}
      stroke={filled ? "none" : "currentColor"}
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}

/** Fine botanical line drawing, drifting off the right edge. */
function Sprig({ className }: { className: string }) {
  return (
    <svg aria-hidden viewBox="0 0 160 320" className={className} fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round">
      <path d="M150 318C120 250 96 170 104 4" />
      <path d="M118 250c-30-6-58-26-74-54 30 4 58 22 74 54Z" />
      <path d="M118 250c-14-14-40-30-74-54" strokeWidth=".6" />
      <path d="M108 180c-26-14-46-40-52-70 26 12 46 38 52 70Z" />
      <path d="M108 180c-10-18-28-40-52-70" strokeWidth=".6" />
      <path d="M104 110c-14-20-18-50-12-78 18 20 20 50 12 78Z" />
      <path d="M126 290c10-34 6-70-14-102" strokeWidth=".6" />
      <path d="M112 214c20-10 34-30 40-56-22 10-36 30-40 56Z" />
    </svg>
  );
}

function Lotus() {
  return (
    <svg aria-hidden viewBox="0 0 40 24" className="h-6 w-10 text-accent" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round">
      <path d="M20 3c-3 4-3.5 9 0 15 3.5-6 3-11 0-15Z" />
      <path d="M20 18c-4-3-8-8-8.5-12 4.5 1 7.5 5 8.5 12ZM20 18c4-3 8-8 8.5-12-4.5 1-7.5 5-8.5 12Z" />
      <path d="M20 19c-6 0-11-3-14-8 5 .2 10 3 14 8Zm0 0c6 0 11-3 14-8-5 .2-10 3-14 8Z" />
      <path d="M8 21h24" strokeLinecap="round" />
    </svg>
  );
}

function Label({ children }: { children: ReactNode }) {
  return (
    <h2 className="mb-4 font-display text-small uppercase tracking-[0.22em] text-accent [:lang(ja)_&]:tracking-[0.08em]">
      {children}
    </h2>
  );
}

/** The close of every page: a photographed invitation, then the ways in. */
export default function Footer({ locale, t }: { locale: Locale; t: Dict }) {
  const f = t.footer;
  const explore = [
    { href: href(locale), label: t.nav.home },
    { href: href(locale, "/jnana-kundalini-reiki"), label: t.nav.reiki },
    { href: href(locale, "/retreats"), label: t.nav.retreats },
    { href: href(locale, "/healing"), label: t.nav.healing },
    { href: href(locale, "/journal"), label: t.nav.journal },
    { href: href(locale, "/faqs"), label: t.nav.faqs },
  ];
  const about = [
    { href: href(locale, "/about"), label: t.nav.about },
    { href: `${href(locale)}#contact`, label: f.contact },
  ];
  const social = [
    { href: site.instagram.url, name: "Instagram", icon: icon.instagram },
    { href: site.tiktok.url, name: "TikTok", icon: icon.tiktok },
    { href: site.line.url, name: "LINE", icon: icon.line },
  ];

  return (
    <footer className="relative overflow-hidden bg-raised text-ink">
      {/* Soft blooms of colour at the left edge */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 -top-24 size-[28rem] rounded-full bg-wine/25 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 -left-32 size-[24rem] rounded-full bg-wine/20 blur-3xl"
      />

      {/* Invitation */}
      <div className="relative border-b border-ink/15">
        <div className="absolute inset-y-0 right-0 w-full md:w-[52%] lg:w-[46%]">
          <Image
            src="/images/footer-frangipani.jpg"
            alt=""
            fill
            sizes="(min-width: 768px) 52vw, 100vw"
            className="object-cover object-right [mask-image:linear-gradient(to_right,transparent,#000_35%)] max-md:opacity-35 max-md:[mask-image:linear-gradient(to_bottom,#000,transparent)]"
          />
        </div>
        <div className="wrap relative flex flex-col gap-7 py-12 md:flex-row md:items-center md:gap-[5vw] md:py-12 lg:px-[max(var(--gutter),7.5vw)]">
          <div>
            <p className="max-w-[12ch] font-body text-[clamp(2.5rem,4.4vw,4.25rem)] leading-[1.06] tracking-[-0.01em] [:lang(ja)_&]:max-w-[8.6em] [:lang(ja)_&]:text-[clamp(2rem,3.6vw,3.25rem)]">
              {f.head[0]}
              <em className="text-accent-hi">{f.head[1]}</em>
              {f.head[2]}
            </p>
            <p className="mt-4 max-w-[31rem] text-lead leading-[1.45] text-ink/85">{f.sub}</p>
          </div>
          <a
            href={waLink()}
            target="_blank"
            rel="noopener"
            className="group btn !min-h-14 shrink-0 self-start bg-wine !px-7 font-body text-ink shadow-[0_10px_30px_-12px_rgba(0,0,0,.6)] hover:bg-accent md:self-auto"
          >
            <Icon className="size-6" filled>
              {icon.whatsapp}
            </Icon>
            {t.nav.book}
            <Arrow />
          </a>
        </div>
      </div>

      {/* The ways in */}
      <div className="relative">
        <Sprig className="pointer-events-none absolute -right-8 top-2 hidden h-[300px] text-accent/35 lg:block" />
        <div className="wrap grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.45fr_0.7fr_0.8fr_1.6fr] lg:gap-8 lg:px-[max(var(--gutter),5.8vw)] lg:pr-28">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href={href(locale)} className="group flex items-center gap-5">
              <span className="relative block size-[72px] shrink-0 overflow-hidden rounded-full ring-1 ring-ink/20">
                <Image src={img.logo.src} alt="" fill sizes="72px" className="object-cover object-[50%_35%]" />
              </span>
              <span className="flex flex-col gap-1.5">
                <span translate="no" className="font-body text-[1.5rem] leading-tight">
                  {site.name}
                </span>
                <span className="flex flex-wrap items-center gap-x-2.5 font-display text-small uppercase tracking-[0.2em] text-accent">
                  {f.tagline.map((w, i) => (
                    <span key={w} className="flex items-center gap-2.5">
                      {i > 0 && <span aria-hidden>•</span>}
                      {w}
                    </span>
                  ))}
                </span>
              </span>
            </Link>
            <p className="mt-4 max-w-[38ch] leading-[1.6] text-ink/85">{f.blurb}</p>
            <ul className="mt-6 flex gap-3">
              {social.map((s) => (
                <li key={s.name}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener"
                    aria-label={`${f.social} ${s.name}`}
                    className="flex size-12 items-center justify-center rounded-full bg-ink/[0.07] transition-colors duration-300 hover:bg-wine"
                  >
                    <Icon>{s.icon}</Icon>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-labelledby="footer-explore">
            <Label>
              <span id="footer-explore">{f.explore}</span>
            </Label>
            <ul className="flex flex-col gap-2">
              {explore.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="link">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="footer-about">
            <Label>
              <span id="footer-about">{f.about}</span>
            </Label>
            <ul className="flex flex-col gap-2">
              {about.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="link">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <Label>{f.location}</Label>
            <div className="flex gap-4">
              <Icon className="mt-1 size-5 shrink-0 text-accent">{icon.pin}</Icon>
              <div className="flex flex-col gap-3">
                <address className="not-italic leading-[1.55] xl:whitespace-nowrap">
                  {site.address.line1}
                  <br />
                  {site.address.line2}
                </address>
                <p className="text-ink/85">{f.appointment}</p>
                <a
                  href={site.mapUrl}
                  target="_blank"
                  rel="noopener"
                  className="group inline-flex items-center gap-2 self-start"
                >
                  <span className="border-b border-ink/70 pb-1 transition-colors group-hover:border-accent-hi">
                    {t.contact.directions}
                  </span>
                  <Arrow />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="wrap lg:px-[max(var(--gutter),5.8vw)]">
          <div className="grid items-center gap-5 border-t border-ink/15 py-6 text-small md:grid-cols-[1fr_auto_1fr]">
            <span className="text-ink/80">{f.rights}</span>
            <span className="flex flex-col items-center gap-1 max-md:order-first max-md:items-start">
              <Lotus />
              <span className="flex items-center gap-4 italic text-ink/85">
                <span aria-hidden className="h-px w-14 bg-ink/30 max-md:hidden" />
                {f.place}
                <span aria-hidden className="h-px w-14 bg-ink/30 max-md:hidden" />
              </span>
            </span>
            <a
              href="#main"
              className="group inline-flex items-center gap-2 justify-self-start md:justify-self-end"
            >
              <span className="border-b border-ink/70 pb-1 transition-colors group-hover:border-accent-hi">{f.top}</span>
              <Arrow up />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
