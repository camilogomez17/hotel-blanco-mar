import type { Metadata } from "next";
import { getGallery } from "../data/gallery";
import { GalleryViewer } from "../components/GalleryViewer";
export const metadata:Metadata={title:"Galería | Blanco Mar Hotel",description:"Fotografías de las habitaciones, la fachada y los espacios comunes de Blanco Mar Hotel."};
export default function Galeria(){return <main className="template-page"><section className="template-page-hero"><p className="eyebrow">BLANCO MAR HOTEL</p><h1>Galería de fotografías</h1><p>Conoce las habitaciones y algunos de los espacios y experiencias del hotel.</p></section><section className="section-wrap content-page-section"><GalleryViewer photos={getGallery("es")} locale="es"/></section></main>}
