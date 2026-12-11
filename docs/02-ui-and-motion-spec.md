# Temper v1.0 — UI, Visual System & Motion Spec (Step 13 Freeze)

**Status:** Phase 1, Part 1B Complete (Finalized through Step 13)  
**Visual Theme:** Dark Editorial Study Almanac (Warm archival obsidian paper, thin hairline rules, high-contrast focal card, muted terracotta/ochre/sage accents)  
**Scope:** Shared across Part 1 (`/` Landing), Part 2 (`/login`, `/signup`, `/setup`), and Part 3 (`/app` Dashboard)

---

## 1. Dark Editorial Color System (Step 7 Freeze)

Unlike harsh `#000000` neon-dark themes, Temper translates the warm paper Study Almanac aesthetic into a calm, warm charcoal dark theme built for long evening study sessions.

### Surface & Border Tokens
- `--bg-canvas`: `#131210` — Warm obsidian archival paper background.
- `--bg-grid-dot`: `rgba(240, 234, 224, 0.03)` — Ultra-subtle 24px architectural grid/paper texture.
- `--bg-card`: `#1A1815` — Primary card surface (Syllabus Progress, Subjects, Syllabus Ledger).
- `--bg-card-inset`: `#211F1B` — Recessed warm panel (used for `Term at a Glance` strip, code pills, search bar).
- `--border-hairline`: `#2D2A25` (`1px solid`) — Signature crisp hairline dividers.
- `--border-hover`: `#433E36` — Subtle border lift on interactive cards and buttons.

### Contrast Focal Card (`02 — Exam Countdown` & `Next Sitting` Stamp)
- **Primary Spec (Inverted Warm Archival Linen — Editorial Print Contrast):**
  - `--bg-contrast`: `#E8E0D0` — Muted warm parchment (softened ~30% vs pure white to avoid night glare while preserving the exact visual anchor inversion of the Study Almanac screenshot).
  - `--text-contrast-primary`: `#161412` — Deep archival ink.
  - `--text-contrast-muted`: `#5E574D` — Muted warm slate for dates and milestone metadata.
  - `--border-contrast`: `#C9BFA9` — Subtle edge definition.
- **Note for Review:** If you ever decide during UI building that you want the Exam Countdown card to remain dark instead of inverted parchment, switching `--bg-contrast` to `#0C0B0A` with a `#C96A4B` top accent rule takes one token edit.

### Ink & Typography Tokens on Dark Surfaces
- `--text-primary`: `#F0EAE0` — Warm cream paper ink (greetings, hero `%`, headings, active titles).
- `--text-secondary`: `#BEB6A8` — Warm stone (body copy, pace notes, chapter subtitles).
- `--text-muted`: `#827B70` — Aged ash (uppercase monospace section indices like `01 — SYLLABUS PROGRESS`, timestamps).

### Muted Subject & Status Accent Palette (Tuned for Dark Charcoal Contrast)
- `--accent-terracotta`: `#C96A4B` — Primary progress bar fill, active highlight, primary CTA accent.
- `--accent-sage`: `#7D9B76` — `Revised` status pill & completed subject accent.
- `--accent-ochre`: `#C89B54` — `In progress` status pill & warm subject accent.
- `--accent-slate`: `#6E8CA0` — `Not revised` status pill & cool subject accent.
- `--accent-plum`: `#9E7B82` — Secondary subject accent.
- `--track-empty`: `#2B2823` with diagonal hatch `repeating-linear-gradient(-45deg, transparent 0 4px, rgba(240,234,224,0.08) 4px 5px)` — Unstarted syllabus track.

---

## 2. Typography System (Step 8 Freeze)

All 3 font families load cleanly via self-hosted Google Fonts (`next/font/google`) with zero flash of unstyled text:

1. **Editorial Serif (`--font-serif`) — `Newsreader`** (with italic axis)
   - Used for: Page titles, dynamic greetings (`Good morning, *Ada.*`), hero percentage numbers (`53%`), `temper.` brand wordmark, and editorial section headlines (`The syllabus, kept honestly.`).
   - Numeral style: Clean tall lining figures for percentages and countdown days (`18 DAYS`).
2. **Crisp Geometric Sans (`--font-sans`) — `Plus Jakarta Sans`** (or `DM Sans`)
   - Used for: Body text, chapter/topic names, form labels, buttons, filters, and modal/reader UI.
3. **Technical Monospace (`--font-mono`) — `IBM Plex Mono`**
   - Used for: Uppercase micro-headers (`01 — SYLLABUS PROGRESS`, `THURSDAY, 12 MARCH 2026`), subject codes (`CODE 055`), file sizes (`4.2 MB · 12 PAGES`), page citations (`PAGE 04`), and status badges.

---

## 3. Layout & Responsive Grid Rules (Step 9 Freeze)

Designed to stay 100% faithful to the Study Almanac desktop reference while adapting cleanly to phones using proven responsive standards (inspired by Linear, Stripe, Notion, and Apple HIG):

