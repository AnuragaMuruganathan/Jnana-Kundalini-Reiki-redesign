import Hero from "@/components/Hero";
import Intro from "@/components/Intro";
import Pillars from "@/components/Pillars";
import SessionSheet from "@/components/SessionSheet";
import Master from "@/components/Master";
import Gallery from "@/components/Gallery";
import JournalRetreat from "@/components/JournalRetreat";
import Contact from "@/components/Contact";
import { getDict, href, isLocale } from "@/i18n/config";
import { notFound } from "next/navigation";

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDict(locale);

  return (
    <>
      <Hero locale={locale} t={t.hero} />
      <Intro t={t.intro} />
      <Pillars t={t.pillars} />
      <SessionSheet t={t.sessions} chakra={4} moreHref={href(locale, "/healing")} />
      <Master t={t.master} aboutHref={href(locale, "/about")} />
      <Gallery t={t.gallery} chakra={6} />
      <JournalRetreat locale={locale} t={t.journal} />
      <Contact t={t.contact} chakra={7} />
    </>
  );
}
