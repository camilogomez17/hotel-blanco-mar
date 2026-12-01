import { BreadcrumbStructuredData } from "@/app/components/StructuredData";
import { pageMetadata } from "@/app/data/seo";
import { siteRoutes } from "@/app/data/site-routes";

const route = siteRoutes.events;

export const metadata = pageMetadata(route, "es", {title:"Reuniones y eventos | Hotel BlueThree Chancay",description:"Consulta opciones para eventos corporativos y celebraciones especiales en Hotel BlueThree Chancay."});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <><BreadcrumbStructuredData route={route} language="es" />{children}</>;
}
