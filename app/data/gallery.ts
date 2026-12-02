export type GalleryCategory = "hotel" | "rooms" | "dining" | "amenities" | "events" | "decorated";

export type GalleryPhoto = {
  src: string;
  name: string;
  category: GalleryCategory;
  decorated?: boolean;
};

type Locale = "es" | "en";

const gallerySlots: GalleryCategory[] = ["hotel", "amenities", "dining", "events", "events"];

export function getGallery(locale: Locale, rooms: { src: string; name: string }[]): GalleryPhoto[] {
  const name = locale === "es" ? "Fotografía pendiente" : "Photo pending";
  const photos = gallerySlots.map((category, index) => ({
    src: `/blanco-mar/placeholder.svg?slot=gallery-${index}`,
    category,
    decorated: index === gallerySlots.length - 1,
    name,
  }));
  return [...photos, ...rooms.map(({ src, name }): GalleryPhoto => ({ src, name, category: "rooms" }))];
}
