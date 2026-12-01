import SiteDocument from "../components/SiteDocument";
import { pageMetadata, siteMetadata } from "../data/seo";
import { siteRoutes } from "../data/site-routes";

export const metadata = {
  ...siteMetadata,
  ...pageMetadata(siteRoutes.home, "es", {
    title: "Hotel BlueThree Chancay | Sitio Web Oficial",
    description: "Hotel BlueThree Chancay, Perú. Descubre habitaciones, suites, jacuzzi, cafetería y eventos. Consulta disponibilidad y reserva directamente con el hotel.",
  }),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <SiteDocument language="es">{children}</SiteDocument>;
}
