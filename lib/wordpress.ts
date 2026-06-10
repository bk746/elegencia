import { seedProperties } from "@/data/seed-properties";
import {
  buildMonthlyBreakdown,
  formatEuro,
  formatPrice,
} from "@/lib/property-utils";
import type { GalleryImage, Property, PropertyType } from "@/types/property";

const WP_API =
  process.env.WORDPRESS_API_URL ??
  "https://ivory-owl-952432.hostingersite.com/wp-json/wp/v2";

type AcfImage = { url?: string } | false | null;

type WordPressAcf = {
  adresse?: string;
  address?: string;
  city?: string;
  price_numeric?: string | number;
  prix?: string | number;
  beds?: string | number;
  baths?: string | number;
  surface_numeric?: string | number;
  lot_size?: string;
  property_type?: string;
  featured?: boolean;
  year_built?: string | number;
  garage?: string;
  latitude?: string | number;
  longitude?: string | number;
  quartierneighnorhood?: string;
  neighborhood?: string;
  neighborhood_tag?: string;
  amenities?: string;
  agent_name?: string;
  agent_email?: string;
  agent_phone?: string;
  agent_company?: string;
  photo_1?: AcfImage;
  photo_2?: AcfImage;
  photo_3?: AcfImage;
  photo_4?: AcfImage;
  photo_5?: AcfImage;
};

type WordPressProperty = {
  id: number;
  slug: string;
  date: string;
  title: { rendered: string };
  content: { rendered: string };
  featured_media: number;
  acf?: WordPressAcf;
  _embedded?: {
    "wp:featuredmedia"?: Array<{ source_url: string }>;
  };
};

function acfImageUrl(image: AcfImage | undefined): string | undefined {
  if (image && typeof image === "object" && image.url) return image.url;
  return undefined;
}

