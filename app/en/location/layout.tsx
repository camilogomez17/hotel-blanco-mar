import type { Metadata } from "next";
export const metadata: Metadata = {
  "alternates": {
    "canonical": "/en/location",
    "languages": {
      "es-PE": "/ubicacion",
      "en": "/en/location",
      "x-default": "/ubicacion"
    }
  }
};
export default function Layout({children}: {children: React.ReactNode}) { return children; }
