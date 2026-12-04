import { BreadcrumbStructuredData } from "@/app/components/StructuredData";
import { pageMetadata } from "@/app/data/seo";
import { siteRoutes } from "@/app/data/site-routes";

const route = siteRoutes.dining;

export const metadata = pageMetadata(route, "es", {
  title: "Cafetería | Hotel BlueThree Chancay",
  description: "Consulta el menú de Cafetería BlueThree: desayunos, jugos naturales, bebidas y más.",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <><BreadcrumbStructuredData route={route} language="es" />{children}</>;
}
