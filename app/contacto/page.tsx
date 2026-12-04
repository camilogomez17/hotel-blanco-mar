import type { Metadata } from "next";
import ContactOverview from "../components/ContactOverview";

export const metadata: Metadata = {
  title: "Contacto | Blanco Mar Hotel",
  description: "Comunícate con Blanco Mar Hotel por Booking.com, teléfono, correo o redes sociales.",
};

export default function ContactPage() {
  return <ContactOverview language="es" />;
}
