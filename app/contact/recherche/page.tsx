import type { Metadata } from "next";
import Footer from "@/components/layouts/Footer";
import Navbar from "@/components/layouts/Navbar";
import ContactServicePage from "@/components/sections/ContactServicePage";
import { getContactService } from "@/data/contact-services";
import { notFound } from "next/navigation";

const service = getContactService("recherche");

export const metadata: Metadata = {
  title: "Recherche — Elegencia",
  description: "Confiez votre recherche de bien d'exception à Elegencia. Accompagnement sur mesure.",
};

export default function RecherchePage() {
  if (!service) notFound();

  return (
    <>
      <Navbar variant="light" />
      <ContactServicePage service={service} />
      <Footer />
    </>
  );
}
