import { divIcon } from "leaflet";

export function numberedMapIcon(number: number, color: string) {
  return divIcon({
    className: "tourist-marker",
    html: `<span class="tourist-number" style="background-color:${color}">${number}</span>`,
    iconSize: [28, 28],
    iconAnchor: [14, 14],
    popupAnchor: [0, -14],
  });
}
