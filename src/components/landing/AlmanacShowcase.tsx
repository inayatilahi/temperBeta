import Link from "next/link";
import { HairlineCard } from "@/components/ui/HairlineCard";
import { StatusPill } from "@/components/ui/StatusPill";

const SAMPLE_SUBJECTS = [
  { name: "Accountancy", code: "055", done: "6 / 11", pct: 55, color: "#c96a4b" },
  { name: "Economics", code: "030", done: "5 / 8", pct: 63, color: "#7d9b76" },
  { name: "Business Studies", code: "054", done: "5 / 12", pct: 42, color: "#c89b54" },
  { name: "Mathematics", code: "041", done: "7 / 12", pct: 58, color: "#6e8ca0" },
];

export function AlmanacShowcase() {
  return (
    <section id="preview" className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#827b70]">
            PRODUCT PREVIEW · DARK STUDY ALMANAC
          </p>
          <h2 className="mt-1 font-serif text-2xl text-[#f0eae0] sm:text-3xl">
            Built to feel like calm archival paper at night.
          </h2>
        </div>
        <Link
          href="/demo"
          className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#c96a4b] hover:underline"
        >
          Click inside live sandbox →
        </Link>
      </div>

      {/* Authentic 3-column bento preview */}
      <HairlineCard className="paper-reveal paper-reveal-delay-1 p-5 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#2d2a25] pb-4">
          <div className="flex items-center gap-3">
            <span className="flex h-6 w-6 items-center justify-center bg-[#e8e0d0] font-serif text-sm font-semibold text-[#161412]">
              t
            </span>
            <span className="font-serif text-lg text-[#f0eae0]">temper.</span>
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.15em] text-[#827b70] sm:inline">
              OVERVIEW · SYLLABUS · EXAMS · LIBRARY · ASK TEMPER
            </span>
          </div>
          <span className="border border-[#2d2a25] bg-[#211f1b] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#beb6a8]">
            CLASS 12 · COMMERCE
          </span>
        </div>

        <div className="mt-6 flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#827b70]">
              ILLUSTRATIVE WORKSPACE PREVIEW · TERM 2026–27
            </p>
            <h3 className="mt-2 font-serif text-3xl text-[#f0eae0] sm:text-4xl">
              Good evening, <span className="italic">Student.</span>
            </h3>
            <p className="mt-2 text-sm text-[#beb6a8]">
              18 days to Mid-Term, and 53% of the syllabus revised. One honest
              chapter at a time.
            </p>
          </div>
          <div className="hidden rotate-1 border border-[#c9bfa9] bg-[#e8e0d0] px-4 py-3 text-[#161412] transition-transform duration-200 hover:rotate-0 sm:block">
            <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#5e574d]">
              NEXT SITTING
            </p>
            <p className="mt-1 font-serif text-3xl leading-none">
              18 <span className="font-mono text-[10px] uppercase">DAYS</span>
            </p>
            <p className="mt-1 font-serif text-xs italic">Mid-Term Exam</p>
          </div>
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-[1.35fr_0.95fr_1fr]">
          {/* Card 01: Progress */}
          <HairlineCard variant="dark" className="flex flex-col justify-between p-5">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#827b70]">
                  01 — SYLLABUS PROGRESS
                </span>
                <span className="border border-[#2d2a25] bg-[#211f1b] px-2 py-0.5 font-mono text-[10px] text-[#beb6a8]">
                  23 / 43 revised
                </span>
              </div>
              <div className="mt-4 flex items-baseline gap-2">
                <span className="font-serif text-5xl leading-none text-[#f0eae0]">
                  53%
                </span>
                <span className="font-serif text-lg italic text-[#beb6a8]">
                  tempered
                </span>
              </div>
              <div className="hatched-track mt-4 h-3 w-full overflow-hidden border border-[#2d2a25]">
                <div
                  className="h-full bg-[#c96a4b]"
                  style={{ width: "53%" }}
                />
              </div>
              <div className="mt-3 flex justify-between font-mono text-[9px] uppercase tracking-[0.14em] text-[#827b70]">
                <span>0%</span>
                <span>50%</span>
                <span>100%</span>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-4 gap-2 border border-[#2d2a25] bg-[#211f1b] p-3">
              <div>
                <p className="font-serif text-lg text-[#7d9b76]">23</p>
                <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#827b70]">
                  REVISED
                </p>
              </div>
              <div>
                <p className="font-serif text-lg text-[#6e8ca0]">7</p>
                <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#827b70]">
                  NOT REV
                </p>
              </div>
              <div>
                <p className="font-serif text-lg text-[#c89b54]">6</p>
                <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#827b70]">
                  IN PROG
                </p>
              </div>
              <div>
                <p className="font-serif text-lg text-[#beb6a8]">7</p>
                <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#827b70]">
                  TO START
                </p>
              </div>
            </div>
          </HairlineCard>

          {/* Card 02: Inverted Parchment Contrast Card */}
          <HairlineCard variant="contrast" className="flex flex-col justify-between p-5">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#5e574d]">
                02 — EXAM COUNTDOWN
              </span>
              <div className="mt-4 flex items-baseline gap-2">
                <span className="font-serif text-5xl leading-none text-[#161412]">
                  18
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#5e574d]">
                  DAYS
                </span>
              </div>
              <p className="mt-2 font-serif text-xl italic text-[#161412]">
                Mid-Term Examination
              </p>
              <p className="mt-3 border-l-2 border-[#c96a4b] pl-3 font-serif text-xs italic leading-relaxed text-[#433e36]">
                18 days remaining · ~1.1 chapters/day keeps you ahead cleanly.
              </p>
            </div>

            <div className="mt-5 space-y-2 border-t border-[#c9bfa9] pt-3 font-mono text-[10px]">
              <div className="flex justify-between text-[#161412]">
                <span>■ Mid-Term</span>
                <span>09:00 AM</span>
              </div>
              <div className="flex justify-between text-[#5e574d]">
                <span>□ Pre-Board I</span>
                <span>NEXT SITTING</span>
              </div>
              <div className="flex justify-between text-[#5e574d]">
                <span>□ Board Exam</span>
                <span>ANNUAL</span>
              </div>
            </div>
          </HairlineCard>

          {/* Card 03: Subjects */}
          <HairlineCard variant="dark" className="flex flex-col justify-between p-5">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#827b70]">
                03 — SUBJECTS
              </span>
              <div className="mt-4 space-y-3.5">
                {SAMPLE_SUBJECTS.map((subj) => (
                  <div key={subj.code}>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#f0eae0]">{subj.name}</span>
                      <span className="font-mono text-[10px] text-[#827b70]">
                        {subj.done}
                      </span>
                    </div>
                    <div className="hatched-track mt-1.5 h-1.5 w-full overflow-hidden">
                      <div
                        className="h-full"
                        style={{
                          width: `${subj.pct}%`,
                          backgroundColor: subj.color,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-[#2d2a25] pt-3">
              <StatusPill status="not_revised" />
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#827b70]">
                4-STATE CYCLE
              </span>
            </div>
          </HairlineCard>
        </div>
      </HairlineCard>
    </section>
  );
}
