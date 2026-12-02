import ContactOverview from "../../components/ContactOverview";
import { pageMetadata } from "../../data/seo";

export const metadata = pageMetadata("contact", "en");

export default function Page() {
  return <ContactOverview language="en" />;
}
