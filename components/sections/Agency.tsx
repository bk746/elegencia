"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap-config";
import teamImage from "@/src/images/pexels-a-darmel-8134194.jpg";

const stats = [
  { end: 15, suffix: "+", label: "Années" },
  { end: 120, suffix: "+", label: "Transactions" },
  { end: 6, suffix: "", label: "Pays" },
];

export default function Agency() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const imageInnerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const imageWrap = imageWrapRef.current;
    const imageInner = imageInnerRef.current;
    const text = textRef.current;
    const statsEl = statsRef.current;
    if (!section || !imageWrap || !imageInner || !text || !statsEl) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion) {
      statsEl.querySelectorAll("[data-counter]").forEach((el, i) => {
        el.textContent = `${stats[i]?.end ?? 0}${stats[i]?.suffix ?? ""}`;
      });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        imageWrap,
        { opacity: 0, x: -60 },
        {
          opacity: 1,
          x: 0,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: imageWrap,
            start: "top 85%",
            once: true,
          },
        },
      );

      gsap.fromTo(
        imageInner,
        { clipPath: "inset(8% 8% 8% 8% round 24px)" },
        {
          clipPath: "inset(0% 0% 0% 0% round 24px)",
          duration: 1.4,
          ease: "power3.out",
          scrollTrigger: {
            trigger: imageWrap,
            start: "top 85%",
            once: true,
          },
        },
      );

      gsap.fromTo(
        text,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: text,
            start: "top 85%",
            once: true,
          },
        },
      );

      gsap.fromTo(
        statsEl.children,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: statsEl,
            start: "top 90%",
            once: true,
          },
        },
      );

      const counters = statsEl.querySelectorAll("[data-counter]");
      counters.forEach((el, i) => {
        const target = stats[i]?.end ?? 0;
        const suffix = stats[i]?.suffix ?? "";
        const counter = { val: 0 };

        gsap.to(counter, {
          val: target,
          duration: 2,
          delay: i * 0.15,
          ease: "power2.out",
          scrollTrigger: {
            trigger: statsEl,
            start: "top 90%",
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${Math.round(counter.val)}${suffix}`;
          },
        });
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section id="agence" ref={sectionRef} className="bg-white">
      <div className="mx-auto max-w-[1400px] px-6 py-24 md:px-10 md:py-32 lg:px-16">
        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
          <div ref={imageWrapRef}>
            <div
              ref={imageInnerRef}
              className="relative aspect-[3/4] overflow-hidden rounded-3xl"
            >
              <Image
                src={teamImage}
                alt="L'équipe Elegencia"
                fill
                className="object-cover object-center"
                sizes="(max-width: 1024px) 90vw, 45vw"
              />
            </div>
          </div>

          <div ref={textRef}>
            <p className="text-[10px] uppercase tracking-[0.35em] text-neutral-600">
              L&apos;Agence
            </p>

            <h2
              className="mt-6 font-light leading-[1.1] tracking-tight text-neutral-900"
              style={{ fontSize: "clamp(2rem, 3.5vw, 3rem)" }}
            >
              Nous guidons les plus
              <br />
              grandes ambitions
              <br />
              <span className="text-neutral-600">vers les plus belles adresses.</span>
            </h2>

            <p className="mt-8 max-w-md text-[15px] leading-[1.9] text-neutral-700">
              Depuis 2010, Elegencia accompagne une clientèle internationale dans
              l&apos;acquisition de propriétés d&apos;exception, en France et à
              l&apos;étranger. De la Côte d&apos;Azur à Monaco, en Italie, en
              Suisse et au-delà — discrétion, expertise et réseau off-market au
              service de vos projets les plus ambitieux.
            </p>

            <div ref={statsRef} className="mt-12 flex gap-12">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <p className="text-3xl font-semibold tracking-tight text-neutral-900">
                    <span data-counter>0{stat.suffix}</span>
                  </p>
                  <p className="mt-1.5 text-[11px] uppercase tracking-[0.2em] text-neutral-600">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-12">
              <a
                href="/contact"
                className="inline-block rounded-full border border-neutral-900 bg-neutral-900 px-7 py-3.5 text-[11px] font-medium uppercase tracking-[0.2em] text-white transition-colors duration-300 hover:bg-white hover:text-neutral-900"
              >
                Prendre contact
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
