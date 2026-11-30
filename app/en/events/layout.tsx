import type { Metadata } from "next";
export const metadata: Metadata = {
  "alternates": {
    "canonical": "/en/events",
    "languages": {
      "es-PE": "/eventos",
      "en": "/en/events",
      "x-default": "/eventos"
    }
  }
};
export default function Layout({children}: {children: React.ReactNode}) { return children; }
