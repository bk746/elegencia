"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Reveal from "@/components/ui/Reveal";
import type { ContactService } from "@/data/contact-services";
import elegenciaImage from "@/src/images/image elegencia.png";
import teamImage from "@/src/images/pexels-a-darmel-8134194.jpg";
import { img } from "@/lib/property-utils";
import type { StaticImageData } from "next/image";

type HeroImage = StaticImageData | string;

const heroImages: Record<string, HeroImage> = {
  estimation: img("luxury-villa-04.jpg"),
  recherche: elegenciaImage,
  rejoindre: teamImage,
};

const inputClass =
  "w-full rounded-2xl border border-neutral-200 bg-[#f5f5f7] px-4 py-3.5 text-sm text-neutral-950 transition-all placeholder:text-neutral-400 focus:border-neutral-950 focus:bg-white focus:outline-none focus:ring-2 focus:ring-neutral-950/10";

type ContactServicePageProps = {
  service: ContactService;
};

export default function ContactServicePage({ service }: ContactServicePageProps) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState<Record<string, string>>(() =>
    Object.fromEntries(service.fields.map((f) => [f.name, ""])),
  );

  const heroImage = heroImages[service.slug] ?? img("luxury-villa-01.jpg");

  const update = (name: string, value: string) => {
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-[#f5f5f7]">
      <section className="pt-28 md:pt-36">
        <div className="mx-auto max-w-[1100px] px-6 md:px-10">
          <Reveal>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-sm font-medium text-neutral-500 transition-colors hover:text-neutral-950"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path
                  d="M15 18l-6-6 6-6"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Contact
            </Link>
          </Reveal>

          <Reveal delay={0.05} className="mt-8 md:mt-10">
            <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-neutral-500">
              {service.eyebrow}
            </p>
            <h1
              className="mt-4 max-w-2xl font-bold leading-[1.06] tracking-tight text-neutral-950"
              style={{ fontSize: "clamp(2.25rem, 5vw, 3.75rem)" }}
            >
              {service.title}{" "}
              <span className="text-neutral-400">{service.titleMuted}</span>
            </h1>
            <p className="mt-5 max-w-xl text-[17px] leading-[1.7] text-neutral-600">
              {service.description}
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mx-auto mt-10 max-w-[1100px] px-6 md:mt-14 md:px-10">
          <div className="relative aspect-[2.4/1] min-h-[200px] overflow-hidden rounded-[2rem] shadow-[0_20px_60px_-20px_rgba(0,0,0,0.25)] md:rounded-[2.5rem]">
            <Image
              src={heroImage}
              alt={service.eyebrow}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1100px) 100vw, 1100px"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent" />
          </div>
        </Reveal>
      </section>

      <section className="mx-auto max-w-[1100px] px-6 py-14 md:px-10 md:py-20">
        <div className="grid gap-5 md:grid-cols-3 md:gap-6">
          {service.steps.map((step, i) => (
            <Reveal key={step.num} delay={0.05 * i}>
              <div className="h-full rounded-[1.5rem] bg-white p-6 shadow-[0_4px_28px_-12px_rgba(0,0,0,0.1)] md:p-7">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-neutral-950 text-[11px] font-bold text-white">
                  {step.num}
                </span>
                <h3 className="mt-4 font-serif text-xl text-neutral-950">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">{step.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-white pb-20 pt-4 md:pb-28">
        <div className="mx-auto grid max-w-[1100px] gap-10 px-6 md:grid-cols-[0.95fr_1.05fr] md:gap-14 md:px-10">
          <Reveal>
            <div className="md:sticky md:top-32">
              <h2 className="font-serif text-2xl text-neutral-950 md:text-3xl">
                Votre interlocuteur dédié
              </h2>
              <p className="mt-4 text-[15px] leading-[1.8] text-neutral-600">
                Remplissez le formulaire ci-contre. Un conseiller senior vous recontacte
                rapidement, en toute discrétion.
              </p>

              <div className="mt-8 space-y-3">
                {[
                  "Réponse sous 24 à 48h",
                  "Confidentialité garantie",
                  "Expertise marché azuréen",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 rounded-2xl bg-[#f5f5f7] px-4 py-3.5"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-neutral-950 text-white">
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" aria-hidden>
                        <path
                          d="M5 13l4 4L19 7"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <span className="text-sm font-medium text-neutral-800">{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 rounded-[1.5rem] bg-neutral-950 p-6 text-white">
                <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-neutral-400">
                  Besoin d&apos;aide ?
                </p>
                <a
                  href="tel:+33494000000"
                  className="mt-3 block text-lg font-semibold transition-opacity hover:opacity-70"
                >
                  +33 4 94 00 00 00
                </a>
                <a
                  href="mailto:contact@elegencia.fr"
                  className="mt-1 block text-sm text-neutral-400 transition-colors hover:text-white"
                >
                  contact@elegencia.fr
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="rounded-[1.75rem] border border-neutral-100 bg-[#f5f5f7] p-6 shadow-[0_8px_40px_-20px_rgba(0,0,0,0.12)] md:p-9">
              {submitted ? (
                <div className="flex min-h-[480px] flex-col items-center justify-center px-4 text-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-neutral-950 text-white">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
                      <path
                        d="M5 13l4 4L19 7"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <h3 className="mt-6 font-serif text-2xl text-neutral-950">
                    {service.successTitle}
                  </h3>
                  <p className="mt-3 max-w-sm text-sm leading-relaxed text-neutral-600">
                    {service.successMessage}
                  </p>
                  <Link
                    href="/contact"
                    className="mt-8 rounded-full bg-neutral-950 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-neutral-800"
                  >
                    Retour au contact
                  </Link>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-neutral-500">
                    Formulaire
                  </p>
                  <h3 className="mt-2 text-xl font-semibold text-neutral-950">
                    {service.submitLabel}
                  </h3>

                  <div className="mt-7 grid gap-4 sm:grid-cols-2">
                    {service.fields.map((field) => (
                      <label
                        key={field.name}
                        className={`block ${field.half ? "" : "sm:col-span-2"}`}
                      >
                        <span className="mb-2 block text-xs font-semibold text-neutral-700">
                          {field.label}
                          {field.required && <span className="text-red-500"> *</span>}
                        </span>
                        {field.type === "textarea" ? (
                          <textarea
                            required={field.required}
                            rows={4}
                            value={form[field.name]}
                            onChange={(e) => update(field.name, e.target.value)}
                            placeholder={field.placeholder}
                            className={`${inputClass} resize-none`}
                          />
                        ) : field.type === "select" ? (
                          <select
                            required={field.required}
                            value={form[field.name]}
                            onChange={(e) => update(field.name, e.target.value)}
                            className={`${inputClass} cursor-pointer`}
                          >
                            <option value="">Sélectionner</option>
                            {field.options?.map((opt) => (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ))}
                          </select>
                        ) : (
                          <input
                            type={field.type}
                            required={field.required}
                            value={form[field.name]}
                            onChange={(e) => update(field.name, e.target.value)}
                            placeholder={field.placeholder}
                            className={inputClass}
                          />
                        )}
                      </label>
                    ))}
                  </div>

                  <button
                    type="submit"
                    className="mt-8 w-full cursor-pointer rounded-full bg-neutral-950 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-neutral-800 hover:shadow-lg"
                  >
                    {service.submitLabel}
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
