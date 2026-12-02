import type { Metadata } from "next";
import { rooms } from "../data/hotel";
import { getGallery } from "../../data/gallery";
import { GalleryViewer } from "../../components/GalleryViewer";
export const metadata:Metadata={title:"Gallery | Hotel Blanco Mar",description:"Photos of rooms, facilities, dining and events at Hotel Blanco Mar."};
export default function Galeria(){return <main className="template-page"><section className="template-page-hero"><p className="eyebrow">HOTEL BLANCO MAR</p><h1>Photo gallery</h1><p>Explore the rooms and some of the hotel&apos;s spaces and experiences.</p></section><section className="section-wrap content-page-section"><GalleryViewer photos={getGallery("en", rooms)} locale="en"/></section></main>}
