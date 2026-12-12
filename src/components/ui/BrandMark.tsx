import Link from "next/link";

interface BrandMarkProps {
  href?: string;
  subtitle?: string;
  showBeta?: boolean;
}

/** Signature Study Almanac [t] temper. emblem in frosted Liquid Glass finish. */
export function BrandMark({ href = "/", subtitle, showBeta = true }: BrandMarkProps) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-3 focus:outline-none"
    >
      <span
        aria-hidden="true"
        className="glass-btn-primary flex h-7 w-7 items-center justify-center rounded-lg border font-serif text-base font-semibold leading-none transition-transform duration-200 group-hover:-translate-y-px"
      >
        t
      </span>
      <span className="flex flex-col">
        <span className="inline-flex items-center gap-2">
          <span className="font-serif text-xl leading-none tracking-tight text-[#f0eae0]">
            temper.
          </span>
          {showBeta ? (
            <span className="rounded-md border border-[#c89b54]/35 bg-[#c89b54]/12 px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-[#e0b872]">
              BETA
            </span>
          ) : null}
        </span>
        {subtitle ? (
          <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#8a8276]">
            {subtitle}
          </span>
        ) : null}
      </span>
    </Link>
  );
}
