/**
 * Storage adapter abstraction.
 * Starts on Supabase Storage ($0 free tier, 1 GB bucket) and can swap to
 * Cloudflare R2 or DigitalOcean Spaces later without modifying UI components.
 */

export const MAX_PDF_BYTES = 15 * 1024 * 1024; // Strict 15 MB per file
export const MAX_FREE_USER_PDFS = 8; // Fair initial quota on Supabase 1 GB free bucket
export const MAX_FREE_USER_STORAGE_BYTES = 50 * 1024 * 1024; // 50 MB per free user

export const STORAGE_BUCKETS = {
  userPdfs: "user-pdfs",
  examPapers: "exam-papers",
} as const;

export function buildUserPdfPath(userId: string, fileName: string): string {
  const safeName = fileName
    .trim()
    .replace(/[^a-zA-Z0-9._-]+/g, "_")
    .slice(0, 96);
  const stamp = Date.now();
  return `${userId}/${stamp}-${safeName}`;
}

export function validatePdfFile(file: File): string | null {
  const isPdfMime = file.type === "application/pdf";
  const hasPdfExt = file.name.toLowerCase().endsWith(".pdf");

  if (!isPdfMime && !hasPdfExt) {
    return "Only .pdf files are supported.";
  }

  if (file.size === 0) {
    return "This PDF file appears to be empty.";
  }

  if (file.size > MAX_PDF_BYTES) {
    const mb = (file.size / (1024 * 1024)).toFixed(1);
    return `File exceeds the 15 MB limit (${mb} MB). Please compress or split it first.`;
  }

  return null;
}