### Desktop (`>= 1024px`)
- Centered container (`max-width: 1320px`, generous editorial breathing room `padding: 24px–40px`).
- **Top Bar:** Single horizontal sticky hairline header (`64px` height):
  - Left: `[t]` mark + `temper.` + `STUDY ALMANAC · TERM`
  - Center: `OVERVIEW`, `SYLLABUS`, `EXAMS`, `LIBRARY`, `ASK TEMPER` (active state marked with crisp underline rule)
  - Right: `TERM IN PROGRESS` badge + User Pill (`Name` + `CLASS XX · STREAM`)
- **Overview Grid:** Asymmetric 3-column bento matching the screenshot (`1.35fr` Syllabus Progress | `0.95fr` Contrast Exam Countdown | `1fr` Subjects), followed by full-width Section `04 — Syllabus Ledger`.

### Tablet (`768px – 1023px`)
- 2-column bento grid: Syllabus Progress spans top or pairs with Exam Countdown; Subjects sits beside/below cleanly; full-width Ledger.

### Mobile (`< 768px`)
- **Zero horizontal table scrolling.**
- Top bar slims down to `[t] temper.` on the left and compact User Profile icon on the right (`56px` height).
- **Sticky Bottom Tab Bar** (`Overview`, `Syllabus`, `Exams`, `Library`, `Ask`) with `>= 44x44px` touch targets for comfortable one-handed thumb navigation.
- Overview cards stack in natural priority order:
  1. Compact Hero + Next Sitting pill
  2. `01 — Syllabus Progress` (Term at a Glance wraps into a clean `2x2` grid)
  3. `02 — Exam Countdown` (Contrast Card)
  4. `03 — Subjects`
- Syllabus Ledger rows render as clean stacked touch cards (Chapter Title + 1-tap Status Pill + Linked PDF tag) rather than compressed multi-column tables.

---

## 4. Cross-Site Cohesion Rules (Step 10 Freeze)

All 3 parts of `Temper` share one single CSS token sheet (`tokens.css`) and component library:
- **Landing Page (`/`):** Same warm obsidian paper canvas (`#131210`), serif display headline, real dark/linen almanac preview cards, crisp hairline pricing/free-access block, and `temper.` wordmark.
- **Account & Onboarding (`/login`, `/signup`, `/setup`):** Centered single-sheet paper card (`#1A1815` with `1px solid #2D2A25`) over the archival grid background, step indicators in monospace (`STEP 01 OF 03`), clean focus rings (`#C96A4B`).
- **Dashboard (`/app`):** Full Study Almanac workspace.

---

## 5. Optimized Motion & Animation Language (Step 11 Freeze)

Motion reinforces the calm feeling of turning pages or checking off a printed ledger—never flashy or heavy.

- **GPU-Only Rule:** Animate strictly `transform` and `opacity` (plus `scaleX` / `width` on progress bars and CSS Grid rows for accordions). Zero heavy JS physics loops, zero particle backgrounds, zero backdrop-blur overuse on low-end mobile GPUs.
- **Easing Curve:** `--ease-paper: cubic-bezier(0.22, 1, 0.36, 1)`.
- **Landing Page Reveals:** Trigger-once `IntersectionObserver` fade + `12px` upward settle over `360ms` with slight `60ms` stagger across feature cards.
- **Dashboard Micro-Interactions:**
  - Status Cycle Pill: Crisp `140ms` press scale (`0.97`) + instant color transition; `% tempered` and segmented bars glide smoothly over `320ms`.
  - Syllabus Accordion: Smooth `220ms` CSS `grid-template-rows` expand/collapse with rotating `+` / `−` indicator.
  - Tilted `Next Sitting` Stamp Card: `1.5deg` editorial rest tilt on desktop; levels smoothly to `0deg` on hover.
- **Accessibility:** Global `@media (prefers-reduced-motion: reduce)` rule disables spatial movement and limits transitions to instantaneous or `100ms` opacity fades.

---

## 6. Industry-Standard Empty, Loading & Error States (Step 12 Freeze)

- **Loading States (Zero Layout Shift):**
  - Skeleton placeholders match the exact card heights and hairline borders of the Study Almanac using a quiet warm pulse (`#1E1C18` to `#25221D`)—never generic spinning circles across the whole screen.
  - Long actions (PDF upload + `PDF.js` page extraction) show real step-by-step monospace progress (`UPLOADING 64%` -> `INDEXING PAGE 5 OF 12`).
- **Empty States (Actionable & Editorial):**
  - *Empty Library:* Clean dashed hairline dropzone explaining the `15 MB` limit and `PDF.js` search indexing.
  - *Empty Ask Temper / Before Query:* Shows clickable starter query ideas drawn from already-indexed PDFs (or prompts to upload a PDF first if library is empty).
  - *Ask Temper Low Match:* Honestly states *"No strong match found"* with zero fabricated answer text.
  - *Empty Exam Countdown:* Single clean prompt (`+ Add your next exam date`) inside the contrast card.
- **Error & Offline States:**
  - *Optimistic Save Failure:* If a student toggles a chapter status while connection drops, show a subtle inline retry banner and revert safely if sync fails after retries—never silently lie that data saved.
  - *Oversized / Invalid File:* Clear human message naming exact limits (`"File exceeds 15 MB limit (yours is 19.2 MB). Please compress or split it first."`).
  - *Offline Read Fallback:* Previously opened personal PDFs load from local `IndexedDB` cache even on weak mobile signal, with a quiet `OFFLINE CACHE` mono pill.
