import type { Metadata } from "next";
import Footer from "@/components/layouts/Footer";
import Navbar from "@/components/layouts/Navbar";
import ContactServicePage from "@/components/sections/ContactServicePage";
import { getContactService } from "@/data/contact-services";
import { notFound } from "next/navigation";

const service = getContactService("estimation");

export const metadata: Metadata = {
  title: "Estimation — Elegencia",
  description: "Estimez votre bien d'exception avec les experts Elegencia. Réponse sous 48h.",
};

export default function EstimationPage() {
  if (!service) notFound();

  return (
    <>
      <Navbar variant="light" />
      <ContactServicePage service={service} />
      <Footer />
    </>
  );
}
