import type { Metadata } from "next";
import Footer from "@/components/layouts/Footer";
import Navbar from "@/components/layouts/Navbar";
import ContactServicePage from "@/components/sections/ContactServicePage";
import { getContactService } from "@/data/contact-services";
import { notFound } from "next/navigation";

const service = getContactService("rejoindre");

export const metadata: Metadata = {
  title: "Rejoignez-nous — Elegencia",
  description: "Rejoignez la maison Elegencia. Transmettez votre candidature en toute confidentialité.",
};

export default function RejoindrePage() {
  if (!service) notFound();

  return (
    <>
      <Navbar variant="light" />
      <ContactServicePage service={service} />
      <Footer />
    </>
  );
}
