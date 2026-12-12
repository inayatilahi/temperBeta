import { createBrowserClient } from "@supabase/ssr";
import { getSupabaseEnv } from "@/lib/env";

/**
 * Creates a Supabase client for Client Components.
 * Returns null if environment keys are not configured yet.
 */
export function createBrowserSupabaseClient() {
  const { url, publishableKey, isConfigured } = getSupabaseEnv();
  if (!isConfigured) {
    return null;
  }

  return createBrowserClient(url, publishableKey);
}
