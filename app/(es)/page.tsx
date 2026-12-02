import HotelHome from "../components/HotelHome";
import { pageMetadata } from "../data/seo";

export const metadata = pageMetadata("home", "es");

export default function Page() {
  return <HotelHome language="es" />;
}
