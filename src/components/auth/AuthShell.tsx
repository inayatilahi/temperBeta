import type { ReactNode } from "react";
import Link from "next/link";
import { BrandMark } from "@/components/ui/BrandMark";
import { HairlineCard } from "@/components/ui/HairlineCard";

interface AuthShellProps {
  codeLabel: string;
  title: string;
  subtitle: string;
  children: ReactNode;
}

export function AuthShell({
  codeLabel,
  title,
  subtitle,
  children,
}: AuthShellProps) {
  return (
    <main className="mx-auto flex min-h-screen max-w-lg flex-col justify-between px-5 py-10">
      <header className="flex items-center justify-between border-b border-[#2d2a25] pb-4">
        <BrandMark subtitle="STUDENT ACCOUNT" />
        <Link
          href="/"
          className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#827b70] hover:text-[#f0eae0]"
        >
          ← Home
        </Link>
      </header>

      <HairlineCard className="paper-reveal my-10 p-6 sm:p-8">
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#c96a4b]">
          {codeLabel}
        </p>
        <h1 className="mt-2 font-serif text-3xl text-[#f0eae0]">{title}</h1>
        <p className="mt-2 text-sm text-[#beb6a8]">{subtitle}</p>
        <div className="mt-6">{children}</div>
      </HairlineCard>

      <footer className="border-t border-[#2d2a25] pt-4 text-center font-mono text-[10px] uppercase tracking-[0.14em] text-[#827b70]">
        temper. · isolated student accounts · zero fees
      </footer>
    </main>
  );
}
