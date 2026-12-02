import type { Metadata } from "next";
import RoomsCatalog from "../../components/RoomsCatalog";
export const metadata: Metadata = { title: "Rooms and Suites in Santa Marta | Hotel Blanco Mar", description: "Hotel Blanco Mar in El Rodadero, Santa Marta. Find rooms, amenities and contact details." };
export default function Page() { return <RoomsCatalog language="en" />; }
