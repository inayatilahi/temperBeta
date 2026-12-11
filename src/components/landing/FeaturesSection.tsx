import { HairlineCard } from "@/components/ui/HairlineCard";
import { WIDGET_REGISTRY } from "@/components/widgets/widget-registry";

const CORE_PILLARS = [
  {
    code: "01 / SYLLABUS LEDGER",
    title: "Objective 4-State Tracking",
    body: "Cycle any NCERT chapter through Not Started, In Progress, Not Revised, and Revised. Percentages stay strictly honest—no arbitrary confidence sliders or XP streaks.",
  },
  {
    code: "02 / EXAM CENTRE",
    title: "Delhi DoE & Sample Papers",
    body: "Browse curated question papers filtered automatically to your Class and Stream, paired with a clean 3-hour practice timer. Zero marking-scheme spoilers.",
  },
  {
    code: "03 / PRIVATE PDF VAULT",
    title: "Your Notes Up to 15 MB",
    body: "Upload textbook chapters or coaching notes into private per-user cloud storage. Scanned image-only PDFs under 15 MB are accepted and cached offline in your browser.",
  },
  {
    code: "04 / ASK TEMPER",
    title: "Grounded N-Gram Citations",
    body: "Searches your own PDFs using Okapi BM25 + N-gram phrase ranking. Returns a focused excerpt with exact filename and page number—or honestly says no strong match found.",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
      <div className="max-w-2xl">
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#827b70]">
          FOUR CORE PILLARS
        </p>
        <h2 className="mt-2 font-serif text-3xl text-[#f0eae0] sm:text-4xl">
          Everything you need for board prep. Nothing you don&apos;t.
        </h2>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {CORE_PILLARS.map((item) => (
          <HairlineCard
            key={item.code}
            className="p-6 transition-colors duration-150 hover:border-[#433e36]"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#c96a4b]">
              {item.code}
            </p>
            <h3 className="mt-3 font-serif text-2xl text-[#f0eae0]">
              {item.title}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#beb6a8]">
              {item.body}
            </p>
          </HairlineCard>
        ))}
      </div>

      <div id="widgets" className="mt-14">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#827b70]">
              SIX PLUGGABLE MICRO-WIDGETS
            </p>
            <h3 className="mt-1 font-serif text-2xl text-[#f0eae0] sm:text-3xl">
              Notion-style To-Do &amp; calm daily study utilities.
            </h3>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#827b70]">
            TOGGLE ANY WIDGET ON OR OFF
          </span>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {WIDGET_REGISTRY.map((widget) => (
            <HairlineCard key={widget.id} variant="inset" className="p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#c89b54]">
                {widget.code}
              </p>
              <h4 className="mt-2 font-serif text-xl text-[#f0eae0]">
                {widget.title}
              </h4>
              <p className="mt-2 text-xs leading-relaxed text-[#beb6a8]">
                {widget.description}
              </p>
            </HairlineCard>
          ))}
        </div>
      </div>
    </section>
  );
}
