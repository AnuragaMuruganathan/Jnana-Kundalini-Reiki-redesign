import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHead from "@/components/PageHead";
import Reveal from "@/components/Reveal";
import Contact from "@/components/Contact";
import { alternates, getDict, href, isLocale } from "@/i18n/config";
import { img, waLink } from "@/lib/site";

type P = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDict(locale).pages.retreats;
  return { title: t.title, description: t.sub, alternates: alternates(locale, "/retreats") };
}

export default async function Retreats({ params }: P) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const d = getDict(locale);
  const t = d.pages.retreats;

  return (
    <>
      <PageHead title={t.title} sub={t.sub} photo="heartArch2" alt={t.alt} position="50% 35%">
        <a href={waLink(t.title)} target="_blank" rel="noopener" className="btn btn-wine">
          {t.cta}
        </a>
      </PageHead>

      <Reveal chakra={2} className="section bg-paper text-ink-dark">
        <div className="wrap grid gap-8 md:grid-cols-12 md:gap-12">
          <h2 data-r className="text-title text-wine md:col-span-5">
            {t.detailsHeading}
          </h2>
          <div className="md:col-span-7">
            <dl data-r className="divide-y divide-ink-dark/10 border-y border-ink-dark/10">
              {t.details.map(([k, v]) => (
                <div key={k} className="grid gap-1 py-4 sm:grid-cols-[10rem_1fr] sm:items-baseline sm:gap-6">
                  <dt className="font-display text-lead text-wine">{k}</dt>
                  <dd className="text-lead leading-[1.5]">{v}</dd>
                </div>
              ))}
            </dl>
            <p data-r className="mt-6 max-w-[46ch] text-body text-soft-dark">
              {t.note}{" "}
              <Link href={href(locale, "/healing")} className="font-display text-wine underline decoration-wine/35 underline-offset-[0.3em] hover:decoration-wine">
                {t.noteLink}
              </Link>
            </p>
          </div>
        </div>
      </Reveal>

      <Reveal chakra={3} className="bg-ground p-3">
        <ul className="grid gap-3 md:h-[70svh] md:min-h-[480px] md:grid-cols-12">
          {t.imgs.map((im, i) => (
            <li
              key={im.img}
              data-r
              className={`relative aspect-[4/5] overflow-hidden md:aspect-auto ${i === 1 ? "md:col-span-6" : "md:col-span-3"}`}
            >
              <span data-wipe className="absolute inset-0 block">
                <Image
                  src={img[im.img].src}
                  alt={im.alt}
                  fill
                  sizes={i === 1 ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 100vw"}
                  className="object-cover"
                />
              </span>
            </li>
          ))}
        </ul>
      </Reveal>

      <Contact t={d.contact} chakra={4} />
    </>
  );
}
