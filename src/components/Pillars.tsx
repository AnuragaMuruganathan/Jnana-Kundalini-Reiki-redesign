import Image from "next/image";
import Reveal from "./Reveal";
import type { Dict } from "@/i18n/en";
import { img } from "@/lib/site";

export default function Pillars({ t }: { t: Dict["pillars"] }) {
  return (
    <section className="section screen bg-ground lg:content-stretch">
      <div className="wrap grid gap-10 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-5">
          {/* On desktop the photograph runs the full height of the pillar grid beside it, so neither column ends early */}
          <div className="relative aspect-[4/5] w-full overflow-hidden md:aspect-auto md:h-full md:min-h-[520px] lg:min-h-0">
            <Image src={img.attunement.src} alt={t.featureAlt} fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover object-[50%_30%]" />
          </div>
        </div>

        <div className="md:col-span-7 lg:flex lg:flex-col">
          <Reveal as="div">
            <h2 data-r className="text-title text-ink">
              {t.heading}
            </h2>
          </Reveal>
          {/* Desktop: each card spans three shared rows (photo, title, text), so photos side by side stay the same
              height and titles line up even when one wraps; the photo rows take whatever height is left */}
          <ol className="mt-8 grid gap-x-8 gap-y-10 sm:grid-cols-2 md:mt-10 lg:mt-6 lg:min-h-0 lg:flex-1 lg:grid-rows-[minmax(72px,1fr)_auto_auto_minmax(72px,1fr)_auto_auto] lg:gap-y-0">
            {t.rows.map((r, i) => (
              <Reveal as="li" key={r.title} className="flex flex-col lg:row-span-3 lg:grid lg:min-h-0 lg:grid-rows-subgrid">
                <div data-r className="relative aspect-[4/3] w-full overflow-hidden lg:aspect-auto">
                  <Image src={img[r.img].src} alt={r.alt} fill sizes="(min-width: 768px) 28vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                </div>
                <h3 data-r className="mt-5 text-sub text-accent-hi lg:mt-3">
                  {r.title}
                </h3>
                <p data-r className={`mt-2 max-w-[38ch] text-body text-ink ${i < 2 ? "lg:pb-6" : ""}`}>
                  {r.body}
                </p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
