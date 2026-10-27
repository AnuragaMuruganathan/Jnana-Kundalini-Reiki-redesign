import Reveal from "./Reveal";
import type { Dict } from "@/i18n/en";

export default function Faqs({ t }: { t: Dict["faqs"] }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: t.items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <Reveal id="faqs" className="section screen bg-paper text-ink-dark">
      <div className="wrap max-w-[960px]">
        <h2 data-r className="text-title text-wine">
          {t.title}
        </h2>
        {/* One answer open at a time (shared name), so the section keeps to one screen */}
        <div className="mt-8 flex flex-col border-t border-ink-dark/15">
          {t.items.map((f, i) => (
            <details data-r key={f.q} name="faqs" className="group border-b border-ink-dark/15" open={i === 0}>
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-6 py-5 font-display text-lead leading-snug text-ink-dark transition-colors hover:text-wine group-open:text-wine md:py-6 lg:py-[1.6svh] [&::-webkit-details-marker]:hidden">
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
              <p className="max-w-[60ch] pb-6 text-body leading-[1.6] md:pb-7 lg:pb-5">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </Reveal>
  );
}
