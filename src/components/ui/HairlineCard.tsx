import type { ReactNode } from "react";

interface HairlineCardProps {
  children: ReactNode;
  variant?: "dark" | "inset" | "contrast";
  className?: string;
}

const VARIANT_CLASSES: Record<NonNullable<HairlineCardProps["variant"]>, string> = {
  dark: "bg-[#1a1815] border-[#2d2a25] text-[#f0eae0]",
  inset: "bg-[#211f1b] border-[#2d2a25] text-[#f0eae0]",
  contrast: "bg-[#e8e0d0] border-[#c9bfa9] text-[#161412]",
};

/** Shared editorial card primitive enforcing hairline borders and zero neon noise. */
export function HairlineCard({
  children,
  variant = "dark",
  className = "",
}: HairlineCardProps) {
  return (
    <section
      className={`border ${VARIANT_CLASSES[variant]} ${className}`.trim()}
    >
      {children}
    </section>
  );
}
