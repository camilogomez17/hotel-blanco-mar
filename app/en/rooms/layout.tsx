import { BreadcrumbStructuredData, RoomStructuredData } from "@/app/components/StructuredData";
import { pageMetadata } from "@/app/data/seo";
import { siteRoutes } from "@/app/data/site-routes";

const route = siteRoutes.rooms;

export const metadata = pageMetadata(route, "en", { title: "Rooms and Suites in Chancay | Hotel BlueThree", description: "Explore rooms and suites at BlueThree in Chancay, Peru. Discover options with jacuzzis, balconies and views, and inquire about availability and rates." });

export default function Layout({ children }: { children: React.ReactNode }) {
  return <><BreadcrumbStructuredData route={route} language="en" /><RoomStructuredData language="en" />{children}</>;
}
