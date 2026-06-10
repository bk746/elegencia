export type PropertyType = "villa" | "appartement";

export type GalleryImage = {
  src: string;
  label: string;
};

export type School = {
  name: string;
  rating: string;
};

export type Property = {
  id: string;
  slug: string;
  title: string;
  address: string;
  city: string;
  price: string;
  priceNumeric: number;
  beds: number;
  baths: number;
  surface: string;
  surfaceNumeric: number;
  lotSize: string;
  type: PropertyType;
  image: string;
  gallery: GalleryImage[];
  featured?: boolean;
  agent: {
    name: string;
    company: string;
    email: string;
    phone: string;
  };
  monthlyEstimate: string;
  monthlyBreakdown: {
    principal: { amount: string; percent: number };
    tax: { amount: string; percent: number };
    insurance: { amount: string; percent: number };
  };
  views: number;
  saves: number;
  daysOnMarket: number;
  yearBuilt: number;
  pricePerSqm: string;
  garage: string;
  propertyTypeLabel: string;
  description: string;
  amenities: string[];
  propertyTax: string;
  permits: number;
  neighborhood: string;
  neighborhoodTag: string;
  schools: School[];
  coordinates: { lat: number; lng: number };
};
