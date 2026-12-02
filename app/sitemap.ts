import type { MetadataRoute } from "next";
import { languageAlternates, siteRoutes, siteUrl } from "./data/site-routes";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrl) return [];
  const origin = siteUrl;
  return Object.values(siteRoutes).flatMap(route => {
    const localized = languageAlternates(route);
    const languages = Object.fromEntries(Object.entries(localized).map(([key, path]) => [key, origin + path]));
    return [route.es, route.en].map(path => ({ url: origin + path, alternates: { languages } }));
  });
}
