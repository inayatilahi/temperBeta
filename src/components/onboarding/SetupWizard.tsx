"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { createBrowserSupabaseClient } from "@/lib/supabase/client";
import { getTrackSubjects } from "@/lib/cbse-catalog";
import { DEFAULT_ENABLED_WIDGETS } from "@/components/widgets/widget-registry";
import type { ClassCode, StreamCode } from "@/lib/types";
import { HairlineCard } from "@/components/ui/HairlineCard";
import { BrandMark } from "@/components/ui/BrandMark";

interface SetupWizardProps {
  userId: string;
  initialName: string;
  supabaseReady: boolean;
}

const CLASS_OPTIONS: { code: ClassCode; label: string; note: string }[] = [
  { code: "9", label: "Class 9", note: "CBSE Secondary" },
  { code: "10", label: "Class 10", note: "CBSE Board" },
  { code: "11", label: "Class 11", note: "Senior Secondary" },
  { code: "12", label: "Class 12", note: "Senior Board" },
];

const STREAM_OPTIONS: { code: StreamCode; label: string }[] = [
  { code: "science", label: "Science (PCM / PCB)" },
  { code: "commerce", label: "Commerce" },
  { code: "humanities", label: "Humanities / Arts" },
];

function defaultExamDate(): string {
  const d = new Date();
  d.setDate(d.getDate() + 30);
  return d.toISOString().slice(0, 10);
}

