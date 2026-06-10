import Image from "next/image";
import Link from "next/link";
import CountryFlag, { type CountryFlagCode } from "@/components/ui/CountryFlag";
import Reveal from "@/components/ui/Reveal";
import RevealStagger from "@/components/ui/RevealStagger";
import { destinationImage } from "@/data/property-images";

const destinations: {
  name: string;
  code: CountryFlagCode;
  region: string;
  count: string;
  image: string;
}[] = [
  { name: "France", code: "fr", region: "Côte d'Azur", count: "40 biens", image: destinationImage(0) },
  { name: "Monaco", code: "mc", region: "Principauté", count: "12 biens", image: destinationImage(1) },
  { name: "Italie", code: "it", region: "Ligurie & Toscane", count: "24 biens", image: destinationImage(2) },
  { name: "Suisse", code: "ch", region: "Genève & Gstaad", count: "18 biens", image: destinationImage(3) },
  { name: "Espagne", code: "es", region: "Baléares & Costa", count: "31 biens", image: destinationImage(4) },
  { name: "Portugal", code: "pt", region: "Algarve & Lisbonne", count: "15 biens", image: destinationImage(5) },
];

export default function Destinations() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-[1400px] px-6 py-24 md:px-10 md:py-32 lg:px-16">
        <Reveal>
          <p className="text-[10px] uppercase tracking-[0.35em] text-neutral-600">Destinations</p>
          <h2
            className="mt-6 font-bold leading-[1.05] tracking-tight"
            style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)" }}
          >
            <span className="text-neutral-900">Le monde,</span>
            <br />
            <span className="text-neutral-400">pays par pays.</span>
          </h2>
        </Reveal>

        <RevealStagger
          className="mt-16 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4"
          stagger={0.08}
          y={70}
        >
          {destinations.map((dest) => (
            <Link key={dest.name} href="/proprietes" className="group block">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-neutral-200">
                <Image
                  src={dest.image}
                  alt={dest.name}
                  fill
                  className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]"
                  sizes="(max-width: 768px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <span
                  className="absolute right-4 top-4 z-10 h-11 w-11 overflow-hidden rounded-full shadow-md ring-1 ring-white/30"
                  aria-hidden
                >
                  <CountryFlag code={dest.code} size={44} className="h-full w-full" />
                </span>
                <div className="absolute bottom-5 left-5">
                  <p className="text-base font-semibold text-white">{dest.name}</p>
                  <p className="mt-0.5 text-[11px] text-white/80">{dest.region}</p>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-white/60">
                    {dest.count}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}
