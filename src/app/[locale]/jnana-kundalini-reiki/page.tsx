import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHead from "@/components/PageHead";
import Reveal from "@/components/Reveal";
import Contact from "@/components/Contact";
import { alternates, getDict, isLocale } from "@/i18n/config";
import { img, waLink } from "@/lib/site";

type P = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDict(locale).pages.reiki;
  return { title: t.title, description: t.kanjiNote, alternates: alternates(locale, "/jnana-kundalini-reiki") };
}

export default async function Reiki({ params }: P) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const d = getDict(locale);
  const t = d.pages.reiki;

  return (
    <>
      <PageHead title={t.title} sub={t.sub} photo={t.img} alt={t.alt}>
        <a href={waLink()} target="_blank" rel="noopener" className="btn btn-wine">
          {d.nav.book}
        </a>
      </PageHead>


      <Reveal chakra={2} className="section bg-paper text-ink-dark">
        <div className="wrap grid items-center gap-8 md:grid-cols-12">
          <p data-r lang="ja" className="font-display text-[clamp(6rem,17vw,15rem)] leading-none text-wine md:col-span-5">
            {t.kanji}
          </p>
          <div className="md:col-span-7">
            <p data-r className="max-w-[30ch] text-sub leading-[1.3] font-display">
              {t.kanjiNote}
            </p>
            <p data-r className="mt-6 max-w-[46ch] text-lead leading-[1.55] text-soft-dark">
              {t.namesLine}
            </p>
          </div>
        </div>
      </Reveal>

      <section data-chakra={3} className="bg-ground">
        <div className="grid md:grid-cols-12">
          <div className="md:col-span-5 md:py-[var(--section)] md:pl-[var(--gutter)]">
            <div className="relative aspect-[4/3] md:sticky md:top-24">
              <Image src={img[t.img2].src} alt={t.alt2} fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
            </div>
          </div>
          <div className="wrap section md:col-span-7">
            <Reveal as="div">
              <h2 data-r className="text-title text-ink">
                {t.factsHeading}
              </h2>
            </Reveal>
            <ul className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2 md:mt-10">
            {t.facts.map((f) => (
              <Reveal as="li" key={f.title}>
                <h3 data-r className="text-sub text-accent-hi">
                  {f.title}
                </h3>
                <p data-r className="mt-3 text-body text-ink">
                  {f.body}
                </p>
              </Reveal>
            ))}
            </ul>
          </div>
        </div>
      </section>

      <Contact t={d.contact} chakra={4} />
    </>
  );
}
