"use client";

import dynamic from "next/dynamic";
import { useEffect, useMemo, useRef, useState } from "react";
import MapSearchBar from "@/components/ui/MapSearchBar";
import PropertyMapListCard from "@/components/ui/PropertyMapListCard";
import type { Property } from "@/types/property";

const PropertiesMapView = dynamic(() => import("@/components/ui/PropertiesMapView"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full min-h-[280px] items-center justify-center bg-[#f5f5f7] text-sm text-neutral-400">
      Chargement de la carte…
    </div>
  ),
});

type PropertiesMapModalProps = {
  open: boolean;
  onClose: () => void;
  properties: Property[];
};

function filterMapProperties(items: Property[], search: string) {
  const query = search.trim().toLowerCase();
  if (!query) return [...items];

  return items.filter(
    (p) =>
      p.title.toLowerCase().includes(query) ||
      p.city.toLowerCase().includes(query) ||
      p.address.toLowerCase().includes(query),
  );
}

export default function PropertiesMapModal({
  open,
  onClose,
  properties,
}: PropertiesMapModalProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [mobileView, setMobileView] = useState<"map" | "list">("map");
  const [visibleProperties, setVisibleProperties] = useState<Property[]>(properties);
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [searchFocusKey, setSearchFocusKey] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);
  const skipSearchFocus = useRef(true);

  const searchedProperties = useMemo(
    () => filterMapProperties(properties, debouncedSearch),
    [properties, debouncedSearch],
  );

  useEffect(() => {
    if (!open) return;

    setSelectedId(null);
    setMobileView("map");
    setVisibleProperties(properties);
    setSearchQuery("");
    setDebouncedSearch("");
    setSearchFocusKey(0);
    skipSearchFocus.current = true;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    const previousHtmlOverflow = document.documentElement.style.overflow;
    const previousBodyOverflow = document.body.style.overflow;

    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    window.dispatchEvent(new Event("elegencia:scroll-lock"));
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.documentElement.style.overflow = previousHtmlOverflow;
      document.body.style.overflow = previousBodyOverflow;
      window.dispatchEvent(new Event("elegencia:scroll-unlock"));
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose, properties]);

  useEffect(() => {
    const timer = window.setTimeout(() => setDebouncedSearch(searchQuery), 350);
    return () => window.clearTimeout(timer);
  }, [searchQuery]);

  useEffect(() => {
    if (!open) return;
    if (skipSearchFocus.current) {
      skipSearchFocus.current = false;
      return;
    }
    setSearchFocusKey((k) => k + 1);
  }, [debouncedSearch, open]);

  useEffect(() => {
    if (!selectedId || !listRef.current) return;

    const card = listRef.current.querySelector(`[data-property-id="${selectedId}"]`);
    card?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [selectedId]);

  const handleSelect = (id: string) => {
    setSelectedId(id);
    if (window.innerWidth < 768) setMobileView("list");
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden p-3 sm:p-5 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="properties-map-title"
      data-lenis-prevent
    >
      <button
        type="button"
        onClick={onClose}
        onWheel={(e) => e.preventDefault()}
        className="absolute inset-0 cursor-pointer bg-black/55 backdrop-blur-[2px]"
        aria-label="Fermer la carte"
      />

      <div
        className="relative z-10 flex h-[min(78vh,640px)] w-full max-w-[1180px] flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
        data-lenis-prevent
      >
        <header className="flex shrink-0 items-center justify-between border-b border-neutral-100 px-4 py-3 md:px-5">
          <div className="min-w-0">
            <p className="text-[10px] uppercase tracking-[0.35em] text-neutral-400">Elegencia</p>
            <h2
              id="properties-map-title"
              className="truncate text-base font-semibold text-neutral-900"
            >
              Propriétés sur la carte
            </h2>
            <p className="mt-0.5 text-xs text-neutral-500">
              {visibleProperties.length} visible{visibleProperties.length > 1 ? "s" : ""} ·{" "}
              {searchedProperties.length} résultat{searchedProperties.length > 1 ? "s" : ""}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex rounded-full border border-neutral-200 p-0.5 md:hidden">
              <button
                type="button"
                onClick={() => setMobileView("map")}
                className={`cursor-pointer rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                  mobileView === "map"
                    ? "bg-neutral-900 text-white"
                    : "text-neutral-600 hover:text-neutral-900"
                }`}
              >
                Carte
              </button>
              <button
                type="button"
                onClick={() => setMobileView("list")}
                className={`cursor-pointer rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                  mobileView === "list"
                    ? "bg-neutral-900 text-white"
                    : "text-neutral-600 hover:text-neutral-900"
                }`}
              >
                Liste
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-neutral-200 text-neutral-500 transition-colors duration-300 hover:border-neutral-900 hover:bg-neutral-900 hover:text-white"
              aria-label="Fermer"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path
                  d="M6 6l12 12M18 6L6 18"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
        </header>

        <div className="flex min-h-0 flex-1 flex-col overflow-hidden md:flex-row">
          <div
            className={`relative min-h-0 md:flex-1 ${
              mobileView === "list" ? "hidden md:block" : "h-[42%] md:h-auto"
            }`}
            data-lenis-prevent
          >
            <div className="absolute inset-0">
              <PropertiesMapView
                properties={searchedProperties}
                visibleProperties={visibleProperties}
                selectedId={selectedId}
                onSelect={handleSelect}
                onVisibleChange={setVisibleProperties}
                searchFocusKey={searchFocusKey}
              />
            </div>

            <div className="absolute left-4 right-4 top-4 z-[500]">
              <MapSearchBar
                search={searchQuery}
                resultCount={searchedProperties.length}
                onSearchChange={setSearchQuery}
              />
            </div>

            <div className="pointer-events-none absolute bottom-4 left-4 z-[500] rounded-2xl border border-white/50 bg-white/75 px-3.5 py-3 shadow-[0_8px_28px_rgba(0,0,0,0.12)] backdrop-blur-xl">
              <p className="mb-2.5 text-[9px] font-medium uppercase tracking-[0.22em] text-neutral-400">
                Légende
              </p>
              <div className="flex flex-col gap-2 text-[11px] font-medium text-[#1d1d1f]">
                <span className="flex items-center gap-2.5">
                  <span className="apple-map-marker h-3 w-3 bg-[#FF3B30]" />
                  Villa
                </span>
                <span className="flex items-center gap-2.5">
                  <span className="apple-map-marker h-3 w-3 bg-[#FFCC00]" />
                  Appartement
                </span>
              </div>
            </div>
          </div>

          <aside
            className={`flex min-h-0 flex-col overflow-hidden border-neutral-100 bg-neutral-50 md:w-[340px] md:shrink-0 md:border-l ${
              mobileView === "map" ? "hidden md:flex" : "flex flex-1"
            }`}
            data-lenis-prevent
          >
            {mobileView === "list" && (
              <div className="shrink-0 border-b border-neutral-100 bg-white p-3 md:hidden">
                <MapSearchBar
                  search={searchQuery}
                  resultCount={searchedProperties.length}
                  onSearchChange={setSearchQuery}
                />
              </div>
            )}

            <div className="shrink-0 border-b border-neutral-100 bg-white px-4 py-2.5">
              <p className="text-sm font-semibold text-neutral-900">Résultats</p>
              <p className="text-[11px] text-neutral-500">
                Zone visible · cliquez sur un point de la carte
              </p>
            </div>

            <div
              ref={listRef}
              data-lenis-prevent
              className="min-h-0 flex-1 overflow-y-auto overscroll-y-contain px-3 py-3 [-webkit-overflow-scrolling:touch]"
            >
              {searchedProperties.length === 0 ? (
                <p className="py-10 text-center text-sm text-neutral-400">
                  Aucun bien ne correspond à votre recherche.
                </p>
              ) : visibleProperties.length === 0 ? (
                <p className="py-10 text-center text-sm text-neutral-400">
                  Aucun bien dans cette zone. Zoomez ou déplacez la carte.
                </p>
              ) : (
                <div className="grid grid-cols-1 gap-3">
                  {visibleProperties.map((property) => (
                    <PropertyMapListCard
                      key={property.id}
                      property={property}
                      active={selectedId === property.id}
                      onSelect={() => handleSelect(property.id)}
                    />
                  ))}
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
