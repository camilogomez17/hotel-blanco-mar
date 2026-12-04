import type { Metadata } from "next";
import ContactOverview from "../../components/ContactOverview";

export const metadata: Metadata = {
  title: "Contact | Blanco Mar Hotel",
  description: "Contact Blanco Mar Hotel via Booking.com, phone, email or social media.",
};

export default function ContactPage() {
  return <ContactOverview language="en" />;
}
