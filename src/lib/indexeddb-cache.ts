/**
 * Zero-dependency IndexedDB cache for offline PDF re-reads and sandbox chunks.
 */

const DB_NAME = "temper_local_cache_v1";
const DB_VERSION = 1;
const STORE_BLOBS = "pdf_blobs";
const STORE_CHUNKS = "sandbox_chunks";

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === "undefined") {
      reject(new Error("IndexedDB unavailable"));
      return;
    }
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_BLOBS)) {
        db.createObjectStore(STORE_BLOBS);
      }
      if (!db.objectStoreNames.contains(STORE_CHUNKS)) {
        db.createObjectStore(STORE_CHUNKS);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function putCachedPdfBlob(pdfId: string, blob: Blob): Promise<void> {
  try {
    const db = await openDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_BLOBS, "readwrite");
      tx.objectStore(STORE_BLOBS).put(blob, pdfId);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // Graceful no-op in restricted/private browsing contexts
  }
}

export async function getCachedPdfBlob(pdfId: string): Promise<Blob | null> {
  try {
    const db = await openDb();
    return await new Promise<Blob | null>((resolve) => {
      const tx = db.transaction(STORE_BLOBS, "readonly");
      const req = tx.objectStore(STORE_BLOBS).get(pdfId);
      req.onsuccess = () => resolve((req.result as Blob | undefined) ?? null);
      req.onerror = () => resolve(null);
    });
  } catch {
    return null;
  }
}

export async function deleteCachedPdfBlob(pdfId: string): Promise<void> {
  try {
    const db = await openDb();
    await new Promise<void>((resolve) => {
      const tx = db.transaction([STORE_BLOBS, STORE_CHUNKS], "readwrite");
      tx.objectStore(STORE_BLOBS).delete(pdfId);
      tx.objectStore(STORE_CHUNKS).delete(pdfId);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  } catch {
    // Graceful no-op
  }
}

export interface CachedChunkRecord {
  pageNo: number;
  chunkIndex: number;
  chunkText: string;
}

export async function putSandboxChunks(
  pdfId: string,
  chunks: CachedChunkRecord[]
): Promise<void> {
  try {
    const db = await openDb();
    await new Promise<void>((resolve) => {
      const tx = db.transaction(STORE_CHUNKS, "readwrite");
      tx.objectStore(STORE_CHUNKS).put(chunks, pdfId);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  } catch {
    // Graceful no-op
  }
}

export async function getSandboxChunks(
  pdfId: string
): Promise<CachedChunkRecord[]> {
  try {
    const db = await openDb();
    return await new Promise<CachedChunkRecord[]>((resolve) => {
      const tx = db.transaction(STORE_CHUNKS, "readonly");
      const req = tx.objectStore(STORE_CHUNKS).get(pdfId);
      req.onsuccess = () =>
        resolve((req.result as CachedChunkRecord[] | undefined) ?? []);
      req.onerror = () => resolve([]);
    });
  } catch {
    return [];
  }
}

export async function clearAllLocalCache(): Promise<void> {
  try {
    const db = await openDb();
    await new Promise<void>((resolve) => {
      const tx = db.transaction([STORE_BLOBS, STORE_CHUNKS], "readwrite");
      tx.objectStore(STORE_BLOBS).clear();
      tx.objectStore(STORE_CHUNKS).clear();
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  } catch {
    // Graceful no-op
  }
}
