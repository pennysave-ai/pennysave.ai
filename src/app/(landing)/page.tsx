import type { Metadata } from "next";
import LandingPage from "@/components/landing/landing-page";
import { loadCopy, type Lang } from "@/components/landing/i18n";
import {
  PRICE_TERRITORIES,
  getVisitorLocale,
} from "@/components/landing/visitor-locale";
import { getPremiumPrices } from "@/lib/appStorePrice";

const OG_LOCALE: Record<Lang, string> = {
  en: "en_US",
  de: "de_DE",
  fr: "fr_FR",
  es: "es_ES",
  it: "it_IT",
};

/** Search title, description and link preview, in the visitor's language. */
export async function generateMetadata(): Promise<Metadata> {
  const { lang } = await getVisitorLocale();
  const { meta } = await loadCopy(lang);
  const image = {
    url: "/og-image.jpg",
    width: 1200,
    height: 630,
    alt: meta.imageAlt,
  };
  return {
    title: meta.title,
    description: meta.description,
    alternates: { canonical: "/" },
    openGraph: {
      type: "website",
      siteName: "PennySave",
      url: "/",
      title: meta.title,
      description: meta.description,
      locale: OG_LOCALE[lang],
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
      images: [image],
    },
  };
}

// Rendered per request (language and country come from the request); the
// App Store prices themselves are cached for a day in getPremiumPrices.
export default async function HomePage() {
  const [{ lang, territory }, prices] = await Promise.all([
    getVisitorLocale(),
    getPremiumPrices(PRICE_TERRITORIES),
  ]);
  return (
    <LandingPage
      prices={prices}
      lang={lang}
      t={await loadCopy(lang)}
      territory={territory}
    />
  );
}
