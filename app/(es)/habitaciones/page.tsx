import RoomsCatalog from "../../components/RoomsCatalog";
import { pageMetadata } from "../../data/seo";

export const metadata = pageMetadata("rooms", "es");

export default function Page() {
  return <RoomsCatalog language="es" />;
}
