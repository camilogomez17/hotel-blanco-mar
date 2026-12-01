import type { MetadataRoute } from "next";
import { languageAlternates, siteRoutes, siteUrl } from "./data/site-routes";

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.values(siteRoutes).flatMap(route =>
    [route.es, route.en].map(path => ({
      url: siteUrl + path,
      alternates: { languages: languageAlternates(route) },
    })),
  );
}
