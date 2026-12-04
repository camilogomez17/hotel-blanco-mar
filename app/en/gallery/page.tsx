<<<<<<< HEAD
import type { Metadata } from "next";
import { getGallery } from "../../data/gallery";
import { GalleryViewer } from "../../components/GalleryViewer";
export const metadata:Metadata={title:"Gallery | Blanco Mar Hotel",description:"Photos of guest rooms, the exterior and common areas at Blanco Mar Hotel."};
export default function Galeria(){return <main className="template-page"><section className="template-page-hero"><p className="eyebrow">BLANCO MAR HOTEL</p><h1>Photo gallery</h1><p>Explore the rooms and some of the hotel&apos;s spaces and experiences.</p></section><section className="section-wrap content-page-section"><GalleryViewer photos={getGallery("en")} locale="en"/></section></main>}
=======
import { rooms } from "../data/hotel";
import { getGallery } from "../../data/gallery";
import { GalleryViewer } from "../../components/GalleryViewer";
export default function Galeria(){return <main className="template-page"><section className="template-page-hero"><p className="eyebrow">HOTEL BLUETHREE CHANCAY</p><h1>Photo gallery</h1><p>Explore the rooms and some of the hotel&apos;s spaces and experiences.</p></section><section className="section-wrap content-page-section"><GalleryViewer photos={getGallery("en", rooms)} locale="en"/></section></main>}
>>>>>>> eae27b5b89568facc4fbd4c2430a0d167ff90354
