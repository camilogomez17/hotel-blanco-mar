import type { Metadata } from "next";
import ContactOverview from "../../components/ContactOverview";

export const metadata: Metadata = {
  title: "Contact | Hotel Blanco Mar",
  description: "Contact Hotel Blanco Mar via Booking.com, phone, email or social media.",
};

export default function ContactPage() {
  return <ContactOverview language="en" />;
}
