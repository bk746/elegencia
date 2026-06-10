import { assignPropertyImages } from "@/data/property-images";
import type { GalleryImage, Property, PropertyType } from "@/types/property";

export function formatPrice(value: number): string {
  if (!value) return "Prix sur demande";
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  })
    .format(value)
    .replace(/\u00a0/g, " ");
}

export function formatEuro(value: number): string {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  })
    .format(value)
    .replace(/\u00a0/g, " ");
}

export function buildMonthlyBreakdown(price: number) {
  const monthly = price > 0 ? Math.round(price * 0.0044) : 0;
  const principal = Math.round(monthly * 0.79);
  const tax = Math.round(monthly * 0.16);
  const insurance = monthly - principal - tax;

  return {
    monthlyEstimate: formatEuro(monthly),
    monthlyBreakdown: {
      principal: { amount: formatEuro(principal), percent: 79 },
      tax: { amount: formatEuro(tax), percent: 16 },
      insurance: { amount: formatEuro(insurance), percent: 5 },
    },
  };
}

type SeedInput = {
  id: string;
  slug: string;
  title: string;
  address: string;
  city: string;
  priceNumeric: number;
  beds: number;
  baths: number;
  surfaceNumeric: number;
  lotSize: string;
  type: PropertyType;
  image: string;
  gallery: GalleryImage[];
  featured?: boolean;
  agent: Property["agent"];
  views: number;
  saves: number;
  daysOnMarket: number;
  yearBuilt: number;
  garage: string;
  propertyTypeLabel: string;
  description: string;
  amenities: string[];
  permits: number;
  neighborhood: string;
  neighborhoodTag: string;
  schools: Property["schools"];
  coordinates: Property["coordinates"];
};

export type SeedInputWithoutImages = Omit<SeedInput, "image" | "gallery">;

export function buildProperty(data: SeedInput): Property {
  const { monthlyEstimate, monthlyBreakdown } = buildMonthlyBreakdown(data.priceNumeric);

  return {
    ...data,
    price: formatPrice(data.priceNumeric),
    surface: `${data.surfaceNumeric} m²`,
    monthlyEstimate,
    monthlyBreakdown,
    pricePerSqm: formatEuro(Math.round(data.priceNumeric / data.surfaceNumeric)),
    propertyTax: formatEuro(Math.round(data.priceNumeric * 0.0068)),
  };
}

export function buildSeedProperty(data: SeedInputWithoutImages): Property {
  const visuals = assignPropertyImages(Number(data.id) - 1);
  return buildProperty({ ...data, ...visuals });
}

export const img = (filename: string) => `/images/properties/${filename}`;
