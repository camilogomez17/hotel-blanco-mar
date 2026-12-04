import { BreadcrumbStructuredData } from "@/app/components/StructuredData";
import { pageMetadata } from "@/app/data/seo";
import { siteRoutes } from "@/app/data/site-routes";

const route = siteRoutes.gallery;

export const metadata = pageMetadata(route, "es", {title:"Galería | Hotel BlueThree Chancay",description:"Fotografías de las habitaciones, instalaciones, gastronomía y eventos de Hotel BlueThree Chancay."});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <><BreadcrumbStructuredData route={route} language="es" />{children}</>;
}
