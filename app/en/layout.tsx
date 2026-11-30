import type { Metadata } from "next";
export const metadata: Metadata = {
  "alternates": {
    "canonical": "/en",
    "languages": {
      "es-PE": "/",
      "en": "/en",
      "x-default": "/"
    }
  },
  "title": "Hotel BlueThree Chancay | Official Website",
  "description": "Discover Hotel BlueThree Chancay, Peru. Explore rooms, suites, jacuzzis, café and events, and inquire directly about availability."
};
export default function Layout({children}: {children: React.ReactNode}) { return children; }
