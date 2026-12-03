import type { Metadata } from "next";
import RoomsCatalog from "../components/RoomsCatalog";
export const metadata: Metadata = { title: "Habitaciones en El Rodadero, Santa Marta | Hotel Blanco Mar", description: "Habitaciones individuales, dobles, triples y cuádruples con aire acondicionado y baño privado en Hotel Blanco Mar." };
export default function Page() { return <RoomsCatalog language="es" />; }
