import type { Metadata } from "next";
import EventsOverview from "../../components/EventsOverview";

export const metadata:Metadata={title:"Meetings and events | Hotel Blanco Mar",description:"Explore corporate event and special celebration options at Hotel Blanco Mar."};

export default function EventsPage() {
  return <EventsOverview language="en" />;
}
