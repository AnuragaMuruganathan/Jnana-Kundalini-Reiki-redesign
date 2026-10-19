import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHead from "@/components/PageHead";
import Reveal from "@/components/Reveal";
import Parallax from "@/components/Parallax";
import Contact from "@/components/Contact";
import BaliMap from "@/components/BaliMap";
import { alternates, getDict, isLocale } from "@/i18n/config";
import { img, waLink } from "@/lib/site";

type P = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDict(locale).pages.about;
  return { title: t.title, description: t.sub, alternates: alternates(locale, "/about") };
}

export default async function About({ params }: P) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const d = getDict(locale);
  const t = d.pages.about;
  const [healer, artist, illness, path] = t.chapters;

  return (
    <>
      <PageHead title={t.title} sub={t.sub} photo={t.img} alt={t.alt} position="50% 25%">
        <a href={waLink()} target="_blank" rel="noopener" className="btn btn-wine">
          {d.nav.book}
        </a>
      </PageHead>

      <Reveal chakra={2} className="bg-paper text-ink-dark">
        <div className="grid md:grid-cols-12">
          <div className="wrap section flex flex-col justify-center md:col-span-6 md:pr-12">
            <h2 data-r className="text-title text-wine">
              {healer.title}
            </h2>
            <p data-r className="mt-4 max-w-[44ch] text-lead leading-[1.55]">
              {healer.body}
            </p>
            <dl data-r className="mt-8 grid grid-cols-2 gap-3">
              {d.master.facts.map(([k, v]) => (
                <div key={k} className="bg-paper-2 p-4">
                  <dt className="text-small text-soft-dark">{k}</dt>
                  <dd className="mt-1 font-display text-lead leading-tight text-wine">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div data-r className="flex items-center justify-center bg-wine p-8 md:col-span-6">
            <BaliMap label={d.master.mapLabel} place={d.master.ubud} />
          </div>
        </div>
      </Reveal>

      <Reveal chakra={3} className="bg-ground">
        <div className="grid gap-3 p-3 md:grid-cols-12">
          <div data-wipe className="relative aspect-square md:col-span-7 md:aspect-auto md:min-h-[600px]">
            <Image src={img[t.img2].src} alt={t.alt2} fill sizes="(min-width: 768px) 58vw, 100vw" className="object-cover" />
          </div>
          <div className="flex flex-col justify-center bg-raised p-6 md:col-span-5 md:p-10 xl:p-14">
            <h2 data-r className="text-title text-ink">
              {artist.title}
            </h2>
            <p data-r className="mt-4 text-lead leading-[1.55] text-ink">
              {artist.body}
            </p>
          </div>
        </div>
      </Reveal>

      <Reveal chakra={4} className="bg-wine text-ink">
        <div className="grid md:grid-cols-12">
          <div className="wrap section flex flex-col justify-center md:col-span-7">
            <h2 data-r className="text-title">
              {illness.title}
            </h2>
            <p data-r className="mt-4 max-w-[46ch] text-lead leading-[1.55]">
              {illness.body}
            </p>
            <h2 data-r className="mt-12 text-title">
              {path.title}
            </h2>
            <p data-r className="mt-4 max-w-[46ch] text-lead leading-[1.55]">
              {path.body}
            </p>
          </div>
          <Parallax
            src={img[t.img3].src}
            alt={t.alt3}
            sizes="(min-width: 768px) 42vw, 100vw"
            position="50% 15%"
            className="aspect-[4/5] md:col-span-5 md:aspect-auto"
          />
        </div>
      </Reveal>

      <Contact t={d.contact} chakra={5} />
    </>
  );
}
