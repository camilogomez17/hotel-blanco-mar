import { BreadcrumbStructuredData } from "@/app/components/StructuredData";
import { pageMetadata } from "@/app/data/seo";
import { siteRoutes } from "@/app/data/site-routes";

const route = siteRoutes.location;

export const metadata = pageMetadata(route, "en", { title: "Hotel Location in Chancay, Peru | BlueThree", description: "Find BlueThree in the Buena Vista residential area of Chancay, Peru. View the map, directions and nearby attractions." });

export default function Layout({ children }: { children: React.ReactNode }) {
  return <><BreadcrumbStructuredData route={route} language="en" />{children}</>;
}
