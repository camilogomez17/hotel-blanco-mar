import PolicyTabs from "@/app/components/PolicyTabs";
import HotelAmenities from "@/app/components/HotelAmenities";
import FeaturedAmenities from "@/app/components/FeaturedAmenities";
import ForYourStay from "@/app/components/ForYourStay";
import AdditionalPolicies from "@/app/components/AdditionalPolicies";

<<<<<<< HEAD:app/politicas/page.tsx
export const metadata: Metadata = {
  title: "Políticas del hotel | Blanco Mar Hotel",
  description: "Consulta las políticas de tarifas, niños, estacionamiento, mascotas, fumar y Wi-Fi.",
};
=======
>>>>>>> eae27b5b89568facc4fbd4c2430a0d167ff90354:app/(es)/politicas/page.tsx

export default function Politicas() {
  return <main className="template-page">
    <section className="template-page-hero">
      <p className="eyebrow">BLANCO MAR HOTEL</p>
      <h1>Políticas del hotel</h1>
      <p>Consulta las condiciones de tu estadía.</p>
    </section>
    <section className="section-wrap hotel-policies-page">
      <HotelAmenities language="es" />
      <FeaturedAmenities language="es" />
      <ForYourStay language="es" />
      <h2 className="hotel-our-policies-heading">Nuestras políticas</h2>
      <PolicyTabs language="es" />
      <AdditionalPolicies language="es" />
    </section>
  </main>;
}
