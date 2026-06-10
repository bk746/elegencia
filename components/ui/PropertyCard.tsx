"use client";

import Image from "next/image";
import Link from "next/link";
import type { Property } from "@/types/property";

export default function PropertyCard({ property }: { property: Property }) {
  const statusLabel =
    property.type === "villa" ? "Villa à vendre" : "Appartement à vendre";

  return (
    <Link href={`/proprietes/${property.id}`} className="block">
      <article className="group cursor-pointer overflow-hidden rounded-2xl border border-neutral-100 bg-white p-4 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.08)] transition-shadow duration-300 hover:shadow-[0_8px_30px_-4px_rgba(0,0,0,0.12)]">
        <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-neutral-100">
          <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-105">
            <Image
              src={property.image}
              alt={property.title}
              fill
              className="object-cover"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
          </div>

          {property.featured && (
            <span className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[10px] font-medium text-neutral-900 shadow-sm">
              <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M13 2L3 14h8l-1 8 10-12h-8l1-8z" />
              </svg>
              Exclusivité
            </span>
          )}

          <button
            type="button"
            aria-label="Ajouter aux favoris"
            onClick={(e) => e.preventDefault()}
            className="absolute bottom-3 right-3 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white shadow-sm transition-transform duration-300 hover:scale-110"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path
                d="M12 21s-7-4.5-9.5-9C1 8 3 5 6 5c2 0 3.5 1.5 4.5 3C12 6.5 13.5 5 15.5 5 18.5 5 20.5 8 21.5 12 19 16.5 12 21 12 21z"
                stroke="currentColor"
                strokeWidth="1.5"
              />
            </svg>
          </button>
        </div>

        <div className="mt-3 space-y-2">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span className="text-sm text-neutral-700">{statusLabel}</span>
          </div>

          <p className="text-2xl font-semibold tracking-tight text-neutral-900">
            {property.price}
          </p>

          <p className="text-sm text-neutral-700">
            <span className="font-semibold">{property.beds}</span> ch.{" "}
            <span className="font-semibold">{property.baths}</span> sdb.{" "}
            <span className="font-semibold">
              {property.surface.replace(" m²", "")}
            </span>{" "}
            m²
          </p>

          <p className="text-sm leading-snug text-neutral-600">
            {property.address}
            <br />
            {property.city}
          </p>

          <div className="flex justify-end pt-2">
            <span className="rounded-full border border-neutral-300 bg-white px-5 py-2 text-sm font-medium text-neutral-900 transition-colors duration-300 group-hover:border-neutral-900 group-hover:bg-neutral-900 group-hover:text-white">
              Contacter
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}
