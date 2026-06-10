import { notFound } from "next/navigation";
import type { Metadata } from "next";
import DetailNavbar from "@/components/layouts/DetailNavbar";
import PropertyDetail from "@/components/sections/PropertyDetail";
import SimilarProperties from "@/components/sections/SimilarProperties";
import {
  getAllPropertyIds,
  getProperties,
  getPropertyById,
  getSimilarProperties,
} from "@/lib/wordpress";

type PageProps = {
  params: Promise<{ id: string }>;
};

export const revalidate = 60;

export async function generateStaticParams() {
  const ids = await getAllPropertyIds();
  return ids.map((id) => ({ id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const property = await getPropertyById(id);
  if (!property) return { title: "Propriété introuvable — Elegencia" };

  return {
    title: `${property.title} — Elegencia`,
    description: property.description.slice(0, 160),
  };
}

export default async function PropertyPage({ params }: PageProps) {
  const { id } = await params;
  const [property, allProperties] = await Promise.all([
    getPropertyById(id),
    getProperties(),
  ]);

  if (!property) notFound();

  const similar = getSimilarProperties(allProperties, property.id, 3);

  return (
    <>
      <DetailNavbar title={property.title} />
      <PropertyDetail property={property} />
      <SimilarProperties properties={similar} />
    </>
  );
}
