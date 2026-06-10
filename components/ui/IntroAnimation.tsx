"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap-config";

const BRAND = "Elegencia";

export default function IntroAnimation() {
  const [status, setStatus] = useState<"idle" | "playing" | "done">("idle");
  const overlayRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const lettersRef = useRef<HTMLSpanElement[]>([]);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion) {
      setStatus("done");
      return;
    }

    setStatus("playing");
    document.body.style.overflow = "hidden";
  }, []);

  useEffect(() => {
    if (status !== "playing") return;

    const overlay = overlayRef.current;
    const content = contentRef.current;
    const tagline = taglineRef.current;
    const line = lineRef.current;
    const letters = lettersRef.current.filter(Boolean);
    if (!overlay || !content || !tagline || !line || !letters.length) return;

    const tl = gsap.timeline({
      onComplete: () => {
        document.body.style.overflow = "";
        setStatus("done");
      },
    });

    gsap.set(letters, { yPercent: 110, opacity: 0 });
    gsap.set(tagline, { opacity: 0, y: 6 });
    gsap.set(line, { scaleX: 0, transformOrigin: "center" });
    gsap.set(overlay, { opacity: 1 });

    tl.to(letters, {
      yPercent: 0,
      opacity: 1,
      duration: 0.55,
      stagger: 0.065,
      ease: "power3.out",
    })
      .to(
        line,
        { scaleX: 1, duration: 0.5, ease: "power3.inOut" },
        "-=0.25",
      )
      .to(
        tagline,
        { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" },
        "-=0.2",
      )
      .to({}, { duration: 0.3 })
      .to(
        content,
        {
          opacity: 0,
          y: -12,
          filter: "blur(4px)",
          duration: 0.55,
          ease: "power2.inOut",
        },
      )
      .to(
        overlay,
        { opacity: 0, duration: 0.5, ease: "power2.inOut" },
        "-=0.4",
      );

    return () => {
      tl.kill();
    };
  }, [status]);

  if (status !== "playing") return null;

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[200] flex items-center justify-center bg-white"
      aria-hidden
    >
      <div ref={contentRef} className="flex flex-col items-center text-center">
        <h1
          className="flex text-4xl font-light uppercase text-neutral-900 md:text-6xl lg:text-7xl"
          aria-label="Elegencia"
        >
          {BRAND.split("").map((letter, i) => (
            <span
              key={`${letter}-${i}`}
              className="inline-block overflow-hidden"
              style={{
                marginRight: i < BRAND.length - 1 ? "0.22em" : undefined,
              }}
            >
              <span
                ref={(el) => {
                  if (el) lettersRef.current[i] = el;
                }}
                className="inline-block"
              >
                {letter}
              </span>
            </span>
          ))}
        </h1>

        <div
          ref={lineRef}
          className="mt-8 h-px w-24 bg-neutral-200 md:w-32"
          aria-hidden
        />

        <p
          ref={taglineRef}
          className="mt-5 text-[10px] font-normal uppercase tracking-[0.32em] text-neutral-400"
        >
          Villas d&apos;exception
        </p>
      </div>
    </div>
  );
}
