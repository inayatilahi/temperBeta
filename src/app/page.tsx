import { BrandMark } from "@/components/ui/BrandMark";
import { HairlineCard } from "@/components/ui/HairlineCard";
import { StatusPill } from "@/components/ui/StatusPill";

export default function StepOneHealthPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col justify-between px-6 py-10">
      <header className="flex items-center justify-between border-b border-[#2d2a25] pb-5">
        <BrandMark subtitle="STUDY ALMANAC · STEP 1 FOUNDATION" />
        <span className="border border-[#2d2a25] bg-[#1a1815] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#beb6a8]">
          DARK ALMANAC THEME READY
        </span>
      </header>

      <section className="my-12 grid gap-6 md:grid-cols-[1.3fr_0.9fr]">
        <HairlineCard className="paper-reveal p-7">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#827b70]">
            01 — DESIGN SYSTEM &amp; FOUNDATION
          </p>
          <h1 className="mt-4 font-serif text-4xl leading-tight text-[#f0eae0] sm:text-5xl">
            The syllabus, <span className="italic">kept honestly.</span>
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#beb6a8]">
            Next.js App Router, Tailwind CSS, Dark Study Almanac palette, editorial
            typography pairing, and modular widget architecture are wired and verified.
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            <StatusPill status="not_started" />
            <StatusPill status="in_progress" />
            <StatusPill status="not_revised" />
            <StatusPill status="revised" />
          </div>
        </HairlineCard>

        <HairlineCard variant="contrast" className="paper-reveal paper-reveal-delay-1 p-7">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#5e574d]">
            02 — CONTRAST FOCAL CARD
          </p>
          <p className="mt-5 font-serif text-5xl leading-none text-[#161412]">
            100<span className="ml-1 font-mono text-xs uppercase tracking-[0.14em]">% free</span>
          </p>
          <p className="mt-3 font-serif text-lg italic text-[#161412]">
            CBSE Class 9–12 · All Streams
          </p>
          <div className="mt-6 border-t border-[#c9bfa9] pt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-[#5e574d]">
            NEXT STEP: SCHEMA, RLS &amp; SYLLABUS SEED
          </div>
        </HairlineCard>
      </section>

      <footer className="border-t border-[#2d2a25] pt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#827b70]">
        temper. · modular scaffold · single domain architecture
      </footer>
    </main>
  );
}
