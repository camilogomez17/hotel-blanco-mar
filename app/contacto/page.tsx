import type { Metadata } from "next";
import ContactOverview from "../components/ContactOverview";

export const metadata: Metadata = {
  title: "Contacto | Hotel BlueThree Chancay",
  description: "Comunícate con Hotel BlueThree Chancay por WhatsApp, teléfono, correo o redes sociales.",
};

export default function ContactPage() {
  return <ContactOverview language="es" />;
}
