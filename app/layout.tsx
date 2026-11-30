import { SiteHeader, SiteFooter } from "./components/SiteChrome";
import type { Metadata } from "next";
import "./globals.css";
import { Noto_Sans, Roboto_Slab } from "next/font/google";

const notoSans = Noto_Sans({ subsets: ["latin"], variable: "--font-noto-sans", display: "swap" });

const hotelDisplay = Roboto_Slab({ subsets: ["latin"], weight: "900", variable: "--font-hotel-display", display: "swap", preload: false });

const siteUrl = "https://hotelbluethreechancay.com";

const hotelSchema = {
  "@context": "https://schema.org",
  "@type": "Hotel",
  name: "Hotel BlueThree Chancay",
  "@id": siteUrl + "/#hotel",
  image: siteUrl + "/organized_photos/brand/logo2.jpeg",
  description: "Hotel en Chancay, Perú, con habitaciones y suites.",
  telephone: "+51 914 046 710",
  email: "bluethreechancay@gmail.com",
  address: { "@type": "PostalAddress", streetAddress: "Residencial Buena Vista – Las Tres Pirámides", addressLocality: "Chancay", addressRegion: "Lima", postalCode: "15130", addressCountry: "PE" },
  geo: { "@type": "GeoCoordinates", latitude: -11.5453985, longitude: -77.2588947 },
  ...(siteUrl ? { url: siteUrl } : {}),
  sameAs: [
    "https://www.instagram.com/hotelbluethreechancay/",
    "https://www.facebook.com/Hotelesenchancayhuaral/",
    "https://www.tiktok.com/@hotelbluethreechancay",
  ],
};

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: "Hotel BlueThree Chancay | Sitio Web Oficial",
  keywords: ["Hotel BlueThree", "hotel en Chancay", "hoteles en Huaral", "habitaciones en Chancay", "alojamiento Chancay", "hotel Chancay Perú"],
  icons: { icon: [{ url: "/favicon.svg?v=2", type: "image/svg+xml" }], shortcut: "/favicon.svg?v=2" },
  description: "Hotel BlueThree Chancay, Perú. Descubre habitaciones, suites, jacuzzi, cafetería y eventos. Consulta disponibilidad y reserva directamente con el hotel.",
  alternates: { canonical: "/", languages: { "es-PE": "/", en: "/en", "x-default": "/" } },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Hotel BlueThree Chancay",
    description: "Descubre Chancay. Descansa en BlueThree.",
    type: "website",
    locale: "es_PE",
    siteName: "Hotel BlueThree Chancay",
    images: ["/organized_photos/brand/logo2.jpeg"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${notoSans.variable} ${hotelDisplay.variable}`}>
      <body><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(hotelSchema).replace(/</g, "\\u003c") }} /><SiteHeader />{children}<SiteFooter /></body>
    </html>
  );
}
