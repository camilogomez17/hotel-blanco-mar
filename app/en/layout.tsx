import SiteDocument from "../components/SiteDocument";
import { pageMetadata, siteMetadata } from "../data/seo";
import { siteRoutes } from "../data/site-routes";

export const metadata = {
  ...siteMetadata,
  ...pageMetadata(siteRoutes.home, "en", {
    title: "Hotel BlueThree Chancay | Official Website",
    description: "Discover Hotel BlueThree Chancay, Peru. Explore rooms, suites, jacuzzis, café and events, and inquire directly about availability.",
  }),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <SiteDocument language="en">{children}</SiteDocument>;
}
