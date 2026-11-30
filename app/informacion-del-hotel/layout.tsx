import type { Metadata } from "next";
export const metadata: Metadata = {
  "alternates": {
    "canonical": "/informacion-del-hotel",
    "languages": {
      "es-PE": "/informacion-del-hotel",
      "en": "/en/hotel-information",
      "x-default": "/informacion-del-hotel"
    }
  }
};
export default function Layout({children}: {children: React.ReactNode}) { return children; }
