import type { AskTemperMatch } from "@/lib/types";

const STOPWORDS = new Set([
  "a", "an", "and", "are", "as", "at", "be", "between", "by", "can", "compare",
  "define", "describe", "did", "do", "does", "explain", "for", "from", "give",
  "had", "has", "have", "how", "in", "into", "is", "it", "its", "list", "many",
  "meaning", "note", "notes", "of", "on", "or", "short", "state", "that", "the",
  "their", "then", "there", "these", "they", "this", "to", "was", "were", "what",
  "when", "where", "which", "who", "why", "will", "with", "write", "your",
]);

export interface SearchableChunk {
  id: string;
  pdfId: string;
  fileName: string;
  pageNo: number;
  chunkIndex: number;
  chunkText: string;
}

export function normalizeWords(raw: string): string[] {
  return raw
    .toLowerCase()
    .replace(/[^a-z0-9\s]+/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 1 && !STOPWORDS.has(w));
}

export function buildNgrams(tokens: string[], size: 2 | 3): string[] {
  const grams: string[] = [];
  for (let i = 0; i <= tokens.length - size; i += 1) {
    grams.push(tokens.slice(i, i + size).join(" "));
  }
  return grams;
}

/** Split one page's text into ~120-word passages with 20-word overlap. */
export function chunkPageText(
  pageText: string,
  wordsPerChunk = 120,
  overlapWords = 20
): string[] {
  const words = pageText.replace(/\s+/g, " ").trim().split(" ").filter(Boolean);
  if (words.length === 0) return [];
  if (words.length <= wordsPerChunk) return [words.join(" ")];

  const step = Math.max(1, wordsPerChunk - overlapWords);
  const chunks: string[] = [];
  for (let start = 0; start < words.length; start += step) {
    const slice = words.slice(start, start + wordsPerChunk);
    if (slice.length > 0) chunks.push(slice.join(" "));
    if (start + wordsPerChunk >= words.length) break;
  }
  return chunks;
}

/**
 * Extracts only the tightest relevant segment from a matched passage
 * (honoring the spec rule: return only a concise segment, never walls of text).
 */
export function buildTightExcerpt(
  chunkText: string,
  queryTerms: string[],
  maxLength = 250
): string {
  const cleaned = chunkText.replace(/\s+/g, " ").trim();
  if (cleaned.length <= maxLength) return cleaned;

  const sentences = cleaned.split(/(?<=[.!?])\s+/);
  if (sentences.length > 1) {
    let bestIdx = 0;
    let bestHits = -1;

    for (let i = 0; i < sentences.length; i += 1) {
      const lower = sentences[i].toLowerCase();
      let hits = 0;
      for (const term of queryTerms) {
        if (lower.includes(term)) hits += 1;
      }
      if (hits > bestHits) {
        bestHits = hits;
        bestIdx = i;
      }
    }

    let segment = sentences[bestIdx];
    if (segment.length < 130 && bestIdx + 1 < sentences.length) {
      const combined = `${segment} ${sentences[bestIdx + 1]}`;
      if (combined.length <= maxLength + 40) segment = combined;
    }
    if (segment.length <= maxLength) return segment;
    return `${segment.slice(0, maxLength - 1).trimEnd()}…`;
  }

  const lower = cleaned.toLowerCase();
  let anchor = 0;
  for (const term of queryTerms) {
    const pos = lower.indexOf(term);
    if (pos >= 0) {
      anchor = Math.max(0, pos - 60);
      break;
    }
  }
  const snippet = cleaned.slice(anchor, anchor + maxLength).trim();
  return `${anchor > 0 ? "…" : ""}${snippet}${
    anchor + maxLength < cleaned.length ? "…" : ""
  }`;
}

/**
 * Okapi BM25 + 2-gram / 3-gram phrase boost.
 * Strictly returns [] if top match score falls below minScoreThreshold (no fake answers).
 */
export function rankChunksWithBm25(
  query: string,
  chunks: SearchableChunk[],
  options: { minScoreThreshold?: number; maxResults?: number } = {}
): AskTemperMatch[] {
  const minScoreThreshold = options.minScoreThreshold ?? 3.5;
  const maxResults = options.maxResults ?? 3;

  const queryTokens = Array.from(new Set(normalizeWords(query)));
  if (queryTokens.length === 0 || chunks.length === 0) {
    return [];
  }

  const queryBigrams = Array.from(new Set(buildNgrams(normalizeWords(query), 2)));
  const queryTrigrams = Array.from(new Set(buildNgrams(normalizeWords(query), 3)));

  const tokenizedDocs = chunks.map((chunk) => {
    const tokens = normalizeWords(chunk.chunkText);
    const tf = new Map<string, number>();
    for (const tok of tokens) tf.set(tok, (tf.get(tok) ?? 0) + 1);
    return {
      chunk,
      tokens,
      length: tokens.length,
      tf,
      bigramSet: new Set(buildNgrams(tokens, 2)),
      trigramSet: new Set(buildNgrams(tokens, 3)),
    };
  });

  const N = tokenizedDocs.length;
  const avgDL =
    tokenizedDocs.reduce((sum, doc) => sum + doc.length, 0) / Math.max(1, N);

  const docFreq = new Map<string, number>();
  for (const term of queryTokens) {
    let df = 0;
    for (const doc of tokenizedDocs) {
      if ((doc.tf.get(term) ?? 0) > 0) df += 1;
    }
    docFreq.set(term, df);
  }

  const k1 = 1.5;
  const b = 0.75;
  const scored: AskTemperMatch[] = [];

  for (const doc of tokenizedDocs) {
    if (doc.length === 0) continue;

    let bm25Score = 0;
    const matchedTerms: string[] = [];

    for (const term of queryTokens) {
      const tf = doc.tf.get(term) ?? 0;
      if (tf === 0) continue;

      const df = docFreq.get(term) ?? 0;
      const idf = Math.log(1 + (N - df + 0.5) / (df + 0.5));
      const num = tf * (k1 + 1);
      const den = tf + k1 * (1 - b + (b * doc.length) / Math.max(1, avgDL));
      bm25Score += idf * (num / den);
      matchedTerms.push(term);
    }

    if (matchedTerms.length === 0) continue;

    const matchedBigrams = queryBigrams.filter((bg) => doc.bigramSet.has(bg));
    const matchedTrigrams = queryTrigrams.filter((tg) => doc.trigramSet.has(tg));

    const totalScore =
      bm25Score + matchedBigrams.length * 3.0 + matchedTrigrams.length * 5.0;

    if (totalScore < minScoreThreshold) continue;

    const matchedNgrams = Array.from(
      new Set([...matchedTrigrams, ...matchedBigrams, ...matchedTerms])
    ).slice(0, 6);

    scored.push({
      pdfId: doc.chunk.pdfId,
      fileName: doc.chunk.fileName,
      pageNo: doc.chunk.pageNo,
      excerpt: buildTightExcerpt(doc.chunk.chunkText, queryTokens),
      matchedNgrams,
      score: Number(totalScore.toFixed(2)),
    });
  }

  scored.sort((a, b) => b.score - a.score);

  // Deduplicate adjacent chunks from the exact same PDF + page
  const deduped: AskTemperMatch[] = [];
  const seenKeys = new Set<string>();
  for (const item of scored) {
    const key = `${item.pdfId}:${item.pageNo}`;
    if (seenKeys.has(key)) continue;
    seenKeys.add(key);
    deduped.push(item);
    if (deduped.length >= maxResults) break;
  }

  return deduped;
}
