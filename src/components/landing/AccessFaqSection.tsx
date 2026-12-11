import Link from "next/link";
import { HairlineCard } from "@/components/ui/HairlineCard";

const FAQS = [
  {
    q: "Which classes and streams are included?",
    a: "CBSE Classes 9 and 10 (core subjects), plus Classes 11 and 12 across Science, Commerce, and Humanities/Arts with official CBSE subject codes.",
  },
  {
    q: "What happens if I upload a scanned handwritten PDF?",
    a: "Any PDF up to 15 MB is accepted and opens cleanly in the reader. If it has no embedded text layer, Temper marks it honestly as Scanned PDF (readable, not text-searchable) instead of silently failing.",
  },
  {
    q: "Does Ask Temper invent or guess answers?",
    a: "Never. Ask Temper runs real Okapi BM25 + N-gram retrieval only across your uploaded PDFs, returns a focused matching segment with the exact page number, and tells you honestly when there is no strong match.",
  },
  {
    q: "Are my PDFs and progress private?",
    a: "Yes. Every account is isolated at the database and storage level with Row Level Security. Only you can view or delete your uploaded notes and syllabus progress.",
  },
];

export function AccessFaqSection() {
  return (
    <section id="faq" className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <HairlineCard variant="contrast" className="flex flex-col justify-between p-7">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#5e574d]">
              TRANSPARENT ACCESS · V1.0
            </p>
            <h2 className="mt-3 font-serif text-4xl text-[#161412]">
              Free for students.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#433e36]">
              Temper v1 launches 100% free — no paywalls, no credit card, and no
              hidden feature locks.
            </p>
            <ul className="mt-6 space-y-2 border-t border-[#c9bfa9] pt-5 font-mono text-xs text-[#161412]">
              <li>✓ Full Class 9–12 Syllabus Ledger</li>
              <li>✓ Delhi DoE &amp; Curated Sample Papers</li>
              <li>✓ Private PDF Library (up to 15 MB/file)</li>
              <li>✓ Grounded Ask Temper N-Gram Search</li>
              <li>✓ Notion-List To-Do &amp; All 6 Study Widgets</li>
            </ul>
          </div>

          <Link
            href="/signup"
            className="mt-8 inline-flex items-center justify-center border border-[#161412] bg-[#161412] px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] text-[#e8e0d0] transition-colors hover:bg-[#2b2823]"
          >
            Create Free Student Account →
          </Link>
        </HairlineCard>

        <div className="space-y-3">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#827b70]">
            FREQUENTLY ASKED QUESTIONS
          </p>
          {FAQS.map((item) => (
            <HairlineCard key={item.q} className="p-5">
              <h3 className="font-serif text-xl text-[#f0eae0]">{item.q}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#beb6a8]">
                {item.a}
              </p>
            </HairlineCard>
          ))}
        </div>
      </div>
    </section>
  );
}