function stripHtml(html: string): string {
  return html
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&#8217;/g, "'")
    .replace(/&rsquo;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

function toNumber(value: string | number | undefined, fallback = 0): number {
  if (value === undefined || value === "") return fallback;
  const n = typeof value === "number" ? value : Number(String(value).replace(/\s/g, ""));
  return Number.isFinite(n) ? n : fallback;
}

function inferType(raw: string | undefined, title: string): PropertyType {
  const normalized = (raw ?? "").toLowerCase();
  if (normalized.includes("appart")) return "appartement";
  if (normalized === "villa") return "villa";
  if (title.toLowerCase().includes("apt")) return "appartement";
  return "villa";
}

function buildGallery(acf: WordPressAcf, fallback: string): GalleryImage[] {
  const labels = ["Extérieur", "Salon", "Cuisine", "Chambre", "Vue"];
  const urls = [
    acfImageUrl(acf.photo_1),
    acfImageUrl(acf.photo_2),
    acfImageUrl(acf.photo_3),
    acfImageUrl(acf.photo_4),
    acfImageUrl(acf.photo_5),
  ].filter((url): url is string => Boolean(url));

  if (urls.length === 0) return [{ src: fallback, label: "Extérieur" }];

  return urls.map((src, i) => ({
    src,
    label: labels[i] ?? `Photo ${i + 1}`,
  }));
}

function mapWordPressToProperty(wp: WordPressProperty): Property {
  const acf = wp.acf ?? {};
  const featuredUrl = wp._embedded?.["wp:featuredmedia"]?.[0]?.source_url;
  const mainImage =
    acfImageUrl(acf.photo_1) ??
    featuredUrl ??
    acfImageUrl(acf.photo_2) ??
    "/images/properties/luxury-villa-01.jpg";

  const priceNumeric = toNumber(acf.price_numeric ?? acf.prix);
  const surfaceNumeric = toNumber(acf.surface_numeric);
  const beds = toNumber(acf.beds);
  const baths = toNumber(acf.baths);
  const yearBuilt = toNumber(acf.year_built, new Date().getFullYear());
  const type = inferType(acf.property_type, wp.title.rendered);
  const { monthlyEstimate, monthlyBreakdown } = buildMonthlyBreakdown(priceNumeric);

  const amenities = acf.amenities
    ? acf.amenities
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean)
    : [];

  const neighborhood =
    acf.neighborhood ?? acf.quartierneighnorhood ?? wp.title.rendered;

  return {
    id: String(wp.id),
    slug: wp.slug,
    title: stripHtml(wp.title.rendered),
    address: acf.adresse ?? acf.address ?? "",
    city: acf.city ?? "",
    price: formatPrice(priceNumeric),
    priceNumeric,
    beds,
    baths,
    surface: surfaceNumeric ? `${surfaceNumeric} m²` : "—",
    surfaceNumeric,
    lotSize: acf.lot_size ?? "—",
    type,
    image: mainImage,
    gallery: buildGallery(acf, mainImage),
    featured: Boolean(acf.featured),
    agent: {
      name: acf.agent_name ?? "Elegencia",
      company: acf.agent_company ?? "Elegencia",
      email: acf.agent_email ?? "contact@elegencia.fr",
      phone: acf.agent_phone ?? "+33 4 94 00 00 00",
    },
    monthlyEstimate,
    monthlyBreakdown,
    views: 1200,
    saves: 45,
    daysOnMarket: Math.max(
      1,
      Math.floor(
        (Date.now() - new Date(wp.date).getTime()) / (1000 * 60 * 60 * 24),
      ),
    ),
    yearBuilt,
    pricePerSqm:
      priceNumeric && surfaceNumeric
        ? formatEuro(Math.round(priceNumeric / surfaceNumeric))
        : "—",
    garage: acf.garage ?? "—",
    propertyTypeLabel: type === "villa" ? "Villa individuelle" : "Appartement",
    description: stripHtml(wp.content.rendered),
    amenities,
    propertyTax: priceNumeric ? formatEuro(Math.round(priceNumeric * 0.0068)) : "—",
    permits: 1,
    neighborhood,
    neighborhoodTag: acf.neighborhood_tag ?? "—",
    schools: [],
    coordinates: {
      lat: toNumber(acf.latitude, 43.55),
      lng: toNumber(acf.longitude, 7.01),
    },
  };
}

function sortProperties(items: Property[]): Property[] {
  return [...items].sort((a, b) => {
    if (a.featured && !b.featured) return -1;
    if (!a.featured && b.featured) return 1;
    return b.priceNumeric - a.priceNumeric;
  });
}

function mergeProperties(wpItems: Property[]): Property[] {
  const wpSlugs = new Set(wpItems.map((p) => p.slug));
  const wpIds = new Set(wpItems.map((p) => p.id));
  const seeds = seedProperties.filter(
    (p) => !wpSlugs.has(p.slug) && !wpIds.has(p.id),
  );
  return sortProperties([...wpItems, ...seeds]);
}

async function fetchProperties(): Promise<WordPressProperty[]> {
  try {
    const res = await fetch(
      `${WP_API}/propriete?per_page=100&_embed&acf_format=standard`,
      { next: { revalidate: 60 } },
    );

    if (!res.ok) {
      console.error("WordPress API error:", res.status, res.statusText);
      return [];
    }

    return res.json();
  } catch (error) {
    console.error("WordPress fetch failed:", error);
    return [];
  }
}

async function fetchPropertyById(id: string): Promise<WordPressProperty | null> {
  try {
    const res = await fetch(
      `${WP_API}/propriete/${id}?_embed&acf_format=standard`,
      { next: { revalidate: 60 } },
    );

    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}

export async function getProperties(): Promise<Property[]> {
  const data = await fetchProperties();
  const wpProperties = data.map(mapWordPressToProperty);

  if (wpProperties.length === 0) return sortProperties(seedProperties);

  return mergeProperties(wpProperties);
}

export async function getPropertyById(id: string): Promise<Property | undefined> {
  const wp = await fetchPropertyById(id);
  if (wp) return mapWordPressToProperty(wp);

  return seedProperties.find((p) => p.id === id);
}

export async function getAllPropertyIds(): Promise<string[]> {
  const properties = await getProperties();
  return properties.map((p) => p.id);
}

export function getSimilarProperties(
  all: Property[],
  id: string,
  limit = 3,
): Property[] {
  const current = all.find((p) => p.id === id);
  if (!current) return [];

  const others = all.filter((p) => p.id !== id);
  const sameType = others.filter((p) => p.type === current.type);
  const otherType = others.filter((p) => p.type !== current.type);

  return [...sameType, ...otherType].slice(0, limit);
}
