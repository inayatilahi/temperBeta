import Link from "next/link";

interface HeroSectionProps {
  isAuthenticated: boolean;
}

export function HeroSection({ isAuthenticated }: HeroSectionProps) {
  return (
    <section className="mx-auto max-w-6xl px-5 pb-12 pt-14 sm:px-8 sm:pt-20">
      <div className="paper-reveal max-w-3xl">
        <p className="inline-flex items-center gap-2 border border-[#2d2a25] bg-[#1a1815] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#c89b54]">
          <span className="h-1.5 w-1.5 bg-[#c96a4b]" aria-hidden="true" />
          STUDY ALMANAC · CLASSES 9 TO 12 (ALL STREAMS) · 100% FREE
        </p>

        <h1 className="mt-6 font-serif text-4xl leading-[1.08] tracking-tight text-[#f0eae0] sm:text-6xl">
          Master your CBSE syllabus,{" "}
          <span className="italic text-[#e8e0d0]">kept honestly.</span>
        </h1>

        <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#beb6a8] sm:text-lg">
          One quiet study almanac for Class 9–12 students across Science,
          Commerce, and Humanities. Track every chapter objectively, practice
          Delhi DoE sample papers, keep private study PDFs up to 15 MB, and
          search your notes with exact page citations.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Link
            href={isAuthenticated ? "/app" : "/signup"}
            className="inline-flex items-center justify-center border border-[#c9bfa9] bg-[#e8e0d0] px-6 py-3 font-mono text-xs uppercase tracking-[0.14em] text-[#161412] transition-colors hover:bg-[#f0eae0]"
          >
            {isAuthenticated ? "Open Your Dashboard →" : "Create Free Account"}
          </Link>
          <Link
            href="/demo"
            className="inline-flex items-center justify-center border border-[#2d2a25] bg-[#1a1815] px-6 py-3 font-mono text-xs uppercase tracking-[0.14em] text-[#f0eae0] transition-colors hover:border-[#433e36]"
          >
            Try Interactive Almanac
          </Link>
        </div>

        <dl className="mt-10 grid grid-cols-2 gap-4 border-t border-[#2d2a25] pt-6 sm:grid-cols-4">
          <div>
            <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#827b70]">
              CURRICULUM
            </dt>
            <dd className="mt-1 text-sm text-[#f0eae0]">
              Class 9–12 · All Streams
            </dd>
          </div>
          <div>
            <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#827b70]">
              SAMPLE PAPERS
            </dt>
            <dd className="mt-1 text-sm text-[#f0eae0]">
              Delhi DoE &amp; Official Sets
            </dd>
          </div>
          <div>
            <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#827b70]">
              NOTES SEARCH
            </dt>
            <dd className="mt-1 text-sm text-[#f0eae0]">
              Real N-Gram + Page Citations
            </dd>
          </div>
          <div>
            <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#827b70]">
              ACCESS
            </dt>
            <dd className="mt-1 text-sm text-[#7d9b76]">
              ₹0 / Forever Free v1
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
