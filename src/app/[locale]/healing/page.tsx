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
  const t = getDict(locale).pages.healing;
  return { title: t.title, description: t.sub, alternates: alternates(locale, "/healing") };
}

export default async function Healing({ params }: P) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const d = getDict(locale);
  const t = d.pages.healing;

  return (
    <>
      <PageHead title={t.title} sub={t.sub} photo="sessionCanopy" alt={t.alt} position="60% 40%">
        <a href={waLink()} target="_blank" rel="noopener" className="btn btn-wine">
          {d.nav.book}
        </a>
      </PageHead>

      {t.blocks.map((b, i) => (
        <Reveal key={b.title} chakra={i + 2} className={i % 2 ? "bg-ground" : "bg-paper text-ink-dark"}>
          <div className="grid md:grid-cols-12">
            <div className={`relative aspect-[4/5] md:col-span-5 md:aspect-auto md:min-h-[600px] ${i % 2 ? "md:order-last" : ""}`}>
              <Image src={img[b.img].src} alt={b.alt} fill sizes="(min-width: 768px) 42vw, 100vw" className="object-cover" />
            </div>
            <div className="wrap section flex flex-col justify-center md:col-span-7">
              <h2 data-r className={`text-title ${i % 2 ? "text-ink" : "text-wine"}`}>
                {b.title}
              </h2>
              <p data-r className="mt-5 max-w-[52ch] text-lead leading-[1.55]">
                {b.body}
              </p>
              <ul data-r className={`mt-8 grid max-w-[52ch] gap-x-8 gap-y-3 font-display text-body leading-snug lg:max-w-none lg:grid-cols-3 ${i % 2 ? "text-accent-hi" : "text-wine"}`}>
                {b.facts.map((f) => (
                  <li key={f} className="flex gap-3">
                    <span aria-hidden className={`mt-[0.45em] size-2 shrink-0 rounded-full ${i % 2 ? "bg-accent" : "bg-wine"}`} />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      ))}

      <Contact t={d.contact} chakra={4} />
    </>
  );
}
