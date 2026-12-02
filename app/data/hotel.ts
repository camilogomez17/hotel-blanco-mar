export const street = "Carrera 3 No. 18-113, El Rodadero";
export const address = `${street}, Santa Marta, Magdalena, Colombia`;
export const coordinates = { latitude: 11.195237, longitude: -74.226814 };
export const directions = `https://www.google.com/maps/dir/?api=1&destination=${coordinates.latitude},${coordinates.longitude}`;
export const bookingUrl = "https://www.booking.com/hotel/co/caribe-mar.html";
export const contactPhone = "+57 312 232 1441";
export const contactPhoneLink = "tel:+573122321441";
export const contactEmail = "luchob53@gmail.com";
export const checkIn = "15:00–23:59";
export const checkOut = "13:00";

export const rooms = [
  {
    guests: 2,
    es: "Habitación doble",
    en: "Double room",
    beds: { es: "1 cama doble", en: "1 double bed" },
    extra: { es: "Escritorio", en: "Desk" },
  },
  {
    guests: 3,
    es: "Habitación triple",
    en: "Triple room",
    beds: { es: "1 cama queen y 1 cama individual", en: "1 queen bed and 1 single bed" },
  },
  {
    guests: 4,
    es: "Habitación cuádruple",
    en: "Quadruple room",
    beds: {
      es: "1 cama queen y 2 individuales, o 1 cama doble y 1 litera",
      en: "1 queen bed and 2 single beds, or 1 double bed and 1 bunk bed",
    },
  },
] as const;

export const roomArea = "12 m²";

export const landmarks = [
  { es: "Supermercado Rapimercar", en: "Rapimercar supermarket", distance: "150 m" },
  { es: "Octopus Dive Center", en: "Octopus Dive Center", distance: "250 m" },
  { es: "Acuario Mundo Marino", en: "Mundo Marino Aquarium", distance: "650 m" },
  { es: "Iglesia San Jacinto de Gaira", en: "San Jacinto de Gaira Church", distance: "800 m" },
  { es: "El Saltillo", en: "El Saltillo", distance: "1.5 km" },
  { es: "Cerro Ziruma", en: "Cerro Ziruma", distance: "2.7 km" },
  { es: "Acuario y Museo del Mar del Rodadero", en: "Rodadero Sea Aquarium and Museum", distance: "2.8 km" },
] as const;

export const copy = {
  es: {
    description: "Hotel en El Rodadero, Santa Marta, cerca de la playa. Habitaciones dobles, triples y cuádruples con aire acondicionado y baño privado.",
    hero: "Tu estadía en El Rodadero",
    directions: "Cómo llegar",
    booking: "Consultar disponibilidad en Booking.com",
    amenities: ["Recepción las 24 horas", "Wi-Fi gratuito en zonas comunes", "Guardaequipaje", "Servicio de limpieza", "Seguridad las 24 horas", "Estacionamiento", "Sala de TV compartida", "Acceso con llave", "Servicio de despertador"],
    roomFeatures: "El hotel cuenta con 35 habitaciones. Las habitaciones tienen aire acondicionado, baño privado con ducha, televisor de pantalla plana, perchero, ropa de cama y toallas.",
    capacity: "Capacidad",
    beds: "Camas",
    area: "Superficie indicada",
    nearby: "Lugares cercanos",
    approximate: "Distancias aproximadas desde el hotel según las fichas del alojamiento.",
    guests: "personas",
    arrival: "Entrada",
    departure: "Salida hasta las",
    policies: ["No se admiten mascotas.", "No se permite fumar en el hotel.", "No se ofrecen cunas."],
    location: "El hotel está en El Rodadero, a unos 8 minutos a pie de la playa.",
  },
  en: {
    description: "Hotel in El Rodadero, Santa Marta, near the beach. Double, triple and quadruple rooms with air conditioning and private bathrooms.",
    hero: "Your stay in El Rodadero",
    directions: "Get directions",
    booking: "Check availability on Booking.com",
    amenities: ["24-hour front desk", "Free Wi-Fi in public areas", "Luggage storage", "Housekeeping", "24-hour security", "Parking", "Shared TV lounge", "Key access", "Wake-up service"],
    roomFeatures: "The hotel has 35 rooms. Rooms have air conditioning, a private bathroom with a shower, a flat-screen TV, a clothes rack, bed linen, and towels.",
    capacity: "Capacity",
    beds: "Beds",
    area: "Listed floor area",
    nearby: "Nearby places",
    approximate: "Approximate distances from the hotel as listed in the property listings.",
    guests: "guests",
    arrival: "Check-in",
    departure: "Check-out by",
    policies: ["Pets are not allowed.", "Smoking is not permitted at the hotel.", "Cribs are unavailable."],
    location: "The hotel is in El Rodadero, about an eight-minute walk from the beach.",
  },
} as const;
