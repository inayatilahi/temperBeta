import { getSupabaseEnv } from "@/lib/env";
import { AuthShell } from "@/components/auth/AuthShell";
import { AuthForm } from "@/components/auth/AuthForm";

export default function ForgotPasswordPage() {
  const { isConfigured } = getSupabaseEnv();

  return (
    <AuthShell
      codeLabel="PASSWORD RECOVERY"
      title="Reset your password."
      subtitle="Enter your email address and we will send a recovery link."
    >
      <AuthForm mode="forgot" supabaseReady={isConfigured} />
    </AuthShell>
  );
}