export function SetupWizard({
  userId,
  initialName,
  supabaseReady,
}: SetupWizardProps) {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [fullName, setFullName] = useState(initialName);
  const [classCode, setClassCode] = useState<ClassCode>("12");
  const [stream, setStream] = useState<StreamCode>("science");
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>(() =>
    getTrackSubjects("12", "science")
      .slice(0, 5)
      .map((s) => s.code)
  );
  const [examTitle, setExamTitle] = useState("Mid-Term Examination");
  const [examDate, setExamDate] = useState(defaultExamDate);
  const [termLabel, setTermLabel] = useState("2026-27");
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const effectiveStream: StreamCode =
    classCode === "9" || classCode === "10" ? "general" : stream;

  const availableSubjects = useMemo(
    () => getTrackSubjects(classCode, effectiveStream),
    [classCode, effectiveStream]
  );

  function handleTrackChange(nextClass: ClassCode, nextStream: StreamCode) {
    setClassCode(nextClass);
    setStream(nextStream);
    const resolvedStream: StreamCode =
      nextClass === "9" || nextClass === "10" ? "general" : nextStream;
    const subjects = getTrackSubjects(nextClass, resolvedStream);
    setSelectedSubjects(subjects.slice(0, 5).map((s) => s.code));
  }

  function toggleSubject(code: string) {
    setSelectedSubjects((prev) =>
      prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code]
    );
  }

  async function handleFinish() {
    setErrorMsg(null);

    if (!supabaseReady) {
      router.push("/demo");
      return;
    }

    if (!fullName.trim()) {
      setErrorMsg("Please enter your name.");
      setStep(1);
      return;
    }
    if (selectedSubjects.length === 0) {
      setErrorMsg("Select at least one subject to build your syllabus.");
      setStep(2);
      return;
    }

    const supabase = createBrowserSupabaseClient();
    if (!supabase) {
      setErrorMsg("Supabase client unavailable.");
      return;
    }

    setSaving(true);
    try {
      const { error: profileErr } = await supabase.from("profiles").upsert(
        {
          id: userId,
          full_name: fullName.trim(),
          class_code: classCode,
          stream: effectiveStream,
          selected_subjects: selectedSubjects,
          term_label: termLabel.trim() || "2026-27",
          enabled_widgets: DEFAULT_ENABLED_WIDGETS,
          setup_done: true,
        },
        { onConflict: "id" }
      );
      if (profileErr) throw profileErr;

      // Avoid duplicate primary sitting if user retries Step 3
      const { data: existingSittings } = await supabase
        .from("exam_sittings")
        .select("id")
        .eq("user_id", userId)
        .limit(1);

      if (!existingSittings || existingSittings.length === 0) {
        const { error: sittingErr } = await supabase
          .from("exam_sittings")
          .insert({
            user_id: userId,
            title: examTitle.trim() || "Next Major Examination",
            exam_date: examDate,
            is_primary: true,
          });
        if (sittingErr) throw sittingErr;
      }

      router.push("/app");
      router.refresh();
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : "Failed to save onboarding setup."
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col justify-between px-5 py-10">
      <header className="flex items-center justify-between border-b border-[#2d2a25] pb-4">
        <BrandMark subtitle="ONBOARDING · ALMANAC SETUP" />
        <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#c89b54]">
          STEP 0{step} OF 03
        </span>
      </header>

      <HairlineCard className="paper-reveal my-8 p-6 sm:p-8">
        <div className="mb-6 grid grid-cols-3 gap-2">
          {[1, 2, 3].map((idx) => (
            <div
              key={idx}
              className={`h-1 transition-colors ${
                idx <= step ? "bg-[#c96a4b]" : "bg-[#2b2823]"
              }`}
            />
          ))}
        </div>

        {errorMsg ? (
          <div
            role="alert"
            className="mb-5 border border-[#c96a4b]/60 bg-[#c96a4b]/10 p-3 text-xs text-[#f0eae0]"
          >
            {errorMsg}
          </div>
        ) : null}

        {step === 1 ? (
          <div className="space-y-6">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#827b70]">
                01 — STUDENT PROFILE &amp; STREAM
              </p>
              <h1 className="mt-2 font-serif text-3xl text-[#f0eae0]">
                Which class are you preparing for?
              </h1>
            </div>

            <div>
              <label
                htmlFor="setup-name"
                className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#827b70]"
              >
                Your First Name
              </label>
              <input
                id="setup-name"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g., Ada"
                className="mt-1.5 w-full border border-[#2d2a25] bg-[#131210] px-3.5 py-2.5 text-sm text-[#f0eae0] focus:border-[#c96a4b] focus:outline-none"
              />
            </div>

            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#827b70]">
                CBSE Class
              </p>
              <div className="mt-2 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {CLASS_OPTIONS.map((opt) => {
                  const active = classCode === opt.code;
                  return (
                    <button
                      key={opt.code}
                      type="button"
                      onClick={() => handleTrackChange(opt.code, stream)}
                      className={`border p-3 text-left transition-colors ${
                        active
                          ? "border-[#c9bfa9] bg-[#e8e0d0] text-[#161412]"
                          : "border-[#2d2a25] bg-[#211f1b] text-[#f0eae0] hover:border-[#433e36]"
                      }`}
                    >
                      <p className="font-serif text-lg">{opt.label}</p>
                      <p
                        className={`mt-0.5 font-mono text-[9px] uppercase tracking-[0.12em] ${
                          active ? "text-[#5e574d]" : "text-[#827b70]"
                        }`}
                      >
                        {opt.note}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {classCode === "11" || classCode === "12" ? (
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#827b70]">
                  Stream
                </p>
                <div className="mt-2 grid gap-2.5 sm:grid-cols-3">
                  {STREAM_OPTIONS.map((opt) => {
                    const active = stream === opt.code;
                    return (
                      <button
                        key={opt.code}
                        type="button"
                        onClick={() => handleTrackChange(classCode, opt.code)}
                        className={`border px-3.5 py-2.5 text-left text-xs transition-colors ${
                          active
                            ? "border-[#c96a4b] bg-[#c96a4b]/18 text-[#f0eae0]"
                            : "border-[#2d2a25] bg-[#211f1b] text-[#beb6a8] hover:border-[#433e36]"
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : null}

            <div className="flex justify-end border-t border-[#2d2a25] pt-5">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="border border-[#c9bfa9] bg-[#e8e0d0] px-5 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-[#161412] hover:bg-[#f0eae0]"
              >
                Next: Subjects →
              </button>
            </div>
          </div>
        ) : null}

        {step === 2 ? (
          <div className="space-y-6">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#827b70]">
                02 — SUBJECTS ({selectedSubjects.length} SELECTED)
              </p>
              <h1 className="mt-2 font-serif text-3xl text-[#f0eae0]">
                Confirm your CBSE subjects.
              </h1>
              <p className="mt-1 text-xs text-[#beb6a8]">
                Chapters and sample papers will load specifically for these
                subjects. You can adjust them anytime in Settings.
              </p>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2">
              {availableSubjects.map((subj) => {
                const selected = selectedSubjects.includes(subj.code);
                return (
                  <button
                    key={subj.code}
                    type="button"
                    onClick={() => toggleSubject(subj.code)}
                    className={`flex items-center justify-between border px-3.5 py-3 text-left transition-colors ${
                      selected
                        ? "border-[#c96a4b] bg-[#211f1b] text-[#f0eae0]"
                        : "border-[#2d2a25] bg-[#131210] text-[#827b70] hover:border-[#433e36]"
                    }`}
                  >
                    <div>
                      <p className="text-sm font-medium">{subj.name}</p>
                      <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#827b70]">
                        CODE {subj.code} · {subj.chapters.length} CHAPTERS
                      </p>
                    </div>
                    <span
                      className="h-2.5 w-2.5 border"
                      style={{
                        backgroundColor: selected
                          ? subj.accentColor
                          : "transparent",
                        borderColor: selected ? subj.accentColor : "#433e36",
                      }}
                    />
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between border-t border-[#2d2a25] pt-5">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="border border-[#2d2a25] bg-[#211f1b] px-4 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-[#beb6a8] hover:border-[#433e36]"
              >
                ← Back
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="border border-[#c9bfa9] bg-[#e8e0d0] px-5 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-[#161412] hover:bg-[#f0eae0]"
              >
                Next: Exam Target →
              </button>
            </div>
          </div>
        ) : null}

        {step === 3 ? (
          <div className="space-y-6">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#827b70]">
                03 — EXAM TARGET &amp; TERM
              </p>
              <h1 className="mt-2 font-serif text-3xl text-[#f0eae0]">
                When is your next major sitting?
              </h1>
              <p className="mt-1 text-xs text-[#beb6a8]">
                Powers your Exam Countdown card and honest pace calculator.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="exam-title"
                  className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#827b70]"
                >
                  Next Exam Sitting
                </label>
                <select
                  id="exam-title"
                  value={examTitle}
                  onChange={(e) => setExamTitle(e.target.value)}
                  className="mt-1.5 w-full border border-[#2d2a25] bg-[#131210] px-3.5 py-2.5 text-sm text-[#f0eae0] focus:border-[#c96a4b] focus:outline-none"
                >
                  <option value="Unit Test / Periodic Test">
                    Unit Test / Periodic Test
                  </option>
                  <option value="Mid-Term Examination">
                    Mid-Term Examination
                  </option>
                  <option value="Pre-Board Examination">
                    Pre-Board Examination
                  </option>
                  <option value="Final / Board Examination">
                    Final / Board Examination
                  </option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="exam-date"
                  className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#827b70]"
                >
                  Target Date
                </label>
                <input
                  id="exam-date"
                  type="date"
                  value={examDate}
                  onChange={(e) => setExamDate(e.target.value)}
                  className="mt-1.5 w-full border border-[#2d2a25] bg-[#131210] px-3.5 py-2.5 text-sm text-[#f0eae0] focus:border-[#c96a4b] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="term-label"
                className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#827b70]"
              >
                Academic Session Label
              </label>
              <input
                id="term-label"
                type="text"
                value={termLabel}
                onChange={(e) => setTermLabel(e.target.value)}
                placeholder="2026-27"
                className="mt-1.5 w-full border border-[#2d2a25] bg-[#131210] px-3.5 py-2.5 text-sm text-[#f0eae0] focus:border-[#c96a4b] focus:outline-none"
              />
            </div>

            <div className="flex items-center justify-between border-t border-[#2d2a25] pt-5">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="border border-[#2d2a25] bg-[#211f1b] px-4 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-[#beb6a8] hover:border-[#433e36]"
              >
                ← Back
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={handleFinish}
                className="border border-[#c96a4b] bg-[#c96a4b] px-6 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-[#131210] transition-colors hover:bg-[#d87959] disabled:opacity-60"
              >
                {saving ? "Building Almanac..." : "Build My Almanac →"}
              </button>
            </div>
          </div>
        ) : null}
      </HairlineCard>

      <footer className="border-t border-[#2d2a25] pt-4 text-center font-mono text-[10px] uppercase tracking-[0.14em] text-[#827b70]">
        temper. · step 3 onboarding · takes under 30 seconds
      </footer>
    </main>
  );
}
