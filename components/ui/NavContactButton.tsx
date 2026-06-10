type NavContactButtonProps = {
  variant?: "light" | "dark";
};

export default function NavContactButton({ variant = "light" }: NavContactButtonProps) {
  const isDark = variant === "dark";

  return (
    <a
      href="/contact"
      className={`hidden cursor-pointer border px-5 py-2.5 text-[9px] font-medium uppercase tracking-[0.25em] transition-colors duration-300 md:inline-block ${
        isDark
          ? "border-neutral-900 bg-transparent text-neutral-900 hover:bg-neutral-900 hover:text-white"
          : "border-white bg-transparent text-white hover:bg-white hover:text-neutral-900"
      }`}
    >
      Prendre contact
    </a>
  );
}
