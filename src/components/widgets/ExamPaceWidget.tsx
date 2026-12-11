"use client";

import { useMemo } from "react";
import { HairlineCard } from "@/components/ui/HairlineCard";
import { useWorkspace } from "@/components/layout/WorkspaceContext";
import { computeProgressStats, daysUntilDate } from "@/lib/syllabus-stats";

/** Honest objective chapters-per-day pace math toward primary exam sitting. */
export function ExamPaceWidget() {
  const { chapters, statusMap, sittings } = useWorkspace();

  const stats = useMemo(
    () => computeProgressStats(chapters, statusMap),
    [chapters, statusMap]
  );

  const primary = sittings.find((s) => s.is_primary) ?? sittings[0] ?? null;
  const remainingChapters = Math.max(0, stats.total - stats.revised);
  const daysLeft = primary ? daysUntilDate(primary.exam_date) : null;

  const chaptersPerDay =
    daysLeft !== null && daysLeft > 0
      ? (remainingChapters / daysLeft).toFixed(1)
      : null;

  return (
    <HairlineCard className="flex flex-col justify-between p-5">
      <div>
        <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#c89b54]">
          W-04 · EXAM PACE CALCULATOR
        </p>

        {!primary || daysLeft === null ? (
          <p className="mt-4 text-xs text-[#827b70]">
            Add an exam sitting in Countdown to calculate your daily revision
            pace.
          </p>
        ) : remainingChapters === 0 ? (
          <p className="mt-4 font-serif text-xl italic text-[#7d9b76]">
            0 chapters remaining before {primary.title}. Focus on timed mock
            papers.
          </p>
        ) : daysLeft <= 0 ? (
          <p className="mt-4 text-xs text-[#c96a4b]">
            {primary.title} date has arrived. {remainingChapters} chapters are
            still unrevised.
          </p>
        ) : (
          <>
            <div className="mt-4 flex items-baseline gap-2">
              <span className="font-serif text-4xl leading-none text-[#f0eae0]">
                {chaptersPerDay}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#827b70]">
                CHAPTERS / DAY
              </span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[#beb6a8]">
              {remainingChapters} chapters left across {daysLeft} days before{" "}
              <span className="text-[#f0eae0]">{primary.title}</span>.
            </p>
          </>
        )}
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2 border-t border-[#2d2a25] pt-3 font-mono text-[10px]">
        <div>
          <span className="text-[#827b70]">LEFT: </span>
          <span className="text-[#f0eae0]">{remainingChapters}</span>
        </div>
        <div>
          <span className="text-[#827b70]">DAYS: </span>
          <span className="text-[#f0eae0]">
            {daysLeft !== null ? Math.max(0, daysLeft) : "—"}
          </span>
        </div>
      </div>
    </HairlineCard>
  );
}
