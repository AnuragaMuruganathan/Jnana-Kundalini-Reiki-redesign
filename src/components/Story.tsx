import Reveal from "./Reveal";
import Parallax from "./Parallax";
import type { Dict } from "@/i18n/en";
import { img } from "@/lib/site";

/** The rest of Wayan's story after the master introduction: the artist, then the path to the Reiki. */
export default function Story({ t }: { t: Dict["story"] }) {
  return (
    <Reveal className="screen bg-wine text-ink lg:content-stretch">
      <div className="grid md:grid-cols-12">
        <div className="wrap section flex flex-col justify-center gap-12 md:col-span-7">
          {t.chapters.map((c) => (
            <div key={c.title}>
              <h2 data-r className="text-title">
                {c.title}
              </h2>
              <p data-r className="mt-4 max-w-[46ch] text-lead leading-[1.55]">
                {c.body}
              </p>
            </div>
          ))}
        </div>
        <Parallax
          src={img.wayanPortrait.src}
          alt={t.alt}
          sizes="(min-width: 768px) 42vw, 100vw"
          position="50% 25%"
          className="aspect-[4/5] md:col-span-5 md:aspect-auto"
        />
      </div>
    </Reveal>
  );
}
