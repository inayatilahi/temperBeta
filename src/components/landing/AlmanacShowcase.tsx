import { HairlineCard } from "@/components/ui/HairlineCard";
import { StatusPill } from "@/components/ui/StatusPill";

const SAMPLE_SUBJECTS = [
  { name: "Accountancy", code: "055", done: "6/11", pct: 55, color: "#c96a4b" },
  { name: "Economics", code: "030", done: "5/8", pct: 63, color: "#7d9b76" },
  { name: "Business Studies", code: "054", done: "5/12", pct: 42, color: "#c89b54" },
  { name: "Mathematics", code: "041", done: "7/12", pct: 58, color: "#6e8ca0" },
];

export function AlmanacShowcase() {
  return (
    <section id="preview" className="mx-auto max-w-5xl px-5 py-6 sm:px-8">
      {/* Outer container uses glass-inset (no blur) so inner cards do single-pass blur without stacking */}
      <div className="glass-inset paper-reveal paper-reveal-delay-1 rounded-3xl border p-5 sm:p-6">
        <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
          <div className="flex items-center gap-2.5">
            <span className="glass-btn-primary flex h-5 w-5 items-center justify-center rounded-md border font-serif text-xs font-semibold">
              t
            </span>
            <span className="font-serif text-base text-[#f0eae0]">temper.</span>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8a8276]">
            CLASS 12 · COMMERCE
          </span>
        </div>

        <div className="mt-5 grid gap-4 lg:grid-cols-[1.3fr_0.9fr_1fr]">
          <HairlineCard variant="dark" className="flex flex-col justify-between p-5">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#8a8276]">
                  01 — PROGRESS
                </span>
                <span className="font-mono text-[10px] text-[#c2b9aa]">
                  23 / 43
                </span>
              </div>
              <div className="mt-4 flex items-baseline gap-2">
                <span className="font-serif text-5xl leading-none text-[#f0eae0]">
                  53%
                </span>
                <span className="font-serif text-base italic text-[#c2b9aa]">
                  revised
                </span>
              </div>
              <div className="hatched-track mt-4 h-2.5 w-full overflow-hidden rounded-full border border-white/10">
                <div
                  className="h-full rounded-full bg-[#c96a4b]"
                  style={{ width: "53%" }}
                />
              </div>
            </div>

            <div className="mt-5 grid grid-cols-4 gap-2 border-t border-white/10 pt-3.5">
              <div>
                <p className="font-serif text-lg text-[#7d9b76]">23</p>
                <p className="font-mono text-[9px] text-[#8a8276]">REVISED</p>
              </div>
              <div>
                <p className="font-serif text-lg text-[#6e8ca0]">7</p>
                <p className="font-mono text-[9px] text-[#8a8276]">UNREV</p>
              </div>
              <div>
                <p className="font-serif text-lg text-[#c89b54]">6</p>
                <p className="font-mono text-[9px] text-[#8a8276]">ACTIVE</p>
              </div>
              <div>
                <p className="font-serif text-lg text-[#c2b9aa]">7</p>
                <p className="font-mono text-[9px] text-[#8a8276]">OPEN</p>
              </div>
            </div>
          </HairlineCard>

          <HairlineCard variant="contrast" className="flex flex-col justify-between p-5">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#5e574d]">
                02 — NEXT EXAM
              </span>
              <div className="mt-4 flex items-baseline gap-1.5">
                <span className="font-serif text-5xl leading-none text-[#161412]">
                  18
                </span>
                <span className="font-mono text-[10px] uppercase text-[#5e574d]">
                  DAYS
                </span>
              </div>
              <p className="mt-1.5 font-serif text-lg italic text-[#161412]">
                Mid-Term Exam
              </p>
            </div>

            <div className="mt-5 space-y-1.5 border-t border-[#5e574d]/25 pt-3 font-mono text-[10px]">
              <div className="flex justify-between text-[#161412]">
                <span>■ Mid-Term</span>
                <span>18d</span>
              </div>
              <div className="flex justify-between text-[#5e574d]">
                <span>□ Pre-Board</span>
                <span>49d</span>
              </div>
            </div>
          </HairlineCard>

          <HairlineCard variant="dark" className="flex flex-col justify-between p-5">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#8a8276]">
                03 — SUBJECTS
              </span>
              <div className="mt-4 space-y-3">
                {SAMPLE_SUBJECTS.map((subj) => (
                  <div key={subj.code}>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#f0eae0]">{subj.name}</span>
                      <span className="font-mono text-[10px] text-[#8a8276]">
                        {subj.done}
                      </span>
                    </div>
                    <div className="hatched-track mt-1 h-1.5 w-full overflow-hidden rounded-full">
                      <div
                        className="h-full rounded-full"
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

            <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
              <StatusPill status="not_revised" />
              <span className="font-mono text-[10px] text-[#8a8276]">
                055 · CH 04
              </span>
            </div>
          </HairlineCard>
        </div>
      </div>
    </section>
  );
}
