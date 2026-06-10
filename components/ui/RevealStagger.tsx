"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap-config";

type RevealStaggerProps = {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  y?: number;
  delay?: number;
  childSelector?: string;
};

export default function RevealStagger({
  children,
  className = "",
  stagger = 0.1,
  y = 50,
  delay = 0,
  childSelector = ":scope > *",
}: RevealStaggerProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion) return;

    const items = el.querySelectorAll(childSelector);
    if (!items.length) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        items,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger,
          delay,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            once: true,
          },
        },
      );
    });

    return () => ctx.revert();
  }, [stagger, y, delay, childSelector]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
