import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import { getSupabaseEnv } from "@/lib/env";
import { loadLiveWorkspace } from "@/lib/workspace-data";
import { WorkspaceProvider } from "@/components/layout/WorkspaceContext";
import { AppShell } from "@/components/layout/AppShell";

export const dynamic = "force-dynamic";

export default async function AppLayout({
  children,
}: {
  children: ReactNode;
}) {
  const { isConfigured } = getSupabaseEnv();
  if (!isConfigured) {
    redirect("/demo");
  }

  const snapshot = await loadLiveWorkspace();
  if (!snapshot) {
    redirect("/login");
  }

  return (
    <WorkspaceProvider initial={snapshot}>
      <AppShell basePath="/app">{children}</AppShell>
    </WorkspaceProvider>
  );
}
