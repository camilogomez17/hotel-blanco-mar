import { BreadcrumbStructuredData } from "@/app/components/StructuredData";
import { pageMetadata } from "@/app/data/seo";
import { siteRoutes } from "@/app/data/site-routes";

const route = siteRoutes.gallery;

export const metadata = pageMetadata(route, "en", {title:"Gallery | Hotel BlueThree Chancay",description:"Photos of rooms, facilities, dining and events at Hotel BlueThree Chancay."});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <><BreadcrumbStructuredData route={route} language="en" />{children}</>;
}
