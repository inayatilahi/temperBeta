import type { ReactNode } from "react";

interface HairlineCardProps {
  children: ReactNode;
  variant?: "dark" | "inset" | "contrast";
  className?: string;
}

const VARIANT_CLASSES: Record<NonNullable<HairlineCardProps["variant"]>, string> = {
  dark: "glass-pane text-[#f0eae0]",
  inset: "glass-inset text-[#f0eae0]",
  contrast: "glass-contrast text-[#161412]",
};

/** Shared Liquid Glass card primitive (single-pass blur on outer panes, zero double-blur on insets). */
export function HairlineCard({
  children,
  variant = "dark",
  className = "",
}: HairlineCardProps) {
  const radius = variant === "inset" ? "rounded-xl" : "rounded-2xl";
  return (
    <section
      className={`border ${radius} ${VARIANT_CLASSES[variant]} ${className}`.trim()}
    >
      {children}
    </section>
  );
}
