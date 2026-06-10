"use client";

import { useRef } from "react";
import gsap from "gsap";

type DetailButtonProps = {
  children: React.ReactNode;
  variant?: "primary" | "outline";
  className?: string;
};

export default function DetailButton({ children, variant = "primary", className = "" }: DetailButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const isPrimary = variant === "primary";

  const onEnter = () => {
    gsap.to(ref.current, { scale: 1.02, duration: 0.35, ease: "power2.out" });
  };

  const onLeave = () => {
    gsap.to(ref.current, { scale: 1, duration: 0.35, ease: "power2.out" });
  };

  return (
    <button
      ref={ref}
      type="button"
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      className={`cursor-pointer rounded-full px-6 py-2.5 text-sm font-medium transition-colors duration-300 ${className} ${
        isPrimary
          ? "border border-neutral-900 bg-neutral-900 text-white hover:bg-white hover:text-neutral-900"
          : "border border-neutral-200 bg-white text-neutral-900 hover:border-neutral-900 hover:bg-neutral-900 hover:text-white"
      }`}
    >
      {children}
    </button>
  );
}
