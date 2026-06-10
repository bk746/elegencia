import type { Metadata } from "next";
import Footer from "@/components/layouts/Footer";
import Navbar from "@/components/layouts/Navbar";
import ContactPage from "@/components/sections/ContactPage";

export const metadata: Metadata = {
  title: "Contact — Elegencia",
  description:
    "Contactez Elegencia pour votre projet immobilier de prestige. Réponse sous 24h, en toute confidentialité.",
};

export default function Contact() {
  return (
    <>
      <Navbar variant="light" />
      <ContactPage />
      <Footer />
    </>
  );
}
