"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import type { Property } from "@/types/property";
import Accordion from "@/components/ui/Accordion";
import DetailButton from "@/components/ui/DetailButton";

const paymentColors = {
  principal: { hex: "#2563eb", dot: "bg-blue-500" },
  tax: { hex: "#7c3aed", dot: "bg-violet-500" },
  insurance: { hex: "#0d9488", dot: "bg-teal-500" },
} as const;

function DonutChart({ total, breakdown }: { total: string; breakdown: Property["monthlyBreakdown"] }) {
  const segments = [
    { key: "principal", percent: breakdown.principal.percent, color: paymentColors.principal.hex },
    { key: "tax", percent: breakdown.tax.percent, color: paymentColors.tax.hex },
    { key: "insurance", percent: breakdown.insurance.percent, color: paymentColors.insurance.hex },
  ];

  let offset = 0;
  const radius = 52;
  const circumference = 2 * Math.PI * radius;

  return (
    <div className="relative mx-auto h-44 w-44">
      <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
        <circle cx="60" cy="60" r={radius} fill="none" stroke="#f5f5f5" strokeWidth="10" />
        {segments.map((seg) => {
          const dash = (seg.percent / 100) * circumference;
          const circle = (
            <circle
              key={seg.key}
              cx="60"
              cy="60"
              r={radius}
              fill="none"
              stroke={seg.color}
              strokeWidth="10"
              strokeDasharray={`${dash} ${circumference - dash}`}
              strokeDashoffset={-offset}
              strokeLinecap="round"
            />
          );
          offset += dash;
          return circle;
        })}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-lg font-semibold tracking-tight text-neutral-900">{total}</span>
        <span className="text-[10px] uppercase tracking-[0.15em] text-neutral-400">/ mois</span>
      </div>
    </div>
  );
}

const statAccents = {
  sky: "bg-sky-100 text-sky-600",
  indigo: "bg-indigo-100 text-indigo-600",
  amber: "bg-amber-100 text-amber-600",
  violet: "bg-violet-100 text-violet-600",
  emerald: "bg-emerald-100 text-emerald-600",
  rose: "bg-rose-100 text-rose-600",
} as const;

type StatAccent = keyof typeof statAccents;

