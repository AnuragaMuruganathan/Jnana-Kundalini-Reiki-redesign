import Reveal from "./Reveal";
import type { Dict } from "@/i18n/en";

/* Fine line drawings in the hand of the footer's lotus: two energies joined, the heart, a leaf. */
const icons = [
  <g key="joined">
    <circle cx="9.5" cy="12" r="5.5" />
    <circle cx="14.5" cy="12" r="5.5" />
  </g>,
  <path key="heart" d="M12 19.5s-7-4.3-7-9.7A3.9 3.9 0 0 1 12 7.4a3.9 3.9 0 0 1 7 2.4c0 5.4-7 9.7-7 9.7Z" />,
  <g key="leaf">
    <path d="M5 19c0-8.2 5.2-13.4 14-14 0 8.8-5.2 14-14 14Z" />
    <path d="M5 19l8.5-8.5" />
  </g>,
];

/* What the word Reiki means, then three things the practice gives: the first band after the hero. */
export default function Intro({ t }: { t: Dict["intro"] }) {
  return (
    <Reveal id="reiki" className="section screen bg-paper text-ink-dark">
      <div className="wrap">
        <div className="grid items-center gap-8 md:grid-cols-12">
          <p data-r lang="ja" className="font-display text-[clamp(6rem,17vw,15rem)] leading-none text-wine md:col-span-5 lg:text-[min(16vw,17rem,26svh)]">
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

        <ul className="mt-12 grid gap-3 sm:grid-cols-3 lg:mt-[5svh]">
          {t.points.map((p, i) => (
            <li data-r key={p.title} className="flex flex-col gap-4 bg-paper-2 p-6 lg:gap-[1.6svh] lg:p-[min(3svh,36px)]">
              <svg
                aria-hidden
                viewBox="0 0 24 24"
                className="size-10 shrink-0 text-wine lg:size-[min(5svh,52px)]"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {icons[i % icons.length]}
              </svg>
              <div>
                <h3 className="text-sub leading-tight text-wine">{p.title}</h3>
                <p className="mt-2 max-w-[34ch] text-body leading-[1.55] text-soft-dark">{p.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}
