/**
 * Safe environment helpers.
 * Keeps local preview resilient before Supabase keys are pasted into .env.local.
 */

export function getSupabaseEnv() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const publishableKey =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  const isConfigured =
    Boolean(url && publishableKey) &&
    !url?.includes("your-project-id") &&
    !url?.includes("your-project-ref") &&
    !publishableKey?.includes("your-supabase-anon-key") &&
    !publishableKey?.includes("sb_publishable_your");

  return {
    url: url ?? "",
    publishableKey: publishableKey ?? "",
    anonKey: publishableKey ?? "",
    isConfigured,
  };
}

export function getSiteUrl(): string {
  return process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
}
