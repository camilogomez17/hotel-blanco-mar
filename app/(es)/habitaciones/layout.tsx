import { BreadcrumbStructuredData, RoomStructuredData } from "@/app/components/StructuredData";
import { pageMetadata } from "@/app/data/seo";
import { siteRoutes } from "@/app/data/site-routes";

const route = siteRoutes.rooms;

export const metadata = pageMetadata(route, "es", { title: "Habitaciones y Suites en Chancay | Hotel BlueThree", description: "Explora las habitaciones y suites de BlueThree en Chancay, Perú. Consulta opciones con jacuzzi, balcón y vistas, además de disponibilidad y tarifas." });

export default function Layout({ children }: { children: React.ReactNode }) {
  return <><BreadcrumbStructuredData route={route} language="es" /><RoomStructuredData language="es" />{children}</>;
}
