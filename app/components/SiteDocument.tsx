import { Noto_Sans, Roboto_Slab } from "next/font/google";
import { SiteHeader as EsHeader, SiteFooter as EsFooter } from "./SiteChromeES";
import { SiteHeader as EnHeader, SiteFooter as EnFooter } from "./SiteChromeEN";
import LegalFooter from "./LegalFooter";
import { HotelStructuredData } from "./StructuredData";
import type { Language } from "../data/site-routes";
import "../globals.css";

const notoSans = Noto_Sans({ subsets: ["latin"], variable: "--font-noto-sans", display: "swap" });
const hotelDisplay = Roboto_Slab({ subsets: ["latin"], weight: "900", variable: "--font-hotel-display", display: "swap", preload: false });

export default function SiteDocument({ language, children }: { language: Language; children: React.ReactNode }) {
  const Header = language === "en" ? EnHeader : EsHeader;
  const Footer = language === "en" ? EnFooter : EsFooter;
  return (
    <html lang={language === "en" ? "en" : "es-PE"} className={`${notoSans.variable} ${hotelDisplay.variable}`}>
      <body>
        <HotelStructuredData language={language} />
        <Header />
        {children}
        <Footer><LegalFooter language={language} /></Footer>
      </body>
    </html>
  );
}
