"use client";

import { useMemo } from "react";
import Link from "next/link";
import { ArrowUpRight, FileText } from "lucide-react";
import { HairlineCard } from "@/components/ui/HairlineCard";
import { useWorkspace } from "@/components/layout/WorkspaceContext";

interface RecentFilesWidgetProps {
  basePath?: "/app" | "/demo";
}

/** One-click resume for the student's 3 most recent Library PDFs. */
export function RecentFilesWidget({
  basePath = "/app",
}: RecentFilesWidgetProps) {
  const { pdfs } = useWorkspace();

  const recentPdfs = useMemo(() => {
    return [...pdfs]
      .sort((a, b) => {
        const ta = a.last_opened_at ?? a.created_at;
        const tb = b.last_opened_at ?? b.created_at;
        return tb.localeCompare(ta);
      })
      .slice(0, 3);
  }, [pdfs]);

  return (
    <HairlineCard className="flex flex-col justify-between p-5">
      <div>
        <div className="flex items-center justify-between gap-2">
          <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#c89b54]">
            W-06 · RECENT FILES
          </p>
          <Link
            href={`${basePath}/library`}
            className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#827b70] hover:text-[#f0eae0]"
          >
            Vault →
          </Link>
        </div>

        {recentPdfs.length === 0 ? (
          <div className="mt-4">
            <p className="text-xs leading-relaxed text-[#827b70]">
              No PDFs uploaded yet. Upload your notes in Library for quick
              resume here.
            </p>
            <Link
              href={`${basePath}/library`}
              className="mt-3 inline-flex border border-[#2d2a25] bg-[#211f1b] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#f0eae0] hover:border-[#433e36]"
            >
              + Upload PDF
            </Link>
          </div>
        ) : (
          <div className="mt-4 divide-y divide-[#2d2a25]">
            {recentPdfs.map((pdf) => (
              <Link
                key={pdf.id}
                href={`${basePath}/library?open=${pdf.id}`}
                className="flex items-center justify-between gap-2 py-2.5 first:pt-0 last:pb-0 hover:text-[#c96a4b]"
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <FileText className="h-3.5 w-3.5 shrink-0 text-[#c96a4b]" />
                  <div className="min-w-0">
                    <p className="truncate text-xs text-[#f0eae0]">
                      {pdf.file_name}
                    </p>
                    <p className="font-mono text-[9px] text-[#827b70]">
                      {pdf.page_count} pages ·{" "}
                      {pdf.is_scanned ? "Scanned" : "Searchable"}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#827b70]" />
              </Link>
            ))}
          </div>
        )}
      </div>
    </HairlineCard>
  );
}
