import ContactOverview from "../../components/ContactOverview";
import { pageMetadata } from "../../data/seo";

export const metadata = pageMetadata("contact", "es");

export default function Page() {
  return <ContactOverview language="es" />;
}
