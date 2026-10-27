import Hero from "@/components/Hero";
import Intro from "@/components/Intro";
import Pillars from "@/components/Pillars";
import SessionSheet from "@/components/SessionSheet";
import Master from "@/components/Master";
import Story from "@/components/Story";
import Faqs from "@/components/Faqs";
import Gallery from "@/components/Gallery";
import JournalRetreat from "@/components/JournalRetreat";
import Contact from "@/components/Contact";
import { getDict, isLocale } from "@/i18n/config";
import { notFound } from "next/navigation";

/** The whole site on one page; the header links jump between its sections. */
export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDict(locale);

  return (
    <>
      <Hero t={t.hero} />
      <Intro t={t.intro} />
      <Pillars t={t.pillars} />
      <SessionSheet t={t.sessions} />
      <Master t={t.master} />
      <Story t={t.story} />
      <Faqs t={t.faqs} />
      <Gallery t={t.gallery} />
      <JournalRetreat locale={locale} t={t.journal} />
      <Contact t={t.contact} />
    </>
  );
}
