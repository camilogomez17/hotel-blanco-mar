import type { Metadata } from "next";
export const metadata: Metadata = {
  "alternates": {
    "canonical": "/en/contact",
    "languages": {
      "es-PE": "/contacto",
      "en": "/en/contact",
      "x-default": "/contacto"
    }
  }
};
export default function Layout({children}: {children: React.ReactNode}) { return children; }
