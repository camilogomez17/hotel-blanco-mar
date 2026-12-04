import AdditionalPolicies from "@/app/components/AdditionalPolicies";
import HotelAmenities from "@/app/components/HotelAmenities";
import ForYourStay from "@/app/components/ForYourStay";
import FeaturedAmenities from "@/app/components/FeaturedAmenities";
import { ServicesGrid } from "@/app/components/ServicesGrid";

<<<<<<< HEAD:app/informacion-del-hotel/page.tsx
export const metadata: Metadata = {
  title: "Información de Hotel | Blanco Mar Hotel",
  description: "Blanco Mar Hotel en El Rodadero, Santa Marta. Consulta habitaciones, servicios y datos de contacto.",
};
=======
>>>>>>> eae27b5b89568facc4fbd4c2430a0d167ff90354:app/(es)/informacion-del-hotel/page.tsx

export default function HotelInformationPage() {
  return <main className="services-page">
    <div className="services-page-banner">
      <h1>Información de Hotel</h1>
      <p>Descubre las comodidades y opciones de atención para tu estadía en Blanco Mar Hotel.</p>
    </div>
    <section className="section-wrap hotel-policies-page">
      <HotelAmenities language="es" />
      <FeaturedAmenities language="es" />
      <h2 className="hotel-our-policies-heading">Comodidades</h2><ServicesGrid full />
      <ForYourStay language="es" showTitle={false} />
    </section>
    <section className="section-wrap hotel-information-policies" aria-labelledby="hotel-information-policies">
      <h2 className="hotel-our-policies-heading" id="hotel-information-policies">Nuestras políticas</h2>
      <AdditionalPolicies language="es" />
    </section>
  </main>;
}
