export type GalleryCategory = "hotel" | "rooms" | "dining" | "amenities" | "events" | "decorated";

export type GalleryPhoto = {
  src: string;
  name: string;
  category: GalleryCategory;
  decorated?: boolean;
  additionalCategory?: GalleryCategory;
};

type Locale = "es" | "en";
type CaptionedPhoto = [file: string, category: GalleryCategory, es: string, en: string, additionalCategory?: GalleryCategory];

const hotelPhotos: CaptionedPhoto[] = [
  ["rooms/shared-gallery/blue-accent-bedroom-booking-775018748.jpg", "rooms", "Habitación con detalles azules", "Blue accent bedroom"],
  ["rooms/shared-gallery/bright-bedroom-with-sofa-booking-775018756.jpg", "rooms", "Habitación luminosa con sofá", "Bright bedroom with sofa"],
  ["rooms/shared-gallery/blue-bedroom-with-balcony-doors-booking-775052612.jpg", "rooms", "Habitación azul con puertas al balcón", "Blue bedroom with balcony doors"],
  ["rooms/shared-gallery/blue-bedroom-with-sitting-area-booking-775052613.jpg", "rooms", "Habitación azul con zona de estar", "Blue bedroom with sitting area"],
  ["rooms/shared-gallery/blue-bedroom-with-wood-slat-divider-booking-775052851.jpg", "rooms", "Habitación azul con separador de listones de madera", "Blue bedroom with wood slat divider"],
  ["rooms/shared-gallery/blue-bedroom-facing-mirror-booking-775052852.jpg", "rooms", "Habitación azul frente al espejo", "Blue bedroom facing mirror"],
  ["rooms/shared-gallery/blue-bedroom-from-doorway-booking-775054496.jpg", "rooms", "Habitación azul vista desde la entrada", "Blue bedroom from doorway"],
  ["rooms/shared-gallery/blue-bedroom-with-desk-booking-775054497.jpg", "rooms", "Habitación azul con escritorio", "Blue bedroom with desk"],
  ["rooms/shared-gallery/twin-beds-beside-mirror-booking-775054618.jpg", "rooms", "Dos camas individuales junto al espejo", "Twin beds beside mirror"],
  ["rooms/shared-gallery/blue-bed-and-shelving-booking-775054930.jpg", "rooms", "Cama azul y estantería", "Blue bed and shelving"],
  ["rooms/shared-gallery/blue-bed-with-tufted-headboard-booking-775055014.jpg", "rooms", "Cama azul con cabecera capitoné", "Blue bed with tufted headboard"],
  ["rooms/shared-gallery/bedroom-wall-art-booking-775114051.jpg", "rooms", "Cuadro decorativo en la habitación", "Bedroom wall art"],
  ["rooms/shared-gallery/two-beds-with-blue-runners-booking-786986045.jpg", "rooms", "Dos camas con pieceras azules", "Two beds with blue runners"],
  ["rooms/shared-gallery/blue-bedroom-with-seating-and-plants-booking-786986062.jpg", "rooms", "Habitación azul con asientos y plantas", "Blue bedroom with seating and plants"],
  ["rooms/shared-gallery/window-side-banquette-and-table-booking-794349691.jpg", "rooms", "Banco y mesa junto a la ventana", "Window side banquette and table", "amenities"],
  ["rooms/shared-gallery/bedroom-with-ring-pendant-booking-794349692.jpg", "rooms", "Habitación con lámpara de aros", "Bedroom with ring pendant"],
  ["rooms/shared-gallery/blue-bedroom-with-mirrored-wardrobe-booking-794349708.jpg", "rooms", "Habitación azul con armario de espejo", "Blue bedroom with mirrored wardrobe"],
  ["rooms/shared-gallery/blue-bed-beside-balcony-tripadvisor-2a-96-9c-6a.jpg", "rooms", "Cama azul junto al balcón", "Blue bed beside balcony"],
  ["rooms/shared-gallery/blue-bedroom-with-open-wardrobe-tripadvisor-2a-96-9d-e5.jpg", "rooms", "Habitación azul con armario abierto", "Blue bedroom with open wardrobe"],
  ["rooms/shared-gallery/blue-bed-by-floor-to-ceiling-windows-tripadvisor-2a-96-9d-ec.jpg", "rooms", "Cama azul junto a ventanales", "Blue bed by floor-to-ceiling windows"],
  ["rooms/shared-gallery/blue-bedroom-at-sunset-tripadvisor-2b-cd-df-3d.jpg", "rooms", "Habitación azul al atardecer", "Blue bedroom at sunset"],
  ["rooms/shared-gallery/blue-bed-under-ring-pendant-tripadvisor-2b-cd-df-42.jpg", "rooms", "Cama azul bajo una lámpara de aros", "Blue bed under ring pendant"],
  ["rooms/shared-gallery/blue-bedroom-with-illuminated-wall-tripadvisor-2e-4a-8e-39.jpg", "rooms", "Habitación azul con pared iluminada", "Blue bedroom with illuminated wall"],
];

const roomCollageFiles = new Set([
  "StandardRoom.jpeg",
  "JuniorSuite.jpeg",
  "DeluxeJuniorSuite.jpeg",
  "DeluxeSuiteTwoBed.jpeg",
  "DoubleBedRoomJacuzziBalconyPanoramicView.jpeg",
  "GardenViewRoomWithJacuzzi.jpeg",
  "JacuzziBalconyGardenViewSuite.jpeg",
  "JacuzziBalconyRoomPanoramicView.jpeg",
  "JacuzziRoomGardenView.jpeg",
]);

export function getGallery(locale: Locale, rooms: { src: string; name: string }[]): GalleryPhoto[] {
  const photos = hotelPhotos.map(([file, category, es, en, additionalCategory]) => ({
    src: `/organized_photos/${file}`,
    category,
    additionalCategory,
    decorated: category === "decorated",
    name: locale === "es" ? es : en,
  }));
  const roomPhotos = rooms
    .filter(({ src }) => !roomCollageFiles.has(src.slice(src.lastIndexOf("/") + 1)))
    .map(({ src, name }): GalleryPhoto => ({ src, name, category: "rooms" }));
  return [...photos, ...roomPhotos];
}
