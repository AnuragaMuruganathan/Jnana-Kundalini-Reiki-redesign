import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import "../globals.css";
import { itim, sacramento, baskerville } from "../fonts";
import { alternates, getDict, isLocale, locales } from "@/i18n/config";
import { img, site } from "@/lib/site";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import ChakraRail from "@/components/ChakraRail";
import MotionProvider from "@/components/MotionProvider";
import { jaFontsHref } from "@/lib/jaFonts";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDict(locale);
  return {
    metadataBase: new URL(site.url),
    title: { default: t.meta.title, template: `%s | ${site.name}` },
    description: t.meta.description,
    alternates: alternates(locale),
    openGraph: {
      title: t.meta.title,
      description: t.meta.description,
      images: [{ url: img.heroShiva.src, width: img.heroShiva.w, height: img.heroShiva.h }],
      locale: locale === "ja" ? "ja_JP" : "en_US",
      type: "website",
    },
  };
}

export const viewport: Viewport = { themeColor: "#161616", width: "device-width", initialScale: 1 };

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDict(locale);
  const fonts = [itim, sacramento, baskerville].map((f) => f.variable).join(" ");

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HealthAndBeautyBusiness",
    name: site.name,
    url: site.url,
    telephone: site.phoneTel,
    image: `${site.url}${img.heroShiva.src}`,
    founder: { "@type": "Person", name: site.master },
    address: {
      "@type": "PostalAddress",
      streetAddress: "Jl. Jero Gadung No.96, Kutuh Kelod",
      addressLocality: "Ubud",
      addressRegion: "Bali",
      postalCode: "80571",
      addressCountry: "ID",
    },
    sameAs: [site.instagram.url, site.tiktok.url],
  };

  return (
    <html lang={locale} className={fonts}>
      {locale === "ja" && (
        <head>
          <link rel="preconnect" href="https://fonts.googleapis.com" />
          <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
          {/* Rendered with the page (not injected after hydration) so Japanese text gets its faces on first paint */}
          <link rel="stylesheet" href={jaFontsHref} />
        </head>
      )}
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-paper focus:px-4 focus:py-2 focus:text-ink-dark">
          {t.nav.skip}
        </a>
        <SmoothScroll />
        <MotionProvider>
          <Header locale={locale} t={t.nav} />
          <ChakraRail names={t.chakras} label={t.chakraRailLabel} />
          <main id="main">{children}</main>
          <Footer locale={locale} t={t} />
        </MotionProvider>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
