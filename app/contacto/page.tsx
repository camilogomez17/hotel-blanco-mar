import type { Metadata } from "next";
import ContactOverview from "../components/ContactOverview";

export const metadata: Metadata = {
  title: "Contacto | Hotel Blanco Mar",
  description: "Comunícate con Hotel Blanco Mar por Booking.com, teléfono, correo o redes sociales.",
};

export default function ContactPage() {
  return <ContactOverview language="es" />;
}
