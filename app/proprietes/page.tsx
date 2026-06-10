import type { Metadata } from "next";
import DetailNavbar from "@/components/layouts/DetailNavbar";
import Properties from "@/components/sections/Properties";
import { getProperties } from "@/lib/wordpress";

export const metadata: Metadata = {
  title: "Propriétés — Elegencia",
  description: "Découvrez toutes nos villas et appartements d'exception sur la Côte d'Azur.",
};

export const revalidate = 60;

export default async function ProprietesPage() {
  const properties = await getProperties();

  return (
    <>
      <DetailNavbar />
      <Properties properties={properties} />
    </>
  );
}
