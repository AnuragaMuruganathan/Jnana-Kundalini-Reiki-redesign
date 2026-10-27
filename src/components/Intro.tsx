import Reveal from "./Reveal";
import type { Dict } from "@/i18n/en";

/* A quiet text-only band between the hero photographs and the pillars: what the word Reiki means. */
export default function Intro({ t }: { t: Dict["intro"] }) {
  return (
    <Reveal id="reiki" className="section bg-paper text-ink-dark">
      <div className="wrap grid items-center gap-8 md:grid-cols-12">
        <p data-r lang="ja" className="font-display text-[clamp(6rem,17vw,15rem)] leading-none text-wine md:col-span-5">
          {t.kanji}
        </p>
        <div className="md:col-span-7">
          <h2 data-r className="text-title text-wine">
            {t.heading}
          </h2>
          <p data-r className="mt-5 max-w-[34ch] text-sub leading-[1.3]">
            {t.note}
          </p>
          <p data-r className="mt-5 max-w-[46ch] text-lead leading-[1.55] text-soft-dark">
            {t.names}
          </p>
        </div>
      </div>
    </Reveal>
  );
}
