export const expediaUrl = "https://caribe-mar-santa-marta.hotelinsantamarta.com/";
export const hotelsUrl = "https://blancomarmarta.hotelsantamarta.org/";
export const whatsapp = "https://www.booking.com/hotel/co/caribe-mar.html";
export const tripAdvisor = "https://www.booking.com/hotel/co/caribe-mar.html";
const roomAmenities = ["Aire acondicionado", "Baño privado", "Televisor de pantalla plana"];

export const rooms = [
  {
    src: "/blanco-mar-gallery/hotel_bedroom_green_bed_window.jpg",
    width: 1024,
    height: 768,
    name: "Habitación individual",
    description: "Habitación para una persona con una cama doble.",
    beds: ["1 cama doble"],
    features: ["1 persona", ...roomAmenities],
  },
  {
    src: "/blanco-mar-gallery/hotel_bedroom_white_bed.jpg",
    width: 947,
    height: 768,
    name: "Habitación doble",
    description: "Habitación para dos personas con una cama doble.",
    beds: ["1 cama doble"],
    features: ["2 personas", ...roomAmenities],
  },
  {
    src: "/blanco-mar-gallery/hotel_two_bedroom_green_beds.jpg",
    width: 768,
    height: 768,
    name: "Habitación triple",
    description: "Habitación para tres personas con una cama individual y una cama queen.",
    beds: ["1 cama individual y 1 cama queen"],
    features: ["3 personas", ...roomAmenities],
  },
  {
    src: "/blanco-mar-gallery/hotel_bedroom_three_beds.jpg",
    width: 768,
    height: 768,
    name: "Habitación cuádruple",
    description: "Habitación para cuatro personas. La configuración de camas está sujeta a disponibilidad.",
    beds: ["2 camas individuales y 1 cama queen", "1 cama doble y 1 litera"],
    features: ["4 personas", ...roomAmenities],
  },
];
