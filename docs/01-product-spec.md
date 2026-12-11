# Temper v1.0 — Master Product & Scope Spec (Updated with Widgets & $0 Stack)

**Status:** Phase 1 Complete — Ready for Build Execution  
**Brand Name:** Temper (`temper.`)  
**Target Audience:** CBSE / Delhi DoE Students — Class 9 to 12 (All Streams: General 9–10, Science, Commerce, Humanities/Arts)  
**Launch Model:** 100% Free at v1 Launch ($0 Stack via Vercel + Supabase + GitHub Student Developer Pack)  
**Build Mode:** Modular Next.js (App Router) + TypeScript + Tailwind CSS (AI-iterable architecture; NO single-file HTML monolith)

---

## 1. Core Product Identity & Navigation Architecture

Temper is a calm, honest, distraction-free **Study Almanac** for CBSE and Delhi DoE students.

### Primary 3-Part Website Structure
1. **Landing / Sales Page (`/`)**: Explains what Temper does within 15 seconds, previews real UI cards, states clearly that v1 is 100% free, and routes users to Sign Up / Log In (or straight to the Dashboard if already signed in).
2. **Account Creation & Onboarding (`/login`, `/signup`, `/setup`)**: Creates an isolated student account and collects only the minimum inputs needed to personalize the almanac (Class, Stream for 11–12, Subjects, and Next Major Exam Date).
3. **Dashboard (`/app`)**: Opens directly onto **Overview** (Study Almanac view) with a single persistent top navigation bar (and mobile bottom tab bar):
   - **Overview** (`/app`): Greeting, honest syllabus progress summary, next sitting stamp card, contrast exam countdown card, subject progress breakdown, and the customizable **Micro-Widgets Grid** (including the Notion-style Study To-Do List).
   - **Syllabus** (`/app/syllabus`): Full interactive Syllabus Ledger across the student's chosen subjects.
   - **Exams** (`/app/exams`): Curated Sample Paper Exam Centre (Delhi DoE + high-quality sources, zero marking schemes).
   - **Library** (`/app/library`): Private per-user PDF Vault (up to 15 MB per file).
   - **Ask Temper** (`/app/ask`): Grounded N-Gram + BM25 search across the student's uploaded PDFs.

---

## 2. Explicit "DO NOT BUILD" Guardrail List

To prevent AI feature creep, slow page loads, and clutter, the following remain **strictly excluded** from Temper v1.0:
- **NO** Calendar or weekly timetable planner tab.
- **NO** bloated Kanban/project-management board (only the clean Notion-style List To-Do widget).
- **NO** Quick Notes or scratchpad widget.
- **NO** Subjective Confidence Rating (`1–5` scale removed from both Overview and Syllabus Ledger).
- **NO** Marking Schemes in Exam Centre.
- **NO** Fake XP points, confetti animations, badges, or streaks.
- **NO** Hardcoded inline base64 PDFs inside HTML or JavaScript bundles (ban all inline base64 assets `> 10 KB`).
- **NO** Fake AI answers, simulated typing animations, or clamped/fabricated confidence percentages (`48%–99%`).
- **NO** Synthetic/auto-generated fake question papers.
- **NO** Fake 5-star testimonials or invented social proof on the Landing Page.
- **NO** Billing / paywalls / payment gateways in v1 (100% free launch).

---

## 3. Core Feature Specifications

### Feature 1: Overview & Interactive Syllabus Tracker
- **Curriculum Scope:** Class 9, Class 10, Class 11, and Class 12 across **all streams** (Science, Commerce, Humanities/Arts) using official CBSE subject groupings and codes.
- **4-State Objective Status Cycle:** Every chapter/topic cycles cleanly through:
  1. `Not started`
  2. `In progress`
  3. `Not revised` *(studied once, pending revision)*
  4. `Revised`
- **No Confidence Rating:** Removed completely to keep tracking strictly objective.
- **Objective Percentage Calculation (`% tempered`):**
  - `Math.round((Revised Count / Total Chapters) * 100)` — only fully `Revised` chapters count toward `% tempered`.
  - **Term at a Glance Strip (Overview Card 01):** Displays all 4 objective counts side by side (`Revised`, `Not Revised`, `In Progress`, `Not Started`).
- **Ledger Controls:**
  - Filters: `All`, `Not started`, `In progress`, `Not revised`, `Revised`.
  - Instant search bar (`Find a topic`).
  - Expandable/collapsible subject accordions (`+ Expand All` / `- Collapse All`).
  - Segmented per-subject visual progress bars and ability to attach/open linked personal PDFs per chapter.

