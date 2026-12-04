export type GalleryCategory = "hotel" | "rooms" | "amenities";

export type GalleryPhoto = {
  src: string;
  name: string;
  category: GalleryCategory;
  width: number;
  height: number;
};

type Locale = "es" | "en";

<<<<<<< HEAD
const photos = [
  { file: "hotel_entrance_leveled.jpg", category: "hotel", width: 1024, height: 511, es: "Fachada y entrada de Blanco Mar Hotel", en: "Blanco Mar Hotel facade and entrance" },
  { file: "hotel_bedroom_white_bed.jpg", category: "rooms", width: 947, height: 768, es: "Habitación con cama doble y colcha a cuadros", en: "Guest room with a double bed and checkered cover" },
  { file: "hotel_reception_hall.jpg", category: "hotel", width: 1024, height: 768, es: "Vestíbulo y escalera del hotel", en: "Hotel lobby and staircase" },
  { file: "hotel_waiting_room_window.jpg", category: "hotel", width: 1024, height: 768, es: "Sala de espera junto a la ventana", en: "Window-side lounge" },
  { file: "hotel_bedroom_green_bed_window.jpg", category: "rooms", width: 1024, height: 768, es: "Habitación con colcha verde y luz natural", en: "Daylit guest room with a green bedspread" },
  { file: "hotel_reception_front_desk.jpg", category: "hotel", width: 768, height: 768, es: "Mostrador de recepción", en: "Reception desk" },
  { file: "hotel_entrance_aesthetic.jpg", category: "hotel", width: 959, height: 768, es: "Letrero del hotel junto a una palmera", en: "Hotel sign beside a palm tree" },
  { file: "hotel_bedroom_pink_bed.jpg", category: "rooms", width: 1024, height: 768, es: "Habitación con colcha rosa", en: "Guest room with a pink bedspread" },
  { file: "hotel_bedroom_red_bed.jpg", category: "rooms", width: 768, height: 768, es: "Habitación con colcha roja", en: "Guest room with a red bedspread" },
  { file: "hotel_two_bedroom_green_beds.jpg", category: "rooms", width: 768, height: 768, es: "Habitación con dos camas y colchas verdes", en: "Two-bed guest room with green bedspreads" },
  { file: "hotel_bedroom_three_beds.jpg", category: "rooms", width: 768, height: 768, es: "Habitación con litera", en: "Guest room with a bunk bed" },
  { file: "hotel_hallway_hd.jpg", category: "hotel", width: 1024, height: 768, es: "Pasillo de la planta baja", en: "Ground-floor hallway" },
  { file: "hotel_second_floor.jpg", category: "hotel", width: 1024, height: 768, es: "Pasillo y descansillo del segundo piso", en: "Second-floor hallway and landing" },
  { file: "hotel_staircase_top_down_view.jpg", category: "hotel", width: 1024, height: 768, es: "Escalera vista desde el piso superior", en: "Staircase viewed from the upper floor" },
  { file: "hotel_driveway.jpg", category: "amenities", width: 1024, height: 768, es: "Acceso vehicular del hotel", en: "Hotel driveway" },
  { file: "parrot_wall_decorations.jpg", category: "hotel", width: 1024, height: 768, es: "Cuadros de loros en el hotel", en: "Parrot artwork inside the hotel" },
] satisfies (Record<Locale, string> & Pick<GalleryPhoto, "category" | "width" | "height"> & { file: string })[];
=======
const hotelPhotos: CaptionedPhoto[] = [
  ["rooms/blue-accent-bedroom-booking-775018748.jpg", "rooms", "Habitación con detalles azules", "Blue accent bedroom"],
  ["rooms/bright-bedroom-with-sofa-booking-775018756.jpg", "rooms", "Habitación luminosa con sofá", "Bright bedroom with sofa"],
  ["bathrooms/whirlpool-tub-and-glass-shower-booking-775018766.jpg", "rooms", "Tina de hidromasaje y ducha de vidrio", "Whirlpool tub and glass shower"],
  ["views/bedroom-balcony-overlooking-town-booking-775018775.jpg", "hotel", "Balcón de la habitación con vista a la ciudad", "Bedroom balcony overlooking town"],
  ["exterior/hotel-front-with-flags-booking-775018899.jpg", "hotel", "Fachada del hotel con banderas", "Hotel front with flags"],
  ["amenities/wardrobe-and-robe-booking-775019235.jpg", "amenities", "Armario y bata", "Wardrobe and robe"],
  ["bathrooms/jetted-tub-beside-shower-booking-775052551.jpg", "rooms", "Tina de hidromasaje junto a la ducha", "Jetted tub beside shower"],
  ["rooms/blue-bedroom-with-balcony-doors-booking-775052612.jpg", "rooms", "Habitación azul con puertas al balcón", "Blue bedroom with balcony doors"],
  ["rooms/blue-bedroom-with-sitting-area-booking-775052613.jpg", "rooms", "Habitación azul con zona de estar", "Blue bedroom with sitting area"],
  ["rooms/blue-bedroom-with-wood-slat-divider-booking-775052851.jpg", "rooms", "Habitación azul con separador de listones de madera", "Blue bedroom with wood slat divider"],
  ["rooms/blue-bedroom-facing-mirror-booking-775052852.jpg", "rooms", "Habitación azul frente al espejo", "Blue bedroom facing mirror"],
  ["amenities/mini-fridge-and-kettle-booking-775052853.jpg", "amenities", "Minibar y hervidor", "Mini-fridge and kettle"],
  ["bathrooms/double-mirror-vanity-and-shower-booking-775052854.jpg", "rooms", "Lavabo con doble espejo y ducha", "Double mirror vanity and shower"],
  ["bathrooms/vanity-through-doorway-booking-775052856.jpg", "rooms", "Lavabo visto desde la puerta", "Vanity through doorway"],
  ["rooms/blue-bedroom-from-doorway-booking-775054496.jpg", "rooms", "Habitación azul vista desde la entrada", "Blue bedroom from doorway"],
  ["rooms/blue-bedroom-with-desk-booking-775054497.jpg", "rooms", "Habitación azul con escritorio", "Blue bedroom with desk"],
  ["bathrooms/patterned-glass-shower-booking-775054559.jpg", "rooms", "Ducha con vidrio decorado", "Patterned glass shower"],
  ["rooms/twin-beds-beside-mirror-booking-775054618.jpg", "rooms", "Dos camas individuales junto al espejo", "Twin beds beside mirror"],
  ["rooms/blue-bed-and-shelving-booking-775054930.jpg", "rooms", "Cama azul y estantería", "Blue bed and shelving"],
  ["bathrooms/black-vanity-and-glass-shower-booking-775054938.jpg", "rooms", "Lavabo negro y ducha de vidrio", "Black vanity and glass shower"],
  ["amenities/wall-mounted-tv-and-air-conditioning-booking-775054942.jpg", "amenities", "Televisor de pared y aire acondicionado", "Wall mounted TV and air conditioning"],
  ["rooms/blue-bed-with-tufted-headboard-booking-775055014.jpg", "rooms", "Cama azul con cabecera capitoné", "Blue bed with tufted headboard"],
  ["amenities/wall-mounted-tv-and-wardrobe-booking-775055063.jpg", "amenities", "Televisor de pared y armario", "Wall mounted TV and wardrobe"],
  ["amenities/air-conditioner-remote-booking-775062536.jpg", "amenities", "Control del aire acondicionado", "Air conditioner remote"],
  ["events/empty-event-hall-booking-775108161.jpg", "events", "Salón de eventos vacío", "Empty event hall"],
  ["events/presentation-facing-screen-booking-775108829.jpg", "events", "Presentación frente a la pantalla", "Presentation facing screen"],
  ["events/meeting-with-u-shaped-tables-booking-775108831.jpg", "events", "Reunión con mesas en forma de U", "Meeting with U-shaped tables"],
  ["events/seminar-audience-booking-775108835.jpg", "events", "Público de un seminario", "Seminar audience"],
  ["events/conference-with-banquet-tables-booking-775108838.jpg", "events", "Conferencia con mesas de banquete", "Conference with banquet tables"],
  ["events/uniformed-group-in-event-hall-booking-775108869.jpg", "events", "Grupo uniformado en el salón de eventos", "Uniformed group in event hall"],
  ["dining/eggs-toast-and-orange-juice-booking-775110956.jpg", "dining", "Huevos, tostadas y jugo de naranja", "Eggs toast and orange juice"],
  ["views/town-plaza-panorama-booking-775114048.jpg", "hotel", "Vista panorámica de la plaza", "Town plaza panorama"],
  ["rooms/bedroom-wall-art-booking-775114051.jpg", "rooms", "Cuadro decorativo en la habitación", "Bedroom wall art"],
  ["views/balcony-railing-and-open-landscape-booking-775114177.jpg", "hotel", "Baranda del balcón y paisaje", "Balcony railing and open landscape"],
  ["bathrooms/whirlpool-tub-close-up-booking-775117379.jpg", "rooms", "Detalle de la tina de hidromasaje", "Whirlpool tub close up"],
  ["rooms/two-beds-with-blue-runners-booking-786986045.jpg", "rooms", "Dos camas con pieceras azules", "Two beds with blue runners"],
  ["rooms/blue-bedroom-with-seating-and-plants-booking-786986062.jpg", "rooms", "Habitación azul con asientos y plantas", "Blue bedroom with seating and plants"],
  ["bathrooms/round-tub-and-marble-wall-booking-794349690.jpg", "rooms", "Tina redonda y pared de mármol", "Round tub and marble wall"],
  ["rooms/window-side-banquette-and-table-booking-794349691.jpg", "rooms", "Banco y mesa junto a la ventana", "Window side banquette and table"],
  ["rooms/bedroom-with-ring-pendant-booking-794349692.jpg", "rooms", "Habitación con lámpara de aros", "Bedroom with ring pendant"],
  ["rooms/blue-bedroom-with-mirrored-wardrobe-booking-794349708.jpg", "rooms", "Habitación azul con armario de espejo", "Blue bedroom with mirrored wardrobe"],
  ["bathrooms/glass-shower-and-chrome-fixtures-booking-794349820.jpg", "rooms", "Ducha de vidrio y grifería cromada", "Glass shower and chrome fixtures"],
  ["common-areas/wood-paneled-counter-and-stairs-tripadvisor-23-26-7a-25.jpg", "hotel", "Mostrador de madera y escaleras", "Wood paneled counter and stairs"],
  ["common-areas/illuminated-entry-corridor-tripadvisor-23-26-7a-27.jpg", "hotel", "Pasillo de entrada iluminado", "Illuminated entry corridor"],
  ["common-areas/illuminated-stairwell-tripadvisor-23-26-7a-28.jpg", "hotel", "Escalera iluminada", "Illuminated stairwell"],
  ["exterior/hotel-facade-from-below-tripadvisor-23-26-7b-b4.jpg", "hotel", "Fachada del hotel vista desde abajo", "Hotel facade from below"],
  ["exterior/hotel-facade-across-park-tripadvisor-23-4e-ab-b1.jpg", "hotel", "Fachada del hotel desde el parque", "Hotel facade across park"],
  ["rooms/blue-bed-beside-balcony-tripadvisor-2a-96-9c-6a.jpg", "rooms", "Cama azul junto al balcón", "Blue bed beside balcony"],
  ["rooms/blue-bedroom-with-open-wardrobe-tripadvisor-2a-96-9d-e5.jpg", "rooms", "Habitación azul con armario abierto", "Blue bedroom with open wardrobe"],
  ["rooms/blue-bed-by-floor-to-ceiling-windows-tripadvisor-2a-96-9d-ec.jpg", "rooms", "Cama azul junto a ventanales", "Blue bed by floor-to-ceiling windows"],
  ["bathrooms/whirlpool-tub-and-shower-overview-tripadvisor-2a-b7-66-56.jpg", "rooms", "Tina de hidromasaje y ducha", "Whirlpool tub and shower overview"],
  ["rooms/blue-bedroom-at-sunset-tripadvisor-2b-cd-df-3d.jpg", "rooms", "Habitación azul al atardecer", "Blue bedroom at sunset"],
  ["rooms/blue-bed-under-ring-pendant-tripadvisor-2b-cd-df-42.jpg", "rooms", "Cama azul bajo una lámpara de aros", "Blue bed under ring pendant"],
  ["rooms/blue-bedroom-with-illuminated-wall-tripadvisor-2e-4a-8e-39.jpg", "rooms", "Habitación azul con pared iluminada", "Blue bedroom with illuminated wall"],
  ["promotional/hotel-and-chancay-promo-collage-tripadvisor-2e-5d-cd-35.jpg", "hotel", "Collage del hotel y Chancay", "Hotel and Chancay promo collage"],
];
>>>>>>> eae27b5b89568facc4fbd4c2430a0d167ff90354

export function getGallery(locale: Locale): GalleryPhoto[] {
  return photos.map(({ file, category, width, height, ...names }) => ({
    src: `/blanco-mar-gallery/${file}`,
    name: names[locale],
    category,
<<<<<<< HEAD
    width,
    height,
=======
    decorated: /LoveorAnniversaryOrBirthdayDecorationServices/.test(file),
    name: locale === "es" ? es : en,
>>>>>>> eae27b5b89568facc4fbd4c2430a0d167ff90354
  }));
}

export function getHomePhotos(locale: Locale): GalleryPhoto[] {
  return getGallery(locale).slice(0, 4);
}
