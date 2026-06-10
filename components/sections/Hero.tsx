"use client";

import { useEffect, useRef } from "react";
import HeroButton from "@/components/ui/HeroButton";
import SplitText from "@/components/ui/SplitText";
import { gsap, ScrollTrigger } from "@/lib/gsap-config";

const heroVideo = "/videos/hero.mp4";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const scrollHintRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    const content = contentRef.current;
    const scrollHint = scrollHintRef.current;
    if (!section || !video || !content || !scrollHint) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const ctx = gsap.context(() => {
      const subtitle = content.querySelector("[data-hero-subtitle]");
      const text = content.querySelector("[data-hero-text]");
      const button = content.querySelector("[data-hero-button]");

      if (!prefersReducedMotion) {
        gsap.fromTo(
          video,
          { scale: 1.12 },
          { scale: 1, duration: 2.2, ease: "power3.out" },
        );

        if (subtitle) {
          gsap.fromTo(
            subtitle,
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 1.2, delay: 0.5, ease: "power3.out" },
          );
        }

        if (text) {
          gsap.fromTo(
            text,
            { opacity: 0, y: 24 },
            { opacity: 1, y: 0, duration: 1.1, delay: 0.75, ease: "power3.out" },
          );
        }

        if (button) {
          gsap.fromTo(
            button,
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 1, delay: 0.95, ease: "power3.out" },
          );
        }

        gsap.fromTo(
          scrollHint,
          { opacity: 0, y: -10 },
          { opacity: 1, y: 0, duration: 1, delay: 1.2, ease: "power3.out" },
        );

        gsap.to(scrollHint.querySelector("[data-scroll-line]"), {
          scaleY: 1,
          transformOrigin: "top",
          duration: 1.2,
          delay: 1.4,
          ease: "power2.out",
        });

        gsap.to(scrollHint, {
          opacity: 0,
          y: -20,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "18% top",
            scrub: true,
          },
        });

        gsap.to(video, {
          y: 120,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });

        gsap.to(content, {
          y: 60,
          opacity: 0.4,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative h-screen w-full overflow-hidden">
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="absolute inset-0 h-full w-full object-cover will-change-transform"
        aria-label="Villa d'exception Elegencia"
      >
        <source src={heroVideo} type="video/mp4" />
      </video>

      <div
        className="pointer-events-none absolute inset-0 z-10 bg-black/20"
        aria-hidden
      />

      <div
        ref={contentRef}
        className="absolute inset-x-0 top-0 z-30 flex flex-col items-center px-6 pt-32 text-center md:pt-36"
      >
        <h1 className="max-w-4xl text-white">
          <span
            className="block overflow-hidden font-semibold uppercase leading-[1.05] tracking-[0.08em]"
            style={{ fontSize: "clamp(1.85rem, 4.2vw, 3.75rem)" }}
          >
            <SplitText text="Découvrez votre bien" delay={0.1} />
          </span>
          <span
            data-hero-subtitle
            className="mt-2 block font-light uppercase tracking-[0.22em] opacity-0"
            style={{ fontSize: "clamp(1.5rem, 3.2vw, 2.75rem)" }}
          >
            d&apos;exception
          </span>
        </h1>

        <p
          data-hero-text
          className="mt-6 max-w-lg text-[11px] font-normal uppercase leading-[1.9] tracking-[0.18em] text-white opacity-0 sm:text-xs"
        >
          Des agents experts. Un accompagnement réel.
          <br />
          Un chemin clair vers ce qui vous attend.
        </p>

        <div data-hero-button className="opacity-0">
          <HeroButton />
        </div>
      </div>

      <div
        ref={scrollHintRef}
        className="absolute bottom-16 left-8 z-30 flex flex-col items-center gap-3 opacity-0 md:left-12"
      >
        <div
          data-scroll-line
          className="h-10 w-px origin-top scale-y-0 bg-white/30"
        />
        <span
          className="text-[7px] font-medium uppercase tracking-[0.4em] text-white/50"
          style={{ writingMode: "vertical-rl" }}
        >
          Défiler
        </span>
      </div>
    </section>
  );
}
