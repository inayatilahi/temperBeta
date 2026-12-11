import Link from "next/link";

interface BrandMarkProps {
  href?: string;
  subtitle?: string;
}

/** Signature Study Almanac [t] temper. emblem + optional monospace subtitle. */
export function BrandMark({ href = "/", subtitle }: BrandMarkProps) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-3 focus:outline-none"
    >
      <span
        aria-hidden="true"
        className="flex h-7 w-7 items-center justify-center border border-[#c9bfa9]/30 bg-[#e8e0d0] font-serif text-base font-semibold leading-none text-[#161412] transition-transform duration-200 group-hover:-translate-y-px"
      >
        t
      </span>
      <span className="flex flex-col">
        <span className="font-serif text-xl leading-none tracking-tight text-[#f0eae0]">
          temper.
        </span>
        {subtitle ? (
          <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#827b70]">
            {subtitle}
          </span>
        ) : null}
      </span>
    </Link>
  );
}
