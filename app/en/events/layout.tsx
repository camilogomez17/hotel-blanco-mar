import { BreadcrumbStructuredData } from "@/app/components/StructuredData";
import { pageMetadata } from "@/app/data/seo";
import { siteRoutes } from "@/app/data/site-routes";

const route = siteRoutes.events;

export const metadata = pageMetadata(route, "en", {title:"Meetings and events | Hotel BlueThree Chancay",description:"Explore corporate event and special celebration options at Hotel BlueThree Chancay."});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <><BreadcrumbStructuredData route={route} language="en" />{children}</>;
}