### Feature 2: Personal PDF Library (Private Vault)
- **File Rules:** `.pdf` only, strict **15 MB maximum per uploaded file** (checked client-side and enforced on storage bucket).
- **Storage & Caching:**
  - Stored privately per user (`user_id/file.pdf`) protected by Row Level Security / signed access rules.
  - Abstracted behind `src/lib/storage.ts` so Supabase Free Storage (1 GB) can later be swapped to DigitalOcean Spaces ($200 Student Pack credit) or Cloudflare R2 without changing UI code.
  - Locally cached in browser `IndexedDB` after first read for fast reopening on slow 4G.
- **Text Extraction & Scanned PDFs:**
  - Client-side extraction via **Mozilla PDF.js** on upload.
  - **Scanned / image-only PDFs are accepted** as long as they are under `15 MB`.
  - If extracted text averages `< 30` characters per page, stored normally for reading and tagged `Scanned PDF · Readable, not text-searchable`.
- **Clean Deletion:** Removes cloud file, deletes database text chunks, clears local cache, and unlinks chapter attachments.

### Feature 3: Exam Centre (Sample Papers)
- **Sources:** Curated sample papers from **Delhi Directorate of Education (DoE)** and other high-quality official/academic sources.
- **No Marking Schemes:** Question/sample paper PDFs only.
- **Organization & Filtering:** Auto-filtered by the student's Class and Stream, plus Subject, Source (`DoE`, `CBSE`, etc.), and Paper Type (`Mid-Term`, `Pre-Board`, `Annual`, `Sample Paper`).
- **Delivery:** Public read-only storage via CDN URLs, indexed in database table `exam_papers` so adding papers requires zero code changes. Includes an optional clean Exam Practice Timer.

### Feature 4: Ask Temper (Grounded N-Gram + BM25 Search)
- **Retrieval Pipeline:**
  1. Per-page text extraction via `PDF.js`.
  2. Overlapping ~120-word passages (`20-word` overlap) saved in `pdf_chunks`.
  3. Normalization, stopword removal, 1/2/3-gram indexing, and **Okapi BM25 + phrase bonus** ranking.
- **Concise Segment Output:** Returns only a small, tight snippet from the best-matching passage paired with filename, exact page number, matched N-grams, and **"Open Page X in Reader"**.
- **Strict Low-Confidence Cutoff (No Answer Rule):** Below threshold, displays **no answer** — only an honest message that no confident match was found.

---

## 4. Micro-Widgets Suite (All 6 Selected — Pluggable Registry)

All 6 micro-widgets live in `src/components/widgets/` as independent, self-contained modules registered in a single `widget-registry.ts` file (with per-user show/hide toggles saved in profile preferences):

1. **Notion-Style Study To-Do List (`TodoListWidget`)**:
   - Clean horizontal list rows modeled on Notion's List database: status checkbox (`To Do` / `Doing` / `Done`), inline editable title, optional Subject tag pill, optional target Due Date, quick `+ New task` bar, and Active/Completed filter. Synced per user in Postgres.
2. **Minimal Study / Focus Timer (`FocusTimerWidget`)**:
   - Clean editorial stopwatch + `25m` / `50m` presets in dark/terracotta styling (zero fake XP or distracting animations).
3. **Smart "Next Up to Revise" Cue (`NextRevisionWidget`)**:
   - Automatically surfaces up to 3 chapters from the student's real syllabus marked `Not revised` or `In progress` (zero manual configuration).
4. **Honest Exam Pace Calculator (`ExamPaceWidget`)**:
   - Objective countdown math derived from remaining unrevised chapters and days left until the next exam sitting.
5. **Objective Score Log (`ScoreLogWidget`)**:
   - Compact ledger to record real practice/school test marks (e.g., `68 / 80`) per subject and compute true historical average %.
6. **Recent Files Shortcut (`RecentFilesWidget`)**:
   - One-click resume for the student's last 3 opened personal PDFs or sample papers.

---

## 5. Launch Tier & $0 GitHub Student Pack Guardrails

- **Pricing at Launch:** **100% Free** for all students.
- **Stack:** Next.js App Router (Vercel Hobby) + Supabase Free Tier (Auth, Postgres + RLS, Storage) + Free Student Pack Domain (`.me` / `.tech` via Namecheap / Name.com / Get.tech).
- **Storage Guardrails on Free Launch:** `15 MB` max single file; configurable per-user quota (e.g., max `8` PDFs or `50 MB` total per free user initially on Supabase's 1 GB free bucket, ready to scale via `src/lib/storage.ts`).
