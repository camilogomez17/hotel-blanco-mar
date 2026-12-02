export type Language = "es" | "en";

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
export const hotelName = "Hotel Blanco Mar";

export const siteRoutes = {
  home: { es: "/", en: "/en", labels: { es: "Inicio", en: "Home" } },
  rooms: { es: "/habitaciones", en: "/en/rooms", labels: { es: "Habitaciones", en: "Rooms" } },
  information: { es: "/informacion-del-hotel", en: "/en/hotel-information", labels: { es: "Información de Hotel", en: "Hotel Information" } },
  contact: { es: "/contacto", en: "/en/contact", labels: { es: "Contacto", en: "Contact" } },
  location: { es: "/ubicacion", en: "/en/location", labels: { es: "Ubicación", en: "Location" } },
  policies: { es: "/politicas", en: "/en/policies", labels: { es: "Políticas del hotel", en: "Hotel policies" } },
};

export type SiteRoute = (typeof siteRoutes)[keyof typeof siteRoutes];

export function findSiteRoute(pathname: string) {
  return Object.values(siteRoutes).find(route => route.es === pathname || route.en === pathname);
}

export function languageAlternates(route: SiteRoute) {
  return {
    "es-CO": route.es,
    en: route.en,
    "x-default": route.es,
  };
}
