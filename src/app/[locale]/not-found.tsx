"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import en from "@/i18n/en";
import ja from "@/i18n/ja";
import { img } from "@/lib/site";

/* not-found receives no params, so the locale is read on the client from the URL segment. */
export default function NotFound() {
  const params = useParams<{ locale?: string }>();
  const locale = params?.locale === "ja" ? "ja" : "en";
  const t = (locale === "ja" ? ja : en).pages.notFound;
  return (
    <section className="grid gap-3 p-3 pt-[76px] md:h-svh md:grid-cols-2 md:pt-[84px]">
      <div className="relative aspect-square md:aspect-auto">
        <Image src={img.wayanPortrait.src} alt="" fill priority sizes="(min-width: 768px) 50vw, 100vw" className="object-cover object-[50%_25%]" />
      </div>
      <div className="flex flex-col items-start justify-center bg-raised px-6 py-14 md:px-12">
        <h1 className="text-hero">{t.title}</h1>
        <p className="mt-4 text-lead">{t.body}</p>
        <Link href={`/${locale}`} className="btn btn-wine mt-8">
          {t.home}
        </Link>
      </div>
    </section>
  );
}
