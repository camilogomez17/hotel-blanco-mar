import { BreadcrumbStructuredData } from "@/app/components/StructuredData";
import { pageMetadata } from "@/app/data/seo";
import { siteRoutes } from "@/app/data/site-routes";

const route = siteRoutes.contact;

export const metadata = pageMetadata(route, "en", {
  title: "Contact | Hotel BlueThree Chancay",
  description: "Contact Hotel BlueThree Chancay via WhatsApp, phone, email or social media.",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <><BreadcrumbStructuredData route={route} language="en" />{children}</>;
}
