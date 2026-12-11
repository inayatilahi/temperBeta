import type { ReactNode } from "react";
import { buildSandboxWorkspace } from "@/lib/workspace-data";
import { WorkspaceProvider } from "@/components/layout/WorkspaceContext";
import { AppShell } from "@/components/layout/AppShell";

export default function DemoLayout({ children }: { children: ReactNode }) {
  const sandbox = buildSandboxWorkspace();

  return (
    <WorkspaceProvider initial={sandbox}>
      <AppShell basePath="/demo">{children}</AppShell>
    </WorkspaceProvider>
  );
}
