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
    <header className="sticky top-0 z-30 border-b border-[#2d2a25] bg-[#131210]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <BrandMark subtitle="CBSE · CLASS 9–12" />

        <nav
          aria-label="Landing Navigation"
          className="hidden items-center gap-8 font-mono text-[11px] uppercase tracking-[0.16em] text-[#beb6a8] md:flex"
        >
          <a href="#preview" className="transition-colors hover:text-[#f0eae0]">
            Almanac
          </a>
          <a href="#features" className="transition-colors hover:text-[#f0eae0]">
            Features
          </a>
          <a href="#widgets" className="transition-colors hover:text-[#f0eae0]">
            Widgets
          </a>
          <a href="#faq" className="transition-colors hover:text-[#f0eae0]">
            FAQ
          </a>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {isAuthenticated ? (
            <Link
              href="/app"
              className="border border-[#c96a4b] bg-[#c96a4b] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#131210] transition-colors hover:bg-[#d87959]"
            >
              Open Dashboard →
            </Link>
          ) : (
            <>
              <Link
                href="/login"
                className="border border-[#2d2a25] bg-[#1a1815] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#f0eae0] transition-colors hover:border-[#433e36]"
              >
                Log In
              </Link>
              <Link
                href="/signup"
                className="border border-[#c9bfa9] bg-[#e8e0d0] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#161412] transition-colors hover:bg-[#f0eae0]"
              >
                Start Free
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          className="flex h-10 w-10 items-center justify-center border border-[#2d2a25] bg-[#1a1815] text-[#f0eae0] md:hidden"
        >
          {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {menuOpen ? (
        <div className="border-t border-[#2d2a25] bg-[#1a1815] px-5 py-5 md:hidden">
          <div className="flex flex-col gap-4 font-mono text-xs uppercase tracking-[0.14em] text-[#beb6a8]">
            <a href="#preview" onClick={() => setMenuOpen(false)}>
              Almanac Preview
            </a>
            <a href="#features" onClick={() => setMenuOpen(false)}>
              Features
            </a>
            <a href="#widgets" onClick={() => setMenuOpen(false)}>
              Widgets
            </a>
            <a href="#faq" onClick={() => setMenuOpen(false)}>
              FAQ
            </a>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-3 border-t border-[#2d2a25] pt-4">
            {isAuthenticated ? (
              <Link
                href="/app"
                className="col-span-2 border border-[#c96a4b] bg-[#c96a4b] py-2.5 text-center font-mono text-xs uppercase tracking-[0.14em] text-[#131210]"
              >
                Open Dashboard →
              </Link>
            ) : (
              <>
                <Link
                  href="/login"
                  className="border border-[#2d2a25] bg-[#131210] py-2.5 text-center font-mono text-xs uppercase tracking-[0.14em] text-[#f0eae0]"
                >
                  Log In
                </Link>
                <Link
                  href="/signup"
                  className="border border-[#c9bfa9] bg-[#e8e0d0] py-2.5 text-center font-mono text-xs uppercase tracking-[0.14em] text-[#161412]"
                >
                  Start Free
                </Link>
              </>
            )}
          </div>
        </div>
      ) : null}
    </header>
  );
}
