import Link from "next/link";
import { BrandMark } from "@/components/ui/BrandMark";
import { HairlineCard } from "@/components/ui/HairlineCard";

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-12 sm:px-8">
      <header className="flex items-center justify-between border-b border-[#2d2a25] pb-5">
        <BrandMark subtitle="PRIVACY POLICY" />
        <Link
          href="/"
          className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#beb6a8] hover:text-[#f0eae0]"
        >
          ← Back Home
        </Link>
      </header>

      <HairlineCard className="mt-8 space-y-5 p-7 text-sm leading-relaxed text-[#beb6a8]">
        <h1 className="font-serif text-3xl text-[#f0eae0]">Privacy Policy</h1>
        <p>
          Temper stores only the information required to run your personal study
          almanac: your account email, display name, selected CBSE class/stream
          and subjects, syllabus chapter statuses, study to-do tasks, test
          scores, exam dates, and PDF files you explicitly upload.
        </p>
        <p>
          All personal records and uploaded PDFs are isolated to your account
          using database Row Level Security and private storage path policies.
          Other students cannot browse, search, or download your uploaded notes.
        </p>
        <p>
          PDF text extraction and Ask Temper N-gram indexing run inside your
          browser; Temper does not sell your study data or send your private
          PDFs to third-party LLM training endpoints.
        </p>
        <p>
          You can permanently delete uploaded PDFs (along with their indexed
          text chunks) at any time in Library, or clear all stored study data
          (syllabus progress, exam dates, to-dos, test scores, PDFs, and local
          browser cache) inside Account Settings. Because Temper is currently in
          Public Beta, your authentication email record remains in Supabase Auth
          until full self-serve account deletion is added (after wiping data,
          simply log out).
        </p>
      </HairlineCard>
    </main>
  );
}
