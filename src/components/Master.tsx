import Image from "next/image";
import Link from "next/link";
import Reveal from "./Reveal";
import type { Dict } from "@/i18n/en";
import { img } from "@/lib/site";

export default function Master({ t, aboutHref }: { t: Dict["master"]; aboutHref: string }) {
  return (
    <Reveal chakra={5} className="section bg-paper text-ink-dark">
      <div className="wrap grid gap-8 md:grid-cols-12 md:items-center md:gap-12">
        <div data-r className="relative aspect-[4/5] overflow-hidden md:col-span-5">
          <Image src={img.wayanUbud.src} alt={t.alt} fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover object-top" />
        </div>

        <div className="md:col-span-7">
          <h2 data-r className="text-title text-wine">
            {t.heading}
          </h2>
          <p data-r className="mt-5 max-w-[46ch] text-lead leading-[1.5]">
            {t.lead}
          </p>
          <p data-r className="mt-6 max-w-[46ch] border-l-2 border-wine pl-5 text-body leading-[1.6] text-soft-dark">
            {t.overlay}
          </p>
          <dl data-r className="mt-8 grid max-w-[560px] grid-cols-2 gap-3">
            {t.facts.map(([k, v]) => (
              <div key={k} className="bg-paper-2 p-4">
                <dt className="text-small text-soft-dark">{k}</dt>
                <dd className="mt-1 font-display text-lead leading-tight text-wine">{v}</dd>
              </div>
            ))}
          </dl>
          <div data-r className="mt-8">
            <Link href={aboutHref} className="btn btn-wine">
              {t.link}
            </Link>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
