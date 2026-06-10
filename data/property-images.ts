import type { GalleryImage } from "@/types/property";
import { img } from "@/lib/property-utils";

/** Villas de luxe — vues extérieures vérifiées (Unsplash). */
export const PROPERTY_IMAGE_FILES = Array.from(
  { length: 46 },
  (_, i) => `luxury-villa-${String(i + 1).padStart(2, "0")}.jpg`,
);

/** 40 images réservées aux couvertures de propriétés — une par bien, sans doublon. */
export const PROPERTY_MAIN_POOL = PROPERTY_IMAGE_FILES.slice(0, 40);

/** 6 images réservées à la section Destinations (hors catalogue propriétés). */
export const DESTINATION_IMAGE_FILES = PROPERTY_IMAGE_FILES.slice(40, 46);

const GALLERY_LABELS = [
  "Façade",
  "Jardin & piscine",
  "Terrasse",
  "Vue extérieure",
] as const;

export function destinationImage(index: number): string {
  return img(DESTINATION_IMAGE_FILES[index % DESTINATION_IMAGE_FILES.length]);
}

/** Index 0-based — assigne une image principale et une galerie sans doublon de couverture. */
export function assignPropertyImages(propertyIndex: number): {
  image: string;
  gallery: GalleryImage[];
} {
  const pool = PROPERTY_MAIN_POOL;
  const n = pool.length;
  const mainFile = pool[propertyIndex % n];

  const used = new Set<string>([mainFile]);
  const gallery: GalleryImage[] = [{ src: img(mainFile), label: GALLERY_LABELS[0] }];

  for (let i = 1; i < 4; i++) {
    let idx = (propertyIndex * 3 + i) % n;
    let attempts = 0;
    while (used.has(pool[idx]) && attempts < n) {
      idx = (idx + 1) % n;
      attempts++;
    }
    used.add(pool[idx]);
    gallery.push({ src: img(pool[idx]), label: GALLERY_LABELS[i] });
  }

  return { image: img(mainFile), gallery };
}
