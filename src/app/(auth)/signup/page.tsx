import { getSupabaseEnv } from "@/lib/env";
import { AuthShell } from "@/components/auth/AuthShell";
import { AuthForm } from "@/components/auth/AuthForm";

export default function SignupPage() {
  const { isConfigured } = getSupabaseEnv();

  return (
    <AuthShell
      codeLabel="FREE STUDENT ACCOUNT"
      title="Start your almanac."
      subtitle="Takes under a minute. Completely free for CBSE Classes 9–12."
    >
      <AuthForm mode="signup" supabaseReady={isConfigured} />
    </AuthShell>
  );
}
