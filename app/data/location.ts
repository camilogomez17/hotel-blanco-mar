export const nearbyRoutes = [
  { name: "Supermercado Rapimercar", distance: 0.15 },
  { name: "Octopus Dive Center", distance: 0.25 },
  { name: "Acuario Mundo Marino", distance: 0.65 },
  { name: "Iglesia San Jacinto de Gaira", distance: 0.8 },
  { name: "El Saltillo", distance: 1.5 },
  { name: "Cerro Ziruma", distance: 2.7 },
  { name: "Acuario y Museo del Mar del Rodadero", distance: 2.8 },
];

export const locationDescription = {
  es: "Hotel Blanco Mar está en la Carrera 3 No. 18-113, El Rodadero, Santa Marta, Colombia.",
  en: "Hotel Blanco Mar is at Carrera 3 No. 18-113 in El Rodadero, Santa Marta, Colombia.",
};

export function formatDrivingDistance(distance: number, language: "es" | "en") {
  const format = new Intl.NumberFormat(language === "en" ? "en-US" : "es-CO", {
    style: "unit",
    unit: "kilometer",
    maximumFractionDigits: 2,
  });
  return format.format(distance);
}
