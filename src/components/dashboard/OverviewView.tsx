"use client";

import { useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import { Plus, SlidersHorizontal, Trash2 } from "lucide-react";
import { HairlineCard } from "@/components/ui/HairlineCard";
import { useWorkspace } from "@/components/layout/WorkspaceContext";
import {
  computeProgressStats,
  computeSubjectSummaries,
  daysUntilDate,
  formatEditorialToday,
  formatShortDate,
  getTimeGreeting,
} from "@/lib/syllabus-stats";
import { WIDGET_REGISTRY } from "@/components/widgets/widget-registry";

interface OverviewViewProps {
  basePath?: "/app" | "/demo";
}

export function OverviewView({ basePath = "/app" }: OverviewViewProps) {
  const {
    profile,
    chapters,
    statusMap,
    sittings,
    accentByCode,
    addExamSitting,
    setPrimarySitting,
    deleteExamSitting,
    toggleWidget,
  } = useWorkspace();

  const [addingExam, setAddingExam] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newDate, setNewDate] = useState("");
  const [showWidgetPicker, setShowWidgetPicker] = useState(false);

  const stats = useMemo(
    () => computeProgressStats(chapters, statusMap),
    [chapters, statusMap]
  );

  const subjectSummaries = useMemo(
    () => computeSubjectSummaries(chapters, statusMap, accentByCode),
    [accentByCode, chapters, statusMap]
  );

  const primarySitting = useMemo(() => {
    return sittings.find((s) => s.is_primary) ?? sittings[0] ?? null;
  }, [sittings]);

  const daysLeft = primarySitting
    ? daysUntilDate(primarySitting.exam_date)
    : null;

  const stillOpenSubject = useMemo(() => {
    if (subjectSummaries.length === 0) return null;
    return [...subjectSummaries].sort(
      (a, b) => b.total - b.revised - (a.total - a.revised)
    )[0];
  }, [subjectSummaries]);

  const mostSettledSubject = useMemo(() => {
    if (subjectSummaries.length === 0) return null;
    return [...subjectSummaries].sort(
      (a, b) => b.percentTempered - a.percentTempered
    )[0];
  }, [subjectSummaries]);

  async function handleCreateSitting(e: FormEvent) {
    e.preventDefault();
    if (!newTitle.trim() || !newDate) return;
    await addExamSitting(newTitle.trim(), newDate);
    setNewTitle("");
    setNewDate("");
    setAddingExam(false);
  }

  const paceMessage = useMemo(() => {
    const midFlight = stats.inProgress + stats.notRevised;
    if (stats.total === 0) return "Select subjects in Settings to begin tracking.";
    if (stats.revised === stats.total) {
      return "Every chapter is marked revised. Use Exam Centre for timed practice.";
    }
    if (midFlight > 0) {
      return `${midFlight} chapters are underway or awaiting revision. Close a few before opening new ones.`;
    }
    return "Begin with any foundational chapter in your Syllabus Ledger.";
  }, [stats]);

  const firstName = (profile.full_name || "Student").split(" ")[0];
  const activeWidgetDefs = WIDGET_REGISTRY.filter((w) =>
    profile.enabled_widgets.includes(w.id)
  );

  return (
    <div className="space-y-8">
      {/* Hero Header + Tilted Next Sitting Stamp Card */}
      <div className="flex flex-wrap items-start justify-between gap-6">
        <div className="max-w-2xl">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#827b70]">
            {formatEditorialToday()} · SESSION {profile.term_label}
          </p>
          <h1 className="mt-2 font-serif text-4xl leading-tight text-[#f0eae0] sm:text-5xl">
            {getTimeGreeting()}, <span className="italic">{firstName}.</span>
          </h1>
          <p className="mt-2.5 text-sm text-[#beb6a8]">
            {primarySitting && daysLeft !== null
              ? daysLeft >= 0
                ? `${daysLeft} days to ${primarySitting.title}, and `
                : `${primarySitting.title} date passed — `
              : ""}
            {stats.percentTempered}% of your syllabus revised. One honest chapter
            at a time.
          </p>
        </div>

        {primarySitting && daysLeft !== null ? (
          <div className="rotate-1 border border-[#c9bfa9] bg-[#e8e0d0] px-5 py-3.5 text-[#161412] transition-transform duration-200 hover:rotate-0">
            <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#5e574d]">
              NEXT SITTING
            </p>
            <p className="mt-1 font-serif text-3xl leading-none">
              {Math.max(daysLeft, 0)}{" "}
              <span className="font-mono text-[10px] uppercase tracking-[0.12em]">
                DAYS
              </span>
            </p>
            <p className="mt-1 font-serif text-sm italic">
              {primarySitting.title}
            </p>
            <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-[#5e574d]">
              {formatShortDate(primarySitting.exam_date)}
            </p>
          </div>
        ) : null}
      </div>

      {/* 3-Column Bento Grid */}
      <div className="grid gap-5 lg:grid-cols-[1.35fr_0.95fr_1fr]">
        {/* Card 01: Syllabus Progress */}
        <HairlineCard className="flex flex-col justify-between p-6">
          <div>
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#827b70]">
                01 — SYLLABUS PROGRESS
              </span>
              <span className="border border-[#2d2a25] bg-[#211f1b] px-2.5 py-0.5 font-mono text-[10px] text-[#beb6a8]">
                ✓ {stats.revised} / {stats.total} revised
              </span>
            </div>

            <div className="mt-5 flex items-baseline gap-2.5">
              <span className="font-serif text-5xl leading-none text-[#f0eae0] sm:text-6xl">
                {stats.percentTempered}%
              </span>
              <span className="font-serif text-lg italic text-[#beb6a8]">
                tempered
              </span>
            </div>

            <div className="hatched-track mt-5 h-3.5 w-full overflow-hidden border border-[#2d2a25]">
              <div
                className="h-full bg-[#c96a4b] transition-[width] duration-300"
                style={{ width: `${stats.percentTempered}%` }}
              />
            </div>
            <div className="mt-2 flex justify-between font-mono text-[9px] uppercase tracking-[0.14em] text-[#827b70]">
              <span>0%</span>
              <span>25%</span>
              <span>50%</span>
              <span>75%</span>
              <span>100%</span>
            </div>

            <p className="mt-5 border-t border-[#2d2a25] pt-4 text-xs leading-relaxed text-[#beb6a8]">
              <span className="mr-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#827b70]">
                PACE NOTE
              </span>
              <span className="font-serif italic text-[#f0eae0]">
                {paceMessage}
              </span>
            </p>
          </div>

          <div className="mt-5 border border-[#2d2a25] bg-[#211f1b] p-4">
            <div className="mb-3 flex items-center justify-between">
              <span className="font-mono text-[9px] uppercase tracking-[0.15em] text-[#827b70]">
                TERM AT A GLANCE
              </span>
              <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#827b70]">
                OBJECTIVE COUNTS
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div>
                <p className="font-serif text-2xl leading-none text-[#7d9b76]">
                  {stats.revised}
                </p>
                <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.12em] text-[#827b70]">
                  REVISED
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl leading-none text-[#6e8ca0]">
                  {stats.notRevised}
                </p>
                <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.12em] text-[#827b70]">
                  NOT REVISED
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl leading-none text-[#c89b54]">
                  {stats.inProgress}
                </p>
                <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.12em] text-[#827b70]">
                  IN PROGRESS
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl leading-none text-[#beb6a8]">
                  {stats.notStarted}
                </p>
                <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.12em] text-[#827b70]">
                  NOT STARTED
                </p>
              </div>
            </div>
          </div>
        </HairlineCard>

        {/* Card 02: Contrast Exam Countdown */}
        <HairlineCard variant="contrast" className="flex flex-col justify-between p-6">
          <div>
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#5e574d]">
                02 — EXAM COUNTDOWN
              </span>
              <button
                type="button"
                onClick={() => setAddingExam((v) => !v)}
                className="inline-flex items-center gap-1 border border-[#c9bfa9] px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-[#161412] hover:bg-[#ded5c2]"
              >
                <Plus className="h-3 w-3" />
                Add
              </button>
            </div>

            {primarySitting && daysLeft !== null ? (
              <>
                <div className="mt-5 flex items-baseline gap-2">
                  <span className="font-serif text-5xl leading-none text-[#161412]">
                    {Math.max(daysLeft, 0)}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#5e574d]">
                    DAYS
                  </span>
                </div>
                <h2 className="mt-2 font-serif text-2xl italic text-[#161412]">
                  {primarySitting.title}
                </h2>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#5e574d]">
                  {formatShortDate(primarySitting.exam_date)}
                </p>
              </>
            ) : (
              <p className="mt-6 font-serif text-lg italic text-[#5e574d]">
                No exam sitting added yet. Add your next test or board date below.
              </p>
            )}

            {addingExam ? (
              <form
                onSubmit={handleCreateSitting}
                className="mt-4 space-y-2.5 border border-[#c9bfa9] bg-[#f4efe4] p-3"
              >
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Exam title (e.g., Pre-Board I)"
                  className="w-full border border-[#c9bfa9] bg-[#fffcf5] px-2.5 py-1.5 text-xs text-[#161412] focus:outline-none"
                />
                <input
                  type="date"
                  required
                  value={newDate}
                  onChange={(e) => setNewDate(e.target.value)}
                  className="w-full border border-[#c9bfa9] bg-[#fffcf5] px-2.5 py-1.5 text-xs text-[#161412] focus:outline-none"
                />
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setAddingExam(false)}
                    className="px-2.5 py-1 font-mono text-[10px] uppercase text-[#5e574d]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-[#161412] px-3 py-1 font-mono text-[10px] uppercase text-[#e8e0d0]"
                  >
                    Save
                  </button>
                </div>
              </form>
            ) : null}
          </div>

          <div className="mt-5 border-t border-[#c9bfa9] pt-4">
            <p className="mb-2 font-mono text-[9px] uppercase tracking-[0.14em] text-[#5e574d]">
              MILESTONES
            </p>
            <div className="space-y-1.5">
              {sittings.map((sit) => (
                <div
                  key={sit.id}
                  className="flex items-center justify-between gap-2 text-xs"
                >
                  <button
                    type="button"
                    onClick={() => setPrimarySitting(sit.id)}
                    className={`flex items-center gap-2 text-left ${
                      sit.is_primary
                        ? "font-semibold text-[#161412]"
                        : "text-[#5e574d] hover:text-[#161412]"
                    }`}
                  >
                    <span
                      className={`h-2 w-2 border border-[#161412] ${
                        sit.is_primary ? "bg-[#c96a4b]" : "bg-transparent"
                      }`}
                    />
                    <span>{sit.title}</span>
                  </button>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10px] text-[#5e574d]">
                      {sit.exam_date}
                    </span>
                    <button
                      type="button"
                      onClick={() => deleteExamSitting(sit.id)}
                      aria-label={`Delete ${sit.title}`}
                      className="text-[#5e574d] hover:text-[#161412]"
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </HairlineCard>

        {/* Card 03: Subjects */}
        <HairlineCard className="flex flex-col justify-between p-6">
          <div>
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#827b70]">
                03 — SUBJECTS
              </span>
              <span className="font-mono text-[10px] text-[#827b70]">
                {subjectSummaries.length} TOTAL
              </span>
            </div>

            <div className="mt-5 space-y-3.5">
              {subjectSummaries.map((subj) => (
                <div key={subj.code}>
                  <div className="flex items-center justify-between text-xs">
                    <span className="truncate pr-2 text-[#f0eae0]">
                      {subj.name}
                    </span>
                    <span className="shrink-0 font-mono text-[10px] text-[#827b70]">
                      {subj.revised}/{subj.total}
                    </span>
                  </div>
                  <div className="hatched-track mt-1.5 h-1.5 w-full overflow-hidden">
                    <div
                      className="h-full transition-[width] duration-300"
                      style={{
                        width: `${subj.percentTempered}%`,
                        backgroundColor: subj.accentColor,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-5 space-y-3 border-t border-[#2d2a25] pt-4">
            {stillOpenSubject ? (
              <div className="border border-[#2d2a25] bg-[#211f1b] p-3">
                <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#827b70]">
                  STILL OPEN
                </p>
                <p className="mt-1 font-serif text-sm italic text-[#f0eae0]">
                  {stillOpenSubject.name} has{" "}
                  {stillOpenSubject.total - stillOpenSubject.revised} unrevised
                  chapters.
                </p>
              </div>
            ) : null}

            <div className="flex items-center justify-between text-xs">
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#827b70]">
                MOST SETTLED
              </span>
              <span className="font-serif italic text-[#f0eae0]">
                {mostSettledSubject
                  ? `${mostSettledSubject.name} ${mostSettledSubject.percentTempered}%`
                  : "—"}
              </span>
            </div>

            <Link
              href={`${basePath}/syllabus`}
              className="flex items-center justify-between border-t border-[#2d2a25] pt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-[#f0eae0] hover:text-[#c96a4b]"
            >
              <span>OPEN THE FULL LEDGER</span>
              <span>→</span>
            </Link>
          </div>
        </HairlineCard>
      </div>

      {/* Section 04: Customizable Study Widgets (Populated live in Step 6) */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#2d2a25] pb-3">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#827b70]">
              04 — STUDY WIDGETS &amp; NOTION LIST
            </p>
            <h2 className="mt-1 font-serif text-2xl text-[#f0eae0]">
              Daily workspace utilities
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setShowWidgetPicker((v) => !v)}
            className="inline-flex items-center gap-2 border border-[#2d2a25] bg-[#1a1815] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#beb6a8] hover:border-[#433e36] hover:text-[#f0eae0]"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            Customize ({activeWidgetDefs.length}/6)
          </button>
        </div>

        {showWidgetPicker ? (
          <HairlineCard variant="inset" className="p-4">
            <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.14em] text-[#827b70]">
              TOGGLE VISIBLE WIDGETS
            </p>
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {WIDGET_REGISTRY.map((w) => {
                const enabled = profile.enabled_widgets.includes(w.id);
                return (
                  <button
                    key={w.id}
                    type="button"
                    onClick={() => toggleWidget(w.id)}
                    className={`flex items-center justify-between border px-3 py-2 text-left text-xs transition-colors ${
                      enabled
                        ? "border-[#c96a4b] bg-[#1a1815] text-[#f0eae0]"
                        : "border-[#2d2a25] bg-[#131210] text-[#827b70]"
                    }`}
                  >
                    <span>{w.title}</span>
                    <span className="font-mono text-[10px] uppercase">
                      {enabled ? "ON" : "OFF"}
                    </span>
                  </button>
                );
              })}
            </div>
          </HairlineCard>
        ) : null}

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {activeWidgetDefs.map((w) => (
            <HairlineCard key={w.id} variant="inset" className="p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#c89b54]">
                {w.code} · {w.title}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#beb6a8]">
                {w.description}
              </p>
            </HairlineCard>
          ))}
        </div>
      </section>
    </div>
  );
}
