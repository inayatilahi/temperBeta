import Link from "next/link";
import { BrandMark } from "@/components/ui/BrandMark";
import { HairlineCard } from "@/components/ui/HairlineCard";

export default function TermsPage() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-12 sm:px-8">
      <header className="flex items-center justify-between border-b border-[#2d2a25] pb-5">
        <BrandMark subtitle="TERMS OF SERVICE" />
        <Link
          href="/"
          className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#beb6a8] hover:text-[#f0eae0]"
        >
          ← Back Home
        </Link>
      </header>

      <HairlineCard className="mt-8 space-y-5 p-7 text-sm leading-relaxed text-[#beb6a8]">
        <h1 className="font-serif text-3xl text-[#f0eae0]">Terms of Service</h1>
        <p>
          Temper Public Beta is provided free of charge for CBSE and Delhi DoE
          students to organize their syllabus, practice sample question papers,
          and search their personal study PDFs. Because this is a Beta release,
          features and curated sample paper catalogs may evolve over time.
        </p>
        <p>
          You are responsible for ensuring you have the right to upload any PDF
          you store in your private PDF Vault, and uploads must remain within the
          15 MB per-file and free-account storage limits.
        </p>
        <p>
          Ask Temper retrieves excerpts strictly from your own uploaded PDFs and
          does not replace official CBSE/NCERT textbooks or classroom teachers.
        </p>
      </HairlineCard>
    </main>
  );
}
