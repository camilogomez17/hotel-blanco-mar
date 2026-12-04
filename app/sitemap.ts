import type { MetadataRoute } from "next";
import { languageAlternates, siteRoutes, siteUrl } from "./data/site-routes";

export default function sitemap(): MetadataRoute.Sitemap {
<<<<<<< HEAD
  const paths = ["", "/habitaciones", "/informacion-del-hotel", "/ubicacion", "/contacto"];
  return paths.flatMap(path => [
    { url: `${site}${path || "/"}`, alternates: { languages: { "es-CO": `${site}${path || "/"}`, en: `${site}/en${path}` } } },
    { url: `${site}/en${path}`, alternates: { languages: { "es-CO": `${site}${path || "/"}`, en: `${site}/en${path}` } } },
  ]);
=======
  return Object.values(siteRoutes).flatMap(route =>
    [route.es, route.en].map(path => ({
      url: siteUrl + path,
      alternates: { languages: languageAlternates(route) },
    })),
  );
>>>>>>> eae27b5b89568facc4fbd4c2430a0d167ff90354
}
