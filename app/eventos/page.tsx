import type { Metadata } from "next";
import EventsOverview from "../components/EventsOverview";

export const metadata:Metadata={title:"Reuniones y eventos | Hotel BlueThree Chancay",description:"Consulta opciones para eventos corporativos y celebraciones especiales en Hotel BlueThree Chancay."};

export default function EventsPage() {
  return <EventsOverview language="es" />;
}
