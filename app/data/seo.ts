import type { Metadata } from "next";
import { copy } from "./hotel";
import { hotelName, languageAlternates, siteRoutes, siteUrl, type Language } from "./site-routes";

export type Page = keyof typeof siteRoutes;

export function pageMetadata(page: Page, language: Language): Metadata {
  const route = siteRoutes[page];
  const title = page === "home" ? `${hotelName} | El Rodadero, Santa Marta` : `${route.labels[language]} | ${hotelName}`;
  const description = copy[language].description;
  return {
    title,
    description,
    alternates: siteUrl ? { canonical: route[language], languages: languageAlternates(route) } : undefined,
    metadataBase: siteUrl ? new URL(siteUrl) : undefined,
    openGraph: {
      title,
      description,
      type: "website",
      siteName: hotelName,
      locale: language === "es" ? "es_CO" : "en_US",
      alternateLocale: language === "es" ? "en_US" : "es_CO",
      url: siteUrl ? route[language] : undefined,
    },
  };
}
