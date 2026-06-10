"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import type { Property, PropertyType } from "@/types/property";

export type SortOption = "price-asc" | "price-desc" | "surface-desc" | "recent";

export type PropertyFiltersState = {
  search: string;
  type: "all" | PropertyType;
  city: string;
  minPrice: string;
  maxPrice: string;
  minBeds: number;
  minSurface: number;
  featuredOnly: boolean;
  sort: SortOption;
};

export const defaultFilters: PropertyFiltersState = {
  search: "",
  type: "all",
  city: "",
  minPrice: "",
  maxPrice: "",
  minBeds: 0,
  minSurface: 0,
  featuredOnly: false,
  sort: "recent",
};

type PropertyFiltersProps = {
  filters: PropertyFiltersState;
  cities: string[];
  onChange: (patch: Partial<PropertyFiltersState>) => void;
  onReset: () => void;
  onOpenMap?: () => void;
  resultCount: number;
};

const typeOptions: { id: "all" | PropertyType; label: string }[] = [
  { id: "all", label: "Tout" },
  { id: "villa", label: "Villas" },
  { id: "appartement", label: "Appartements" },
];

const bedOptions = [0, 2, 3, 4, 5];
const surfaceOptions = [0, 100, 150, 200, 250, 300];

const sortOptions: { id: SortOption; label: string }[] = [
  { id: "recent", label: "Plus récent" },
  { id: "price-asc", label: "Prix croissant" },
  { id: "price-desc", label: "Prix décroissant" },
  { id: "surface-desc", label: "Surface" },
];

function countActiveFilters(filters: PropertyFiltersState) {
  let count = 0;
  if (filters.type !== "all") count++;
  if (filters.city) count++;
  if (filters.minPrice) count++;
  if (filters.maxPrice) count++;
  if (filters.minBeds > 0) count++;
  if (filters.minSurface > 0) count++;
  if (filters.featuredOnly) count++;
  if (filters.sort !== "recent") count++;
  return count;
}

export function filterProperties(
  items: Property[],
  filters: PropertyFiltersState,
): Property[] {
  let result = [...items];

  if (filters.type !== "all") {
    result = result.filter((p) => p.type === filters.type);
  }

  if (filters.city) {
    result = result.filter((p) => p.city.split(",")[0].trim() === filters.city);
  }

  if (filters.search.trim()) {
    const q = filters.search.toLowerCase();
    result = result.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.city.toLowerCase().includes(q) ||
        p.address.toLowerCase().includes(q),
    );
  }

  if (filters.minPrice) {
    const min = Number(filters.minPrice);
    if (!Number.isNaN(min)) result = result.filter((p) => p.priceNumeric >= min);
  }

  if (filters.maxPrice) {
    const max = Number(filters.maxPrice);
    if (!Number.isNaN(max)) result = result.filter((p) => p.priceNumeric <= max);
  }

  if (filters.minBeds > 0) {
    result = result.filter((p) => p.beds >= filters.minBeds);
  }

  if (filters.minSurface > 0) {
    result = result.filter((p) => p.surfaceNumeric >= filters.minSurface);
  }

  if (filters.featuredOnly) {
    result = result.filter((p) => p.featured);
  }

  switch (filters.sort) {
    case "price-asc":
      result.sort((a, b) => a.priceNumeric - b.priceNumeric);
      break;
    case "price-desc":
      result.sort((a, b) => b.priceNumeric - a.priceNumeric);
      break;
    case "surface-desc":
      result.sort((a, b) => b.surfaceNumeric - a.surfaceNumeric);
      break;
    case "recent":
      result.sort((a, b) => a.daysOnMarket - b.daysOnMarket);
      break;
  }

  return result;
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`cursor-pointer rounded-full border px-4 py-2 text-[11px] font-medium transition-colors duration-300 ${
        active
          ? "border-neutral-900 bg-neutral-900 text-white hover:bg-white hover:text-neutral-900"
          : "border-neutral-200 bg-white text-neutral-600 hover:border-neutral-900 hover:bg-neutral-900 hover:text-white"
      }`}
    >
      {children}
    </button>
  );
}

