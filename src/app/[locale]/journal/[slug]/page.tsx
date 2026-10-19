import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Reveal from "@/components/Reveal";
import Contact from "@/components/Contact";
import { articles, getArticle } from "@/content/articles";
import { alternates, getDict, href, isLocale, locales } from "@/i18n/config";
import { articleImage } from "@/lib/articleImage";

type P = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return locales.flatMap((locale) => articles.map((a) => ({ locale, slug: a.slug })));
}

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { locale, slug } = await params;
  const a = getArticle(slug);
  if (!isLocale(locale) || !a) return {};
  return {
    title: a.title[locale],
    description: a.body[locale][0],
    alternates: alternates(locale, `/journal/${slug}`),
    openGraph: { title: a.title[locale], description: a.body[locale][0], images: [articleImage(a).src], type: "article", locale: locale === "ja" ? "ja_JP" : "en_US" },
  };
}

export default async function Post({ params }: P) {
  const { locale, slug } = await params;
  const a = getArticle(slug);
  if (!isLocale(locale) || !a) notFound();
  const d = getDict(locale);
  const im = articleImage(a);
  const fmt = new Intl.DateTimeFormat(locale === "ja" ? "ja-JP" : "en-GB", { dateStyle: "long", timeZone: "UTC" });

  return (
    <>
      <article data-chakra={1} className="bg-paper pb-[var(--section)] pt-[108px] text-ink-dark md:pt-[132px]">
        <header className="wrap">
          <div className="mx-auto max-w-[720px]">
            <Link href={href(locale, "/journal")} className="rise link font-display text-body text-wine" style={{ ["--d" as string]: 40 }}>
              <span aria-hidden>← </span>
              {d.pages.journal.back}
            </Link>
            <h1 className="rise mt-6 text-title text-wine" style={{ ["--d" as string]: 100 }}>
              {a.title[locale]}
            </h1>
            <time dateTime={a.date} className="rise mt-4 block text-small text-soft-dark" style={{ ["--d" as string]: 180 }}>
              {fmt.format(new Date(a.date))}
            </time>
          </div>
        </header>
        <div className="wrap mt-10">
          <div className="relative mx-auto aspect-[16/9] max-w-[1040px] overflow-hidden">
            <Image src={im.src} alt={a.alt[locale]} fill priority sizes="(min-width: 1100px) 1040px, 100vw" className="object-cover" />
          </div>
        </div>
        <div className="wrap mt-10">
          <div className="mx-auto flex max-w-[720px] flex-col gap-5 text-lead leading-[1.7]">
            {a.body[locale].map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </article>

      <Reveal chakra={2} className="bg-ground p-3">
        <ul className="grid gap-3">
          {articles
            .filter((x) => x.slug !== a.slug)
            .map((x) => (
              <li data-r key={x.slug}>
                <Link
                  href={href(locale, `/journal/${x.slug}`)}
                  className="group flex items-center justify-between gap-6 bg-raised p-6 font-display text-sub leading-tight transition-colors hover:bg-wine md:p-8"
                >
                  {x.title[locale]}
                  <span className="shrink-0 text-body text-accent-hi">{d.journal.read}</span>
                </Link>
              </li>
            ))}
        </ul>
      </Reveal>

      <Contact t={d.contact} chakra={3} />
    </>
  );
}
