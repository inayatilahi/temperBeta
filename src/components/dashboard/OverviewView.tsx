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
import { WidgetsGrid } from "@/components/widgets/WidgetsGrid";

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
    if (stats.total === 0) return "Choose subjects in Settings.";
    if (stats.revised === stats.total) return "All chapters revised.";
    if (midFlight > 0) {
      return `${midFlight} chapters mid-flight. Finish these before starting new ones.`;
    }
    return "Start with any chapter in Syllabus.";
  }, [stats]);

  const remaining = Math.max(0, stats.total - stats.revised);
  const dailyPace =
    daysLeft !== null && daysLeft > 0
      ? (remaining / daysLeft).toFixed(1)
      : null;

  const firstName = (profile.full_name || "Student").split(" ")[0];

  return (
    <div className="space-y-8">
      {/* Hero Header + Dark Paper Next Sitting Stamp */}
      <div className="flex flex-wrap items-start justify-between gap-6">
        <div className="max-w-2xl">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#827b70]">
            {formatEditorialToday()}
          </p>
          <h1 className="mt-2 font-serif text-4xl leading-tight text-[#f0eae0] sm:text-5xl">
            {getTimeGreeting()}, <span className="italic">{firstName}.</span>
          </h1>
          <p className="mt-2 text-sm text-[#beb6a8]">
            {primarySitting && daysLeft !== null && daysLeft >= 0
              ? `${daysLeft} days to ${primarySitting.title} · `
              : ""}
            {stats.percentTempered}% revised ({stats.revised}/{stats.total} chapters).
          </p>
        </div>

        {primarySitting && daysLeft !== null ? (
          <div className="glass-pane rotate-1 rounded-2xl border px-5 py-3.5 text-[#f0eae0] transition-transform duration-200 hover:rotate-0">
            <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#c96a4b]">
              NEXT SITTING
            </p>
            <p className="mt-1 font-serif text-3xl leading-none">
              {Math.max(daysLeft, 0)}{" "}
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#8a8276]">
                DAYS
              </span>
            </p>
            <p className="mt-1 font-serif text-xs italic text-[#c2b9aa]">
              {primarySitting.title}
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
              <span className="glass-inset rounded-full border px-2.5 py-0.5 font-mono text-[10px] text-[#c2b9aa]">
                {stats.revised} / {stats.total}
              </span>
            </div>

            <div className="mt-5 flex items-baseline gap-2.5">
              <span className="font-serif text-5xl leading-none text-[#f0eae0] sm:text-6xl">
                {stats.percentTempered}%
              </span>
              <span className="font-serif text-lg italic text-[#c2b9aa]">
                tempered
              </span>
            </div>

            <div className="hatched-track mt-5 h-3.5 w-full overflow-hidden rounded-full border border-white/10">
              <div
                className="h-full rounded-full bg-[#c96a4b] transition-[width] duration-300"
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
                NOTE
              </span>
              <span className="font-serif italic text-[#f0eae0]">
                {paceMessage}
              </span>
            </p>
          </div>

          <div className="glass-inset mt-5 rounded-xl border p-4">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div>
                <p className="font-serif text-2xl leading-none text-[#7d9b76]">
                  {stats.revised}
                </p>
                <p className="mt-1.5 whitespace-nowrap font-mono text-[9px] uppercase tracking-[0.1em] text-[#827b70]">
                  REVISED
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl leading-none text-[#6e8ca0]">
                  {stats.notRevised}
                </p>
                <p className="mt-1.5 whitespace-nowrap font-mono text-[9px] uppercase tracking-[0.1em] text-[#827b70]">
                  UNREVISED
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl leading-none text-[#c89b54]">
                  {stats.inProgress}
                </p>
                <p className="mt-1.5 whitespace-nowrap font-mono text-[9px] uppercase tracking-[0.1em] text-[#827b70]">
                  ACTIVE
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl leading-none text-[#beb6a8]">
                  {stats.notStarted}
                </p>
                <p className="mt-1.5 whitespace-nowrap font-mono text-[9px] uppercase tracking-[0.1em] text-[#827b70]">
                  TO START
                </p>
              </div>
            </div>
          </div>
        </HairlineCard>

        {/* Card 02: Inverted Linen Exam Countdown */}
        <HairlineCard variant="contrast" className="flex flex-col justify-between p-6">
          <div>
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#5e574d]">
                02 — EXAM COUNTDOWN
              </span>
              <button
                type="button"
                onClick={() => setAddingExam((v) => !v)}
                className="inline-flex items-center gap-1 rounded-full border border-[#5e574d]/30 bg-white/40 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-[#161412] transition-colors hover:bg-white/60"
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

                {dailyPace ? (
                  <p className="mt-5 border-l-2 border-[#c96a4b] pl-3 font-serif text-xs italic leading-relaxed text-[#433e36]">
                    {remaining} chapters left · {dailyPace} chapters/day keeps
                    you on schedule.
                  </p>
                ) : null}
              </>
            ) : (
              <p className="mt-6 font-serif text-lg italic text-[#5e574d]">
                No exam dates added.
              </p>
            )}

            {addingExam ? (
              <form
                onSubmit={handleCreateSitting}
                className="mt-4 space-y-2 rounded-xl border border-[#5e574d]/25 bg-white/45 p-3"
              >
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Exam title"
                  className="w-full rounded-lg border border-[#5e574d]/30 bg-white/75 px-2.5 py-1.5 text-xs text-[#161412] focus:outline-none"
                />
                <input
                  type="date"
                  required
                  value={newDate}
                  onChange={(e) => setNewDate(e.target.value)}
                  className="w-full rounded-lg border border-[#5e574d]/30 bg-white/75 px-2.5 py-1.5 text-xs text-[#161412] focus:outline-none"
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
                    className="rounded-full bg-[#161412] px-3 py-1 font-mono text-[10px] uppercase text-[#e8e0d0]"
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
                {subjectSummaries.length}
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
                  <div className="hatched-track mt-1.5 h-1.5 w-full overflow-hidden rounded-full">
                    <div
                      className="h-full rounded-full transition-[width] duration-300"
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

          <div className="mt-5 space-y-3 border-t border-white/10 pt-4">
            {stillOpenSubject ? (
              <div className="glass-inset rounded-xl border p-3">
                <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#827b70]">
                  STILL OPEN
                </p>
                <p className="mt-1 font-serif text-sm italic text-[#f0eae0]">
                  {stillOpenSubject.name} ·{" "}
                  {stillOpenSubject.total - stillOpenSubject.revised} left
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
              <span>FULL LEDGER</span>
              <span>→</span>
            </Link>
          </div>
        </HairlineCard>
      </div>

      {/* Section 04: Workspace Widgets */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#2d2a25] pb-3">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#827b70]">
            04 — WORKSPACE
          </p>

          <button
            type="button"
            onClick={() => setShowWidgetPicker((v) => !v)}
            className="glass-btn-ghost inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#c2b9aa] hover:text-[#f0eae0]"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            Widgets ({profile.enabled_widgets.length}/6)
          </button>
        </div>

        {showWidgetPicker ? (
          <HairlineCard variant="inset" className="p-4">
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {WIDGET_REGISTRY.map((w) => {
                const enabled = profile.enabled_widgets.includes(w.id);
                return (
                  <button
                    key={w.id}
                    type="button"
                    onClick={() => toggleWidget(w.id)}
                    className={`flex items-center justify-between rounded-xl border px-3 py-2 text-left text-xs transition-colors ${
                      enabled
                        ? "border-[#c96a4b]/70 bg-[#c96a4b]/12 text-[#f0eae0]"
                        : "glass-inset text-[#8a8276]"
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

        <WidgetsGrid
          enabledWidgets={profile.enabled_widgets}
          basePath={basePath}
        />
      </section>
    </div>
  );
}
