import type { Metadata } from "next";
import RoomsCatalog from "../../components/RoomsCatalog";
export const metadata: Metadata = { title: "Rooms in El Rodadero, Santa Marta | Blanco Mar Hotel", description: "Single, double, triple and quadruple rooms with air conditioning and private bathrooms at Blanco Mar Hotel." };
export default function Page() { return <RoomsCatalog language="en" />; }
