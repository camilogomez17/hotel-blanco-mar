import { BreadcrumbStructuredData } from "@/app/components/StructuredData";
import { pageMetadata } from "@/app/data/seo";
import { siteRoutes } from "@/app/data/site-routes";

const route = siteRoutes.location;

export const metadata = pageMetadata(route, "es", { title: "Ubicación en Chancay, Perú | Hotel BlueThree", description: "Encuentra BlueThree en Residencial Buena Vista, Chancay, Perú. Consulta el mapa, cómo llegar y lugares cercanos." });

export default function Layout({ children }: { children: React.ReactNode }) {
  return <><BreadcrumbStructuredData route={route} language="es" />{children}</>;
}
