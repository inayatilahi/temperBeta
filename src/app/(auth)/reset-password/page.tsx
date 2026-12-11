import { getSupabaseEnv } from "@/lib/env";
import { AuthShell } from "@/components/auth/AuthShell";
import { AuthForm } from "@/components/auth/AuthForm";

export default function ResetPasswordPage() {
  const { isConfigured } = getSupabaseEnv();

  return (
    <AuthShell
      codeLabel="PASSWORD RECOVERY"
      title="Choose a new password."
      subtitle="Pick a password with at least 8 characters."
    >
      <AuthForm mode="reset" supabaseReady={isConfigured} />
    </AuthShell>
  );
}
