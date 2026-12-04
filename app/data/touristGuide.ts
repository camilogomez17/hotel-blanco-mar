import type { LatLngTuple } from "leaflet";
import { locationDescription } from "./location";

export const hotelMarkerColor = "#253a92";
// https://www.openstreetmap.org/node/10124000172
export const hotelPosition: LatLngTuple = [11.19582, -74.22559];

const hotelDestination = "Blanco Mar Hotel, Carrera 3 #18-113, El Rodadero, Santa Marta, Colombia";

<<<<<<< HEAD
function directionsTo(destination: string, origin?: string) {
  const params = new URLSearchParams({ api: "1", destination });
  if (origin) params.set("origin", origin);
  return `https://www.google.com/maps/dir/?${params}`;
=======
// Plaza: MINCETUR inventory 10299 via https://chancayhoy.com/chancay/atractivos/r10299-plaza-de-armas-de-chancay/
// Museum: OpenStreetMap node 6020088008; confirms the catalog's location across from the plaza.
// Castle: official visitor address, https://castillodechancay.com/ (Av. Primero de Mayo 1224).
// Huando: catalog coordinates cross-checked against the mapped estate.
// Eco Truly: OpenStreetMap node 2280248959, consistent with MINCETUR inventory 5572.
// Margareth: rounded area reference, https://sg.trip.com/travel-guide/attraction/huaral-province/lomas-de-margareth-138214023
// (HQQP+MXC), consistent with the map embedded in La República's November 19, 2023 visitor guide.
// Lachay: road turnoff at km 105 per SERNANP; coordinates https://avesdeperu.org/reserva-nacional-lomas-de-lachay/
const attractionLocations: LatLngTuple[] = [
  [-11.56271, -77.26996],
  [-11.56296, -77.27049],
  [-11.5737898, -77.2715225],
  [-11.63805, -77.21655],
  [-11.48611, -77.18147],
  [-11.411, -77.213],
  [-11.41037, -77.38866],
];

// E1 short-stay parking at the current terminal, OpenStreetMap way 1309877712.
const airportPosition: LatLngTuple = [-12.03136, -77.11443];

const colors = ["#253a92", "#ac460b", "#6724a0", "#886000", "#426a20", "#006796", "#9a317d", "#b32530"];

export function getTouristStops(language: "es" | "en") {
  const en = language === "en";
  const hotel = {
    number: 1,
    name: "Hotel BlueThree Chancay",
    description: en ? "Your starting point in Residencial Buena Vista, near Las Tres Pirámides." : "Punto de partida en la residencial Buena Vista, cerca de Las Tres Pirámides.",
    details: en ? "Reference room rate · S/ 100–180" : "Tarifa referencial por habitación · S/ 100–180",
    position: hotelPosition,
    color: colors[0],
    mapNote: null,
    directions: "https://www.google.com/maps/dir/?api=1&destination=" + hotelPosition.join(","),
  };

  const airport = {
    number: attractions.length + 2,
    name: en ? "Jorge Chávez International Airport (LIM)" : "Aeropuerto Internacional Jorge Chávez (LIM)",
    description: en ? "Access the passenger terminal in Callao via Avenida Morales Duárez." : "Acceso al terminal de pasajeros en el Callao por la avenida Morales Duárez.",
    details: en ? `About ${formatDrivingDistance(airportDistance, language)} by road` : `Aproximadamente ${formatDrivingDistance(airportDistance, language)} por carretera`,
    position: airportPosition,
    color: "#245653",
    mapNote: en ? "Marker shows the E1 passenger parking area." : "El marcador indica el estacionamiento E1 del terminal.",
    directions: `https://www.google.com/maps/dir/?api=1&origin=${hotelPosition.join(",")}&destination=${airportPosition.join(",")}&travelmode=driving`,
  };

  return [hotel, ...attractions.map(([esName, enName, esDescription, enDescription, route, esPrice, enPrice], index) => {
    const position = attractionLocations[index];
    const approximate = esName === "Loma de Margareth";
    const lachay = esName === "Reserva Nacional de Lachay";
    const price = en ? enPrice : esPrice;
    const details = route
      ? `${formatDrivingDistance(route.distance, language)} · ${route.minutes} ${en ? "min drive" : "min en auto"} · ${price}`
      : (en ? `Catalog estimate · 23 km · 49 min drive · ${price}` : `Estimación del catálogo · 23 km · 49 min en auto · ${price}`);
    return {
      number: index + 2,
      name: en ? enName : esName,
      description: en ? enDescription : esDescription,
      details,
      position,
      color: colors[index + 1],
      mapNote: approximate
        ? (en ? "Approximate area. Confirm trail access locally." : "Zona aproximada. Confirme el acceso al sendero en la zona.")
        : lachay
          ? (en ? "Marker shows the Panamericana Norte turnoff." : "El marcador indica el desvío de la Panamericana Norte.")
          : null,
      directions: `https://www.google.com/maps/dir/?api=1&origin=${hotelPosition.join(",")}&destination=${position.join(",")}&travelmode=driving`,
    };
  }), airport];
>>>>>>> eae27b5b89568facc4fbd4c2430a0d167ff90354
}

export const hotelDirections = directionsTo(hotelDestination);

type Language = "es" | "en";
type LocalizedText = Record<Language, string>;

type Place = {
  name: string;
  category: keyof typeof categories;
  position?: LatLngTuple;
  destination?: string;
  address?: string;
  outsideOverview?: boolean;
};

const categories = {
  beach: { es: "Playa", en: "Beach" },
  aquarium: { es: "Acuario", en: "Aquarium" },
  viewpoint: { es: "Mirador", en: "Scenic viewpoint" },
  pier: { es: "Embarcadero", en: "Boat pier" },
  shopping: { es: "Centro comercial", en: "Shopping center" },
  grocery: { es: "Supermercado", en: "Supermarket" },
  convenience: { es: "Tienda", en: "Convenience store" },
  airport: { es: "Aeropuerto (SMR)", en: "Airport (SMR)" },
  bus: { es: "Transporte terrestre", en: "Bus service" },
  restaurant: { es: "Restaurante", en: "Restaurant" },
  camping: { es: "Camping", en: "Campground" },
  health: { es: "Centro de salud", en: "Health center" },
} satisfies Record<string, LocalizedText>;

const places: Place[] = [
  // https://es.wikipedia.org/wiki/El_Rodadero
  { name: "Playa El Rodadero", category: "beach", position: [11.20145, -74.22812] },
  // https://www.ecoregistros.org/site_br/imagen.php?id=703591
  { name: "Playa Puerto Gaira", category: "beach", position: [11.201193, -74.22745] },
  // https://www.openstreetmap.org/way/341216791
  { name: "Playa Salguero", category: "beach", position: [11.18806, -74.23437] },
  // https://colombia.worldplaces.me/review/100583340-acuario-mundo-marino-fundacion-museo-del-mar.html
  { name: "Acuario Mundo Marino", category: "aquarium", position: [11.20183, -74.22722] },
  // https://www.openstreetmap.org/node/4758241326
  { name: "Cerro Ziruma", category: "viewpoint", position: [11.21592, -74.21449], destination: "Mirador Ziruma" },
  // https://www.openstreetmap.org/way/252225212
  { name: "Centro Comercial Arrecife", category: "shopping", position: [11.20034, -74.22557] },
  // https://mapcarta.com/es/24947194
  { name: "Aeropuerto Internacional Simón Bolívar", category: "airport", position: [11.11916, -74.23157], outsideOverview: true },
  { name: "Puente Turístico El Rodadero", category: "pier" },
  // https://www.openstreetmap.org/way/576826832
  { name: "Olímpica Rodadero", category: "grocery", position: [11.19905, -74.2265], address: "Carrera 4 #13-58" },
  // https://www.openstreetmap.org/way/1103646779
  { name: "ARA Gaira (Troncal)", category: "grocery", position: [11.18918, -74.21584] },
  // https://www.openstreetmap.org/node/12563473601 (near Carrera 4 and Calle 9)
  { name: "Tiendas D1 Rodadero", category: "grocery", position: [11.20395, -74.22461], address: "Carrera 4 #9-45" },
  { name: "Megatiendas Rodadero", category: "grocery" },
  // https://www.openstreetmap.org/node/5410533562
  { name: "Berlinastur", category: "bus", position: [11.20238, -74.22588] },
  // https://www.openstreetmap.org/way/620717873
  { name: "Nuncio Pizza", category: "restaurant", position: [11.19694, -74.224] },
  // https://www.openstreetmap.org/node/4592506570
  { name: "RodaSur", category: "convenience", position: [11.1949, -74.22758], address: "Calle 19 #2-10, Gaira" },
  // https://www.openstreetmap.org/node/2768378090
  { name: "Camping Cantamar", category: "camping", position: [11.19162, -74.22959] },
  // https://www.openstreetmap.org/way/1103646780
  { name: "Centro de Salud de Gaira", category: "health", position: [11.18919, -74.21554] },
];

const markerColors = ["#ac460b", "#6724a0", "#886000", "#426a20", "#006796", "#9a317d", "#245653", "#b32530"];

export type TouristStop = {
  number: number;
  name: string;
  description: string;
  address?: string;
  outsideOverview?: boolean;
  position: LatLngTuple | undefined;
  color: string;
  directions: string;
};

export function getTouristStops(language: Language, includeNearby: boolean): TouristStop[] {
  const hotel = {
    number: 1,
    name: "Blanco Mar Hotel",
    description: locationDescription[language],
    position: hotelPosition,
    color: hotelMarkerColor,
    directions: hotelDirections,
  };

  if (!includeNearby) return [hotel];

  return [hotel, ...places.map((place, index) => ({
    number: index + 2,
    name: place.name,
    description: categories[place.category][language],
    position: place.position,
    address: place.address,
    outsideOverview: place.outsideOverview,
    color: markerColors[index % markerColors.length],
    directions: directionsTo(
      [place.destination ?? place.name, place.address, "Santa Marta, Colombia"].filter(Boolean).join(", "),
      hotelDestination,
    ),
  }))];
}