export default function PropertyFilters({
  filters,
  cities,
  onChange,
  onReset,
  onOpenMap,
  resultCount,
}: PropertyFiltersProps) {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const activeCount = countActiveFilters(filters);

  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;

    if (open) {
      gsap.fromTo(
        panel,
        { height: 0, opacity: 0 },
        { height: "auto", opacity: 1, duration: 0.45, ease: "power3.out" },
      );
    } else {
      gsap.to(panel, { height: 0, opacity: 0, duration: 0.35, ease: "power2.in" });
    }
  }, [open]);

  return (
    <div className="rounded-2xl border border-neutral-200 bg-neutral-50/80 p-4 shadow-sm md:p-5">
      <div className="flex flex-col gap-3 md:flex-row md:items-center">
        <div className="relative flex flex-1 items-center gap-3 rounded-xl border border-neutral-200 bg-white px-4 py-3">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            className="shrink-0 text-neutral-400"
            aria-hidden
          >
            <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.5" />
            <path d="M20 20l-3.5-3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <input
            type="text"
            value={filters.search}
            onChange={(e) => onChange({ search: e.target.value })}
            placeholder="Rechercher une ville, une adresse..."
            className="w-full border-0 bg-transparent text-sm text-neutral-900 placeholder:text-neutral-400 outline-none"
          />
        </div>

        <div className="flex items-center gap-2">
          {onOpenMap && (
            <button
              type="button"
              onClick={onOpenMap}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm font-medium text-neutral-700 transition-colors duration-300 hover:border-neutral-900 hover:bg-neutral-900 hover:text-white"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path
                  d="M12 21s7-4.5 7-11a7 7 0 10-14 0c0 6.5 7 11 7 11z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <circle cx="12" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.5" />
              </svg>
              Carte
            </button>
          )}

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className={`inline-flex cursor-pointer items-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium transition-colors duration-300 ${
              open || activeCount > 0
                ? "border-neutral-900 bg-neutral-900 text-white hover:bg-white hover:text-neutral-900"
                : "border-neutral-200 bg-white text-neutral-700 hover:border-neutral-900 hover:bg-neutral-900 hover:text-white"
            }`}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path
                d="M4 7h16M4 12h10M4 17h6"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
            Filtres
            {activeCount > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1 text-[10px] font-semibold text-neutral-900">
                {activeCount}
              </span>
            )}
          </button>

          {activeCount > 0 && (
            <button
              type="button"
              onClick={onReset}
              className="cursor-pointer rounded-xl px-3 py-3 text-sm text-neutral-500 transition-colors hover:text-neutral-900"
            >
              Réinitialiser
            </button>
          )}
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {typeOptions.map((option) => (
          <FilterChip
            key={option.id}
            active={filters.type === option.id}
            onClick={() => onChange({ type: option.id })}
          >
            {option.label}
          </FilterChip>
        ))}
      </div>

      <div
        ref={panelRef}
        className="overflow-hidden"
        style={{ height: 0, opacity: 0 }}
      >
        <div className="mt-5 grid gap-6 border-t border-neutral-200 pt-5 md:grid-cols-2 lg:grid-cols-3">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-neutral-500">
              Ville
            </p>
            <select
              value={filters.city}
              onChange={(e) => onChange({ city: e.target.value })}
              className="mt-3 w-full cursor-pointer rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-900 outline-none transition-colors focus:border-neutral-900"
            >
              <option value="">Toutes les villes</option>
              {cities.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
          </div>

          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-neutral-500">
              Budget
            </p>
            <div className="mt-3 flex items-center gap-2">
              <input
                type="number"
                value={filters.minPrice}
                onChange={(e) => onChange({ minPrice: e.target.value })}
                placeholder="Min €"
                className="w-full rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-900 outline-none transition-colors focus:border-neutral-900"
              />
              <span className="text-neutral-300">—</span>
              <input
                type="number"
                value={filters.maxPrice}
                onChange={(e) => onChange({ maxPrice: e.target.value })}
                placeholder="Max €"
                className="w-full rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-900 outline-none transition-colors focus:border-neutral-900"
              />
            </div>
          </div>

          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-neutral-500">
              Trier par
            </p>
            <select
              value={filters.sort}
              onChange={(e) => onChange({ sort: e.target.value as SortOption })}
              className="mt-3 w-full cursor-pointer rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-900 outline-none transition-colors focus:border-neutral-900"
            >
              {sortOptions.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-2">
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-neutral-500">
              Chambres minimum
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {bedOptions.map((beds) => (
                <FilterChip
                  key={beds}
                  active={filters.minBeds === beds}
                  onClick={() => onChange({ minBeds: beds })}
                >
                  {beds === 0 ? "Toutes" : `${beds}+`}
                </FilterChip>
              ))}
            </div>
          </div>

          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-neutral-500">
              Surface minimum
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {surfaceOptions.map((surface) => (
                <FilterChip
                  key={surface}
                  active={filters.minSurface === surface}
                  onClick={() => onChange({ minSurface: surface })}
                >
                  {surface === 0 ? "Toutes" : `${surface} m²+`}
                </FilterChip>
              ))}
            </div>
          </div>

          <div className="flex items-end lg:col-span-3">
            <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-neutral-200 bg-white px-4 py-3 transition-colors hover:border-neutral-400">
              <input
                type="checkbox"
                checked={filters.featuredOnly}
                onChange={(e) => onChange({ featuredOnly: e.target.checked })}
                className="h-4 w-4 cursor-pointer accent-neutral-900"
              />
              <span className="text-sm text-neutral-700">Exclusivité uniquement</span>
            </label>
          </div>
        </div>
      </div>

      <p className="mt-4 text-[11px] uppercase tracking-[0.2em] text-neutral-500">
        {resultCount} résultat{resultCount > 1 ? "s" : ""}
      </p>
    </div>
  );
}
