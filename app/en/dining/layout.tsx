import { BreadcrumbStructuredData } from "@/app/components/StructuredData";
import { pageMetadata } from "@/app/data/seo";
import { siteRoutes } from "@/app/data/site-routes";

const route = siteRoutes.dining;

export const metadata = pageMetadata(route, "en", {
  title: "Café | Hotel BlueThree Chancay",
  description: "Explore the BlueThree Café menu: breakfasts, natural juices, drinks and more.",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <><BreadcrumbStructuredData route={route} language="en" />{children}</>;
}
