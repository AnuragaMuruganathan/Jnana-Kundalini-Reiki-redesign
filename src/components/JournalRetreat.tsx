import Image from "next/image";
import Link from "next/link";
import Reveal from "./Reveal";
import { articles } from "@/content/articles";
import { href, type Locale } from "@/i18n/config";
import type { Dict } from "@/i18n/en";
import { img, waLink } from "@/lib/site";
import { articleImage } from "@/lib/articleImage";

export default function JournalRetreat({ locale, t }: { locale: Locale; t: Dict["journal"] }) {
  return (
    <Reveal className="bg-paper text-ink-dark">
      <div className="grid md:grid-cols-12">
        <div className="wrap section md:col-span-7">
          <div className="flex items-end justify-between gap-6">
            <h2 data-r className="text-title text-wine">
              {t.heading}
            </h2>
            <Link data-r href={href(locale, "/journal")} className="link mb-2 font-display text-body text-wine">
              {t.all}
            </Link>
          </div>
          <ul className="mt-8 flex flex-col gap-3">
            {articles.map((a) => {
              const im = articleImage(a);
              return (
                <li data-r key={a.slug}>
                  <Link
                    href={href(locale, `/journal/${a.slug}`)}
                    className="group grid grid-cols-[96px_1fr] items-center gap-5 bg-paper-2 p-3 transition-colors hover:bg-ink-dark hover:text-ink sm:grid-cols-[150px_1fr_auto] sm:gap-6"
                  >
                    <span className="relative block aspect-square overflow-hidden sm:aspect-[4/3]">
                      <Image
                        src={im.src}
                        alt=""
                        fill
                        sizes="150px"
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                    </span>
                    <span className="font-display text-lead leading-tight">{a.title[locale]}</span>
                    <span className="hidden pr-3 font-display text-body text-wine group-hover:text-accent-hi sm:block">{t.read}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="relative min-h-[420px] md:col-span-5">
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
