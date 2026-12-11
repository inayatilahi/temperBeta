"use client";

import { useMemo, useState, type FormEvent } from "react";
import { Plus, Trash2 } from "lucide-react";
import { HairlineCard } from "@/components/ui/HairlineCard";
import { useWorkspace } from "@/components/layout/WorkspaceContext";
import { getTrackSubjects } from "@/lib/cbse-catalog";

/** Objective test & practice paper marks ledger (replaces subjective confidence). */
export function ScoreLogWidget() {
  const { profile, scores, addScore, deleteScore } = useWorkspace();
  const [adding, setAdding] = useState(false);

  const subjects = useMemo(
    () =>
      getTrackSubjects(profile.class_code, profile.stream).filter(
        (s) =>
          profile.selected_subjects.length === 0 ||
          profile.selected_subjects.includes(s.code)
      ),
    [profile.class_code, profile.selected_subjects, profile.stream]
  );

  const [subjectCode, setSubjectCode] = useState(subjects[0]?.code ?? "041");
  const [assessment, setAssessment] = useState("");
  const [obtained, setObtained] = useState("");
  const [maxMarks, setMaxMarks] = useState("80");
  const [formError, setFormError] = useState<string | null>(null);

  const averagePct = useMemo(() => {
    if (scores.length === 0) return null;
    const totalPct = scores.reduce(
      (sum, s) => sum + (Number(s.marks_obtained) / Number(s.max_marks)) * 100,
      0
    );
    return Math.round(totalPct / scores.length);
  }, [scores]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setFormError(null);

    const got = Number(obtained);
    const max = Number(maxMarks);
    if (!Number.isFinite(got) || !Number.isFinite(max) || max <= 0 || got < 0) {
      setFormError("Enter valid positive marks.");
      return;
    }
    if (got > max) {
      setFormError("Marks obtained cannot exceed max marks.");
      return;
    }

    const subj = subjects.find((s) => s.code === subjectCode);
    await addScore({
      subject_code: subjectCode,
      subject_name: subj?.name ?? subjectCode,
      assessment_name: assessment.trim() || "Practice Test",
      marks_obtained: got,
      max_marks: max,
      taken_on: new Date().toISOString().slice(0, 10),
    });

    setAssessment("");
    setObtained("");
    setAdding(false);
  }

  return (
    <HairlineCard className="flex flex-col justify-between p-5">
      <div>
        <div className="flex items-center justify-between gap-2">
          <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#c89b54]">
            W-05 · OBJECTIVE SCORE LOG
          </p>
          <button
            type="button"
            onClick={() => setAdding((v) => !v)}
            className="inline-flex items-center gap-1 border border-[#2d2a25] bg-[#211f1b] px-2 py-0.5 font-mono text-[9px] uppercase text-[#f0eae0] hover:border-[#433e36]"
          >
            <Plus className="h-3 w-3" /> Log
          </button>
        </div>

        <div className="mt-3 flex items-baseline gap-2">
          <span className="font-serif text-3xl text-[#f0eae0]">
            {averagePct !== null ? `${averagePct}%` : "—"}
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#827b70]">
            AVERAGE ({scores.length} TESTS)
          </span>
        </div>

        {adding ? (
          <form
            onSubmit={handleSubmit}
            className="mt-3 space-y-2 border border-[#2d2a25] bg-[#211f1b] p-3"
          >
            {formError ? (
              <p className="text-[11px] text-[#c96a4b]">{formError}</p>
            ) : null}
            <select
              aria-label="Subject for test score"
              value={subjectCode}
              onChange={(e) => setSubjectCode(e.target.value)}
              className="w-full border border-[#2d2a25] bg-[#131210] px-2 py-1 text-xs text-[#f0eae0]"
            >
              {subjects.map((s) => (
                <option key={s.code} value={s.code}>
                  {s.name}
                </option>
              ))}
            </select>
            <input
              type="text"
              required
              value={assessment}
              onChange={(e) => setAssessment(e.target.value)}
              placeholder="Test name (e.g., DoE Mock 1)"
              className="w-full border border-[#2d2a25] bg-[#131210] px-2 py-1 text-xs text-[#f0eae0]"
            />
            <div className="grid grid-cols-2 gap-2">
              <input
                type="number"
                step="0.5"
                required
                value={obtained}
                onChange={(e) => setObtained(e.target.value)}
                placeholder="Scored"
                className="border border-[#2d2a25] bg-[#131210] px-2 py-1 text-xs text-[#f0eae0]"
              />
              <input
                type="number"
                step="0.5"
                required
                value={maxMarks}
                onChange={(e) => setMaxMarks(e.target.value)}
                placeholder="Max"
                className="border border-[#2d2a25] bg-[#131210] px-2 py-1 text-xs text-[#f0eae0]"
              />
            </div>
            <button
              type="submit"
              className="w-full border border-[#c9bfa9] bg-[#e8e0d0] py-1 font-mono text-[10px] uppercase text-[#161412]"
            >
              Save Score
            </button>
          </form>
        ) : null}

        <div className="mt-3 divide-y divide-[#2d2a25]">
          {scores.slice(0, 3).map((s) => {
            const pct = Math.round(
              (Number(s.marks_obtained) / Number(s.max_marks)) * 100
            );
            return (
              <div
                key={s.id}
                className="flex items-center justify-between gap-2 py-2 text-xs"
              >
                <div className="min-w-0">
                  <p className="truncate text-[#f0eae0]">{s.assessment_name}</p>
                  <p className="font-mono text-[9px] uppercase text-[#827b70]">
                    {s.subject_name} · {s.marks_obtained}/{s.max_marks}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs text-[#7d9b76]">
                    {pct}%
                  </span>
                  <button
                    type="button"
                    onClick={() => void deleteScore(s.id)}
                    aria-label={`Delete ${s.assessment_name}`}
                    className="text-[#827b70] hover:text-[#c96a4b]"
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </HairlineCard>
  );
}
