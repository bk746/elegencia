import { DynamicFlag } from "@sankyu/react-circle-flags";
import type { SVGProps } from "react";

export type CountryFlagCode = "fr" | "mc" | "it" | "ch" | "es" | "pt";

interface CountryFlagProps extends SVGProps<SVGSVGElement> {
  code: CountryFlagCode;
  size?: number;
}

export default function CountryFlag({
  code,
  size = 44,
  className,
  ...props
}: CountryFlagProps) {
  return (
    <DynamicFlag
      code={code}
      width={size}
      height={size}
      className={className}
      aria-hidden
      {...props}
    />
  );
}
