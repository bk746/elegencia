"use client";

import { useRef } from "react";
import gsap from "gsap";

type NavLinkProps = {
  href: string;
  label: string;
  scrolled?: boolean;
};

export default function NavLink({ href, label, scrolled = false }: NavLinkProps) {
  const linkRef = useRef<HTMLAnchorElement>(null);
  const lineRef = useRef<HTMLSpanElement>(null);

  const onEnter = () => {
    gsap.to(linkRef.current, {
      opacity: 1,
      duration: 0.35,
      ease: "power2.out",
    });
    gsap.to(lineRef.current, {
      scaleX: 1,
      duration: 0.4,
      ease: "power2.out",
    });
  };

  const onLeave = () => {
    gsap.to(linkRef.current, {
      opacity: 0.6,
      duration: 0.35,
      ease: "power2.out",
    });
    gsap.to(lineRef.current, {
      scaleX: 0,
      duration: 0.35,
      ease: "power2.in",
    });
  };

  return (
    <a
      ref={linkRef}
      href={href}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      className={`relative text-[10px] font-medium uppercase tracking-[0.2em] ${
        scrolled ? "text-neutral-900" : "text-white"
      }`}
      style={{ opacity: 0.6 }}
    >
      {label}
      <span
        ref={lineRef}
        className={`absolute -bottom-1.5 left-0 h-px w-full origin-left scale-x-0 ${
          scrolled ? "bg-neutral-900" : "bg-white"
        }`}
        aria-hidden
      />
    </a>
  );
}
