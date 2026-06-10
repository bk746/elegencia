"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { gsap } from "@/lib/gsap-config";
import PropertiesMapModal from "@/components/ui/PropertiesMapModal";
import PropertyCard from "@/components/ui/PropertyCard";
import PropertyFilters, {
  defaultFilters,
  filterProperties,
  type PropertyFiltersState,
} from "@/components/ui/PropertyFilters";
import type { Property } from "@/types/property";

type PropertiesProps = {
  properties: Property[];
  limit?: number;
  showViewAllButton?: boolean;
};

export default function Properties({
  properties,
  limit,
  showViewAllButton = false,
}: PropertiesProps) {
  const cities = useMemo(
    () =>
      [...new Set(properties.map((p) => p.city.split(",")[0].trim()).filter(Boolean))].sort(),
    [properties],
  );
  const [filters, setFilters] = useState<PropertyFiltersState>(defaultFilters);
  const [mapOpen, setMapOpen] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const filtersRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  const filtered = useMemo(
    () => filterProperties(properties, filters),
    [properties, filters],
  );
  const displayed = limit ? filtered.slice(0, limit) : filtered;

  const updateFilters = (patch: Partial<PropertyFiltersState>) => {
    if (!gridRef.current) {
      setFilters((prev) => ({ ...prev, ...patch }));
      return;
    }

    gsap.to(gridRef.current, {
      opacity: 0,
      y: 12,
      duration: 0.25,
      ease: "power2.in",
      onComplete: () => {
        setFilters((prev) => ({ ...prev, ...patch }));
        gsap.to(gridRef.current, {
          opacity: 1,
          y: 0,
          duration: 0.45,
          ease: "power2.out",
        });
      },
    });
  };

  const resetFilters = () => {
    if (!gridRef.current) {
      setFilters(defaultFilters);
      return;
    }

    gsap.to(gridRef.current, {
      opacity: 0,
      y: 12,
      duration: 0.25,
      ease: "power2.in",
      onComplete: () => {
        setFilters(defaultFilters);
        gsap.to(gridRef.current, {
          opacity: 1,
          y: 0,
          duration: 0.45,
          ease: "power2.out",
        });
      },
    });
  };

  useEffect(() => {
    const section = sectionRef.current;
    const header = headerRef.current;
    const filtersBar = filtersRef.current;
    const grid = gridRef.current;
    const cta = ctaRef.current;
    if (!section || !header || !filtersBar || !grid) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        header,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: header, start: "top 88%", once: true },
        },
      );

      gsap.fromTo(
        filtersBar,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          delay: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: filtersBar, start: "top 90%", once: true },
        },
      );

      gsap.fromTo(
        grid.children,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: grid, start: "top 85%", once: true },
        },
      );

      if (cta) {
        gsap.fromTo(
          cta,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: { trigger: cta, start: "top 92%", once: true },
          },
        );
      }
    }, section);

    return () => ctx.revert();
  }, [showViewAllButton]);

  return (
    <section id="proprietes" ref={sectionRef} className="bg-white">
      <div className="mx-auto max-w-[1600px] px-6 py-20 md:px-10 md:py-28 lg:px-12">
        <div ref={headerRef}>
          <h2
            className="font-bold leading-[1.05] tracking-tight"
            style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)" }}
          >
            <span className="text-neutral-900">Propriétés,</span>
            <br />
            <span className="text-neutral-400">d&apos;exception.</span>
          </h2>
        </div>

        <div ref={filtersRef} className="mt-12">
          <PropertyFilters
            filters={filters}
            cities={cities}
            onChange={updateFilters}
            onReset={resetFilters}
            onOpenMap={() => setMapOpen(true)}
            resultCount={filtered.length}
          />
        </div>

        <div
          ref={gridRef}
          className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {displayed.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="mt-20 text-center text-sm text-neutral-400">
            Aucun résultat pour ces critères. Essayez d&apos;élargir vos filtres.
          </p>
        )}

        <PropertiesMapModal
          open={mapOpen}
          onClose={() => setMapOpen(false)}
          properties={filtered}
        />

        {showViewAllButton && filtered.length > 0 && (
          <div ref={ctaRef} className="mt-14 flex justify-center">
            <Link
              href="/proprietes"
              className="rounded-full border border-neutral-300 bg-white px-8 py-3.5 text-sm font-medium text-neutral-900 shadow-sm transition-colors duration-300 hover:border-neutral-900 hover:bg-neutral-900 hover:text-white"
            >
              Voir toutes nos propriétés
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
