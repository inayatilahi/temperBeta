import Link from "next/link";
import { HairlineCard } from "@/components/ui/HairlineCard";

const FAQS = [
  {
    q: "Which classes are included?",
    a: "CBSE Classes 9–10 plus Classes 11–12 across Science, Commerce, and Humanities.",
  },
  {
    q: "Do scanned PDFs work?",
    a: "Yes, up to 15 MB. They open in the reader and are marked readable-only when they lack a text layer.",
  },
  {
    q: "Is my library private?",
    a: "Yes. Every account's progress, tasks, and PDFs are isolated via Postgres Row Level Security.",
  },
];

export function AccessFaqSection() {
  return (
    <section id="faq" className="mx-auto max-w-5xl px-5 py-10 sm:px-8">
      <div className="grid gap-8 md:grid-cols-[0.85fr_1.15fr] md:items-start">
        <HairlineCard variant="contrast" className="p-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#5e574d]">
            V1 ACCESS
          </p>
          <h2 className="mt-2 font-serif text-3xl text-[#161412]">
            Free for students.
          </h2>
          <p className="mt-2 text-sm text-[#433e36]">
            No subscription or card required.
          </p>
          <Link
            href="/signup"
            className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-[#161412] px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#e8e0d0] shadow-sm transition-colors hover:bg-[#2b2823]"
          >
            Create account →
          </Link>
        </HairlineCard>

        <div className="divide-y divide-white/10 border-t border-b border-white/10">
          {FAQS.map((item) => (
            <div key={item.q} className="py-4">
              <h3 className="font-serif text-lg text-[#f0eae0]">{item.q}</h3>
              <p className="mt-1 text-sm text-[#c2b9aa]">{item.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
