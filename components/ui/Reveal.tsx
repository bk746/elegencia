"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap-config";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  x?: number;
  scale?: number;
  duration?: number;
  start?: string;
};

export default function Reveal({
  children,
  className = "",
  delay = 0,
  y = 40,
  x = 0,
  scale = 0.98,
  duration = 1,
  start = "top 88%",
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, y, x, scale },
        {
          opacity: 1,
          y: 0,
          x: 0,
          scale: 1,
          duration,
          delay,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start,
            once: true,
          },
        },
      );
    });

    return () => ctx.revert();
  }, [delay, y, x, scale, duration, start]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
