import Link from "next/link";
import { BrandMark } from "@/components/ui/BrandMark";

export function LandingFooter() {
  return (
    <footer className="mt-10 border-t border-[#2d2a25] bg-[#131210]">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-5 py-10 sm:flex-row sm:items-center sm:px-8">
        <BrandMark subtitle="STUDY ALMANAC · BUILT FOR CBSE & DELHI DOE STUDENTS" />

        <div className="flex flex-wrap items-center gap-6 font-mono text-[11px] uppercase tracking-[0.14em] text-[#827b70]">
          <Link href="/demo" className="hover:text-[#f0eae0]">
            Sandbox
          </Link>
          <Link href="/login" className="hover:text-[#f0eae0]">
            Log In
          </Link>
          <Link href="/privacy" className="hover:text-[#f0eae0]">
            Privacy
          </Link>
          <Link href="/terms" className="hover:text-[#f0eae0]">
            Terms
          </Link>
        </div>
      </div>
    </footer>
  );
}
