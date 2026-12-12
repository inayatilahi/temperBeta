import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import { getSupabaseEnv } from "@/lib/env";
import { loadLiveWorkspaceState } from "@/lib/workspace-data";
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

  const state = await loadLiveWorkspaceState();
  if (state.status === "unauthenticated") {
    redirect("/login");
  }
  if (state.status === "needs_setup") {
    redirect("/setup");
  }

  const { snapshot } = state;
  const providerKey = [
    snapshot.profile.id,
    snapshot.profile.class_code ?? "",
    snapshot.profile.stream ?? "",
    snapshot.profile.selected_subjects.join(","),
    snapshot.profile.updated_at,
  ].join(":");

  return (
    <WorkspaceProvider key={providerKey} initial={snapshot}>
      <AppShell basePath="/app">{children}</AppShell>
    </WorkspaceProvider>
  );
}
