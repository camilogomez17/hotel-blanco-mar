import { SiteHeader, SiteFooter } from "./components/SiteChrome";
import type { Metadata } from "next";
import "./globals.css";
import { Noto_Sans, Roboto_Slab } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";

const notoSans = Noto_Sans({ subsets: ["latin"], variable: "--font-noto-sans", display: "swap" });

const hotelDisplay = Roboto_Slab({ subsets: ["latin"], weight: "900", variable: "--font-hotel-display", display: "swap", preload: false });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : undefined);

const hotelSchema = {
  "@context": "https://schema.org",
  "@type": "Hotel",
  name: "Hotel Blanco Mar",
  description: "Hotel Blanco Mar en El Rodadero, Santa Marta. Consulta habitaciones, servicios y datos de contacto.",
  telephone: "+57 312 232 1441",
  email: "luchob53@gmail.com",
  address: { "@type": "PostalAddress", streetAddress: "Carrera 3 No. 18-113, El Rodadero", addressLocality: "Santa Marta", addressRegion: "Magdalena", postalCode: "470006", addressCountry: "CO" },
  geo: { "@type": "GeoCoordinates", latitude: 11.195237, longitude: -74.226814 },
  ...(siteUrl ? { url: siteUrl } : {}),
};

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: "Hotel Blanco Mar | Habitaciones y Suites en Santa Marta",
  keywords: ["Hotel Blanco Mar", "El Rodadero", "Santa Marta"],
  icons: { icon: [{ url: "/favicon.svg", type: "image/svg+xml" }], shortcut: "/favicon.svg" },
  description: "Hotel Blanco Mar en El Rodadero, Santa Marta. Consulta habitaciones, servicios y datos de contacto.",
  robots: { index: true, follow: true },
  openGraph: {
    title: "Hotel Blanco Mar",
    description: "Hotel Blanco Mar en El Rodadero, Santa Marta. Consulta habitaciones, servicios y datos de contacto.",
    type: "website",
    locale: "es_CO",
    siteName: "Hotel Blanco Mar",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${notoSans.variable} ${hotelDisplay.variable}`}>
      <body><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(hotelSchema).replace(/</g, "\\u003c") }} /><SiteHeader />{children}<SiteFooter /></body>
    </html>
  );
}
