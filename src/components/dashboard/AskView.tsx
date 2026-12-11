"use client";

import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowUpRight, Search } from "lucide-react";
import { HairlineCard } from "@/components/ui/HairlineCard";
import { useWorkspace } from "@/components/layout/WorkspaceContext";
import { createBrowserSupabaseClient } from "@/lib/supabase/client";
import { rankChunksWithBm25, type SearchableChunk } from "@/lib/ngram";
import { getSandboxChunks } from "@/lib/indexeddb-cache";
import type { AskTemperMatch } from "@/lib/types";

interface AskViewProps {
  basePath?: "/app" | "/demo";
}

export function AskView({ basePath = "/app" }: AskViewProps) {
  const { mode, profile, pdfs } = useWorkspace();

  const [query, setQuery] = useState("");
  const [submittedQuery, setSubmittedQuery] = useState("");
  const [chunks, setChunks] = useState<SearchableChunk[]>([]);
  const [loadingIndex, setLoadingIndex] = useState(true);

  const searchablePdfs = useMemo(
    () => pdfs.filter((p) => !p.is_scanned),
    [pdfs]
  );
  const scannedCount = pdfs.filter((p) => p.is_scanned).length;

  useEffect(() => {
    let active = true;

    async function loadChunks() {
      setLoadingIndex(true);
      try {
        const nameById = new Map(pdfs.map((p) => [p.id, p.file_name]));

        if (mode === "sandbox") {
          const all: SearchableChunk[] = [];
          for (const pdf of searchablePdfs) {
            const list = await getSandboxChunks(pdf.id);
            list.forEach((c) => {
              all.push({
                id: `${pdf.id}-${c.pageNo}-${c.chunkIndex}`,
                pdfId: pdf.id,
                fileName: pdf.file_name,
                pageNo: c.pageNo,
                chunkIndex: c.chunkIndex,
                chunkText: c.chunkText,
              });
            });
          }
          if (active) setChunks(all);
          return;
        }

        const supabase = createBrowserSupabaseClient();
        if (!supabase || searchablePdfs.length === 0) {
          if (active) setChunks([]);
          return;
        }

        const { data } = await supabase
          .from("pdf_chunks")
          .select("id, pdf_id, page_no, chunk_index, chunk_text")
          .eq("user_id", profile.id);

        if (active && data) {
          const mapped: SearchableChunk[] = data.map((row) => ({
            id: row.id as string,
            pdfId: row.pdf_id as string,
            fileName: nameById.get(row.pdf_id as string) ?? "Uploaded PDF",
            pageNo: row.page_no as number,
            chunkIndex: row.chunk_index as number,
            chunkText: row.chunk_text as string,
          }));
          setChunks(mapped);
        }
      } finally {
        if (active) setLoadingIndex(false);
      }
    }

    void loadChunks();
    return () => {
      active = false;
    };
  }, [mode, pdfs, profile.id, searchablePdfs]);

  const debounceTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (debounceTimerRef.current !== null) {
        window.clearTimeout(debounceTimerRef.current);
      }
    };
  }, []);

  function handleQueryChange(nextValue: string) {
    setQuery(nextValue);
    if (debounceTimerRef.current !== null) {
      window.clearTimeout(debounceTimerRef.current);
    }
    const trimmed = nextValue.trim();
    if (!trimmed) {
      setSubmittedQuery("");
      return;
    }
    debounceTimerRef.current = window.setTimeout(() => {
      setSubmittedQuery(trimmed);
    }, 250);
  }

  const matches: AskTemperMatch[] = useMemo(() => {
    if (!submittedQuery) return [];
    return rankChunksWithBm25(submittedQuery, chunks, {
      minScoreThreshold: 3.5,
      maxResults: 3,
    });
  }, [chunks, submittedQuery]);

  function handleSearchSubmit(e: FormEvent) {
    e.preventDefault();
    if (debounceTimerRef.current !== null) {
      window.clearTimeout(debounceTimerRef.current);
    }
    setSubmittedQuery(query.trim());
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="border-b border-[#2d2a25] pb-5">
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#827b70]">
          ASK TEMPER · GROUNDED N-GRAM + OKAPI BM25 SEARCH
        </p>
        <h1 className="mt-2 font-serif text-4xl text-[#f0eae0]">
          Search your uploaded notes,{" "}
          <span className="italic">never guessed.</span>
        </h1>
        <p className="mt-1.5 text-sm text-[#beb6a8]">
          Returns only a concise matched excerpt with exact PDF and page
          citation. Low-confidence queries return no answer instead of
          fabricating one.
        </p>
      </div>

      <form onSubmit={handleSearchSubmit} className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#827b70]" />
          <input
            type="search"
            value={query}
            onChange={(e) => handleQueryChange(e.target.value)}
            placeholder="Ask a specific term or concept from your uploaded PDFs..."
            className="w-full border border-[#2d2a25] bg-[#1a1815] py-3 pl-10 pr-4 text-sm text-[#f0eae0] placeholder:text-[#827b70] focus:border-[#c96a4b] focus:outline-none"
          />
        </div>
        <button
          type="submit"
          className="border border-[#c9bfa9] bg-[#e8e0d0] px-6 py-3 font-mono text-xs uppercase tracking-[0.14em] text-[#161412] hover:bg-[#f0eae0]"
        >
          Search PDFs
        </button>
      </form>

      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#827b70]">
        <span>
          {loadingIndex
            ? "LOADING SEARCH INDEX..."
            : `${searchablePdfs.length} SEARCHABLE PDFS · ${chunks.length} INDEXED CHUNKS`}
        </span>
        {scannedCount > 0 ? (
          <span className="text-[#c89b54]">
            {scannedCount} SCANNED PDF{scannedCount > 1 ? "S" : ""} (READABLE ONLY)
          </span>
        ) : null}
      </div>

      {!loadingIndex && searchablePdfs.length === 0 ? (
        <HairlineCard className="p-8 text-center">
          <p className="font-serif text-2xl text-[#f0eae0]">
            No searchable PDFs indexed yet.
          </p>
          <p className="mt-2 text-xs text-[#beb6a8]">
            Upload a text-based PDF (notes, NCERT chapter, or study handout) in
            your Library first.
          </p>
          <Link
            href={`${basePath}/library`}
            className="mt-5 inline-flex border border-[#c9bfa9] bg-[#e8e0d0] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#161412]"
          >
            Go to PDF Library →
          </Link>
        </HairlineCard>
      ) : null}

      {submittedQuery && !loadingIndex && searchablePdfs.length > 0 ? (
        matches.length === 0 ? (
          <HairlineCard variant="inset" className="p-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#c89b54]">
              LOW CONFIDENCE · NO ANSWER RETURNED
            </p>
            <p className="mt-2 font-serif text-xl text-[#f0eae0]">
              No strong match found in your uploaded PDFs.
            </p>
            <p className="mt-1.5 text-xs text-[#beb6a8]">
              Try exact NCERT terminology from your notes, or upload the
              relevant chapter PDF into your Library.
            </p>
          </HairlineCard>
        ) : (
          <div className="space-y-4">
            {matches.map((match, idx) => (
              <HairlineCard
                key={`${match.pdfId}-${match.pageNo}`}
                className="p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#c96a4b]">
                    {idx === 0 ? "BEST SEGMENT" : `MATCH ${idx + 1}`} ·{" "}
                    {match.fileName} (PAGE {match.pageNo})
                  </span>
                  <span className="border border-[#2d2a25] bg-[#211f1b] px-2 py-0.5 font-mono text-[10px] text-[#7d9b76]">
                    BM25 + N-GRAM: {match.score}
                  </span>
                </div>

                <blockquote className="mt-3 border-l-2 border-[#c96a4b] pl-4 font-serif text-lg leading-relaxed text-[#f0eae0]">
                  &ldquo;{match.excerpt}&rdquo;
                </blockquote>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#2d2a25] pt-3">
                  <div className="flex flex-wrap gap-1.5">
                    {match.matchedNgrams.map((gram) => (
                      <span
                        key={gram}
                        className="border border-[#2d2a25] bg-[#211f1b] px-2 py-0.5 font-mono text-[10px] text-[#beb6a8]"
                      >
                        {gram}
                      </span>
                    ))}
                  </div>

                  <Link
                    href={`${basePath}/library?open=${match.pdfId}&page=${match.pageNo}`}
                    className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#e8e0d0] hover:text-[#c96a4b]"
                  >
                    Open Page {match.pageNo} in Reader
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </HairlineCard>
            ))}
          </div>
        )
      ) : null}
    </div>
  );
}
