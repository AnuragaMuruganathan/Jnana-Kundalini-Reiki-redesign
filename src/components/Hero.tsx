import Link from "next/link";
import HeroPhotos from "./HeroPhotos";
import { href, type Locale } from "@/i18n/config";
import type { Dict } from "@/i18n/en";
import { waLink } from "@/lib/site";

export default function Hero({ locale, t }: { locale: Locale; t: Dict["hero"] }) {
  return (
    <section data-chakra={1} className="grid gap-3 p-3 pt-[76px] md:pt-[84px] lg:h-svh lg:min-h-[680px] lg:grid-cols-2">
      <div className="relative order-first h-[40svh] overflow-hidden bg-raised md:h-[62svh] lg:order-last lg:h-auto">
        <HeroPhotos keys={["heroShiva", "waterTemple2", "ceremonyCircle", "sessionCanopy2"]} alts={t.photoAlts} pauseLabel={t.pause} playLabel={t.play} />
        <div className="absolute inset-x-0 bottom-0 hidden h-14 items-center justify-between gap-4 bg-ground px-4 text-small text-soft md:flex md:px-5">
          <span className="truncate">{t.barLeft}</span>
          <span className="truncate text-right">{t.barRight}</span>
        </div>
      </div>

      <div className="flex flex-col justify-center bg-raised px-5 pb-10 pt-8 md:px-10 md:py-14 xl:px-14">
        <h1 translate="no" className="rise max-w-[11ch] text-hero text-ink" style={{ ["--d" as string]: 80 }}>
          Jnana Kundalini Reiki
        </h1>
        <p
          className="rise mt-3 font-script text-[clamp(2.5rem,4.4vw,4.25rem)] leading-[1.1] text-accent-hi [text-wrap:balance]"
          style={{ ["--d" as string]: 260 }}
        >
          {t.headline}
        </p>
        <p className="rise mt-5 max-w-[40ch] text-lead leading-[1.55] text-ink" style={{ ["--d" as string]: 420 }}>
          {t.sub}
        </p>
        <div
          className="rise mt-8 flex w-full flex-col items-start gap-4 sm:w-auto sm:flex-row sm:items-center sm:gap-6"
          style={{ ["--d" as string]: 560 }}
        >
          <Link href={href(locale, "/healing")} className="btn btn-wine w-full sm:w-auto">
            {t.cta}
          </Link>
          <a href={waLink()} target="_blank" rel="noopener" className="link font-display text-body text-ink hover:text-accent-hi max-sm:self-center">
            {t.secondary}
          </a>
        </div>
      </div>
    </section>
  );
}
