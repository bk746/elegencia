import Link from "next/link";
import Reveal from "@/components/ui/Reveal";

const links = [
  { label: "Propriétés", href: "/#proprietes" },
  { label: "L'Agence", href: "/#agence" },
  { label: "Contact", href: "/contact" },
  { label: "Mentions légales", href: "#" },
];

const social = [
  { label: "Instagram", href: "#" },
  { label: "LinkedIn", href: "#" },
];

export default function Footer() {
  return (
    <footer className="bg-neutral-950 text-white">
      <div className="mx-auto max-w-[1400px] px-6 py-16 md:px-10 lg:px-16">
        <Reveal y={30} duration={0.9}>
        <div className="flex flex-col gap-12 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.35em] text-white">
              Elegencia
            </p>
            <p className="mt-3 max-w-xs text-[13px] leading-relaxed text-neutral-400">
              Immobilier de prestige sur la Côte d&apos;Azur.
              <br />
              Depuis 2010.
            </p>
          </div>

          <nav className="flex flex-col gap-3">
            {links.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-[13px] text-neutral-400 transition-colors hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-col gap-3">
            {social.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-[13px] text-neutral-400 transition-colors hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-16 border-t border-neutral-800 pt-8">
          <p className="text-[11px] text-neutral-500">
            © {new Date().getFullYear()} Elegencia. Tous droits réservés.
          </p>
        </div>
        </Reveal>
      </div>
    </footer>
  );
}
