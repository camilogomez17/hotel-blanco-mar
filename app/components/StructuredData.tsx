import { email, phoneNumber } from "@/app/data/contact";
import { rooms } from "../data/hotel";
import { roomTranslations } from "../data/roomTranslations";
import { hotelName, siteRoutes, siteUrl, type Language, type SiteRoute } from "../data/site-routes";

const hotelId = siteUrl + "/#hotel";

function JsonLd({ data }: { data: object }) {
  const json = JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

export function HotelStructuredData({ language }: { language: Language }) {
  return <JsonLd data={{
    "@type": "Hotel",
    "@id": hotelId,
    name: hotelName,
    url: siteUrl + "/",
    logo: siteUrl + "/organized_photos/brand/logo2.jpeg",
    description: language === "en" ? "Hotel in Chancay, Peru, with rooms and suites." : "Hotel en Chancay, Perú, con habitaciones y suites.",
    telephone: phoneNumber,
    email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Residencial Buena Vista – Las Tres Pirámides",
      addressLocality: "Chancay",
      addressRegion: "Lima",
      postalCode: "15130",
      addressCountry: "PE",
    },
    geo: { "@type": "GeoCoordinates", latitude: -11.5453985, longitude: -77.2588947 },
    checkinTime: "14:00",
    checkoutTime: "11:00",
    sameAs: [
      "https://www.instagram.com/hotelbluethreechancay/",
      "https://www.facebook.com/Hotelesenchancayhuaral/",
      "https://www.tiktok.com/@hotelbluethreechancay",
    ],
  }} />;
}

export function BreadcrumbStructuredData({ route, language }: { route: SiteRoute; language: Language }) {
  return <JsonLd data={{
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: hotelName, item: siteUrl + siteRoutes.home[language] },
      { "@type": "ListItem", position: 2, name: route.labels[language], item: siteUrl + route[language] },
    ],
  }} />;
}

export function RoomStructuredData({ language }: { language: Language }) {
  const translate = (text: string) => language === "en" ? roomTranslations[text] ?? text : text;
  // These features appear in the public room catalog for both languages.
  const amenities = ["Wi-Fi", "Aire acondicionado", "Calefacción", "Minibar", "Jacuzzi"];
  return <JsonLd data={{
    "@graph": rooms.map(room => ({
      "@type": "HotelRoom",
      name: translate(room.name),
      image: siteUrl + room.src,
      containedInPlace: { "@id": hotelId },
      amenityFeature: amenities.filter(feature => room.features.includes(feature)).map(feature => ({
        "@type": "LocationFeatureSpecification",
        name: translate(feature),
        value: true,
      })),
    })),
  }} />;
}
