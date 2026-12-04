import PolicyTabs from "../../components/PolicyTabs";
import HotelAmenities from "../../components/HotelAmenities";
import FeaturedAmenities from "../../components/FeaturedAmenities";
import ForYourStay from "../../components/ForYourStay";
import AdditionalPolicies from "../../components/AdditionalPolicies";

<<<<<<< HEAD
export const metadata: Metadata = {
  title: "Hotel policies | Blanco Mar Hotel",
  description: "Review hotel policies for fees, children, parking, pets, smoking and Wi-Fi.",
};
=======
>>>>>>> eae27b5b89568facc4fbd4c2430a0d167ff90354

export default function Politicas() {
  return <main className="template-page">
    <section className="template-page-hero">
      <p className="eyebrow">BLANCO MAR HOTEL</p>
      <h1>Hotel policies</h1>
      <p>Review the conditions for your stay.</p>
    </section>
    <section className="section-wrap hotel-policies-page">
      <HotelAmenities language="en" />
      <FeaturedAmenities language="en" />
      <ForYourStay language="en" />
      <h2 className="hotel-our-policies-heading">Our policies</h2>
      <PolicyTabs language="en" />
      <AdditionalPolicies language="en" />
    </section>
  </main>;
}
