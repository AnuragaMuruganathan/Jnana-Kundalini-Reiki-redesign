import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHead from "@/components/PageHead";
import Reveal from "@/components/Reveal";
import Contact from "@/components/Contact";
import { alternates, getDict, isLocale } from "@/i18n/config";
import { waLink } from "@/lib/site";

type P = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDict(locale).pages.faqs;
  return { title: t.title, description: t.sub, alternates: alternates(locale, "/faqs") };
}

export default async function Faqs({ params }: P) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const d = getDict(locale);
  const t = d.pages.faqs;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: t.items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <>
      <PageHead title={t.title} sub={t.sub} photo={t.img} alt={t.alt} position="4% 50%">
        <a href={waLink()} target="_blank" rel="noopener" className="btn btn-wine">
          {d.nav.book}
        </a>
      </PageHead>


      <Reveal chakra={2} className="section bg-paper text-ink-dark">
        <div className="wrap max-w-[960px]">
          <div className="flex flex-col border-t border-ink-dark/15">
          {t.items.map((f, i) => (
            <details data-r key={f.q} className="group border-b border-ink-dark/15" open={i === 0}>
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-6 py-5 font-display text-lead leading-snug text-ink-dark transition-colors hover:text-wine group-open:text-wine md:py-6 [&::-webkit-details-marker]:hidden">
                {f.q}
                <svg
                  aria-hidden
                  viewBox="0 0 24 24"
                  className="size-6 shrink-0 text-wine transition-transform duration-500 group-open:rotate-45"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <path d="M12 5v14M5 12h14" strokeLinecap="round" />
                </svg>
              </summary>
              <p className="max-w-[60ch] pb-6 text-body leading-[1.6] md:pb-7">{f.a}</p>
            </details>
          ))}
          </div>
        </div>
      </Reveal>

      <Contact t={d.contact} chakra={3} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
