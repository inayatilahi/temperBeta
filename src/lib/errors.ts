/**
 * Extracts a human-readable error message from both native Error instances and
 * Supabase PostgREST / Storage plain error objects.
 */
export function getErrorMessage(err: unknown, fallback: string): string {
  if (err instanceof Error && err.message) {
    return err.message;
  }

  if (err && typeof err === "object") {
    const record = err as Record<string, unknown>;
    const msg = typeof record.message === "string" ? record.message.trim() : "";
    const code = typeof record.code === "string" ? record.code.trim() : "";
    const details =
      typeof record.details === "string" ? record.details.trim() : "";
    const hint = typeof record.hint === "string" ? record.hint.trim() : "";

    if (msg) {
      const parts = [code ? `[${code}]` : "", msg, details || hint];
      return parts.filter(Boolean).join(" ");
    }
  }

  return fallback;
}
