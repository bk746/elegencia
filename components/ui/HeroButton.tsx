"use client";

import { useRef } from "react";
import gsap from "gsap";

export default function HeroButton() {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const dotRef = useRef<HTMLSpanElement>(null);

  const onEnter = () => {
    gsap.to(buttonRef.current, {
      scale: 1.03,
      duration: 0.45,
      ease: "power2.out",
    });
    gsap.to(dotRef.current, {
      scale: 1.4,
      duration: 0.45,
      ease: "power2.out",
    });
  };

  const onLeave = () => {
    gsap.to(buttonRef.current, {
      scale: 1,
      duration: 0.45,
      ease: "power2.out",
    });
    gsap.to(dotRef.current, {
      scale: 1,
      duration: 0.45,
      ease: "power2.out",
    });
  };

  return (
    <button
      ref={buttonRef}
      type="button"
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      className="group animate-fade-up-delay-2 mt-9 flex cursor-pointer items-center gap-3 rounded-full border border-white bg-white px-8 py-3.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-neutral-900 transition-colors duration-300 hover:border-neutral-900 hover:bg-neutral-900 hover:text-white sm:text-[11px]"
    >
      Trouver votre propriété
      <span
        ref={dotRef}
        className="inline-block h-2 w-2 rounded-full bg-neutral-900 transition-colors duration-300 group-hover:bg-white"
        aria-hidden
      />
    </button>
  );
}
