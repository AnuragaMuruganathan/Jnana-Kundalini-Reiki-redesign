import Image from "next/image";
import { img, type ImgKey } from "@/lib/site";

/** Inner-page opening: title and one line on the left, a photograph of the place on the right. */
export default function PageHead({
  title,
  sub,
  photo,
  alt,
  children,
  chakra = 1,
  position = "50% 50%",
}: {
  title: string;
  sub: string;
  photo: ImgKey | { src: string };
  alt: string;
  children?: React.ReactNode;
  chakra?: number;
  /** object-position for the photograph, so faces stay in frame */
  position?: string;
}) {
  const src = typeof photo === "string" ? img[photo].src : photo.src;
  return (
    <section data-chakra={chakra} className="grid gap-3 p-3 pt-[76px] md:min-h-[100svh] md:grid-cols-12 md:pt-[84px]">
      <div className="flex flex-col justify-center bg-raised px-5 py-10 md:col-span-7 md:px-10 md:py-14 xl:px-14">
        <h1 className="rise max-w-[16ch] text-hero text-ink" style={{ ["--d" as string]: 60 }}>
          {title}
        </h1>
        <p className="rise mt-5 max-w-[46ch] text-lead leading-[1.5] text-ink" style={{ ["--d" as string]: 220 }}>
          {sub}
        </p>
        {children && (
          <div className="rise mt-8" style={{ ["--d" as string]: 360 }}>
            {children}
          </div>
        )}
      </div>
      <div className="relative order-first aspect-[4/5] overflow-hidden sm:aspect-[4/3] bg-raised md:order-last md:col-span-5 md:aspect-auto">
        <Image
          src={src}
          alt={alt}
          fill
          priority
          sizes="(min-width: 768px) 42vw, 100vw"
          className="object-cover"
          style={{ objectPosition: position, animation: "drift 9s var(--ease-out-soft) both" }}
        />
      </div>
    </section>
  );
}
