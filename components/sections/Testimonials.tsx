"use client";

import Image from "next/image";
import { Lora } from "next/font/google";
import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap-config";
import teamImage from "@/src/images/pexels-a-darmel-8134194.jpg";

const lora = Lora({
  subsets: ["latin"],
  weight: ["400", "500"],
});

const testimonials = [
  {
    quote:
      "Une équipe d'une discrétion rare. Notre villa a été trouvée en trois semaines, hors marché. Disponibles, précis et d'une efficacité remarquable — je recommande sans hésiter.",
    author: "Sophie Martin",
    location: "Saint-Tropez",
  },
  {
    quote:
      "Elegencia a su comprendre exactement ce que nous cherchions, avant même que nous le formulions. Un accompagnement humain et professionnel du début à la fin.",
    author: "Famille Beaumont",
    location: "Monaco",
  },
  {
    quote:
      "Le seul interlocuteur dont nous avions besoin. Professionnalisme et sensibilité à chaque étape, de la première visite à la signature.",
    author: "Marc Delacroix",
    location: "Cannes",
  },
  {
    quote:
      "Un réseau off-market impressionnant. En quelques semaines, nous avions trouvé la propriété idéale à Monaco. Service irréprochable.",
    author: "Investisseur privé",
    location: "Monaco",
  },
  {
    quote:
      "Réactivité, expertise et grande écoute. Elegencia a transformé une recherche complexe en parcours fluide et rassurant.",
    author: "Claire Fontaine",
    location: "Nice",
  },
];

function Stars({ size = 18 }: { size?: number }) {
  return (
    <span className="flex gap-1" aria-label="5 étoiles sur 5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="#FBBF24"
          aria-hidden
        >
          <path d="M12 2l2.9 6.9H22l-5.5 4.5 2.1 6.6L12 17.8 5.4 20l2.1-6.6L2 8.9h7.1L12 2z" />
        </svg>
      ))}
    </span>
  );
}

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const current = testimonials[active];
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const quoteRef = useRef<HTMLQuoteElement>(null);
  const starsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const title = titleRef.current;
    const image = imageRef.current;
    const panel = panelRef.current;
    if (!section || !title || !image || !panel) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        title,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: { trigger: title, start: "top 88%", once: true },
        },
      );

      gsap.fromTo(
        image,
        { opacity: 0, x: -50, scale: 1.04 },
        {
          opacity: 1,
          x: 0,
          scale: 1,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: { trigger: image, start: "top 85%", once: true },
        },
      );

      gsap.fromTo(
        panel,
        { opacity: 0, x: 50 },
        {
          opacity: 1,
          x: 0,
          duration: 1.2,
          delay: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: panel, start: "top 85%", once: true },
        },
      );
    }, section);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const quote = quoteRef.current;
    const stars = starsRef.current;
    if (!quote) return;

    gsap.fromTo(
      quote,
      { opacity: 0, y: 16 },
      { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" },
    );

    if (stars) {
      gsap.fromTo(
        stars,
        { opacity: 0, scale: 0.9 },
        { opacity: 1, scale: 1, duration: 0.4, delay: 0.15, ease: "back.out(1.4)" },
      );
    }
  }, [active]);

  return (
    <section ref={sectionRef} className="bg-neutral-100">
      <div className="mx-auto max-w-[1400px] px-6 py-24 md:px-10 md:py-32 lg:px-16">
        <p className="text-[10px] uppercase tracking-[0.35em] text-neutral-500">
          Témoignages
        </p>
        <h2
          ref={titleRef}
          className="mt-4 font-bold leading-[1.05] tracking-tight text-neutral-900"
          style={{ fontSize: "clamp(2.25rem, 5vw, 4rem)" }}
        >
          Ne nous croyez pas
          <br />
          <span className="text-neutral-400">sur parole.</span>
        </h2>

        <div className="mt-14 grid items-stretch gap-10 lg:grid-cols-2 lg:gap-16">
          <div
            ref={imageRef}
            className="relative min-h-[420px] overflow-hidden rounded-2xl bg-neutral-200 shadow-sm lg:min-h-[560px]"
          >
            <Image
              src={teamImage}
              alt="Conseillers Elegencia accompagnant leurs clients"
              fill
              className="object-cover object-center"
              sizes="(max-width: 1024px) 90vw, 45vw"
            />
          </div>

          <div
            ref={panelRef}
            className="flex flex-col rounded-2xl border border-neutral-200 bg-white p-8 shadow-sm md:p-10"
          >
            <div className="flex items-start justify-between gap-6 border-b border-neutral-100 pb-8">
              <div className="flex flex-wrap gap-3">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    aria-label={`Témoignage ${i + 1}`}
                    aria-current={i === active ? "true" : undefined}
                    onClick={() => setActive(i)}
                    className={`flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border text-sm transition-all duration-300 ${
                      i === active
                        ? "border-neutral-900 bg-neutral-900 text-white"
                        : "border-neutral-200 text-neutral-400 hover:border-neutral-400"
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>

              <span
                className="shrink-0 text-5xl leading-none text-neutral-200 md:text-6xl"
                aria-hidden
              >
                &ldquo;
              </span>
            </div>

            <div
              ref={starsRef}
              className="mt-8 flex items-center gap-3"
            >
              <Stars size={20} />
              <span className="text-sm font-semibold text-amber-500">5.0</span>
              <span className="text-xs text-neutral-400">/ 5</span>
            </div>

            <blockquote
              ref={quoteRef}
              className={`${lora.className} mt-6 flex-1 text-lg leading-[1.8] text-neutral-800 md:text-xl`}
            >
              &ldquo;{current.quote}&rdquo;
            </blockquote>

            <div className="mt-10 flex items-center gap-3 border-t border-neutral-100 pt-8">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.12em] text-neutral-900">
                  {current.author}
                </p>
                <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-neutral-500">
                  {current.location}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
