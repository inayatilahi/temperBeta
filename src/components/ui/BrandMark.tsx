import Link from "next/link";

interface BrandMarkProps {
  href?: string;
  subtitle?: string;
}

/** Signature Study Almanac [t] temper. emblem in frosted Liquid Glass finish. */
export function BrandMark({ href = "/", subtitle }: BrandMarkProps) {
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
        <span className="font-serif text-xl leading-none tracking-tight text-[#f0eae0]">
          temper.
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
