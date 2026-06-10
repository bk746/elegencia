"use client";

import Link from "next/link";
import NavContactButton from "@/components/ui/NavContactButton";

type DetailNavbarProps = {
  title?: string;
};

export default function DetailNavbar({ title }: DetailNavbarProps) {
  return (
    <nav className="sticky top-0 z-50 border-b border-neutral-100/80 bg-white/90 px-6 py-4 backdrop-blur-xl md:px-10">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between">
        <div className="flex min-w-0 items-center gap-5">
          <Link
            href="/"
            className="shrink-0 text-sm font-medium uppercase tracking-[0.35em] text-neutral-900 transition-opacity hover:opacity-60 md:text-base"
          >
            Elegencia
          </Link>
          {title && (
            <>
              <span className="hidden h-3 w-px bg-neutral-200 md:block" aria-hidden />
              <p className="hidden truncate text-[11px] uppercase tracking-[0.2em] text-neutral-400 md:block">
                {title}
              </p>
            </>
          )}
        </div>

        <div className="flex items-center gap-6">
          <Link
            href="/#proprietes"
            className="hidden text-[10px] uppercase tracking-[0.25em] text-neutral-400 transition-colors hover:text-neutral-900 md:block"
          >
            ← Propriétés
          </Link>
          <NavContactButton variant="dark" />
        </div>
      </div>
    </nav>
  );
}
