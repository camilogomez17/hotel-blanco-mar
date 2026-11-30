import type { Metadata } from "next";
export const metadata: Metadata = {
  "alternates": {
    "canonical": "/en/policies",
    "languages": {
      "es-PE": "/politicas",
      "en": "/en/policies",
      "x-default": "/politicas"
    }
  }
};
export default function Layout({children}: {children: React.ReactNode}) { return children; }
