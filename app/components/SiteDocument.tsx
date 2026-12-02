import Link from "next/link";
import { AlternateLanguageLink, LanguageChooser } from "./LanguageChooser";
import { address, checkIn, checkOut, contactEmail, contactPhone, coordinates, directions, street } from "../data/hotel";
import { hotelName, siteRoutes, type Language } from "../data/site-routes";
import "../globals.css";

export default function SiteDocument({ language, children }: { language: Language; children: React.ReactNode }) {
  const en = language === "en";
  const links = Object.values(siteRoutes);
  const schema = {
    "@context": "https://schema.org",
    "@type": "Hotel",
    name: hotelName,
    address: {
      "@type": "PostalAddress",
      streetAddress: street,
      addressLocality: "Santa Marta",
      addressRegion: "Magdalena",
      addressCountry: "CO",
    },
    geo: { "@type": "GeoCoordinates", ...coordinates },
    hasMap: directions,
    telephone: contactPhone,
    email: contactEmail,
    checkinTime: checkIn.split("–")[0],
    checkoutTime: checkOut,
    petsAllowed: false,
  };

  return (
    <html lang={en ? "en" : "es-CO"}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
        <header className="site-header">
          <Link className="brand" href={siteRoutes.home[language]}>{hotelName}</Link>
          <LanguageChooser language={language} />
          <nav className="main-nav" aria-label={en ? "Main navigation" : "Navegación principal"}>
            {links.map(route => <Link key={route[language]} href={route[language]}>{route.labels[language]}</Link>)}
          </nav>
        </header>
        {children}
        <footer className="site-footer">
          <strong>{hotelName}</strong>
          <p>{address}</p>
          <nav className="footer-links" aria-label={en ? "Footer navigation" : "Navegación del pie de página"}>
            {links.map(route => <Link key={route[language]} href={route[language]}>{route.labels[language]}</Link>)}
            <AlternateLanguageLink language={language} />
          </nav>
        </footer>
      </body>
    </html>
  );
}
