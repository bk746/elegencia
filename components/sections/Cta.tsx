import Link from "next/link";
import Reveal from "@/components/ui/Reveal";

export default function Cta() {
  return (
    <section id="contact" className="bg-neutral-950 text-white">
      <div className="mx-auto max-w-[1400px] px-6 py-24 md:px-10 md:py-32 lg:px-16">
        <Reveal className="text-center" y={60} scale={0.95} duration={1.2}>
          <h2
            className="mx-auto max-w-4xl font-bold leading-[1.05] tracking-tight"
            style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}
          >
            <span className="text-white">Trouvons ensemble</span>
            <br />
            <span className="text-neutral-500">votre prochaine adresse.</span>
          </h2>

          <p className="mx-auto mt-8 max-w-lg text-[15px] leading-[1.9] text-neutral-400">
            Un conseiller dédié vous répond sous 24h. Toutes les demandes sont
            traitées en toute confidentialité.
          </p>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="#proprietes"
              className="inline-flex items-center gap-3 rounded-full border border-white bg-white px-7 py-3.5 text-sm font-medium text-neutral-900 transition-colors duration-300 hover:bg-neutral-950 hover:text-white"
            >
              Voir les propriétés
              <span aria-hidden>→</span>
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 rounded-full border border-neutral-600 bg-transparent px-7 py-3.5 text-sm font-medium text-white transition-colors duration-300 hover:border-white hover:bg-white hover:text-neutral-900"
            >
              Nous écrire
              <span aria-hidden>→</span>
            </Link>
          </div>

          <div className="mt-16 flex flex-wrap justify-center gap-x-10 gap-y-3 text-[15px] text-neutral-400">
            <a
              href="mailto:contact@elegencia.fr"
              className="transition-colors hover:text-white"
            >
              contact@elegencia.fr
            </a>
            <a
              href="tel:+33494000000"
              className="transition-colors hover:text-white"
            >
              +33 4 94 00 00 00
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
