"use client";

import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import elegenciaImage from "@/src/images/image elegencia.png";
import teamImage from "@/src/images/pexels-a-darmel-8134194.jpg";
import { img } from "@/lib/property-utils";

const villaImage = img("luxury-villa-01.jpg");

const services = [
  {
    title: "Évaluez votre bien",
    description:
      "Obtenez une estimation confidentielle réalisée par nos experts du marché azuréen.",
    href: "/contact/estimation",
    image: villaImage,
    tag: "Vente",
  },
  {
    title: "Confiez-nous votre recherche",
    description:
      "Accédez à des biens off-market et bénéficiez d'un accompagnement sur mesure.",
    href: "/contact/recherche",
    image: elegenciaImage,
    tag: "Achat",
  },
  {
    title: "Rejoignez-nous",
    description:
      "Intégrez une maison d'exception et développez votre carrière dans le luxe.",
    href: "/contact/rejoindre",
    image: teamImage,
    tag: "Carrières",
  },
];

const stats = [
  { value: "15+", label: "Années d'expertise" },
  { value: "120+", label: "Transactions réussies" },
  { value: "6", label: "Pays couverts" },
  { value: "24h", label: "Délai de réponse" },
];

const offices = ["Cannes", "Monaco", "Saint-Tropez", "Nice", "Mougins"];

export default function ContactPage() {
  return (
    <div className="bg-[#f5f5f7]">
      <section className="relative overflow-hidden pt-28 md:pt-36">
        <div className="mx-auto max-w-[1200px] px-6 pb-10 md:px-10 md:pb-16">
          <Reveal className="text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.32em] text-neutral-500">
              Elegencia
            </p>
            <h1
              className="mx-auto mt-5 max-w-3xl font-bold leading-[1.06] tracking-tight text-neutral-950"
              style={{ fontSize: "clamp(2.5rem, 6vw, 4.25rem)" }}
            >
              Comment pouvons-nous
              <br />
              <span className="text-neutral-400">vous accompagner ?</span>
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-[17px] leading-[1.7] text-neutral-600">
              Une équipe de conseillers dédiés, une réponse rapide et un accompagnement
              confidentiel à chaque étape de votre projet.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.08} className="mx-auto max-w-[1200px] px-6 md:px-10">
          <div className="relative aspect-[21/9] min-h-[220px] overflow-hidden rounded-[2rem] shadow-[0_24px_80px_-24px_rgba(0,0,0,0.28)] md:min-h-[320px] md:rounded-[2.5rem]">
            <Image
              src={villaImage}
              alt="Villa d'exception"
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1200px) 100vw, 1200px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
              <p className="max-w-lg font-serif text-xl leading-snug text-white md:text-2xl">
                Plus qu&apos;une agence immobilière,
                <br />
                une maison de famille.
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="mx-auto max-w-[1200px] px-6 py-12 md:px-10 md:py-16">
        <div className="grid grid-cols-2 gap-3 rounded-[1.75rem] border border-white/80 bg-white/70 p-4 shadow-[0_8px_40px_-20px_rgba(0,0,0,0.15)] backdrop-blur-xl md:grid-cols-4 md:gap-0 md:divide-x md:divide-neutral-200 md:p-0">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} delay={0.04 * i} className="px-4 py-4 text-center md:py-8">
              <p className="text-2xl font-bold tracking-tight text-neutral-950 md:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.18em] text-neutral-500">
                {stat.label}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-6 pb-16 md:px-10 md:pb-24">
        <Reveal>
          <h2 className="text-center text-[11px] font-semibold uppercase tracking-[0.32em] text-neutral-500">
            Nos services
          </h2>
        </Reveal>

        <div className="mt-8 grid gap-5 md:grid-cols-3 md:gap-6">
          {services.map((service, i) => (
            <Reveal key={service.href} delay={0.06 * i}>
              <Link
                href={service.href}
                className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-white shadow-[0_4px_32px_-12px_rgba(0,0,0,0.12)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_50px_-16px_rgba(0,0,0,0.2)]"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-neutral-100">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-neutral-900 backdrop-blur-sm">
                    {service.tag}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-serif text-xl text-neutral-950 md:text-[1.35rem]">
                    {service.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-neutral-600">
                    {service.description}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-neutral-950 transition-colors group-hover:text-neutral-600">
                    Commencer
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
                      <path
                        d="M5 12h14M13 6l6 6-6 6"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto grid max-w-[1200px] gap-12 px-6 py-16 md:grid-cols-2 md:gap-16 md:px-10 md:py-24">
          <Reveal>
            <h2 className="font-serif text-3xl text-neutral-950 md:text-4xl">
              Parlons de votre projet
            </h2>
            <p className="mt-4 text-[15px] leading-[1.8] text-neutral-600">
              Nos bureaux vous accueillent sur rendez-vous. Chaque demande est traitée
              personnellement par un conseiller senior.
            </p>

            <div className="mt-8 space-y-5">
              <a
                href="tel:+33494000000"
                className="flex items-center gap-4 rounded-2xl bg-[#f5f5f7] p-5 transition-colors hover:bg-neutral-200/60"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-neutral-950 text-white">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
                    <path
                      d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-neutral-500">
                    Téléphone
                  </p>
                  <p className="mt-0.5 text-[15px] font-semibold text-neutral-950">
                    +33 4 94 00 00 00
                  </p>
                </div>
              </a>

              <a
                href="mailto:contact@elegencia.fr"
                className="flex items-center gap-4 rounded-2xl bg-[#f5f5f7] p-5 transition-colors hover:bg-neutral-200/60"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-neutral-950 text-white">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
                    <path
                      d="M4 6h16v12H4zM4 7l8 6 8-6"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-neutral-500">
                    Email
                  </p>
                  <p className="mt-0.5 text-[15px] font-semibold text-neutral-950">
                    contact@elegencia.fr
                  </p>
                </div>
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-[1.75rem] bg-[#f5f5f7] p-7 md:p-8">
              <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-neutral-500">
                Adresse principale
              </p>
              <p className="mt-4 text-[15px] font-medium leading-[1.8] text-neutral-950">
                12 Boulevard de la Croisette
                <br />
                06400 Cannes, France
              </p>
              <p className="mt-6 text-sm text-neutral-600">Lun — Ven · 9h — 19h</p>

              <p className="mt-8 text-[10px] font-semibold uppercase tracking-[0.28em] text-neutral-500">
                Nos implantations
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {offices.map((office) => (
                  <span
                    key={office}
                    className="rounded-full border border-neutral-300 bg-white px-3.5 py-1.5 text-xs font-medium text-neutral-800"
                  >
                    {office}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex gap-4">
                {["Instagram", "LinkedIn"].map((network) => (
                  <a
                    key={network}
                    href="#"
                    className="text-sm font-medium text-neutral-950 underline underline-offset-4 transition-colors hover:text-neutral-500"
                  >
                    {network}
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
