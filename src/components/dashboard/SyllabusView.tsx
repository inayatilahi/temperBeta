"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ChevronDown, ChevronRight, FileText, Search } from "lucide-react";
import { HairlineCard } from "@/components/ui/HairlineCard";
import {
  StatusPill,
  SYLLABUS_STATUS_META,
  SYLLABUS_STATUS_ORDER,
} from "@/components/ui/StatusPill";
import { useWorkspace } from "@/components/layout/WorkspaceContext";
import type { SyllabusChapter, SyllabusStatus } from "@/lib/types";

interface SyllabusViewProps {
  basePath?: "/app" | "/demo";
}

type StatusFilter = "all" | SyllabusStatus;

export function SyllabusView({ basePath = "/app" }: SyllabusViewProps) {
  const {
    chapters,
    statusMap,
    linkedPdfMap,
    pdfs,
    accentByCode,
    cycleChapterStatus,
    setChapterStatus,
    linkChapterPdf,
  } = useWorkspace();

  const [filter, setFilter] = useState<StatusFilter>("all");
  const [query, setQuery] = useState("");
  const [collapsedSubjects, setCollapsedSubjects] = useState<Set<string>>(
    () => new Set()
  );

  const groupedSubjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    const map = new Map<string, SyllabusChapter[]>();

    for (const ch of chapters) {
      const status = statusMap[ch.id] ?? "not_started";
      if (filter !== "all" && status !== filter) continue;
      if (
        q &&
        !ch.title.toLowerCase().includes(q) &&
        !ch.subject_name.toLowerCase().includes(q)
      ) {
        continue;
      }
      const list = map.get(ch.subject_code) ?? [];
      list.push(ch);
      map.set(ch.subject_code, list);
    }

    return Array.from(map.entries()).map(([code, items]) => ({
      code,
      name: items[0]?.subject_name ?? code,
      accent: accentByCode[code] ?? "#c96a4b",
      items,
    }));
  }, [accentByCode, chapters, filter, query, statusMap]);

  const allCodes = useMemo(
    () => groupedSubjects.map((g) => g.code),
    [groupedSubjects]
  );

  const allCollapsed =
    allCodes.length > 0 && allCodes.every((c) => collapsedSubjects.has(c));

  function toggleSubject(code: string) {
    setCollapsedSubjects((prev) => {
      const next = new Set(prev);
      if (next.has(code)) next.delete(code);
      else next.add(code);
      return next;
    });
  }

  function toggleExpandAll() {
    if (allCollapsed) {
      setCollapsedSubjects(new Set());
    } else {
      setCollapsedSubjects(new Set(allCodes));
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#2d2a25] pb-5">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#827b70]">
            04 — SYLLABUS LEDGER
          </p>
          <h1 className="mt-2 font-serif text-4xl text-[#f0eae0]">
            The syllabus, <span className="italic">kept honestly.</span>
          </h1>
          <p className="mt-1.5 text-sm text-[#beb6a8]">
            Click any status pill to cycle: Not Started → In Progress → Not
            Revised → Revised.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#827b70]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Find a topic..."
              className="w-56 border border-[#2d2a25] bg-[#1a1815] py-2 pl-8 pr-3 text-xs text-[#f0eae0] placeholder:text-[#827b70] focus:border-[#c96a4b] focus:outline-none"
            />
          </div>

          <button
            type="button"
            onClick={toggleExpandAll}
            className="border border-[#2d2a25] bg-[#1a1815] px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#beb6a8] hover:border-[#433e36] hover:text-[#f0eae0]"
          >
            {allCollapsed ? "+ Expand All" : "− Collapse All"}
          </button>
        </div>
      </div>

      {/* Status Filters */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setFilter("all")}
          className={`border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors ${
            filter === "all"
              ? "border-[#c9bfa9] bg-[#e8e0d0] text-[#161412]"
              : "border-[#2d2a25] bg-[#1a1815] text-[#beb6a8] hover:border-[#433e36]"
          }`}
        >
          All ({chapters.length})
        </button>

        {SYLLABUS_STATUS_ORDER.map((status) => {
          const meta = SYLLABUS_STATUS_META[status];
          const active = filter === status;
          return (
            <button
              key={status}
              type="button"
              onClick={() => setFilter(status)}
              className={`border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors ${
                active
                  ? "border-[#c96a4b] bg-[#c96a4b]/20 text-[#f0eae0]"
                  : "border-[#2d2a25] bg-[#1a1815] text-[#beb6a8] hover:border-[#433e36]"
              }`}
            >
              {meta.label}
            </button>
          );
        })}
      </div>

      {groupedSubjects.length === 0 ? (
        <HairlineCard className="p-8 text-center">
          <p className="font-serif text-xl text-[#f0eae0]">
            No matching topics found.
          </p>
          <p className="mt-1 text-xs text-[#827b70]">
            Clear your search or switch back to All chapters.
          </p>
        </HairlineCard>
      ) : (
        <div className="space-y-4">
          {groupedSubjects.map((group, idx) => {
            const collapsed = collapsedSubjects.has(group.code);
            const revisedCount = group.items.filter(
              (c) => (statusMap[c.id] ?? "not_started") === "revised"
            ).length;

            return (
              <HairlineCard key={group.code} className="overflow-hidden">
                <button
                  type="button"
                  onClick={() => toggleSubject(group.code)}
                  className="flex w-full flex-wrap items-center justify-between gap-4 bg-[#1a1815] px-5 py-4 text-left transition-colors hover:bg-[#211f1b]"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-[10px] text-[#827b70]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span
                      className="h-2.5 w-2.5"
                      style={{ backgroundColor: group.accent }}
                    />
                    <span className="font-serif text-2xl text-[#f0eae0]">
                      {group.name}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#827b70]">
                      CODE {group.code}
                    </span>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="hidden w-48 items-center gap-0.5 sm:flex">
                      {group.items.map((ch) => {
                        const st = statusMap[ch.id] ?? "not_started";
                        const segColor =
                          st === "revised"
                            ? "#7d9b76"
                            : st === "not_revised"
                            ? "#6e8ca0"
                            : st === "in_progress"
                            ? "#c89b54"
                            : "#2b2823";
                        return (
                          <span
                            key={ch.id}
                            className="h-2 flex-1"
                            style={{ backgroundColor: segColor }}
                          />
                        );
                      })}
                    </div>

                    <span className="font-mono text-[11px] text-[#beb6a8]">
                      {revisedCount}/{group.items.length}
                    </span>
                    {collapsed ? (
                      <ChevronRight className="h-4 w-4 text-[#827b70]" />
                    ) : (
                      <ChevronDown className="h-4 w-4 text-[#827b70]" />
                    )}
                  </div>
                </button>

                {!collapsed ? (
                  <div className="divide-y divide-[#2d2a25] border-t border-[#2d2a25]">
                    {group.items.map((ch) => {
                      const st = statusMap[ch.id] ?? "not_started";
                      const linkedPdfId = linkedPdfMap[ch.id] ?? null;
                      const linkedPdf = pdfs.find((p) => p.id === linkedPdfId);

                      return (
                        <div
                          key={ch.id}
                          className="flex flex-col gap-3 px-5 py-3.5 transition-colors hover:bg-[#1f1d19] sm:flex-row sm:items-center sm:justify-between"
                        >
                          <div className="flex items-baseline gap-3">
                            <span className="w-6 shrink-0 font-mono text-[10px] text-[#827b70]">
                              {String(ch.chapter_no).padStart(2, "0")}
                            </span>
                            <span className="text-sm text-[#f0eae0]">
                              {ch.title}
                            </span>
                          </div>

                          <div className="flex flex-wrap items-center gap-2.5 pl-9 sm:pl-0">
                            <StatusPill
                              status={st}
                              onClick={() => cycleChapterStatus(ch.id)}
                            />

                            <select
                              aria-label={`Set status for ${ch.title}`}
                              value={st}
                              onChange={(e) =>
                                setChapterStatus(
                                  ch.id,
                                  e.target.value as SyllabusStatus
                                )
                              }
                              className="border border-[#2d2a25] bg-[#131210] px-2 py-1 font-mono text-[10px] uppercase text-[#827b70] focus:border-[#c96a4b] focus:outline-none"
                            >
                              {SYLLABUS_STATUS_ORDER.map((opt) => (
                                <option key={opt} value={opt}>
                                  {SYLLABUS_STATUS_META[opt].label}
                                </option>
                              ))}
                            </select>

                            {pdfs.length > 0 ? (
                              <div className="flex items-center gap-1.5">
                                <select
                                  aria-label={`Attach PDF for ${ch.title}`}
                                  value={linkedPdfId ?? ""}
                                  onChange={(e) =>
                                    linkChapterPdf(
                                      ch.id,
                                      e.target.value || null
                                    )
                                  }
                                  className="max-w-[150px] border border-[#2d2a25] bg-[#131210] px-2 py-1 font-mono text-[10px] text-[#beb6a8] focus:border-[#c96a4b] focus:outline-none"
                                >
                                  <option value="">+ Attach PDF</option>
                                  {pdfs.map((pdf) => (
                                    <option key={pdf.id} value={pdf.id}>
                                      {pdf.file_name}
                                    </option>
                                  ))}
                                </select>
                                {linkedPdf ? (
                                  <Link
                                    href={`${basePath}/library?open=${linkedPdf.id}`}
                                    title={`Open ${linkedPdf.file_name}`}
                                    className="inline-flex items-center gap-1 border border-[#2d2a25] bg-[#211f1b] px-2 py-1 font-mono text-[10px] text-[#c96a4b] hover:border-[#433e36]"
                                  >
                                    <FileText className="h-3 w-3" />
                                    Open
                                  </Link>
                                ) : null}
                              </div>
                            ) : null}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : null}
              </HairlineCard>
            );
          })}
        </div>
      )}
    </div>
  );
}
