"use client";

import Image from "next/image";
import Link from "next/link";
import type { Property } from "@/types/property";

type PropertyMapListCardProps = {
  property: Property;
  active: boolean;
  onSelect: () => void;
};

export default function PropertyMapListCard({
  property,
  active,
  onSelect,
}: PropertyMapListCardProps) {
  return (
    <article
      data-property-id={property.id}
      onClick={onSelect}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect();
        }
      }}
      role="button"
      tabIndex={0}
      className={`group cursor-pointer overflow-hidden rounded-2xl border bg-white transition-all duration-300 ${
        active
          ? "border-neutral-900 shadow-[0_8px_30px_-6px_rgba(0,0,0,0.18)] ring-2 ring-neutral-900/10"
          : "border-neutral-100 shadow-sm hover:border-neutral-300 hover:shadow-md"
      }`}
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-neutral-100">
        <Image
          src={property.image}
          alt={property.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="280px"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        <p className="absolute bottom-3 left-3 text-lg font-bold text-white drop-shadow-sm">
          {property.price}
        </p>
      </div>

      <div className="space-y-1.5 p-3.5">
        <p className="text-sm font-semibold text-neutral-900">{property.title}</p>
        <p className="text-xs text-neutral-500">
          {property.beds} ch. · {property.baths} sdb. · {property.surface}
        </p>
        <p className="line-clamp-2 text-xs leading-relaxed text-neutral-600">
          {property.address}, {property.city}
        </p>
        <Link
          href={`/proprietes/${property.id}`}
          onClick={(e) => e.stopPropagation()}
          className="mt-2 inline-flex w-full items-center justify-center rounded-full border border-neutral-200 bg-white py-2 text-xs font-medium text-neutral-900 transition-colors duration-300 hover:border-neutral-900 hover:bg-neutral-900 hover:text-white"
        >
          Voir le bien
        </Link>
      </div>
    </article>
  );
}
