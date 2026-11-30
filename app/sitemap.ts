import type { MetadataRoute } from "next";
const site = "https://hotelbluethreechancay.com";
const pairs = [["","/en"],["/habitaciones","/en/rooms"],["/informacion-del-hotel","/en/hotel-information"],["/galeria","/en/gallery"],["/ubicacion","/en/location"],["/gastronomia","/en/dining"],["/eventos","/en/events"],["/contacto","/en/contact"],["/politicas","/en/policies"]];
export default function sitemap(): MetadataRoute.Sitemap {
 return pairs.flatMap(([es,en]) => [es,en].map(path => ({url: site + (path || "/"), alternates: {languages: {"es-PE": site + (es || "/"), "en": site + en, "x-default": site + (es || "/")}}})));
}
