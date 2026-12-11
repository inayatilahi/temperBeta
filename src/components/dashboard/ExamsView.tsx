"use client";

import { useEffect, useMemo, useState } from "react";
import { Clock, ExternalLink, Pause, Play, RotateCcw, X } from "lucide-react";
import { HairlineCard } from "@/components/ui/HairlineCard";
import { useWorkspace } from "@/components/layout/WorkspaceContext";
import { createBrowserSupabaseClient } from "@/lib/supabase/client";
import { STORAGE_BUCKETS } from "@/lib/storage";
import type { ExamPaper } from "@/lib/types";

const PAPER_TYPES = ["All", "Mid-Term", "Pre-Board", "Annual", "Sample Paper"] as const;

export function ExamsView() {
  const { profile, examPapers } = useWorkspace();
  const [subjectFilter, setSubjectFilter] = useState("all");
  const [typeFilter, setTypeFilter] =
    useState<(typeof PAPER_TYPES)[number]>("All");
  const [activePaper, setActivePaper] = useState<ExamPaper | null>(null);
  const [paperUrl, setPaperUrl] = useState<string | null>(null);

  // Clean distraction-free practice timer
  const [secondsLeft, setSecondsLeft] = useState(180 * 60);
  const [timerRunning, setTimerRunning] = useState(false);

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  const subjectsInPapers = useMemo(() => {
    const map = new Map<string, string>();
    for (const p of examPapers) map.set(p.subject_code, p.subject_name);
    return Array.from(map.entries());
  }, [examPapers]);

  const filteredPapers = useMemo(() => {
    return examPapers.filter((p) => {
      if (subjectFilter !== "all" && p.subject_code !== subjectFilter) {
        return false;
      }
      if (typeFilter !== "All" && p.paper_type !== typeFilter) {
        return false;
      }
      return true;
    });
  }, [examPapers, subjectFilter, typeFilter]);

  function openPaper(paper: ExamPaper) {
    setActivePaper(paper);
    setSecondsLeft(paper.duration_minutes * 60);
    setTimerRunning(false);

    if (paper.storage_path.startsWith("http")) {
      setPaperUrl(paper.storage_path);
      return;
    }

    const supabase = createBrowserSupabaseClient();
    if (!supabase) {
      setPaperUrl(null);
      return;
    }

    const { data } = supabase.storage
      .from(STORAGE_BUCKETS.examPapers)
      .getPublicUrl(paper.storage_path);
    setPaperUrl(data.publicUrl);
  }

  function formatClock(sec: number) {
    const hrs = Math.floor(sec / 3600);
    const mins = Math.floor((sec % 3600) / 60);
    const rem = sec % 60;
    return [hrs, mins, rem]
      .map((n) => String(n).padStart(2, "0"))
      .join(":");
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#2d2a25] pb-5">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#827b70]">
            EXAM CENTRE · SAMPLE PAPERS ONLY (NO MARKING SCHEMES)
          </p>
          <h1 className="mt-2 font-serif text-4xl text-[#f0eae0]">
            Practice papers, <span className="italic">under exam conditions.</span>
          </h1>
          <p className="mt-1.5 text-sm text-[#beb6a8]">
            Filtered to Class {profile.class_code ?? "12"}
            {profile.stream && profile.stream !== "general"
              ? ` · ${profile.stream}`
              : ""}
            . Sourced from Delhi DoE and official releases.
          </p>
        </div>

        {/* Practice Clock */}
        <HairlineCard variant="inset" className="flex items-center gap-3 px-4 py-2.5">
          <Clock className="h-4 w-4 text-[#c96a4b]" />
          <span className="font-mono text-sm tracking-[0.1em] text-[#f0eae0]">
            {formatClock(secondsLeft)}
          </span>
          <button
            type="button"
            onClick={() => setTimerRunning((v) => !v)}
            aria-label={timerRunning ? "Pause exam timer" : "Start exam timer"}
            className="border border-[#2d2a25] bg-[#1a1815] p-1.5 text-[#f0eae0] hover:border-[#433e36]"
          >
            {timerRunning ? (
              <Pause className="h-3.5 w-3.5" />
            ) : (
              <Play className="h-3.5 w-3.5" />
            )}
          </button>
          <button
            type="button"
            onClick={() => {
              setTimerRunning(false);
              setSecondsLeft((activePaper?.duration_minutes ?? 180) * 60);
            }}
            aria-label="Reset exam timer"
            className="border border-[#2d2a25] bg-[#1a1815] p-1.5 text-[#827b70] hover:text-[#f0eae0]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </HairlineCard>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {PAPER_TYPES.map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setTypeFilter(type)}
              className={`border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors ${
                typeFilter === type
                  ? "border-[#c9bfa9] bg-[#e8e0d0] text-[#161412]"
                  : "border-[#2d2a25] bg-[#1a1815] text-[#beb6a8] hover:border-[#433e36]"
              }`}
            >
              {type}
            </button>
          ))}
        </div>

        {subjectsInPapers.length > 0 ? (
          <select
            aria-label="Filter papers by subject"
            value={subjectFilter}
            onChange={(e) => setSubjectFilter(e.target.value)}
            className="border border-[#2d2a25] bg-[#1a1815] px-3 py-2 font-mono text-[10px] uppercase text-[#f0eae0] focus:border-[#c96a4b] focus:outline-none"
          >
            <option value="all">All Subjects</option>
            {subjectsInPapers.map(([code, name]) => (
              <option key={code} value={code}>
                {name} ({code})
              </option>
            ))}
          </select>
        ) : null}
      </div>

      {/* Active Paper Reader */}
      {activePaper ? (
        <HairlineCard className="overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#2d2a25] bg-[#211f1b] px-5 py-3">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#c89b54]">
                {activePaper.source_name} · {activePaper.paper_type} ·{" "}
                {activePaper.max_marks} MARKS
              </p>
              <p className="font-serif text-lg text-[#f0eae0]">
                {activePaper.title}
              </p>
            </div>
            <div className="flex items-center gap-2">
              {paperUrl ? (
                <a
                  href={paperUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 border border-[#2d2a25] bg-[#1a1815] px-3 py-1.5 font-mono text-[10px] uppercase text-[#f0eae0] hover:border-[#433e36]"
                >
                  Open Tab <ExternalLink className="h-3 w-3" />
                </a>
              ) : null}
              <button
                type="button"
                onClick={() => setActivePaper(null)}
                aria-label="Close paper viewer"
                className="border border-[#2d2a25] bg-[#1a1815] p-1.5 text-[#beb6a8] hover:text-[#f0eae0]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {paperUrl ? (
            <iframe
              src={paperUrl}
              title={activePaper.title}
              className="h-[72vh] w-full bg-[#131210]"
            />
          ) : (
            <div className="p-8 text-center text-xs text-[#beb6a8]">
              Connect Supabase storage to stream this PDF paper.
            </div>
          )}
        </HairlineCard>
      ) : null}

      {/* Paper Grid or Honest Empty Catalog */}
      {filteredPapers.length === 0 ? (
        <HairlineCard className="p-8">
          <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#827b70]">
            SAMPLE PAPER CATALOG
          </p>
          <h2 className="mt-2 font-serif text-2xl text-[#f0eae0]">
            No sample papers registered for this filter yet.
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#beb6a8]">
            Temper never fabricates synthetic question papers. Upload real Delhi
            DoE or official CBSE sample PDFs into your public{" "}
            <code className="font-mono text-xs text-[#f0eae0]">exam-papers</code>{" "}
            bucket and register rows in{" "}
            <code className="font-mono text-xs text-[#f0eae0]">
              public.exam_papers
            </code>{" "}
            (template in{" "}
            <code className="font-mono text-xs text-[#f0eae0]">
              supabase/seed/002_sample_exam_papers_template.sql
            </code>
            ).
          </p>
        </HairlineCard>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredPapers.map((paper) => (
            <HairlineCard
              key={paper.id}
              className="flex flex-col justify-between p-5 transition-colors hover:border-[#433e36]"
            >
              <div>
                <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.12em]">
                  <span className="text-[#c89b54]">
                    {paper.source_name} · {paper.paper_type}
                  </span>
                  <span className="text-[#827b70]">CODE {paper.subject_code}</span>
                </div>
                <h2 className="mt-3 font-serif text-2xl text-[#f0eae0]">
                  {paper.title}
                </h2>
                <p className="mt-2 font-mono text-[11px] text-[#827b70]">
                  {paper.subject_name} · {paper.max_marks} Marks ·{" "}
                  {paper.duration_minutes} min · {paper.academic_year}
                </p>
              </div>

              <button
                type="button"
                onClick={() => openPaper(paper)}
                className="mt-5 w-full border border-[#c9bfa9] bg-[#e8e0d0] py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#161412] transition-colors hover:bg-[#f0eae0]"
              >
                Open Paper &amp; Start Practice
              </button>
            </HairlineCard>
          ))}
        </div>
      )}
    </div>
  );
}
