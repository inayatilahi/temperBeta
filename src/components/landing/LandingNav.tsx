"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { BrandMark } from "@/components/ui/BrandMark";

interface LandingNavProps {
  isAuthenticated: boolean;
}

export function LandingNav({ isAuthenticated }: LandingNavProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="glass-chrome sticky top-0 z-30 border-b">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5 sm:px-8">
        <BrandMark />

        <div className="hidden items-center gap-5 md:flex">
          <Link
            href="/demo"
            className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8a8276] transition-colors hover:text-[#f0eae0]"
          >
            Demo
          </Link>
          {isAuthenticated ? (
            <Link
              href="/app"
              className="glass-btn-primary rounded-full border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em]"
            >
              Dashboard →
            </Link>
          ) : (
            <>
              <Link
                href="/login"
                className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#c2b9aa] transition-colors hover:text-[#f0eae0]"
              >
                Log in
              </Link>
              <Link
                href="/signup"
                className="glass-btn-primary rounded-full border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em]"
              >
                Start free
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          className="glass-btn-ghost flex h-10 w-10 items-center justify-center rounded-xl border text-[#f0eae0] md:hidden"
        >
          {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {menuOpen ? (
        <div className="glass-inset border-t px-5 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            <Link
              href="/demo"
              onClick={() => setMenuOpen(false)}
              className="font-mono text-xs uppercase tracking-[0.14em] text-[#c2b9aa]"
            >
              Demo
            </Link>
            {isAuthenticated ? (
              <Link
                href="/app"
                className="glass-btn-primary rounded-full border py-2.5 text-center font-mono text-xs uppercase tracking-[0.14em]"
              >
                Dashboard →
              </Link>
            ) : (
              <div className="grid grid-cols-2 gap-2.5 pt-1">
                <Link
                  href="/login"
                  className="glass-btn-ghost rounded-full border py-2.5 text-center font-mono text-xs uppercase tracking-[0.14em] text-[#f0eae0]"
                >
                  Log in
                </Link>
                <Link
                  href="/signup"
                  className="glass-btn-primary rounded-full border py-2.5 text-center font-mono text-xs uppercase tracking-[0.14em]"
                >
                  Start free
                </Link>
              </div>
            )}
          </div>
        </div>
      ) : null}
    </header>
  );
}
