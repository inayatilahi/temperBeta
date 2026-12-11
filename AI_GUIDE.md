# AI_GUIDE.md — Architecture & Iteration Guide for Temper v1.0

Welcome, future AI or developer. Read this file **before** creating or editing files in this repository.

## 1. Source-of-Truth Specs
- Product & Scope Spec: `docs/01-product-spec.md`
- Dark Study Almanac UI & Motion Spec: `docs/02-ui-and-motion-spec.md`

Always honor the **DO NOT BUILD** list in `docs/01-product-spec.md`:
- No Calendar / weekly planner tab
- No Quick Notes scratchpad
- No subjective 1–5 confidence ratings
- No marking schemes in Exam Centre
- No fake XP, confetti, streaks, or mock/hardcoded student data
- No inline base64 PDFs (`> 10 KB` inline assets banned)
- No fake AI answers or clamped confidence percentages in Ask Temper

---

## 2. Tech Stack ($0 Public Stack)
- **Framework:** Next.js (App Router) + TypeScript + Tailwind CSS
- **Hosting:** Vercel Hobby (Single domain: `/`, `/login`, `/signup`, `/setup`, `/app/*`)
- **Backend:** Supabase (Auth + Postgres with Row Level Security + Object Storage)
- **PDF Search:** Client-side Mozilla `PDF.js` extraction + Okapi BM25 & N-gram matching (`src/lib/ngram.ts`)

---

## 3. Directory Map

```text
temper-v1/
├── AI_GUIDE.md                  # You are here
├── docs/                        # Product & UI specifications
├── supabase/
│   ├── migrations/              # SQL schema & RLS security rules
│   └── seed/                    # CBSE Class 9–12 master syllabus data
└── src/
    ├── app/
    │   ├── globals.css          # Dark Study Almanac tokens & paper surface utilities
    │   ├── layout.tsx           # Fonts (Newsreader, Plus Jakarta Sans, IBM Plex Mono)
    │   ├── page.tsx             # Part 1: Public Landing / Sales Page (/)
    │   ├── (auth)/              # Part 2: /login, /signup, /forgot-password
    │   ├── setup/               # Part 2: 3-Step Onboarding (/setup)
    │   └── app/                 # Part 3: Authenticated Dashboard (/app)
    │       ├── page.tsx         # Overview (Almanac + Micro-Widgets Grid)
    │       ├── syllabus/        # Interactive 4-Status Syllabus Ledger
    │       ├── exams/           # Sample Papers Exam Centre (No Marking Schemes)
    │       ├── library/         # Private PDF Library (15 MB cap, PDF.js)
    │       ├── ask/             # Ask Temper (BM25 + N-gram cited answers)
    │       └── settings/        # Account settings, stream edits, logout
    ├── components/
    │   ├── ui/                  # Shared primitives (HairlineCard, BrandMark, StatusPill, Skeleton)
    │   ├── layout/              # TopNav, MobileBottomNav, AppShell
    │   ├── landing/             # Landing page sections & live almanac preview
    │   ├── onboarding/          # 3-step onboarding flow
    │   ├── dashboard/           # Core Overview cards & Syllabus/Exam/Library views
    │   └── widgets/             # PLUGGABLE MICRO-WIDGETS (1 file per widget)
    │       └── widget-registry.ts
    └── lib/
        ├── supabase/            # Browser client, Server client, Middleware helper
        ├── storage.ts           # Storage abstraction (Supabase now, R2/Spaces-ready later)
        ├── pdf-extract.ts       # PDF.js page extraction + scanned PDF check
        ├── ngram.ts             # Tokenization, chunking, Okapi BM25 + N-gram scoring
        └── types.ts             # Shared TypeScript interfaces
```

---

## 4. Coding Rules for Safe Iteration
1. **Keep files focused and modular** (prefer `< 250` lines per file). Split large features into focused components.
2. **Respect the Dark Study Almanac Tokens** defined in `src/app/globals.css` (`--bg-canvas: #131210`, `--bg-card: #1A1815`, `--bg-contrast: #E8E0D0`, `--border-hairline: #2D2A25`, `--text-primary: #F0EAE0`). Never introduce neon gradients or unstyled default Tailwind blues.
3. **Adding a New Micro-Widget (2 Steps):**
   - Create `src/components/widgets/MyNewWidget.tsx` using `HairlineCard`.
   - Register it in `src/components/widgets/widget-registry.ts` with a unique `id`, `title`, `description`, and `defaultEnabled` flag.
4. **Database Security:** Every new Postgres table storing user data MUST enable Row Level Security (`ENABLE ROW LEVEL SECURITY`) with `auth.uid() = user_id` policies.
5. **Storage Abstraction:** All file upload/download/delete operations go through `src/lib/storage.ts`, never raw scattered SDK calls.
