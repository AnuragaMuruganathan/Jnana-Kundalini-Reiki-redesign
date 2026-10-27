import Image from "next/image";
import Reveal from "./Reveal";
import type { Dict } from "@/i18n/en";
import { img, type ImgKey } from "@/lib/site";

/** The sessions set like a printed card: a scalloped paper sheet on a photograph of the place. */
export default function SessionSheet({ t, bg = "shrineNight" }: { t: Dict["sessions"]; bg?: ImgKey }) {
  return (
    <Reveal id="healing" className="section screen relative overflow-hidden lg:py-[3svh]">
      <Image src={img[bg].src} alt={t.bgAlt} fill sizes="100vw" className="object-cover object-[30%_40%]" />
      {/* A light wash evens out the photograph behind the scalloped edge */}
      <div aria-hidden className="absolute inset-0 bg-ground/35" />
      <div className="wrap relative grid md:grid-cols-12">
        <div
          data-r
          className="scallop bg-paper px-6 py-12 text-center text-ink-dark sm:px-12 md:col-span-7 md:col-start-6 md:px-16 md:py-16 lg:col-span-6 lg:col-start-7 lg:py-[4svh]"
        >
          <h2 className="text-title text-wine lg:text-[min(var(--text-title),6.5svh)]">{t.title}</h2>
          <p className="mt-3 text-small text-soft-dark">{t.note}</p>

          <div className="mx-auto mt-10 flex max-w-[440px] flex-col gap-10 lg:mt-[3svh] lg:gap-[2.4svh]">
            {t.groups.map((g) => (
              <div key={g.name}>
                <h3 className="text-lead text-wine">{g.name}</h3>
                <ul className="mt-4 flex flex-col gap-4 text-left lg:mt-[1.5svh] lg:gap-[1.5svh]">
                  {g.items.map((it) => (
                    <li key={it.name}>
                      <div className="flex items-baseline justify-between gap-4">
                        <span className="font-display text-lead leading-snug">{it.name}</span>
                        <span className="tnum shrink-0 font-display text-body text-wine">{it.meta}</span>
                      </div>
                      <p className="mt-1 text-small leading-[1.5] text-soft-dark">{it.desc}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-10 text-small text-soft-dark lg:mt-[3svh]">
            {t.footer.map((f) => (
              <p key={f}>{f}</p>
            ))}
          </div>
        </div>
      </div>
    </Reveal>
  );
}
