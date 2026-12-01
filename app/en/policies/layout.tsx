import { BreadcrumbStructuredData } from "@/app/components/StructuredData";
import { pageMetadata } from "@/app/data/seo";
import { siteRoutes } from "@/app/data/site-routes";

const route = siteRoutes.policies;

export const metadata = pageMetadata(route, "en", {
  title: "Hotel policies | Hotel BlueThree Chancay",
  description: "Review hotel policies for fees, children, parking, pets, smoking and Wi-Fi.",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <><BreadcrumbStructuredData route={route} language="en" />{children}</>;
}
