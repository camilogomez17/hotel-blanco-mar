import { BreadcrumbStructuredData } from "@/app/components/StructuredData";
import { pageMetadata } from "@/app/data/seo";
import { siteRoutes } from "@/app/data/site-routes";

const route = siteRoutes.contact;

export const metadata = pageMetadata(route, "es", {
  title: "Contacto | Hotel BlueThree Chancay",
  description: "Comunícate con Hotel BlueThree Chancay por WhatsApp, teléfono, correo o redes sociales.",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <><BreadcrumbStructuredData route={route} language="es" />{children}</>;
}
