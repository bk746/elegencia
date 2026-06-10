"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import NavContactButton from "@/components/ui/NavContactButton";
import NavLink from "@/components/ui/NavLink";

const navLinks = [
  { label: "Propriétés", href: "/#proprietes" },
  { label: "L'Agence", href: "/#agence" },
  { label: "Contact", href: "/contact" },
];

type NavbarProps = {
  variant?: "hero" | "light";
};

export default function Navbar({ variant = "hero" }: NavbarProps) {
  const navRef = useRef<HTMLElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLAnchorElement>(null);
  const lastScrollY = useRef(0);
  const isLight = variant === "light";

  const [scrolled, setScrolled] = useState(isLight);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (isLight) return;

    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);

      if (y < 80) {
        setHidden(false);
      } else if (y > lastScrollY.current) {
        setHidden(true);
        setMenuOpen(false);
      } else {
        setHidden(false);
      }

      lastScrollY.current = y;
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isLight]);

  useEffect(() => {
    const showSolid = (isLight || scrolled) && !hidden;

    gsap.to(navRef.current, {
      y: hidden ? -100 : 0,
      opacity: hidden ? 0 : 1,
      backgroundColor: showSolid ? "rgba(255, 255, 255, 1)" : "rgba(255, 255, 255, 0)",
      boxShadow: showSolid ? "0 1px 0 rgba(0,0,0,0.06)" : "0 0 0 rgba(0,0,0,0)",
      duration: 0.45,
      ease: "power3.out",
    });

    gsap.to(burgerRef.current, {
      y: isLight || hidden ? 0 : -20,
      opacity: isLight || hidden ? 1 : 0,
      scale: isLight || hidden ? 1 : 0.9,
      duration: 0.4,
      ease: "power3.out",
    });
  }, [hidden, scrolled, isLight]);

  useEffect(() => {
    if (!menuRef.current) return;

    if (menuOpen) {
      document.body.style.overflow = "hidden";
      gsap.fromTo(
        menuRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.35, ease: "power2.out" },
      );
      gsap.fromTo(
        menuRef.current.querySelectorAll(".menu-item"),
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.5, stagger: 0.08, ease: "power3.out", delay: 0.1 },
      );
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const onLogoEnter = () => {
    gsap.to(logoRef.current, { opacity: 0.7, duration: 0.35, ease: "power2.out" });
  };

  const onLogoLeave = () => {
    gsap.to(logoRef.current, { opacity: 1, duration: 0.35, ease: "power2.out" });
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <nav
        ref={navRef}
        className={`fixed inset-x-0 top-0 z-50 flex items-center justify-between px-8 py-6 md:px-12 ${hidden ? "pointer-events-none" : ""}`}
      >
        <a
          ref={logoRef}
          href="/"
          onMouseEnter={onLogoEnter}
          onMouseLeave={onLogoLeave}
          className={`text-base font-medium uppercase tracking-[0.35em] transition-colors duration-300 md:text-lg ${
            isLight || scrolled ? "text-neutral-900" : "text-white"
          }`}
        >
          Elegencia
        </a>

        <ul className="hidden items-center gap-10 md:flex">
          {navLinks.map((link) => (
            <li key={link.label}>
              <NavLink href={link.href} label={link.label} scrolled={isLight || scrolled} />
            </li>
          ))}
        </ul>

        <NavContactButton variant={isLight || scrolled ? "dark" : "light"} />
      </nav>

      <button
        ref={burgerRef}
        type="button"
        aria-label="Ouvrir le menu"
        onClick={() => setMenuOpen(true)}
        className={`fixed right-6 top-6 z-50 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-neutral-200 bg-white/90 shadow-sm backdrop-blur-md md:right-10 md:hidden ${isLight || hidden ? "pointer-events-auto" : "pointer-events-none"}`}
        style={{ opacity: isLight ? 1 : 0 }}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </button>

      {menuOpen && (
        <div
          ref={menuRef}
          className="fixed inset-0 z-[60] flex flex-col bg-neutral-950/95 backdrop-blur-xl"
        >
          <div className="flex items-center justify-between px-8 py-6 md:px-12">
            <span className="text-sm font-medium uppercase tracking-[0.35em] text-white">Elegencia</span>
            <button
              type="button"
              aria-label="Fermer le menu"
              onClick={closeMenu}
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:bg-white/10"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          <nav className="flex flex-1 flex-col justify-center px-8 md:px-12">
            <ul className="space-y-6 md:space-y-8">
              {navLinks.map((link) => (
                <li key={link.label} className="menu-item">
                  <a
                    href={link.href}
                    onClick={closeMenu}
                    className="font-light uppercase tracking-[0.12em] text-white transition-opacity hover:opacity-60"
                    style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <a
              href="/contact"
              onClick={closeMenu}
              className="menu-item mt-12 inline-flex w-fit cursor-pointer rounded-full border border-white/25 bg-transparent px-6 py-3 text-[10px] font-medium uppercase tracking-[0.25em] text-white transition-colors duration-300 hover:border-white hover:bg-white hover:text-neutral-900"
            >
              Prendre contact
            </a>
          </nav>
        </div>
      )}
    </>
  );
}
