import Image from "next/image";
import Link from "next/link";
import type { StaticImageData } from "next/image";
import Reveal from "@/components/ui/Reveal";

type ServiceImage = StaticImageData | string;
import teamImage from "@/src/images/pexels-a-darmel-8134194.jpg";
import elegenciaImage from "@/src/images/image elegencia.png";
import { img } from "@/lib/property-utils";

const serviceVillaImage = img("luxury-villa-08.jpg");
const serviceApartmentImage = img("luxury-villa-15.jpg");

const services: {
  num: string;
  label: string;
  desc: string;
  image: ServiceImage;
}[] = [
  {
    num: "1",
    label: "Achat",
    desc: "Mandats exclusifs et accompagnement sur mesure pour l'acquisition ou la cession de biens d'exception — du premier rendez-vous à la signature.",
    image: serviceVillaImage,
  },
  {
    num: "2",
    label: "Location",
    desc: "Gestion premium de votre patrimoine : locataires sélectionnés, entretien, reporting mensuel et suivi complet de vos biens.",
    image: serviceApartmentImage,
  },
  {
    num: "3",
    label: "Conseil",
    desc: "Optimisation fiscale, structuration d'actifs et stratégie d'investissement immobilier adaptée à vos objectifs patrimoniaux.",
    image: teamImage,
  },
  {
    num: "4",
    label: "Staging",
    desc: "Valorisation de votre bien avant mise en vente par nos partenaires architectes d'intérieur.",
    image: elegenciaImage,
  },
];

export default function Services() {
  return (
    <section className="bg-neutral-950 text-white">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 lg:px-16">
        <Reveal>
          <div className="grid items-end gap-8 border-b border-neutral-800 py-14 md:grid-cols-2 md:py-20 lg:py-24">
            <p className="text-sm font-semibold text-white">Services</p>
            <h2
              className="font-bold leading-[1.05] tracking-tight"
              style={{ fontSize: "clamp(2.25rem, 5vw, 4rem)" }}
            >
              <span className="text-white">Comment Elegencia</span>
              <br />
              <span className="text-neutral-500">peut vous aider</span>
            </h2>
          </div>
        </Reveal>

        <div className="space-y-3 py-3">
        {services.map((service, i) => (
          <Reveal key={service.label} delay={0.08 + i * 0.06} x={i % 2 === 0 ? -30 : 30}>
            <div className="group relative overflow-hidden rounded-xl">
              <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 ease-out group-hover:opacity-100">
                <Image
                  src={service.image}
                  alt=""
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  sizes="100vw"
                  aria-hidden
                />
                <div className="absolute inset-0 bg-black/50" aria-hidden />
              </div>

              <div className="relative z-10 grid items-center gap-8 py-14 transition-colors duration-500 group-hover:border-neutral-700 md:grid-cols-2 md:gap-12 md:py-20 lg:py-24">
                <div className="flex items-start gap-5 md:max-w-lg">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-neutral-600 text-sm text-neutral-400 transition-colors duration-500 group-hover:border-white/40 group-hover:text-white">
                    {service.num}
                  </span>
                  <p className="text-sm leading-[1.85] text-neutral-400 transition-colors duration-500 group-hover:text-white/90 md:text-[15px]">
                    {service.desc}
                  </p>
                </div>

                <h3
                  className="font-bold tracking-tight text-white transition-transform duration-500 group-hover:translate-x-[-4px] md:text-right"
                  style={{ fontSize: "clamp(3rem, 8vw, 5.5rem)" }}
                >
                  {service.label}
                </h3>
              </div>
            </div>
          </Reveal>
        ))}
        </div>

        <Reveal delay={0.3}>
          <div className="flex flex-col items-start justify-between gap-6 py-14 md:flex-row md:items-center md:py-20">
            <p className="max-w-xl text-sm leading-[1.85] text-neutral-400 md:text-[15px]">
              Nos conseillers vous accompagnent à chaque étape de votre projet
              immobilier, avec expertise et discrétion.
            </p>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-3 rounded-full border border-neutral-600 bg-transparent px-6 py-3.5 text-sm font-medium text-white transition-colors duration-300 hover:border-white hover:bg-white hover:text-neutral-900"
            >
              Nous contacter
              <span aria-hidden>→</span>
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
