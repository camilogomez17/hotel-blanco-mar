import HotelLocation from "../../components/HotelLocation";
import { pageMetadata } from "../../data/seo";

export const metadata = pageMetadata("location", "en");

export default function Page() {
  return <HotelLocation language="en" />;
}
