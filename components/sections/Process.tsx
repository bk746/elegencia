import Link from "next/link";
import Reveal from "@/components/ui/Reveal";

const steps = [
  {
    num: "01",
    title: "Écoute.",
    desc: "Nous prenons le temps de comprendre votre projet, vos attentes et votre style de vie.",
  },
  {
    num: "02",
    title: "Sélection.",
    desc: "Accès privilégié à des propriétés off-market, choisies exclusivement pour vous.",
  },
  {
    num: "03",
    title: "Accompagnement.",
    desc: "Un conseiller dédié, de la première visite jusqu'à la remise des clés.",
  },
];

export default function Process() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-[1400px] px-6 py-24 md:px-10 md:py-32 lg:px-16">
        <div className="grid items-start gap-16 lg:grid-cols-2 lg:gap-24">
          <Reveal x={-40}>
            <h2
              className="font-bold leading-[1.05] tracking-tight"
              style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)" }}
            >
              <span className="text-neutral-900">L&apos;immobilier,</span>
              <br />
              <span className="text-neutral-400">autrement.</span>
            </h2>

            <Link
              href="#proprietes"
              className="mt-10 inline-flex items-center gap-3 rounded-full border border-neutral-900 bg-neutral-900 px-6 py-3.5 text-sm font-medium text-white transition-colors duration-300 hover:bg-white hover:text-neutral-900"
            >
              Lancer votre recherche
              <span aria-hidden>→</span>
            </Link>
          </Reveal>

          <div>
            <Reveal delay={0.08} x={40}>
              <p className="text-sm font-bold text-neutral-900">Étapes :</p>
            </Reveal>

            <div className="mt-6 divide-y divide-neutral-300">
              {steps.map((step, i) => (
                <Reveal key={step.num} delay={0.12 + i * 0.08} x={50}>
                  <div className="flex gap-6 py-7 md:gap-10 md:py-9">
                    <span
                      className="w-14 shrink-0 font-semibold leading-none tracking-tight text-neutral-300 md:w-16"
                      style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.75rem)" }}
                    >
                      {step.num}
                    </span>
                    <p
                      className="leading-[1.7] text-neutral-900"
                      style={{ fontSize: "clamp(1.125rem, 2.2vw, 1.625rem)" }}
                    >
                      <span className="font-bold text-neutral-900">
                        {step.title}
                      </span>{" "}
                      <span className="text-neutral-400">{step.desc}</span>
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
