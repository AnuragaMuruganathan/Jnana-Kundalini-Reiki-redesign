import Image from "next/image";
import Reveal from "./Reveal";
import { articles } from "@/content/articles";
import type { Locale } from "@/i18n/config";
import type { Dict } from "@/i18n/en";
import { img, waLink } from "@/lib/site";
import { articleImage } from "@/lib/articleImage";

/** The articles are short, so they are read in full here beside the retreat card. */
export default function JournalRetreat({ locale, t }: { locale: Locale; t: Dict["journal"] }) {
  const fmt = new Intl.DateTimeFormat(locale === "ja" ? "ja-JP" : "en-GB", { dateStyle: "long", timeZone: "UTC" });
  return (
    <Reveal id="journal" className="screen bg-paper text-ink-dark lg:content-stretch">
      <div className="grid md:grid-cols-12">
        <div className="wrap section md:col-span-7 lg:flex lg:flex-col lg:justify-center lg:py-[clamp(28px,5svh,72px)]">
          <h2 data-r className="text-title text-wine">
            {t.heading}
          </h2>
          <ul className="mt-8 flex flex-col gap-3 lg:mt-[3svh]">
            {articles.map((a) => {
              const im = articleImage(a);
              return (
                <li data-r key={a.slug}>
                  <article className="grid gap-5 bg-paper-2 p-3 sm:grid-cols-[180px_1fr] sm:gap-6">
                    <span className="relative block aspect-[16/10] overflow-hidden sm:aspect-[4/3]">
                      <Image src={im.src} alt={a.alt[locale]} fill sizes="(min-width: 640px) 180px, 100vw" className="object-cover" />
                    </span>
                    <div className="flex flex-col gap-2 px-2 pb-3 sm:px-0 sm:py-2 sm:pr-3">
                      <h3 className="text-lead leading-tight">{a.title[locale]}</h3>
                      <time dateTime={a.date} className="text-small text-soft-dark">
                        {fmt.format(new Date(a.date))}
                      </time>
                      {a.body[locale].map((p) => (
                        <p key={p} className="text-body leading-[1.6] lg:leading-[1.5]">
                          {p}
                        </p>
                      ))}
                    </div>
                  </article>
                </li>
              );
            })}
          </ul>
        </div>

        <div id="retreats" className="relative min-h-[420px] md:col-span-5">
          <Image src={img.heartArch.src} alt={t.retreatAlt} fill sizes="(min-width: 768px) 42vw, 100vw" className="object-cover" />
          <div data-r className="absolute inset-x-3 bottom-3 bg-ground p-6 text-ink md:inset-x-auto md:right-3 md:w-[min(360px,calc(100%-24px))]">
            <h2 className="text-sub">{t.retreatTitle}</h2>
            <p className="mt-2 text-body">{t.retreatBody}</p>
            <a href={waLink(t.retreatTitle)} target="_blank" rel="noopener" className="btn btn-wine mt-5 w-full">
              {t.retreatCta}
            </a>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
