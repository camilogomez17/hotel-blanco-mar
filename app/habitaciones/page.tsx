import type { Metadata } from "next";
import RoomsCatalog from "../components/RoomsCatalog";
export const metadata: Metadata = { title: "Habitaciones y Suites en Santa Marta | Hotel Blanco Mar", description: "Hotel Blanco Mar en El Rodadero, Santa Marta. Consulta habitaciones, servicios y datos de contacto." };
export default function Page() { return <RoomsCatalog language="es" />; }
