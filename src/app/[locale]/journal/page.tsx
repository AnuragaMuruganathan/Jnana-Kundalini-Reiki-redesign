import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHead from "@/components/PageHead";
import Reveal from "@/components/Reveal";
import Contact from "@/components/Contact";
import { articles } from "@/content/articles";
import { alternates, getDict, href, isLocale } from "@/i18n/config";
import { articleImage } from "@/lib/articleImage";
import { waLink } from "@/lib/site";

type P = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDict(locale).pages.journal;
  return { title: t.title, description: t.sub, alternates: alternates(locale, "/journal") };
}

export default async function Journal({ params }: P) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const d = getDict(locale);
  const t = d.pages.journal;
  const fmt = new Intl.DateTimeFormat(locale === "ja" ? "ja-JP" : "en-GB", { dateStyle: "long", timeZone: "UTC" });

  return (
    <>
      <PageHead title={t.title} sub={t.sub} photo="shrineNight" alt={t.alt} position="45% 40%">
        <a href={waLink()} target="_blank" rel="noopener" className="btn btn-wine">
          {d.nav.book}
        </a>
      </PageHead>

      <Reveal chakra={2} className="bg-paper p-3 text-ink-dark">
        <ul className="grid gap-3 md:grid-cols-2">
          {articles.map((a) => {
            const im = articleImage(a);
            return (
              <li data-r key={a.slug}>
                <Link href={href(locale, `/journal/${a.slug}`)} className="group block bg-paper-2 transition-colors hover:bg-wine hover:text-ink">
                  <span className="relative block aspect-[16/10] overflow-hidden">
                    <Image
                      src={im.src}
                      alt={a.alt[locale]}
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-105"
                    />
                  </span>
                  <span className="flex flex-col gap-2 p-6 md:p-8">
                    <span className="font-display text-sub leading-tight">{a.title[locale]}</span>
                    <span className="line-clamp-3 text-body">{a.body[locale][0]}</span>
                    <time dateTime={a.date} className="text-small opacity-80">
                      {fmt.format(new Date(a.date))}
                    </time>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </Reveal>

      <Contact t={d.contact} chakra={3} />
    </>
  );
}
