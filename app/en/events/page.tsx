import type { Metadata } from "next";
import EventsOverview from "../../components/EventsOverview";

export const metadata:Metadata={title:"Meetings and events | Hotel BlueThree Chancay",description:"Explore corporate event and special celebration options at Hotel BlueThree Chancay."};

export default function EventsPage() {
  return <EventsOverview language="en" />;
}
