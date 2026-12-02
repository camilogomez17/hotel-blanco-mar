import HotelLocation from "../../components/HotelLocation";
import { pageMetadata } from "../../data/seo";

export const metadata = pageMetadata("location", "es");

export default function Page() {
  return <HotelLocation language="es" />;
}
