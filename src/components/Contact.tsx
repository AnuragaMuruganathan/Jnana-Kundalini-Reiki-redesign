import Reveal from "./Reveal";
import Composer from "./Composer";
import type { Dict } from "@/i18n/en";
import { site } from "@/lib/site";

/** The close of every page: visit details beside the WhatsApp composer, on the dark ground so it runs straight into the footer. */
export default function Contact({ t, chakra }: { t: Dict["contact"]; chakra?: number }) {
  const social = [
    { href: site.instagram.url, name: "Instagram", handle: site.instagram.handle },
    { href: site.tiktok.url, name: "TikTok", handle: site.tiktok.handle },
    { href: site.line.url, name: "LINE", handle: site.line.id },
  ];
  return (
    <Reveal chakra={chakra} id="contact" className="section bg-ground text-ink">
      <div className="wrap grid gap-10 md:grid-cols-12 md:gap-12">
        <div className="md:col-span-5">
          <h2 data-r className="text-title text-accent-hi">
            {t.title}
          </h2>
          <address data-r className="mt-5 text-lead not-italic leading-[1.5]">
            {site.address.line1}
            <br />
            {site.address.line2}
          </address>
          <dl data-r className="mt-6 flex max-w-[420px] flex-col divide-y divide-ink/15 border-y border-ink/15">
            {t.rows.map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 py-2.5 text-body">
                <dt className="text-soft">{k}</dt>
                <dd className="tnum font-display">{v}</dd>
              </div>
            ))}
          </dl>
          <div data-r className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 font-display text-body">
            <a href={`tel:${site.phoneTel}`} className="tnum text-accent-hi underline decoration-accent-hi/35 underline-offset-[0.3em] hover:decoration-accent-hi">
              {site.phoneDisplay}
            </a>
            <a href={site.mapUrl} target="_blank" rel="noopener" className="text-accent-hi underline decoration-accent-hi/35 underline-offset-[0.3em] hover:decoration-accent-hi">
              {t.directions}
            </a>
          </div>
          <ul data-r className="mt-6 flex flex-col gap-1.5 text-body">
            {social.map((s) => (
              <li key={s.name}>
                <a href={s.href} target="_blank" rel="noopener" translate="no" className="underline decoration-ink/25 underline-offset-[0.3em] hover:decoration-accent-hi">
                  {s.name} <span className="text-soft">{s.handle}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div data-r className="self-start bg-paper p-6 text-ink-dark sm:p-8 md:col-span-7 lg:col-span-6 lg:col-start-7">
          <Composer t={t.composer} />
        </div>
      </div>
    </Reveal>
  );
}
