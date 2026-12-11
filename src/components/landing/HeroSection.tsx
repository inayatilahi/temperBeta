import Link from "next/link";

interface HeroSectionProps {
  isAuthenticated: boolean;
}

export function HeroSection({ isAuthenticated }: HeroSectionProps) {
  return (
    <section className="mx-auto max-w-5xl px-5 pb-10 pt-14 sm:px-8 sm:pt-20">
      <div className="paper-reveal max-w-2xl">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#827b70]">
          CBSE CLASS 9–12 · ALL STREAMS
        </p>

        <h1 className="mt-4 font-serif text-4xl leading-[1.06] tracking-tight text-[#f0eae0] sm:text-6xl">
          A calm study almanac{" "}
          <span className="italic text-[#e8e0d0]">for board prep.</span>
        </h1>

        <p className="mt-4 max-w-lg text-base leading-relaxed text-[#beb6a8]">
          Track syllabus chapters, practice Delhi DoE papers, and search your
          own PDFs by page.
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <Link
            href={isAuthenticated ? "/app" : "/signup"}
            className="inline-flex items-center justify-center border border-[#c9bfa9] bg-[#e8e0d0] px-5 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-[#161412] transition-colors hover:bg-[#f0eae0]"
          >
            {isAuthenticated ? "Open Dashboard →" : "Start free"}
          </Link>
          <Link
            href="/demo"
            className="inline-flex items-center justify-center border border-[#2d2a25] bg-[#1a1815] px-5 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-[#beb6a8] transition-colors hover:border-[#433e36] hover:text-[#f0eae0]"
          >
            Try live sandbox →
          </Link>
        </div>
      </div>
    </section>
  );
}
