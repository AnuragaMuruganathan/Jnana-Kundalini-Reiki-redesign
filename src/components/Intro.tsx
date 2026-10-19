import Reveal from "./Reveal";
import type { Dict } from "@/i18n/en";

/* A quiet text-only band between the hero photographs and the pillars, so the page can breathe. */
export default function Intro({ t }: { t: Dict["intro"] }) {
  return (
    <Reveal chakra={2} className="section bg-paper text-ink-dark">
      <div className="wrap grid gap-6 md:grid-cols-12 md:items-end md:gap-10">
        <h2 data-r className="text-title text-wine md:col-span-6">
          {t.heading}
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-8 md:col-span-6">
          {t.captions.map((c) => (
            <p data-r key={c} className="max-w-[34ch] text-lead leading-[1.5] text-ink-dark">
              {c}
            </p>
          ))}
        </div>
      </div>
    </Reveal>
  );
}
