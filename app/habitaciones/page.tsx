import type { Metadata } from "next";
import RoomsCatalog from "../components/RoomsCatalog";
export const metadata: Metadata = { title: "Habitaciones en El Rodadero, Santa Marta | Blanco Mar Hotel", description: "Habitaciones individuales, dobles, triples y cuádruples con aire acondicionado y baño privado en Blanco Mar Hotel." };
export default function Page() { return <RoomsCatalog language="es" />; }
