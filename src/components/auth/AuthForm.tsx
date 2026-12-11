"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createBrowserSupabaseClient } from "@/lib/supabase/client";

export type AuthMode = "login" | "signup" | "forgot" | "reset";

interface AuthFormProps {
  mode: AuthMode;
  supabaseReady: boolean;
  nextPath?: string;
}

export function AuthForm({ mode, supabaseReady, nextPath = "/app" }: AuthFormProps) {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [infoMsg, setInfoMsg] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    setInfoMsg(null);

    const supabase = createBrowserSupabaseClient();
    if (!supabase) {
      setErrorMsg(
        "Supabase keys are not configured yet. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to .env.local, or try the Interactive Sandbox."
      );
      return;
    }

    setLoading(true);
    try {
      const origin = window.location.origin;

      if (mode === "login") {
        const { error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });
        if (error) throw error;
        router.push(nextPath);
        router.refresh();
        return;
      }

      if (mode === "signup") {
        if (password.length < 8) {
          throw new Error("Password must be at least 8 characters long.");
        }
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            emailRedirectTo: `${origin}/auth/callback`,
            data: { full_name: fullName.trim() },
          },
        });
        if (error) throw error;

        if (data.session) {
          router.push("/setup");
          router.refresh();
          return;
        }

        setInfoMsg(
          "Account created! Check your email inbox for the verification link to continue to setup."
        );
        return;
      }

      if (mode === "forgot") {
        const { error } = await supabase.auth.resetPasswordForEmail(
          email.trim(),
          {
            redirectTo: `${origin}/auth/callback?next=/reset-password`,
          }
        );
        if (error) throw error;
        setInfoMsg(
          "Password reset instructions sent. Check your inbox and follow the link."
        );
        return;
      }

      if (mode === "reset") {
        if (password.length < 8) {
          throw new Error("New password must be at least 8 characters long.");
        }
        const { error } = await supabase.auth.updateUser({ password });
        if (error) throw error;
        setInfoMsg("Password updated. Redirecting to your almanac...");
        router.push("/app");
        router.refresh();
      }
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Authentication failed.";
      setErrorMsg(message);
    } finally {
      setLoading(false);
    }
  }

  async function handleGoogleAuth() {
    setErrorMsg(null);
    const supabase = createBrowserSupabaseClient();
    if (!supabase) {
      setErrorMsg("Connect Supabase keys first to enable Google sign-in.");
      return;
    }

    setLoading(true);
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    });
    if (error) {
      setErrorMsg(error.message);
      setLoading(false);
    }
  }

  return (
    <div className="space-y-5">
      {!supabaseReady ? (
        <div className="border border-[#c89b54]/50 bg-[#211f1b] p-3.5 text-xs leading-relaxed text-[#e0b872]">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em]">
            SUPABASE NOT CONNECTED YET
          </p>
          <p className="mt-1 text-[#beb6a8]">
            You can preview the full workspace right now in{" "}
            <Link href="/demo" className="underline text-[#f0eae0]">
              Interactive Sandbox Mode
            </Link>
            , or connect your free Supabase keys when ready for live accounts.
          </p>
        </div>
      ) : null}

      {errorMsg ? (
        <div
          role="alert"
          className="border border-[#c96a4b]/60 bg-[#c96a4b]/10 p-3 text-xs text-[#f0eae0]"
        >
          {errorMsg}
        </div>
      ) : null}

      {infoMsg ? (
        <div className="border border-[#7d9b76]/60 bg-[#7d9b76]/12 p-3 text-xs text-[#f0eae0]">
          {infoMsg}
        </div>
      ) : null}

      <form onSubmit={handleSubmit} className="space-y-4">
        {mode === "signup" ? (
          <div>
            <label
              htmlFor="auth-name"
              className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#827b70]"
            >
              Student Name
            </label>
            <input
              id="auth-name"
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="e.g., Aarav Sharma"
              className="mt-1.5 w-full border border-[#2d2a25] bg-[#131210] px-3.5 py-2.5 text-sm text-[#f0eae0] placeholder:text-[#666057] focus:border-[#c96a4b] focus:outline-none"
            />
          </div>
        ) : null}

        {mode !== "reset" ? (
          <div>
            <label
              htmlFor="auth-email"
              className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#827b70]"
            >
              Email Address
            </label>
            <input
              id="auth-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="mt-1.5 w-full border border-[#2d2a25] bg-[#131210] px-3.5 py-2.5 text-sm text-[#f0eae0] placeholder:text-[#666057] focus:border-[#c96a4b] focus:outline-none"
            />
          </div>
        ) : null}

        {mode === "login" || mode === "signup" || mode === "reset" ? (
          <div>
            <div className="flex items-center justify-between">
              <label
                htmlFor="auth-password"
                className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#827b70]"
              >
                {mode === "reset" ? "New Password" : "Password"}
              </label>
              {mode === "login" ? (
                <Link
                  href="/forgot-password"
                  className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#827b70] hover:text-[#f0eae0]"
                >
                  Forgot?
                </Link>
              ) : null}
            </div>
            <input
              id="auth-password"
              type="password"
              required
              autoComplete={
                mode === "login" ? "current-password" : "new-password"
              }
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimum 8 characters"
              className="mt-1.5 w-full border border-[#2d2a25] bg-[#131210] px-3.5 py-2.5 text-sm text-[#f0eae0] placeholder:text-[#666057] focus:border-[#c96a4b] focus:outline-none"
            />
          </div>
        ) : null}

        <button
          type="submit"
          disabled={loading}
          className="w-full border border-[#c9bfa9] bg-[#e8e0d0] py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-[#161412] transition-colors hover:bg-[#f0eae0] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading
            ? "Please wait..."
            : mode === "login"
            ? "Log In to Almanac"
            : mode === "signup"
            ? "Create Free Account"
            : mode === "forgot"
            ? "Send Reset Link"
            : "Update Password"}
        </button>
      </form>

      {mode === "login" || mode === "signup" ? (
        <>
          <div className="flex items-center gap-3">
            <div className="h-px flex-1 bg-[#2d2a25]" />
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#827b70]">
              OR
            </span>
            <div className="h-px flex-1 bg-[#2d2a25]" />
          </div>

          <button
            type="button"
            onClick={handleGoogleAuth}
            disabled={loading}
            className="w-full border border-[#2d2a25] bg-[#211f1b] py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-[#f0eae0] transition-colors hover:border-[#433e36] disabled:opacity-60"
          >
            Continue with Google
          </button>
        </>
      ) : null}

      <div className="border-t border-[#2d2a25] pt-4 text-center text-xs text-[#beb6a8]">
        {mode === "login" ? (
          <>
            New to Temper?{" "}
            <Link href="/signup" className="text-[#e8e0d0] underline">
              Create a free account
            </Link>
          </>
        ) : mode === "signup" ? (
          <>
            Already have an account?{" "}
            <Link href="/login" className="text-[#e8e0d0] underline">
              Log in
            </Link>
          </>
        ) : (
          <Link href="/login" className="text-[#e8e0d0] underline">
            Return to Log In
          </Link>
        )}
      </div>
    </div>
  );
}
