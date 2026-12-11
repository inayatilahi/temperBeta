"use client";

import { useMemo } from "react";
import { HairlineCard } from "@/components/ui/HairlineCard";
import { useWorkspace } from "@/components/layout/WorkspaceContext";
import { computeProgressStats, daysUntilDate } from "@/lib/syllabus-stats";

/** Objective chapters-per-day pace toward primary exam sitting. */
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
        <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#827b70]">
          PACE
        </p>

        {!primary || daysLeft === null ? (
          <p className="mt-4 text-xs text-[#827b70]">No exam date set.</p>
        ) : remainingChapters === 0 ? (
          <p className="mt-4 font-serif text-xl italic text-[#7d9b76]">
            0 chapters left.
          </p>
        ) : daysLeft <= 0 ? (
          <p className="mt-4 text-xs text-[#c96a4b]">
            {remainingChapters} chapters unrevised.
          </p>
        ) : (
          <div className="mt-4 flex items-baseline gap-2">
            <span className="font-serif text-5xl leading-none text-[#f0eae0]">
              {chaptersPerDay}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#827b70]">
              CH / DAY
            </span>
          </div>
        )}
      </div>

      {primary && daysLeft !== null && daysLeft > 0 ? (
        <p className="mt-4 border-t border-[#2d2a25] pt-3 font-mono text-[10px] text-[#827b70]">
          {remainingChapters} left · {daysLeft} days to {primary.title}
        </p>
      ) : null}
    </HairlineCard>
  );
}
