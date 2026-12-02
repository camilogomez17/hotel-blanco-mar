import RoomsCatalog from "../../components/RoomsCatalog";
import { pageMetadata } from "../../data/seo";

export const metadata = pageMetadata("rooms", "en");

export default function Page() {
  return <RoomsCatalog language="en" />;
}
