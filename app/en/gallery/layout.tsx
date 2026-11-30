import type { Metadata } from "next";
export const metadata: Metadata = {
  "alternates": {
    "canonical": "/en/gallery",
    "languages": {
      "es-PE": "/galeria",
      "en": "/en/gallery",
      "x-default": "/galeria"
    }
  }
};
export default function Layout({children}: {children: React.ReactNode}) { return children; }
