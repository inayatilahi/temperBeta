"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  FileText,
  FolderOpen,
  LayoutGrid,
  Search,
  Settings,
  X,
} from "lucide-react";
import { BrandMark } from "@/components/ui/BrandMark";
import { useWorkspace } from "@/components/layout/WorkspaceContext";

interface AppShellProps {
  basePath?: "/app" | "/demo";
  children: ReactNode;
}

export function AppShell({ basePath = "/app", children }: AppShellProps) {
  const pathname = usePathname();
  const {
    mode,
    profile,
    chapters,
    examPapers,
    errorBanner,
    clearError,
  } = useWorkspace();

  const navItems = [
    { label: "Overview", href: basePath, icon: LayoutGrid, badge: null },
    {
      label: "Syllabus",
      href: `${basePath}/syllabus`,
      icon: BookOpen,
      badge: chapters.length,
    },
    {
      label: "Exams",
      href: `${basePath}/exams`,
      icon: FileText,
      badge: examPapers.length > 0 ? examPapers.length : null,
    },
    {
      label: "Library",
      href: `${basePath}/library`,
      icon: FolderOpen,
      badge: null,
    },
    {
      label: "Ask Temper",
      href: `${basePath}/ask`,
      icon: Search,
      badge: null,
    },
  ];

  const streamLabel =
    profile.class_code === "9" || profile.class_code === "10"
      ? "CBSE"
      : (profile.stream ?? "").toUpperCase();

  const initials = (profile.full_name || "S").slice(0, 1).toUpperCase();

  function isActive(href: string) {
    if (href === basePath) return pathname === basePath;
    return pathname.startsWith(href);
  }

  return (
    <div className="min-h-screen pb-20 md:pb-10">
      {mode === "sandbox" ? (
        <div className="border-b border-[#c9bfa9]/40 bg-[#e8e0d0] px-4 py-1.5 text-center font-mono text-[10px] uppercase tracking-[0.14em] text-[#161412]">
          SANDBOX PREVIEW · LOCAL MEMORY ONLY ·{" "}
          <Link href="/signup" className="font-semibold underline">
            CREATE FREE ACCOUNT
          </Link>
        </div>
      ) : null}

      <header className="sticky top-0 z-30 border-b border-[#2d2a25] bg-[#131210]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-4 px-5 sm:px-8">
          <div className="shrink-0">
            <BrandMark
              href={basePath}
              subtitle={`ALMANAC · ${profile.term_label}`}
            />
          </div>

          <nav
            aria-label="Dashboard Navigation"
            className="hidden items-center gap-4 lg:gap-6 md:flex"
          >
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative flex h-16 shrink-0 whitespace-nowrap items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                    active
                      ? "text-[#f0eae0]"
                      : "text-[#827b70] hover:text-[#beb6a8]"
                  }`}
                >
                  <span>{item.label}</span>
                  {item.badge !== null ? (
                    <span className="text-[10px] text-[#827b70]">
                      {item.badge}
                    </span>
                  ) : null}
                  {active ? (
                    <span className="absolute inset-x-0 bottom-0 h-0.5 bg-[#c96a4b]" />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-3">
            <span className="hidden whitespace-nowrap items-center gap-2 border border-[#2d2a25] bg-[#1a1815] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#beb6a8] xl:inline-flex">
              <span className="h-1.5 w-1.5 bg-[#7d9b76]" aria-hidden="true" />
              IN PROGRESS
            </span>

            <Link
              href={basePath === "/app" ? "/app/settings" : "/signup"}
              className="flex shrink-0 items-center gap-2.5 border border-[#2d2a25] bg-[#1a1815] px-2.5 py-1.5 transition-colors hover:border-[#433e36]"
              title={
                basePath === "/app"
                  ? "Account & Track Settings"
                  : "Create Free Account"
              }
            >
              <span className="flex h-6 w-6 shrink-0 items-center justify-center border border-[#2d2a25] bg-[#211f1b] font-serif text-xs text-[#f0eae0]">
                {initials}
              </span>
              <span className="hidden whitespace-nowrap text-left sm:block">
                <span className="block text-xs leading-none text-[#f0eae0]">
                  {profile.full_name || "Student"}
                </span>
                <span className="mt-1 block font-mono text-[9px] uppercase tracking-[0.12em] text-[#827b70]">
                  CLASS {profile.class_code ?? "12"} · {streamLabel}
                </span>
              </span>
              <Settings className="h-3.5 w-3.5 shrink-0 text-[#827b70]" />
            </Link>
          </div>
        </div>
      </header>

      {errorBanner ? (
        <div
          role="alert"
          className="mx-auto mt-4 flex max-w-[1320px] items-center justify-between border border-[#c96a4b] bg-[#c96a4b]/15 px-5 py-2.5 text-xs text-[#f0eae0] sm:px-8"
        >
          <span>{errorBanner}</span>
          <button
            type="button"
            onClick={clearError}
            aria-label="Dismiss error"
            className="p-1 text-[#f0eae0] hover:opacity-80"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      ) : null}

      <main className="mx-auto max-w-[1320px] px-5 pt-7 sm:px-8">
        {children}
      </main>

      <nav
        aria-label="Mobile Navigation"
        className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 border-t border-[#2d2a25] bg-[#131210]/95 backdrop-blur-sm md:hidden"
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex min-h-[54px] flex-col items-center justify-center gap-1 font-mono text-[9px] uppercase tracking-[0.08em] ${
                active ? "text-[#c96a4b]" : "text-[#827b70]"
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{item.label === "Ask Temper" ? "Ask" : item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
