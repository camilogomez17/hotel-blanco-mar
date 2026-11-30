import type { Metadata } from "next";
export const metadata: Metadata = {
  "alternates": {
    "canonical": "/en/dining",
    "languages": {
      "es-PE": "/gastronomia",
      "en": "/en/dining",
      "x-default": "/gastronomia"
    }
  }
};
export default function Layout({children}: {children: React.ReactNode}) { return children; }
