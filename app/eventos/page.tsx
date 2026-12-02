import type { Metadata } from "next";
import EventsOverview from "../components/EventsOverview";

export const metadata:Metadata={title:"Reuniones y eventos | Hotel Blanco Mar",description:"Consulta opciones para eventos corporativos y celebraciones especiales en Hotel Blanco Mar."};

export default function EventsPage() {
  return <EventsOverview language="es" />;
}
