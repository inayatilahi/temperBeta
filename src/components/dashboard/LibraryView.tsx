"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { FileUp, FolderOpen, Trash2, X } from "lucide-react";
import { HairlineCard } from "@/components/ui/HairlineCard";
import { useWorkspace } from "@/components/layout/WorkspaceContext";
import { createBrowserSupabaseClient } from "@/lib/supabase/client";
import {
  buildUserPdfPath,
  MAX_FREE_USER_PDFS,
  MAX_FREE_USER_STORAGE_BYTES,
  STORAGE_BUCKETS,
  validatePdfFile,
} from "@/lib/storage";
import { extractPdfTextAndChunks } from "@/lib/pdf-extract";
import {
  deleteCachedPdfBlob,
  getCachedPdfBlob,
  putCachedPdfBlob,
  putSandboxChunks,
} from "@/lib/indexeddb-cache";
import { getTrackSubjects } from "@/lib/cbse-catalog";
import type { UserPdf } from "@/lib/types";

interface LibraryViewProps {
  basePath?: "/app" | "/demo";
}

export function LibraryView({ basePath = "/app" }: LibraryViewProps) {
  const searchParams = useSearchParams();
  const {
    mode,
    profile,
    pdfs,
    addPdfRecord,
    removePdfRecord,
    markPdfOpened,
  } = useWorkspace();

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedSubject, setSelectedSubject] = useState<string>("");
  const [dragActive, setDragActive] = useState(false);
  const [uploadStage, setUploadStage] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [viewerPdf, setViewerPdf] = useState<UserPdf | null>(null);
  const [viewerUrl, setViewerUrl] = useState<string | null>(null);
  const [viewerPage, setViewerPage] = useState<number>(1);
  const [viewerSourceLabel, setViewerSourceLabel] = useState<string>("");

  const isLoadingViewer = Boolean(viewerPdf && !viewerUrl);

  const subjects = useMemo(
    () => getTrackSubjects(profile.class_code, profile.stream),
    [profile.class_code, profile.stream]
  );

  const totalUsedBytes = useMemo(
    () => pdfs.reduce((acc, p) => acc + p.file_size_bytes, 0),
    [pdfs]
  );

  const closeViewer = useCallback(() => {
    setViewerUrl((prev) => {
      if (prev && prev.startsWith("blob:")) URL.revokeObjectURL(prev);
      return null;
    });
    setViewerPdf(null);
  }, []);

  const resolvePdfUrl = useCallback(
    async (pdf: UserPdf): Promise<{ url: string; label: string }> => {
      await markPdfOpened(pdf.id);

      const cached = await getCachedPdfBlob(pdf.id);
      if (cached) {
        return {
          url: URL.createObjectURL(cached),
          label: "LOCAL INDEXEDDB CACHE",
        };
      }

      if (mode === "sandbox") {
        throw new Error("This sandbox file is no longer in browser cache.");
      }

      const supabase = createBrowserSupabaseClient();
      if (!supabase) throw new Error("Supabase client unavailable.");

      const { data, error } = await supabase.storage
        .from(STORAGE_BUCKETS.userPdfs)
        .createSignedUrl(pdf.storage_path, 3600);
      if (error || !data?.signedUrl) {
        throw new Error(error?.message ?? "Could not create signed PDF link.");
      }

      const resp = await fetch(data.signedUrl);
      if (!resp.ok) throw new Error("Failed to download PDF from storage.");
      const blob = await resp.blob();
      await putCachedPdfBlob(pdf.id, blob);

      return {
        url: URL.createObjectURL(blob),
        label: "PRIVATE CLOUD VAULT",
      };
    },
    [markPdfOpened, mode]
  );

  const openPdfInReader = useCallback(
    async (pdf: UserPdf, targetPage = 1) => {
      setErrorMsg(null);
      setViewerPdf(pdf);
      setViewerPage(targetPage);
      setViewerUrl((prev) => {
        if (prev && prev.startsWith("blob:")) URL.revokeObjectURL(prev);
        return null;
      });

      try {
        const resolved = await resolvePdfUrl(pdf);
        setViewerUrl(resolved.url);
        setViewerSourceLabel(resolved.label);
      } catch (err) {
        setErrorMsg(err instanceof Error ? err.message : "Could not open PDF.");
        setViewerPdf(null);
      }
    },
    [resolvePdfUrl]
  );

  useEffect(() => {
    const openId = searchParams.get("open");
    if (!openId) return;
    const found = pdfs.find((p) => p.id === openId);
    if (!found) return;
    const rawPage = Number(searchParams.get("page") ?? "1");
    const page = Number.isFinite(rawPage) && rawPage > 0 ? rawPage : 1;

    let cancelled = false;
    void resolvePdfUrl(found)
      .then((resolved) => {
        if (cancelled) {
          if (resolved.url.startsWith("blob:")) {
            URL.revokeObjectURL(resolved.url);
          }
          return;
        }
        setViewerPdf(found);
        setViewerPage(page);
        setViewerSourceLabel(resolved.label);
        setViewerUrl((prev) => {
          if (prev && prev.startsWith("blob:")) URL.revokeObjectURL(prev);
          return resolved.url;
        });
      })
      .catch((err) => {
        if (!cancelled) {
          setErrorMsg(err instanceof Error ? err.message : "Could not open PDF.");
        }
      });

    return () => {
      cancelled = true;
    };
  }, [pdfs, resolvePdfUrl, searchParams]);

  useEffect(() => {
    return () => {
      if (viewerUrl && viewerUrl.startsWith("blob:")) {
        URL.revokeObjectURL(viewerUrl);
      }
    };
  }, [viewerUrl]);

  async function processSelectedFile(file: File) {
    setErrorMsg(null);
    const validationErr = validatePdfFile(file);
    if (validationErr) {
      setErrorMsg(validationErr);
      return;
    }

    if (pdfs.length >= MAX_FREE_USER_PDFS) {
      setErrorMsg(
        `Free vault limit reached (${MAX_FREE_USER_PDFS} PDFs). Delete an older PDF before uploading another.`
      );
      return;
    }

    if (totalUsedBytes + file.size > MAX_FREE_USER_STORAGE_BYTES) {
      setErrorMsg(
        "Free 50 MB total vault storage limit reached. Delete an older PDF first."
      );
      return;
    }

    try {
      setUploadStage("Reading PDF pages with PDF.js...");
      const extracted = await extractPdfTextAndChunks(file, (done, total) => {
        setUploadStage(`Extracting text: page ${done} of ${total}...`);
      });

      if (mode === "sandbox") {
        const localPdf: UserPdf = {
          id: `sandbox-pdf-${Date.now()}`,
          user_id: "sandbox",
          file_name: file.name,
          subject_code: selectedSubject || null,
          storage_path: `sandbox/${file.name}`,
          file_size_bytes: file.size,
          page_count: extracted.pageCount,
          is_scanned: extracted.isScanned,
          chunk_count: extracted.chunks.length,
          last_opened_at: null,
          created_at: new Date().toISOString(),
        };
        await putCachedPdfBlob(localPdf.id, file);
        if (!extracted.isScanned) {
          await putSandboxChunks(localPdf.id, extracted.chunks);
        }
        addPdfRecord(localPdf);
        setUploadStage(null);
        return;
      }

      const supabase = createBrowserSupabaseClient();
      if (!supabase) throw new Error("Supabase client unavailable.");

      const storagePath = buildUserPdfPath(profile.id, file.name);
      setUploadStage("Uploading securely to private storage...");
      const { error: uploadErr } = await supabase.storage
        .from(STORAGE_BUCKETS.userPdfs)
        .upload(storagePath, file, {
          contentType: "application/pdf",
          upsert: false,
        });
      if (uploadErr) throw uploadErr;

      setUploadStage("Saving vault metadata...");
      const { data: insertedPdf, error: dbErr } = await supabase
        .from("user_pdfs")
        .insert({
          user_id: profile.id,
          file_name: file.name,
          subject_code: selectedSubject || null,
          storage_path: storagePath,
          file_size_bytes: file.size,
          page_count: extracted.pageCount,
          is_scanned: extracted.isScanned,
          chunk_count: extracted.chunks.length,
        })
        .select("*")
        .single();

      if (dbErr || !insertedPdf) {
        await supabase.storage
          .from(STORAGE_BUCKETS.userPdfs)
          .remove([storagePath]);
        throw new Error(dbErr?.message ?? "Failed to record uploaded PDF.");
      }

      const savedPdf = insertedPdf as UserPdf;
      await putCachedPdfBlob(savedPdf.id, file);

      if (!extracted.isScanned && extracted.chunks.length > 0) {
        setUploadStage(`Indexing ${extracted.chunks.length} passages for Ask Temper...`);
        const rows = extracted.chunks.map((c) => ({
          user_id: profile.id,
          pdf_id: savedPdf.id,
          page_no: c.pageNo,
          chunk_index: c.chunkIndex,
          chunk_text: c.chunkText,
        }));

        for (let i = 0; i < rows.length; i += 100) {
          const batch = rows.slice(i, i + 100);
          const { error: chunkErr } = await supabase
            .from("pdf_chunks")
            .insert(batch);
          if (chunkErr) throw chunkErr;
        }
      }

      addPdfRecord(savedPdf);
      setUploadStage(null);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Upload failed.");
      setUploadStage(null);
    }
  }

  async function handleDelete(pdf: UserPdf) {
    setErrorMsg(null);
    if (viewerPdf?.id === pdf.id) closeViewer();

    await deleteCachedPdfBlob(pdf.id);

    if (mode === "sandbox") {
      removePdfRecord(pdf.id);
      return;
    }

    const supabase = createBrowserSupabaseClient();
    if (!supabase) return;

    const { error: dbErr } = await supabase
      .from("user_pdfs")
      .delete()
      .eq("id", pdf.id)
      .eq("user_id", profile.id);

    if (dbErr) {
      setErrorMsg(dbErr.message);
      return;
    }

    await supabase.storage
      .from(STORAGE_BUCKETS.userPdfs)
      .remove([pdf.storage_path]);
    removePdfRecord(pdf.id);
  }

  const usedMb = (totalUsedBytes / (1024 * 1024)).toFixed(1);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#2d2a25] pb-5">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#827b70]">
            PRIVATE PDF LIBRARY · MAX 15 MB PER FILE
          </p>
          <h1 className="mt-2 font-serif text-4xl text-[#f0eae0]">
            Your study vault.
          </h1>
          <p className="mt-1.5 text-sm text-[#beb6a8]">
            Upload notes or NCERT chapters. Text PDFs are indexed for Ask
            Temper; scanned image PDFs under 15 MB remain cleanly readable.
          </p>
        </div>

        <span className="border border-[#2d2a25] bg-[#1a1815] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#beb6a8]">
          {pdfs.length} / {MAX_FREE_USER_PDFS} PDFS · {usedMb} / 50 MB USED
        </span>
      </div>

      {errorMsg ? (
        <div
          role="alert"
          className="border border-[#c96a4b] bg-[#c96a4b]/12 p-3.5 text-xs text-[#f0eae0]"
        >
          {errorMsg}
        </div>
      ) : null}

      {/* Upload Dropzone */}
      <HairlineCard
        className={`border-dashed p-6 transition-colors ${
          dragActive
            ? "border-[#c96a4b] bg-[#211f1b]"
            : "border-[#433e36] bg-[#1a1815]"
        }`}
      >
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragActive(true);
          }}
          onDragLeave={() => setDragActive(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragActive(false);
            const file = e.dataTransfer.files?.[0];
            if (file) void processSelectedFile(file);
          }}
          className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center"
        >
          <div className="flex items-start gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#2d2a25] bg-[#211f1b] text-[#c96a4b]">
              <FileUp className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-medium text-[#f0eae0]">
                {uploadStage ?? "Drop a study PDF here (Max 15 MB)"}
              </p>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#827b70]">
                AUTO-EXTRACTS TEXT VIA PDF.JS · ACCEPTS SCANNED PDFS UNDER 15 MB
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <select
              aria-label="Tag PDF with subject"
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="border border-[#2d2a25] bg-[#131210] px-3 py-2 font-mono text-[10px] uppercase text-[#beb6a8] focus:border-[#c96a4b] focus:outline-none"
            >
              <option value="">General / All</option>
              {subjects.map((s) => (
                <option key={s.code} value={s.code}>
                  {s.name} ({s.code})
                </option>
              ))}
            </select>

            <input
              ref={fileInputRef}
              type="file"
              accept="application/pdf,.pdf"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) void processSelectedFile(f);
                e.target.value = "";
              }}
            />

            <button
              type="button"
              disabled={Boolean(uploadStage)}
              onClick={() => fileInputRef.current?.click()}
              className="border border-[#c9bfa9] bg-[#e8e0d0] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#161412] hover:bg-[#f0eae0] disabled:opacity-60"
            >
              {uploadStage ? "Working..." : "+ Upload PDF"}
            </button>
          </div>
        </div>
      </HairlineCard>

      {/* In-App PDF Reader */}
      {viewerPdf ? (
        <HairlineCard className="overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#2d2a25] bg-[#211f1b] px-5 py-3">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#c89b54]">
                {viewerSourceLabel} · PAGE {viewerPage} OF {viewerPdf.page_count}
              </p>
              <p className="font-serif text-lg text-[#f0eae0]">
                {viewerPdf.file_name}
              </p>
            </div>
            <button
              type="button"
              onClick={closeViewer}
              aria-label="Close PDF viewer"
              className="border border-[#2d2a25] bg-[#1a1815] p-1.5 text-[#beb6a8] hover:text-[#f0eae0]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {isLoadingViewer ? (
            <div className="p-10 text-center font-mono text-xs uppercase tracking-[0.14em] text-[#827b70]">
              LOADING PDF DOCUMENT...
            </div>
          ) : viewerUrl ? (
            <iframe
              key={`${viewerPdf.id}-${viewerPage}`}
              src={`${viewerUrl}#page=${viewerPage}`}
              title={viewerPdf.file_name}
              className="h-[72vh] w-full bg-[#131210]"
            />
          ) : null}
        </HairlineCard>
      ) : null}

      {/* Library Grid */}
      {pdfs.length === 0 ? (
        <HairlineCard className="p-8 text-center">
          <FolderOpen className="mx-auto h-7 w-7 text-[#827b70]" />
          <p className="mt-3 font-serif text-2xl text-[#f0eae0]">
            Your private PDF vault is empty.
          </p>
          <p className="mt-1 text-xs text-[#827b70]">
            Upload chapter notes or handouts above (up to 15 MB each) to read
            them here or search them inside {basePath === "/demo" ? "Sandbox " : ""}
            Ask Temper.
          </p>
        </HairlineCard>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {pdfs.map((pdf) => {
            const subj = subjects.find((s) => s.code === pdf.subject_code);
            const sizeMb = (pdf.file_size_bytes / (1024 * 1024)).toFixed(2);
            return (
              <HairlineCard
                key={pdf.id}
                className="flex flex-col justify-between p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`border px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] ${
                        pdf.is_scanned
                          ? "border-[#c89b54]/50 bg-[#c89b54]/12 text-[#e0b872]"
                          : "border-[#7d9b76]/45 bg-[#7d9b76]/12 text-[#a4c39d]"
                      }`}
                    >
                      {pdf.is_scanned ? "SCANNED PDF" : subj?.name ?? "INDEXED"}
                    </span>
                    <span className="font-mono text-[10px] text-[#827b70]">
                      {sizeMb} MB
                    </span>
                  </div>

                  <h2 className="mt-3 truncate font-serif text-xl text-[#f0eae0]">
                    {pdf.file_name}
                  </h2>

                  <p className="mt-1.5 font-mono text-[10px] text-[#827b70]">
                    {pdf.is_scanned
                      ? `${pdf.page_count} pages · Readable, not text-searchable`
                      : `${pdf.page_count} pages · ${pdf.chunk_count} indexed chunks`}
                  </p>
                </div>

                <div className="mt-5 flex items-center gap-2 border-t border-[#2d2a25] pt-4">
                  <button
                    type="button"
                    onClick={() => openPdfInReader(pdf, 1)}
                    className="flex-1 border border-[#c9bfa9] bg-[#e8e0d0] py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#161412] hover:bg-[#f0eae0]"
                  >
                    Read
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(pdf)}
                    aria-label={`Delete ${pdf.file_name}`}
                    className="border border-[#2d2a25] bg-[#211f1b] px-3 py-1.5 text-[#827b70] hover:border-[#c96a4b] hover:text-[#f0eae0]"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </HairlineCard>
            );
          })}
        </div>
      )}
    </div>
  );
}
