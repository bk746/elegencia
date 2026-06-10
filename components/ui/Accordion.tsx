"use client";

import { useRef, useState } from "react";
import gsap from "gsap";

type AccordionProps = {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
};

export default function Accordion({ title, children, defaultOpen = false }: AccordionProps) {
  const [open, setOpen] = useState(defaultOpen);
  const contentRef = useRef<HTMLDivElement>(null);

  const toggle = () => {
    const el = contentRef.current;
    if (!el) return;

    if (!open) {
      setOpen(true);
      gsap.fromTo(el, { height: 0, opacity: 0 }, { height: "auto", opacity: 1, duration: 0.45, ease: "power3.out" });
    } else {
      gsap.to(el, {
        height: 0,
        opacity: 0,
        duration: 0.35,
        ease: "power2.in",
        onComplete: () => setOpen(false),
      });
    }
  };

  return (
    <div className="border-t border-neutral-100">
      <button
        type="button"
        onClick={toggle}
        className="group flex w-full cursor-pointer items-center justify-between py-7 text-left"
      >
        <span className="text-[15px] font-medium tracking-tight text-neutral-900 transition-colors group-hover:text-neutral-600">
          {title}
        </span>
        <span className={`flex h-8 w-8 items-center justify-center rounded-full border border-neutral-100 transition-all duration-300 ${open ? "rotate-180 bg-neutral-50" : "bg-white"}`}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-neutral-400" aria-hidden>
            <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </span>
      </button>
      <div ref={contentRef} className="overflow-hidden" style={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}>
        <div className="pb-8">{children}</div>
      </div>
    </div>
  );
}
