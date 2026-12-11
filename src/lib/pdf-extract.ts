import { chunkPageText } from "@/lib/ngram";

export interface ExtractedChunk {
  pageNo: number;
  chunkIndex: number;
  chunkText: string;
}

export interface PdfExtractionResult {
  pageCount: number;
  isScanned: boolean;
  avgCharsPerPage: number;
  chunks: ExtractedChunk[];
}

/**
 * Extracts per-page text in the browser via Mozilla PDF.js.
 * Dynamically imported so PDF.js never runs during SSR or bloats initial page load.
 */
export async function extractPdfTextAndChunks(
  file: File,
  onProgress?: (pageDone: number, totalPages: number) => void
): Promise<PdfExtractionResult> {
  const pdfjs = await import("pdfjs-dist");
  pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

  const arrayBuffer = await file.arrayBuffer();
  const loadingTask = pdfjs.getDocument({ data: arrayBuffer });
  const pdfDoc = await loadingTask.promise;

  try {
    const totalPages = pdfDoc.numPages;
    const perPageTexts: string[] = [];
    let totalChars = 0;

    for (let pageNo = 1; pageNo <= totalPages; pageNo += 1) {
      const page = await pdfDoc.getPage(pageNo);
      const textContent = await page.getTextContent();
      const pageText = textContent.items
        .map((item) => ("str" in item ? item.str : ""))
        .join(" ")
        .replace(/\s+/g, " ")
        .trim();

      totalChars += pageText.length;
      perPageTexts.push(pageText);
      onProgress?.(pageNo, totalPages);
    }

    const avgCharsPerPage = totalChars / Math.max(1, totalPages);
    const isScanned = avgCharsPerPage < 30;

    if (isScanned) {
      return {
        pageCount: totalPages,
        isScanned: true,
        avgCharsPerPage: Math.round(avgCharsPerPage),
        chunks: [],
      };
    }

    const chunks: ExtractedChunk[] = [];
    perPageTexts.forEach((text, index) => {
      const pageNo = index + 1;
      const passages = chunkPageText(text, 120, 20);
      passages.forEach((chunkText, chunkIndex) => {
        chunks.push({ pageNo, chunkIndex, chunkText });
      });
    });

    return {
      pageCount: totalPages,
      isScanned: false,
      avgCharsPerPage: Math.round(avgCharsPerPage),
      chunks,
    };
  } finally {
    await pdfDoc.cleanup();
    await loadingTask.destroy();
  }
}
