import type { LatLngTuple } from "leaflet";
import { locationDescription } from "./location";

export const hotelPosition: LatLngTuple = [11.195237, -74.226814];

export function getTouristStops(language: "es" | "en") {
  return [{
    number: 1,
    name: "Hotel Blanco Mar",
    description: locationDescription[language],
    details: "El Rodadero, Santa Marta",
    position: hotelPosition,
    color: "#253a92",
    mapNote: null as string | null,
    directions: "https://www.google.com/maps/dir/?api=1&destination=" + hotelPosition.join(","),
  }];
}

export type TouristStop = ReturnType<typeof getTouristStops>[number];
