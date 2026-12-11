/**
 * Safe environment helpers.
 * Keeps local preview resilient before Supabase keys are pasted into .env.local.
 */

export function getSupabaseEnv() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  const isConfigured =
    Boolean(url && anonKey) &&
    !url?.includes("your-project-id") &&
    !anonKey?.includes("your-supabase-anon-key");

  return {
    url: url ?? "",
    anonKey: anonKey ?? "",
    isConfigured,
  };
}

export function getSiteUrl(): string {
  return process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
}
