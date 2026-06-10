"use client";

type MapSearchBarProps = {
  search: string;
  resultCount: number;
  onSearchChange: (value: string) => void;
};

export default function MapSearchBar({
  search,
  resultCount,
  onSearchChange,
}: MapSearchBarProps) {
  return (
    <div
      className="flex w-full items-center gap-3 rounded-2xl border border-white/40 bg-white/72 px-4 py-3 shadow-[0_4px_24px_rgba(0,0,0,0.1)] backdrop-blur-2xl"
      data-lenis-prevent
    >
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
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder="Ville, adresse ou nom du bien…"
        className="min-w-0 flex-1 border-0 bg-transparent text-sm text-[#1d1d1f] placeholder:text-neutral-400 outline-none"
      />
      {search && (
        <button
          type="button"
          onClick={() => onSearchChange("")}
          className="flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-full text-neutral-400 transition-colors hover:bg-black/5 hover:text-neutral-700"
          aria-label="Effacer la recherche"
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path
              d="M6 6l12 12M18 6L6 18"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </button>
      )}
      <span className="shrink-0 rounded-full bg-neutral-900 px-2.5 py-1 text-[10px] font-semibold text-white">
        {resultCount}
      </span>
    </div>
  );
}
