import type { Metadata } from "next";
import ContactOverview from "../../components/ContactOverview";

export const metadata: Metadata = {
  title: "Contact | Hotel BlueThree Chancay",
  description: "Contact Hotel BlueThree Chancay via WhatsApp, phone, email or social media.",
};

export default function ContactPage() {
  return <ContactOverview language="en" />;
}