function StatCard({
  icon,
  value,
  label,
  accent,
}: {
  icon: React.ReactNode;
  value: string;
  label: string;
  accent: StatAccent;
}) {
  return (
    <div className="flex gap-3.5 rounded-2xl border border-neutral-100 bg-neutral-50/40 p-4 transition-colors hover:bg-neutral-50">
      <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${statAccents[accent]}`}>
        {icon}
      </div>
      <div className="min-w-0">
        <p className="truncate text-sm font-medium text-neutral-900">{value}</p>
        <p className="mt-0.5 text-[11px] text-neutral-400">{label}</p>
      </div>
    </div>
  );
}

function PropertyGallery({ property }: { property: Property }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const images = property.gallery;

  const changeImage = (index: number) => {
    if (index === activeIndex || !imageWrapRef.current) return;
    gsap.to(imageWrapRef.current, {
      opacity: 0,
      scale: 1.02,
      duration: 0.25,
      ease: "power2.in",
      onComplete: () => {
        setActiveIndex(index);
        gsap.fromTo(
          imageWrapRef.current,
          { opacity: 0, scale: 0.98 },
          { opacity: 1, scale: 1, duration: 0.45, ease: "power3.out" },
        );
      },
    });
  };

  const prev = () => changeImage(activeIndex === 0 ? images.length - 1 : activeIndex - 1);
  const next = () => changeImage(activeIndex === images.length - 1 ? 0 : activeIndex + 1);

  return (
    <div className="grid gap-2.5 md:grid-cols-[1.65fr_1fr] md:grid-rows-3">
      <div className="group relative aspect-[16/10] overflow-hidden rounded-2xl bg-neutral-100 md:row-span-3 md:aspect-auto md:min-h-[500px]">
        <div ref={imageWrapRef} className="absolute inset-0">
          <Image
            src={images[activeIndex].src}
            alt={images[activeIndex].label}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 768px) 100vw, 65vw"
          />
        </div>

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/10" />

        <button
          type="button"
          onClick={prev}
          aria-label="Image précédente"
          className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/95 opacity-0 shadow-lg backdrop-blur-sm transition-all duration-300 group-hover:opacity-100 hover:scale-105"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden><path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
        </button>
        <button
          type="button"
          onClick={next}
          aria-label="Image suivante"
          className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/95 opacity-0 shadow-lg backdrop-blur-sm transition-all duration-300 group-hover:opacity-100 hover:scale-105"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden><path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
        </button>

        <span className="absolute bottom-4 left-4 rounded-full bg-white/95 px-4 py-2 text-[11px] font-medium tracking-wide text-neutral-900 shadow-sm backdrop-blur-sm">
          {images[activeIndex].label}
        </span>
        <span className="absolute bottom-4 right-4 rounded-full bg-black/50 px-3 py-1.5 text-[11px] tracking-wider text-white backdrop-blur-sm">
          {activeIndex + 1} / {images.length}
        </span>
      </div>

      {images.slice(1, 4).map((img, i) => (
        <button
          key={img.label}
          type="button"
          onClick={() => changeImage(i + 1)}
          className={`group/thumb relative hidden min-h-[155px] cursor-pointer overflow-hidden rounded-2xl bg-neutral-100 md:block ${
            activeIndex === i + 1 ? "ring-2 ring-neutral-900 ring-offset-2" : ""
          }`}
        >
          <Image src={img.src} alt={img.label} fill className="object-cover transition-transform duration-700 group-hover/thumb:scale-105" sizes="35vw" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          <span className="absolute bottom-3 left-3 text-[10px] font-medium uppercase tracking-[0.15em] text-white">
            {img.label}
          </span>
        </button>
      ))}
    </div>
  );
}

function ContactSidebar({ property }: { property: Property }) {
  const { lat, lng } = property.coordinates;
  const delta = 0.01;
  const bbox = `${lng - delta},${lat - delta},${lng + delta},${lat + delta}`;
  const mapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat}%2C${lng}`;

  return (
    <aside className="lg:sticky lg:top-24 lg:self-start">
      <div className="overflow-hidden rounded-2xl border border-neutral-100 bg-white shadow-[0_8px_40px_-12px_rgba(0,0,0,0.1)]">
        <div className="border-b border-neutral-100 p-6">
          <p className="text-[10px] uppercase tracking-[0.25em] text-neutral-400">Agent exclusif</p>
          <div className="mt-4 flex items-center gap-4">
            <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full ring-2 ring-neutral-100 ring-offset-2">
              <Image src={property.image} alt={property.agent.name} fill className="object-cover" sizes="56px" />
            </div>
            <div>
              <p className="font-medium text-neutral-900">{property.agent.name}</p>
              <p className="text-xs text-neutral-400">{property.agent.company}</p>
            </div>
          </div>
          <div className="mt-5 flex flex-col gap-2">
            <DetailButton className="w-full">Contacter l&apos;agent</DetailButton>
            <DetailButton variant="outline" className="w-full">Planifier une visite</DetailButton>
          </div>
          <div className="mt-4 flex flex-col gap-1 text-xs text-neutral-500">
            <a href={`mailto:${property.agent.email}`} className="transition-colors hover:text-neutral-900">{property.agent.email}</a>
            <a href={`tel:${property.agent.phone}`} className="transition-colors hover:text-neutral-900">{property.agent.phone}</a>
          </div>
        </div>

        <div className="relative aspect-[4/3]">
          <iframe title={`Carte — ${property.title}`} src={mapUrl} className="h-full w-full border-0 grayscale-[20%]" loading="lazy" />
          <div className="absolute bottom-3 left-3 overflow-hidden rounded-lg shadow-lg">
            <div className="relative h-14 w-20 bg-neutral-200">
              <Image src={property.image} alt="Street View" fill className="object-cover" sizes="80px" />
              <span className="absolute inset-0 flex items-center justify-center bg-black/40 text-[8px] font-medium uppercase tracking-wider text-white">
                Street View
              </span>
            </div>
          </div>
        </div>

        <div className="border-t border-neutral-100 px-6 py-4">
          <p className="text-sm font-medium text-neutral-900">{property.neighborhood}</p>
          <p className="mt-1 text-xs text-neutral-400">{property.address}, {property.city}</p>
        </div>
      </div>
    </aside>
  );
}

export default function PropertyDetail({ property }: { property: Property }) {
  const [showFullDesc, setShowFullDesc] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const statusLabel = property.type === "villa" ? "Villa à vendre" : "Appartement à vendre";
  const shortDesc = property.description.slice(0, 220);

  useEffect(() => {
    if (!contentRef.current) return;
    gsap.fromTo(
      contentRef.current,
      { opacity: 0, y: 28 },
      { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", delay: 0.1 },
    );
  }, []);

  const specs = [
    { value: `${property.beds} ch.`, label: "Chambres" },
    { value: `${property.baths} sdb.`, label: "Salles de bain" },
    { value: property.surface, label: "Surface" },
    ...(property.lotSize !== "—" ? [{ value: property.lotSize, label: "Terrain" }] : []),
  ];

  return (
    <div className="bg-white">
      <div ref={contentRef} className="mx-auto max-w-[1440px] px-6 pb-20 md:px-10 md:pb-28">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 py-6 text-[10px] uppercase tracking-[0.2em] text-neutral-400">
          <Link href="/#proprietes" className="transition-colors hover:text-neutral-900">Propriétés</Link>
          <span>/</span>
          <span className="text-neutral-300">{property.city.split(",")[0]}</span>
          <span>/</span>
          <span className="text-neutral-600">{property.title}</span>
        </nav>

        <PropertyGallery property={property} />

        <div className="mt-12 grid gap-14 lg:grid-cols-[1fr_380px] lg:gap-16">
          <div>
            {/* Header */}
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  <span className="text-[11px] uppercase tracking-[0.2em] text-neutral-500">{statusLabel}</span>
                  {property.featured && (
                    <span className="rounded-full border border-neutral-200 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-neutral-600">
                      Exclusivité
                    </span>
                  )}
                </div>
                <h1
                  className="mt-3 font-light uppercase leading-none tracking-[0.04em] text-neutral-900"
                  style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)" }}
                >
                  {property.title}
                </h1>
                <p className="mt-3 text-sm text-neutral-500">
                  {property.address}, {property.city}
                </p>
              </div>
              <p
                className="font-semibold tracking-tight text-neutral-900"
                style={{ fontSize: "clamp(1.6rem, 3vw, 2.5rem)" }}
              >
                {property.price}
              </p>
            </div>

            {/* Specs pills */}
            <div className="mt-8 flex flex-wrap gap-3">
              {specs.map((spec) => (
                <div key={spec.label} className="rounded-full border border-neutral-100 bg-neutral-50/50 px-5 py-2.5">
                  <span className="text-sm font-medium text-neutral-900">{spec.value}</span>
                  <span className="ml-2 text-[11px] text-neutral-400">{spec.label}</span>
                </div>
              ))}
            </div>

            {/* Finance row */}
            <div className="mt-8 flex flex-wrap items-center gap-5 rounded-2xl border border-neutral-100 bg-neutral-50/30 px-6 py-5">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-neutral-400">Estimation mensuelle</p>
                <p className="mt-1 text-lg font-medium text-neutral-900">{property.monthlyEstimate}<span className="text-sm font-normal text-neutral-400">/mois</span></p>
              </div>
              <div className="hidden h-8 w-px bg-neutral-200 sm:block" />
              <DetailButton variant="outline">Obtenir un pré-accord</DetailButton>
            </div>

            {/* Amenities */}
            <div className="mt-8 flex flex-wrap gap-2">
              {property.amenities.map((tag) => (
                <span key={tag} className="rounded-full border border-neutral-100 px-4 py-2 text-[11px] tracking-wide text-neutral-600">
                  {tag}
                </span>
              ))}
            </div>

            {/* Stats grid */}
            <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              <StatCard
                accent="sky"
                icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden><path d="M3 21h18M5 21V7l7-4 7 4v14" stroke="currentColor" strokeWidth="1.5" /></svg>}
                value={property.propertyTypeLabel}
                label="Type de propriété"
              />
              <StatCard
                accent="indigo"
                icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden><path d="M3 13h18M6 13V8h12v5" stroke="currentColor" strokeWidth="1.5" /></svg>}
                value={property.garage}
                label="Garage"
              />
              <StatCard
                accent="amber"
                icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden><path d="M12 8v4l3 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>}
                value={`${property.daysOnMarket} jours`}
                label="Sur le marché"
              />
              <StatCard
                accent="violet"
                icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden><path d="M8 7V3m8 4V3M4 11h16" stroke="currentColor" strokeWidth="1.5" /></svg>}
                value={String(property.yearBuilt)}
                label="Année de construction"
              />
              <StatCard
                accent="emerald"
                icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden><path d="M12 2v20M17 7H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H7" stroke="currentColor" strokeWidth="1.5" /></svg>}
                value={property.pricePerSqm}
                label="Prix au m²"
              />
              <StatCard
                accent="rose"
                icon={<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" stroke="currentColor" strokeWidth="1.5" /></svg>}
                value={property.neighborhood}
                label="Quartier"
              />
            </div>

            {/* Engagement */}
            <div className="mt-12 flex flex-wrap items-center gap-6 border-t border-neutral-100 pt-10">
              <div className="flex gap-6 text-sm text-neutral-500">
                <span><strong className="font-medium text-neutral-900">{property.views.toLocaleString("fr-FR")}</strong> vues</span>
                <span><strong className="font-medium text-neutral-900">{property.saves}</strong> favoris</span>
              </div>
              <span className="text-[10px] uppercase tracking-[0.15em] text-neutral-300">
                Vérifié aujourd&apos;hui · Elegencia
              </span>
            </div>

            {/* Accordions */}
            <div className="mt-4">
              <Accordion title="Détails de la propriété" defaultOpen>
                <p className="max-w-2xl text-[15px] leading-[1.75] text-neutral-600">
                  {showFullDesc ? property.description : `${shortDesc}…`}
                </p>
                <button
                  type="button"
                  onClick={() => setShowFullDesc(!showFullDesc)}
                  className="mt-4 cursor-pointer text-sm font-medium text-neutral-900 underline decoration-neutral-300 underline-offset-4 transition-colors hover:decoration-neutral-900"
                >
                  {showFullDesc ? "Voir moins" : "Lire la suite"}
                </button>
              </Accordion>

              <Accordion title="Paiement mensuel">
                <div className="flex flex-col items-center gap-10 rounded-2xl border border-neutral-100 bg-neutral-50/30 p-8 md:flex-row md:items-start">
                  <DonutChart total={property.monthlyEstimate} breakdown={property.monthlyBreakdown} />
                  <div className="flex-1 space-y-4">
                    {[
                      { label: "Principal et intérêts", color: paymentColors.principal.dot, data: property.monthlyBreakdown.principal },
                      { label: "Taxe foncière", color: paymentColors.tax.dot, data: property.monthlyBreakdown.tax },
                      { label: "Assurance habitation", color: paymentColors.insurance.dot, data: property.monthlyBreakdown.insurance },
                    ].map((item) => (
                      <div key={item.label} className="flex items-center gap-3 text-sm">
                        <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${item.color}`} />
                        <span className="flex-1 text-neutral-600">{item.label}</span>
                        <span className="font-medium text-neutral-900">{item.data.amount}</span>
                        <span className="w-10 text-right text-neutral-400">{item.data.percent}%</span>
                      </div>
                    ))}
                  </div>
                  <DetailButton variant="outline">Obtenir un pré-accord</DetailButton>
                </div>
              </Accordion>

              <Accordion title="Estimation du bien">
                <div className="rounded-2xl border border-neutral-100 bg-gradient-to-br from-neutral-50 to-white p-8">
                  <p className="text-[10px] uppercase tracking-[0.25em] text-neutral-400">Estimation Elegencia</p>
                  <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-neutral-600">
                    Analyse basée sur les transactions récentes du secteur {property.city.split(",")[0]}. Pour une évaluation personnalisée de {property.title}, nos experts sont à votre disposition.
                  </p>
                  <p className="mt-6 text-3xl font-semibold tracking-tight text-neutral-900">{property.price}</p>
                </div>
              </Accordion>

              <Accordion title="Services & accompagnement">
                <div className="grid gap-4 sm:grid-cols-3">
                  {[
                    { label: "Éligibilité rapide", desc: "Réponse sous 48h" },
                    { label: "Financement sur mesure", desc: "Solutions premium" },
                    { label: "Accompagnement dédié", desc: "Agent personnel" },
                  ].map((item) => (
                    <div key={item.label} className="rounded-2xl border border-neutral-100 p-5 transition-colors hover:bg-neutral-50/50">
                      <p className="text-sm font-medium text-neutral-900">{item.label}</p>
                      <p className="mt-1 text-xs text-neutral-400">{item.desc}</p>
                    </div>
                  ))}
                </div>
                <p className="mt-5 text-[10px] uppercase tracking-[0.2em] text-neutral-300">Partenaire · Elegencia Finance</p>
              </Accordion>

              <Accordion title="Historique de la propriété">
                <div className="grid gap-4 sm:grid-cols-3">
                  {[
                    { value: property.propertyTax, label: "Taxe foncière 2025" },
                    { value: `${property.permits} permis`, label: `Depuis ${property.yearBuilt}` },
                    { value: `${new Date().getFullYear() - property.yearBuilt} ans`, label: `Construit en ${property.yearBuilt}` },
                  ].map((item) => (
                    <div key={item.label} className="rounded-2xl border border-neutral-100 p-5">
                      <p className="text-lg font-medium text-neutral-900">{item.value}</p>
                      <p className="mt-1 text-xs text-neutral-400">{item.label}</p>
                    </div>
                  ))}
                </div>
              </Accordion>

              <Accordion title="Quartier & environnement">
                <div className="grid gap-8 md:grid-cols-2">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-neutral-100">
                    <iframe
                      title={`Quartier — ${property.neighborhood}`}
                      src={`https://www.openstreetmap.org/export/embed.html?bbox=${property.coordinates.lng - 0.008}%2C${property.coordinates.lat - 0.006}%2C${property.coordinates.lng + 0.008}%2C${property.coordinates.lat + 0.006}&layer=mapnik`}
                      className="h-full w-full border-0 grayscale-[30%]"
                      loading="lazy"
                    />
                  </div>
                  <div>
                    <h3 className="text-xl font-medium text-neutral-900">{property.neighborhood}</h3>
                    <span className="mt-3 inline-flex items-center gap-2 rounded-full border border-neutral-100 px-4 py-1.5 text-[11px] tracking-wide text-neutral-600">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      {property.neighborhoodTag}
                    </span>
                    <p className="mt-8 text-[10px] uppercase tracking-[0.25em] text-neutral-400">Écoles à proximité</p>
                    <ul className="mt-4 space-y-3">
                      {property.schools.map((school) => (
                        <li key={school.name} className="flex items-center gap-4 rounded-xl border border-neutral-100 px-4 py-3 transition-colors hover:bg-neutral-50/50">
                          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-50 text-xs font-semibold text-emerald-700">
                            {school.rating}
                          </span>
                          <span className="text-sm text-neutral-700">{school.name}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Accordion>
            </div>

            <Link
              href="/#proprietes"
              className="mt-12 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-neutral-400 transition-colors hover:text-neutral-900"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden><path d="M19 12H5M12 19l-7-7 7-7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
              Retour aux propriétés
            </Link>
          </div>

          <ContactSidebar property={property} />
        </div>
      </div>
    </div>
  );
}
