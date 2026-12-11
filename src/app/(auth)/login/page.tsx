import { getSupabaseEnv } from "@/lib/env";
import { AuthShell } from "@/components/auth/AuthShell";
import { AuthForm } from "@/components/auth/AuthForm";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { isConfigured } = getSupabaseEnv();
  const params = await searchParams;
  const nextPath = params.next?.startsWith("/") ? params.next : "/app";

  return (
    <AuthShell
      codeLabel="ACCOUNT ACCESS"
      title="Welcome back."
      subtitle="Log in to open your syllabus ledger, sample papers, and PDF library."
    >
      <AuthForm mode="login" supabaseReady={isConfigured} nextPath={nextPath} />
    </AuthShell>
  );
}
