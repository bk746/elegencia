import Link from "next/link";
import PropertyCard from "@/components/ui/PropertyCard";
import type { Property } from "@/types/property";

type SimilarPropertiesProps = {
  properties: Property[];
};

export default function SimilarProperties({ properties }: SimilarPropertiesProps) {
  if (properties.length === 0) return null;

  return (
    <section className="border-t border-neutral-100 bg-neutral-50">
      <div className="mx-auto max-w-[1600px] px-6 py-20 md:px-10 md:py-28 lg:px-12">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-[0.35em] text-neutral-500">
              Suggestions
            </p>
            <h2
              className="mt-4 font-bold leading-[1.05] tracking-tight"
              style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}
            >
              <span className="text-neutral-900">Autres biens</span>
              <br />
              <span className="text-neutral-400">qui pourraient vous plaire.</span>
            </h2>
          </div>
          <Link
            href="/proprietes"
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-neutral-300 bg-white px-6 py-3 text-sm font-medium text-neutral-900 transition-colors duration-300 hover:border-neutral-900 hover:bg-neutral-900 hover:text-white"
          >
            Voir tout
            <span aria-hidden>→</span>
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {properties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </div>
    </section>
  );
}
