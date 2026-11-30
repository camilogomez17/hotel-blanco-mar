import type { Metadata } from "next";
export const metadata: Metadata = {
  "alternates": {
    "canonical": "/habitaciones",
    "languages": {
      "es-PE": "/habitaciones",
      "en": "/en/rooms",
      "x-default": "/habitaciones"
    }
  }
};
export default function Layout({children}: {children: React.ReactNode}) { return children; }
