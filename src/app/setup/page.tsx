import { redirect } from "next/navigation";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { getSupabaseEnv } from "@/lib/env";
import { SetupWizard } from "@/components/onboarding/SetupWizard";
import { getErrorMessage } from "@/lib/errors";

export const dynamic = "force-dynamic";

export default async function SetupPage() {
  const { isConfigured } = getSupabaseEnv();
  const supabase = await createServerSupabaseClient();

  if (!isConfigured || !supabase) {
    return (
      <SetupWizard
        userId="sandbox"
        initialName="Student"
        supabaseReady={false}
      />
    );
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: profile, error: profileErr } = await supabase
    .from("profiles")
    .select("full_name, setup_done")
    .eq("id", user.id)
    .maybeSingle();

  if (profile?.setup_done) {
    redirect("/app");
  }

  const metaName =
    (user.user_metadata?.full_name as string | undefined) ??
    (user.user_metadata?.name as string | undefined) ??
    "";

  const initialError = profileErr
    ? `Database check failed (${getErrorMessage(profileErr, "Schema missing")}). Make sure supabase/SETUP_ALL.sql has been executed in Supabase SQL Editor.`
    : null;

  return (
    <SetupWizard
      userId={user.id}
      initialName={profile?.full_name || metaName}
      supabaseReady={true}
      initialError={initialError}
    />
  );
}
