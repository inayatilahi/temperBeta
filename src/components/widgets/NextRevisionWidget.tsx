"use client";

import { useMemo } from "react";
import Link from "next/link";
import { HairlineCard } from "@/components/ui/HairlineCard";
import { StatusPill } from "@/components/ui/StatusPill";
import { useWorkspace } from "@/components/layout/WorkspaceContext";

interface NextRevisionWidgetProps {
  basePath?: "/app" | "/demo";
}

/** Surfaces 3 syllabus chapters awaiting revision or completion. */
export function NextRevisionWidget({
  basePath = "/app",
}: NextRevisionWidgetProps) {
  const { chapters, statusMap, cycleChapterStatus } = useWorkspace();

  const suggestions = useMemo(() => {
    const notRevised = chapters.filter(
      (c) => statusMap[c.id] === "not_revised"
    );
    const inProgress = chapters.filter(
      (c) => statusMap[c.id] === "in_progress"
    );
    const notStarted = chapters.filter(
      (c) => (statusMap[c.id] ?? "not_started") === "not_started"
    );
    return [...notRevised, ...inProgress, ...notStarted].slice(0, 3);
  }, [chapters, statusMap]);

  return (
    <HairlineCard className="flex flex-col justify-between p-5 md:col-span-2">
      <div>
        <div className="flex items-center justify-between gap-2 border-b border-[#2d2a25] pb-3">
          <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#827b70]">
            UP NEXT
          </p>
          <Link
            href={`${basePath}/syllabus`}
            className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#827b70] hover:text-[#f0eae0]"
          >
            Ledger →
          </Link>
        </div>

        {suggestions.length === 0 ? (
          <p className="mt-5 font-serif text-lg italic text-[#7d9b76]">
            All chapters revised.
          </p>
        ) : (
          <div className="mt-2 divide-y divide-[#2d2a25]">
            {suggestions.map((ch) => {
              const status = statusMap[ch.id] ?? "not_started";
              return (
                <div
                  key={ch.id}
                  className="flex items-center justify-between gap-3 py-2.5 last:pb-0"
                >
                  <div className="min-w-0">
                    <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#827b70]">
                      {ch.subject_name} · CH {String(ch.chapter_no).padStart(2, "0")}
                    </p>
                    <p className="mt-0.5 truncate text-xs text-[#f0eae0]">
                      {ch.title}
                    </p>
                  </div>
                  <StatusPill
                    status={status}
                    onClick={() => void cycleChapterStatus(ch.id)}
                  />
                </div>
              );
            })}
          </div>
        )}
      </div>
    </HairlineCard>
  );
}
