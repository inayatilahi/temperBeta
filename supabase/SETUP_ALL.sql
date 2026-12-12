-- ============================================================================
-- Temper v1.0 — Initial Database Schema & Row Level Security (RLS)
-- Safe to run on a fresh Supabase Postgres project.
-- ============================================================================

create extension if not exists pgcrypto;

-- ----------------------------------------------------------------------------
-- 1. Shared Helper: Auto-update updated_at column
-- ----------------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ----------------------------------------------------------------------------
-- 2. Profiles (1 row per authenticated student)
-- ----------------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  class_code text check (class_code in ('9', '10', '11', '12')),
  stream text check (stream in ('general', 'science', 'commerce', 'humanities')),
  selected_subjects text[] not null default '{}',
  term_label text not null default '2026-27',
  enabled_widgets text[] not null default array[
    'todo-list',
    'focus-timer',
    'next-revision',
    'exam-pace',
    'score-log',
    'recent-files'
  ],
  setup_done boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

drop trigger if exists trg_profiles_updated_at on public.profiles;
create trigger trg_profiles_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

alter table public.profiles enable row level security;

drop policy if exists "profiles_select_own" on public.profiles;
create policy "profiles_select_own"
  on public.profiles for select
  using (auth.uid() = id);

drop policy if exists "profiles_insert_own" on public.profiles;
create policy "profiles_insert_own"
  on public.profiles for insert
  with check (auth.uid() = id);

drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

drop policy if exists "profiles_delete_own" on public.profiles;
create policy "profiles_delete_own"
  on public.profiles for delete
  using (auth.uid() = id);

-- Auto-create profile row on signup (Email or Google OAuth)
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, full_name)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name', '')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ----------------------------------------------------------------------------
-- 3. Master Syllabus Catalog (Shared Public Read-Only)
-- ----------------------------------------------------------------------------
create table if not exists public.syllabus_chapters (
  id text primary key,
  class_code text not null check (class_code in ('9', '10', '11', '12')),
  stream text not null check (stream in ('general', 'science', 'commerce', 'humanities')),
  subject_code text not null,
  subject_name text not null,
  chapter_no integer not null check (chapter_no > 0),
  title text not null
);

create index if not exists idx_syllabus_class_stream
  on public.syllabus_chapters (class_code, stream, subject_code, chapter_no);

alter table public.syllabus_chapters enable row level security;

drop policy if exists "syllabus_chapters_public_read" on public.syllabus_chapters;
create policy "syllabus_chapters_public_read"
  on public.syllabus_chapters for select
  to anon, authenticated
  using (true);

-- ----------------------------------------------------------------------------
-- 4. User PDFs (Private Vault Metadata + Free-Tier Storage Quota Guardrail)
-- ----------------------------------------------------------------------------
create table if not exists public.user_pdfs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  file_name text not null,
  subject_code text,
  storage_path text not null unique,
  file_size_bytes bigint not null check (file_size_bytes > 0 and file_size_bytes <= 15728640),
  page_count integer not null default 0 check (page_count >= 0),
  is_scanned boolean not null default false,
  chunk_count integer not null default 0 check (chunk_count >= 0),
  last_opened_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists idx_user_pdfs_user_created
  on public.user_pdfs (user_id, created_at desc);

alter table public.user_pdfs enable row level security;

drop policy if exists "user_pdfs_select_own" on public.user_pdfs;
create policy "user_pdfs_select_own"
  on public.user_pdfs for select
  using (auth.uid() = user_id);

drop policy if exists "user_pdfs_insert_own" on public.user_pdfs;
create policy "user_pdfs_insert_own"
  on public.user_pdfs for insert
  with check (auth.uid() = user_id);

drop policy if exists "user_pdfs_update_own" on public.user_pdfs;
create policy "user_pdfs_update_own"
  on public.user_pdfs for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "user_pdfs_delete_own" on public.user_pdfs;
create policy "user_pdfs_delete_own"
  on public.user_pdfs for delete
  using (auth.uid() = user_id);

-- Enforce fair-use free launch quota (max 8 PDFs and 50 MB total per user)
create or replace function public.enforce_user_pdf_quota()
returns trigger
language plpgsql
as $$
declare
  current_count integer;
  current_bytes bigint;
begin
  select count(*), coalesce(sum(file_size_bytes), 0)
    into current_count, current_bytes
  from public.user_pdfs
  where user_id = new.user_id;

  if current_count >= 8 then
    raise exception 'Free vault limit reached (maximum 8 PDFs per account). Delete an older PDF to upload a new one.';
  end if;

  if (current_bytes + new.file_size_bytes) > 52428800 then
    raise exception 'Free storage limit reached (maximum 50 MB total per account).';
  end if;

  return new;
end;
$$;

drop trigger if exists trg_enforce_user_pdf_quota on public.user_pdfs;
create trigger trg_enforce_user_pdf_quota
  before insert on public.user_pdfs
  for each row execute function public.enforce_user_pdf_quota();

-- ----------------------------------------------------------------------------
-- 5. User Syllabus Progress (Objective 4-State Cycle)
-- ----------------------------------------------------------------------------
create table if not exists public.user_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  chapter_id text not null references public.syllabus_chapters(id) on delete cascade,
  status text not null default 'not_started' check (
    status in ('not_started', 'in_progress', 'not_revised', 'revised')
  ),
  linked_pdf_id uuid references public.user_pdfs(id) on delete set null,
  updated_at timestamptz not null default now(),
  unique (user_id, chapter_id)
);

create index if not exists idx_user_progress_user
  on public.user_progress (user_id, status);

drop trigger if exists trg_user_progress_updated_at on public.user_progress;
create trigger trg_user_progress_updated_at
  before update on public.user_progress
  for each row execute function public.set_updated_at();

alter table public.user_progress enable row level security;

drop policy if exists "user_progress_select_own" on public.user_progress;
create policy "user_progress_select_own"
  on public.user_progress for select
  using (auth.uid() = user_id);

drop policy if exists "user_progress_insert_own" on public.user_progress;
create policy "user_progress_insert_own"
  on public.user_progress for insert
  with check (
    auth.uid() = user_id
    and (
      linked_pdf_id is null
      or exists (
        select 1 from public.user_pdfs p
        where p.id = linked_pdf_id and p.user_id = auth.uid()
      )
    )
  );

drop policy if exists "user_progress_update_own" on public.user_progress;
create policy "user_progress_update_own"
  on public.user_progress for update
  using (auth.uid() = user_id)
  with check (
    auth.uid() = user_id
    and (
      linked_pdf_id is null
      or exists (
        select 1 from public.user_pdfs p
        where p.id = linked_pdf_id and p.user_id = auth.uid()
      )
    )
  );

drop policy if exists "user_progress_delete_own" on public.user_progress;
create policy "user_progress_delete_own"
  on public.user_progress for delete
  using (auth.uid() = user_id);

-- ----------------------------------------------------------------------------
-- 6. PDF Text Chunks (Ask Temper Grounded BM25 + N-Gram Index)
-- ----------------------------------------------------------------------------
create table if not exists public.pdf_chunks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  pdf_id uuid not null references public.user_pdfs(id) on delete cascade,
  page_no integer not null check (page_no > 0),
  chunk_index integer not null check (chunk_index >= 0),
  chunk_text text not null
);

create index if not exists idx_pdf_chunks_user_pdf
  on public.pdf_chunks (user_id, pdf_id, page_no, chunk_index);

alter table public.pdf_chunks enable row level security;

drop policy if exists "pdf_chunks_select_own" on public.pdf_chunks;
create policy "pdf_chunks_select_own"
  on public.pdf_chunks for select
  using (auth.uid() = user_id);

drop policy if exists "pdf_chunks_insert_own" on public.pdf_chunks;
create policy "pdf_chunks_insert_own"
  on public.pdf_chunks for insert
  with check (
    auth.uid() = user_id
    and exists (
      select 1 from public.user_pdfs p
      where p.id = pdf_id and p.user_id = auth.uid()
    )
  );

drop policy if exists "pdf_chunks_delete_own" on public.pdf_chunks;
create policy "pdf_chunks_delete_own"
  on public.pdf_chunks for delete
  using (auth.uid() = user_id);

-- ----------------------------------------------------------------------------
-- 7. Exam Sittings (User Countdown Milestones)
-- ----------------------------------------------------------------------------
create table if not exists public.exam_sittings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  exam_date date not null,
  notes text,
  is_primary boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists idx_exam_sittings_user_date
  on public.exam_sittings (user_id, exam_date asc);

alter table public.exam_sittings enable row level security;

drop policy if exists "exam_sittings_select_own" on public.exam_sittings;
create policy "exam_sittings_select_own"
  on public.exam_sittings for select
  using (auth.uid() = user_id);

drop policy if exists "exam_sittings_insert_own" on public.exam_sittings;
create policy "exam_sittings_insert_own"
  on public.exam_sittings for insert
  with check (auth.uid() = user_id);

drop policy if exists "exam_sittings_update_own" on public.exam_sittings;
create policy "exam_sittings_update_own"
  on public.exam_sittings for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "exam_sittings_delete_own" on public.exam_sittings;
create policy "exam_sittings_delete_own"
  on public.exam_sittings for delete
  using (auth.uid() = user_id);

-- ----------------------------------------------------------------------------
-- 8. Curated Exam Papers Catalog (Public Read-Only — NO Marking Schemes)
-- ----------------------------------------------------------------------------
create table if not exists public.exam_papers (
  id uuid primary key default gen_random_uuid(),
  class_code text not null check (class_code in ('9', '10', '11', '12')),
  stream text not null check (stream in ('general', 'science', 'commerce', 'humanities')),
  subject_code text not null,
  subject_name text not null,
  title text not null,
  source_name text not null,
  paper_type text not null check (
    paper_type in ('Mid-Term', 'Pre-Board', 'Annual', 'Sample Paper')
  ),
  academic_year text not null default '2026-27',
  duration_minutes integer not null default 180 check (duration_minutes > 0),
  max_marks integer not null default 80 check (max_marks > 0),
  storage_path text not null,
  created_at timestamptz not null default now()
);

create index if not exists idx_exam_papers_filter
  on public.exam_papers (class_code, stream, subject_code, paper_type);

alter table public.exam_papers enable row level security;

drop policy if exists "exam_papers_public_read" on public.exam_papers;
create policy "exam_papers_public_read"
  on public.exam_papers for select
  to anon, authenticated
  using (true);

-- ----------------------------------------------------------------------------
-- 9. Notion-Style Study To-Do List Widget
-- ----------------------------------------------------------------------------
create table if not exists public.todos (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  status text not null default 'todo' check (status in ('todo', 'doing', 'done')),
  subject_code text,
  due_date date,
  position integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_todos_user_pos
  on public.todos (user_id, position asc, created_at desc);

drop trigger if exists trg_todos_updated_at on public.todos;
create trigger trg_todos_updated_at
  before update on public.todos
  for each row execute function public.set_updated_at();

alter table public.todos enable row level security;

drop policy if exists "todos_select_own" on public.todos;
create policy "todos_select_own"
  on public.todos for select
  using (auth.uid() = user_id);

drop policy if exists "todos_insert_own" on public.todos;
create policy "todos_insert_own"
  on public.todos for insert
  with check (auth.uid() = user_id);

drop policy if exists "todos_update_own" on public.todos;
create policy "todos_update_own"
  on public.todos for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "todos_delete_own" on public.todos;
create policy "todos_delete_own"
  on public.todos for delete
  using (auth.uid() = user_id);

-- ----------------------------------------------------------------------------
-- 10. Objective Score Log Widget
-- ----------------------------------------------------------------------------
create table if not exists public.test_scores (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  subject_code text not null,
  subject_name text not null,
  assessment_name text not null,
  marks_obtained numeric(6, 2) not null check (marks_obtained >= 0),
  max_marks numeric(6, 2) not null check (max_marks > 0 and marks_obtained <= max_marks),
  taken_on date not null default current_date,
  created_at timestamptz not null default now()
);

create index if not exists idx_test_scores_user_date
  on public.test_scores (user_id, taken_on desc, created_at desc);

alter table public.test_scores enable row level security;

drop policy if exists "test_scores_select_own" on public.test_scores;
create policy "test_scores_select_own"
  on public.test_scores for select
  using (auth.uid() = user_id);

drop policy if exists "test_scores_insert_own" on public.test_scores;
create policy "test_scores_insert_own"
  on public.test_scores for insert
  with check (auth.uid() = user_id);

drop policy if exists "test_scores_update_own" on public.test_scores;
create policy "test_scores_update_own"
  on public.test_scores for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "test_scores_delete_own" on public.test_scores;
create policy "test_scores_delete_own"
  on public.test_scores for delete
  using (auth.uid() = user_id);

-- ----------------------------------------------------------------------------
-- 11. Explicit Table & Schema Privileges (Required alongside RLS Policies)
-- ----------------------------------------------------------------------------
grant usage on schema public to anon, authenticated;
grant usage, select on all sequences in schema public to anon, authenticated;

-- Public read-only catalogs
grant select on table public.syllabus_chapters to anon, authenticated;
grant select on table public.exam_papers to anon, authenticated;

-- User-owned workspace tables (row access strictly gated by RLS auth.uid())
grant select, insert, update, delete on table public.profiles to authenticated;
grant select, insert, update, delete on table public.user_pdfs to authenticated;
grant select, insert, update, delete on table public.user_progress to authenticated;
grant select, insert, delete on table public.pdf_chunks to authenticated;
grant select, insert, update, delete on table public.exam_sittings to authenticated;
grant select, insert, update, delete on table public.todos to authenticated;
grant select, insert, update, delete on table public.test_scores to authenticated;

-- ============================================================================
-- Temper v1.0 — Supabase Storage Buckets & Folder Access Policies
-- ============================================================================

-- 1. Private User PDFs Bucket (15 MB max per file, PDF only)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'user-pdfs',
  'user-pdfs',
  false,
  15728640,
  array['application/pdf']
)
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

-- 2. Public Read-Only Sample Papers Bucket (DoE & curated sample papers)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'exam-papers',
  'exam-papers',
  true,
  26214400,
  array['application/pdf']
)
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

-- Policies for user-pdfs (strict per-user folder isolation: <user_id>/<file>.pdf)
drop policy if exists "user_pdfs_bucket_select_own" on storage.objects;
create policy "user_pdfs_bucket_select_own"
  on storage.objects for select
  to authenticated
  using (
    bucket_id = 'user-pdfs'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

drop policy if exists "user_pdfs_bucket_insert_own" on storage.objects;
create policy "user_pdfs_bucket_insert_own"
  on storage.objects for insert
  to authenticated
  with check (
    bucket_id = 'user-pdfs'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

drop policy if exists "user_pdfs_bucket_update_own" on storage.objects;
create policy "user_pdfs_bucket_update_own"
  on storage.objects for update
  to authenticated
  using (
    bucket_id = 'user-pdfs'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

drop policy if exists "user_pdfs_bucket_delete_own" on storage.objects;
create policy "user_pdfs_bucket_delete_own"
  on storage.objects for delete
  to authenticated
  using (
    bucket_id = 'user-pdfs'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

-- Policy for exam-papers (public read-only CDN access; uploads done by owner via Supabase Dashboard)
drop policy if exists "exam_papers_bucket_public_read" on storage.objects;
create policy "exam_papers_bucket_public_read"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'exam-papers');

-- ============================================================================
-- Temper v1.0 — Delhi DoE & CBSE 2026-27 Class 9 to 12 Master Syllabus Seed
-- Total chapters seeded: 853
-- Safe to re-run (upserts current syllabus and prunes outdated chapter IDs).
-- ============================================================================

insert into public.syllabus_chapters (
  id,
  class_code,
  stream,
  subject_code,
  subject_name,
  chapter_no,
  title
)
values
  ('9-general-041-01', '9', 'general', '041', 'Mathematics', 1, 'Number System'),
  ('9-general-041-02', '9', 'general', '041', 'Mathematics', 2, 'Introduction to Linear Polynomials'),
  ('9-general-041-03', '9', 'general', '041', 'Mathematics', 3, 'Exploring Algebraic Identities'),
  ('9-general-041-04', '9', 'general', '041', 'Mathematics', 4, 'Sequences and Progressions'),
  ('9-general-041-05', '9', 'general', '041', 'Mathematics', 5, 'Linear Equations in Two Variables'),
  ('9-general-041-06', '9', 'general', '041', 'Mathematics', 6, 'Coordinate Geometry'),
  ('9-general-041-07', '9', 'general', '041', 'Mathematics', 7, 'Introduction to Euclid’s Geometry: Axioms and Postulates'),
  ('9-general-041-08', '9', 'general', '041', 'Mathematics', 8, 'Lines and Angles'),
  ('9-general-041-09', '9', 'general', '041', 'Mathematics', 9, 'Triangles – Congruence Theorems'),
  ('9-general-041-10', '9', 'general', '041', 'Mathematics', 10, '4-gons (Quadrilaterals)'),
  ('9-general-041-11', '9', 'general', '041', 'Mathematics', 11, 'Circles'),
  ('9-general-041-12', '9', 'general', '041', 'Mathematics', 12, 'Area and Perimeter'),
  ('9-general-041-13', '9', 'general', '041', 'Mathematics', 13, 'Surface Area and Volume'),
  ('9-general-041-14', '9', 'general', '041', 'Mathematics', 14, 'Statistics'),
  ('9-general-041-15', '9', 'general', '041', 'Mathematics', 15, 'Introduction to Probability'),
  ('9-general-086-01', '9', 'general', '086', 'Science', 1, 'Cell: The Building Block of Life'),
  ('9-general-086-02', '9', 'general', '086', 'Science', 2, 'Tissues in Action'),
  ('9-general-086-03', '9', 'general', '086', 'Science', 3, 'Describing Motion Around Us'),
  ('9-general-086-04', '9', 'general', '086', 'Science', 4, 'Exploring Mixtures and their Separation'),
  ('9-general-086-05', '9', 'general', '086', 'Science', 5, 'How Forces Affect Motion'),
  ('9-general-086-06', '9', 'general', '086', 'Science', 6, 'Work, Energy and Simple Machines'),
  ('9-general-086-07', '9', 'general', '086', 'Science', 7, 'Journey Inside the Atom'),
  ('9-general-086-08', '9', 'general', '086', 'Science', 8, 'Atomic Foundations of Matter'),
  ('9-general-086-09', '9', 'general', '086', 'Science', 9, 'Sound Waves: Characteristics and Applications'),
  ('9-general-086-10', '9', 'general', '086', 'Science', 10, 'Reproduction: How Life Continues'),
  ('9-general-086-11', '9', 'general', '086', 'Science', 11, 'Patterns in Life: Diversity and Classification'),
  ('9-general-086-12', '9', 'general', '086', 'Science', 12, 'Earth as a System: Energy, Matter and Life'),
  ('9-general-087-01', '9', 'general', '087', 'Social Science', 1, 'Part I: Understanding Social Science'),
  ('9-general-087-02', '9', 'general', '087', 'Social Science', 2, 'Part I: Shaping of the Earth’s Surface'),
  ('9-general-087-03', '9', 'general', '087', 'Social Science', 3, 'Part I: Atmosphere and Climate'),
  ('9-general-087-04', '9', 'general', '087', 'Social Science', 4, 'Part I: Early Humans and Beginning of Civilisation'),
  ('9-general-087-05', '9', 'general', '087', 'Social Science', 5, 'Part I: State and Society (up to 1000 CE)'),
  ('9-general-087-06', '9', 'general', '087', 'Social Science', 6, 'Part I: Democracy'),
  ('9-general-087-07', '9', 'general', '087', 'Social Science', 7, 'Part I: Elections'),
  ('9-general-087-08', '9', 'general', '087', 'Social Science', 8, 'Part I: Building Blocks in Economics'),
  ('9-general-087-09', '9', 'general', '087', 'Social Science', 9, 'Part I: The Price Puzzle: What Drives the Market'),
  ('9-general-087-10', '9', 'general', '087', 'Social Science', 10, 'Part II: Oceans and Life'),
  ('9-general-087-11', '9', 'general', '087', 'Social Science', 11, 'Part II: Life on Earth'),
  ('9-general-087-12', '9', 'general', '087', 'Social Science', 12, 'Part II: Resistance and Resilience (1000–1700 CE)'),
  ('9-general-087-13', '9', 'general', '087', 'Social Science', 13, 'Part II: India and the World-I (1900 BCE–1200 CE)'),
  ('9-general-087-14', '9', 'general', '087', 'Social Science', 14, 'Part II: Authority (Roots, Constitutional Justice & Security)'),
  ('9-general-087-15', '9', 'general', '087', 'Social Science', 15, 'Part II: From Ideas to Startups'),
  ('9-general-184-01', '9', 'general', '184', 'English', 1, 'Reading Skills (Descriptive, Discursive & Case-Based)'),
  ('9-general-184-02', '9', 'general', '184', 'English', 2, 'Writing Skills and Grammar'),
  ('9-general-184-03', '9', 'general', '184', 'English', 3, 'Kaveri, Prose 1: How I Taught My Grandmother to Read'),
  ('9-general-184-04', '9', 'general', '184', 'English', 4, 'Kaveri, Prose 2: The Pot Maker'),
  ('9-general-184-05', '9', 'general', '184', 'English', 5, 'Kaveri, Prose 3: Winds of Change'),
  ('9-general-184-06', '9', 'general', '184', 'English', 6, 'Kaveri, Prose 4: Vitamin-M'),
  ('9-general-184-07', '9', 'general', '184', 'English', 7, 'Kaveri, Prose 5: The World of Limitless Possibilities'),
  ('9-general-184-08', '9', 'general', '184', 'English', 8, 'Kaveri, Prose 6: Twin Melodies'),
  ('9-general-184-09', '9', 'general', '184', 'English', 9, 'Kaveri, Prose 7: Carrier of Words'),
  ('9-general-184-10', '9', 'general', '184', 'English', 10, 'Kaveri, Prose 8: Follow That Dream'),
  ('9-general-184-11', '9', 'general', '184', 'English', 11, 'Kaveri, Poem 1: Bharat Our Land'),
  ('9-general-184-12', '9', 'general', '184', 'English', 12, 'Kaveri, Poem 2: Gifts of Grace: Honouring Our Vocations'),
  ('9-general-184-13', '9', 'general', '184', 'English', 13, 'Kaveri, Poem 3: Canvas of Soil'),
  ('9-general-184-14', '9', 'general', '184', 'English', 14, 'Kaveri, Poem 4: I Cannot Remember My Mother'),
  ('9-general-184-15', '9', 'general', '184', 'English', 15, 'Kaveri, Poem 5: Nine Gold Medals'),
  ('9-general-184-16', '9', 'general', '184', 'English', 16, 'Kaveri, Poem 6: A Friend Found in Music'),
  ('9-general-184-17', '9', 'general', '184', 'English', 17, 'Kaveri, Poem 7: Words'),
  ('9-general-184-18', '9', 'general', '184', 'English', 18, 'Kaveri, Poem 8: Believe in Yourself'),
  ('9-general-002-01', '9', 'general', '002', 'Hindi', 1, 'अपठित बोध (गद्यांश एवं काव्यांश)'),
  ('9-general-002-02', '9', 'general', '002', 'Hindi', 2, 'व्यावहारिक व्याकरण एवं रचनात्मक लेखन'),
  ('9-general-002-03', '9', 'general', '002', 'Hindi', 3, 'गंगा, गद्य 1: दो बैलों की कथा (प्रेमचंद)'),
  ('9-general-002-04', '9', 'general', '002', 'Hindi', 4, 'गंगा, गद्य 2: क्या लिखूँ? (पदुमलाल पुन्नालाल बख्शी)'),
  ('9-general-002-05', '9', 'general', '002', 'Hindi', 5, 'गंगा, गद्य 3: संवादहीन (शेखर जोशी)'),
  ('9-general-002-06', '9', 'general', '002', 'Hindi', 6, 'गंगा, गद्य 4: ऐसी भी बातें होती हैं (यतींद्र मिश्र)'),
  ('9-general-002-07', '9', 'general', '002', 'Hindi', 7, 'गंगा, गद्य 5: आखिरी चट्टान तक (मोहन राकेश)'),
  ('9-general-002-08', '9', 'general', '002', 'Hindi', 8, 'गंगा, गद्य 6: रीढ़ की हड्डी (जगदीशचंद्र माथुर)'),
  ('9-general-002-09', '9', 'general', '002', 'Hindi', 9, 'गंगा, गद्य 7: मैं और मेरा देश (कन्हैयालाल मिश्र ''प्रभाकर'')'),
  ('9-general-002-10', '9', 'general', '002', 'Hindi', 10, 'गंगा, काव्य 1: पद (रैदास)'),
  ('9-general-002-11', '9', 'general', '002', 'Hindi', 11, 'गंगा, काव्य 2: राम-लक्ष्मण-परशुराम संवाद (तुलसीदास)'),
  ('9-general-002-12', '9', 'general', '002', 'Hindi', 12, 'गंगा, काव्य 3: भारति, जय, विजयकरे! (सूर्यकांत त्रिपाठी ''निराला'')'),
  ('9-general-002-13', '9', 'general', '002', 'Hindi', 13, 'गंगा, काव्य 4: झाँसी की रानी (सुभद्रा कुमारी चौहान)'),
  ('9-general-002-14', '9', 'general', '002', 'Hindi', 14, 'गंगा, काव्य 5: घर की याद (भवानी प्रसाद मिश्र)'),
  ('10-general-041-01', '10', 'general', '041', 'Mathematics', 1, 'Real Numbers'),
  ('10-general-041-02', '10', 'general', '041', 'Mathematics', 2, 'Polynomials'),
  ('10-general-041-03', '10', 'general', '041', 'Mathematics', 3, 'Pair of Linear Equations in Two Variables'),
  ('10-general-041-04', '10', 'general', '041', 'Mathematics', 4, 'Quadratic Equations'),
  ('10-general-041-05', '10', 'general', '041', 'Mathematics', 5, 'Arithmetic Progressions'),
  ('10-general-041-06', '10', 'general', '041', 'Mathematics', 6, 'Triangles'),
  ('10-general-041-07', '10', 'general', '041', 'Mathematics', 7, 'Coordinate Geometry'),
  ('10-general-041-08', '10', 'general', '041', 'Mathematics', 8, 'Introduction to Trigonometry'),
  ('10-general-041-09', '10', 'general', '041', 'Mathematics', 9, 'Some Applications of Trigonometry (Heights and Distances)'),
  ('10-general-041-10', '10', 'general', '041', 'Mathematics', 10, 'Circles'),
  ('10-general-041-11', '10', 'general', '041', 'Mathematics', 11, 'Areas Related to Circles'),
  ('10-general-041-12', '10', 'general', '041', 'Mathematics', 12, 'Surface Areas and Volumes'),
  ('10-general-041-13', '10', 'general', '041', 'Mathematics', 13, 'Statistics'),
  ('10-general-041-14', '10', 'general', '041', 'Mathematics', 14, 'Probability'),
  ('10-general-086-01', '10', 'general', '086', 'Science', 1, 'Chemical Reactions and Equations'),
  ('10-general-086-02', '10', 'general', '086', 'Science', 2, 'Acids, Bases and Salts'),
  ('10-general-086-03', '10', 'general', '086', 'Science', 3, 'Metals and Non-Metals'),
  ('10-general-086-04', '10', 'general', '086', 'Science', 4, 'Carbon and its Compounds'),
  ('10-general-086-05', '10', 'general', '086', 'Science', 5, 'Life Processes'),
  ('10-general-086-06', '10', 'general', '086', 'Science', 6, 'Control and Coordination'),
  ('10-general-086-07', '10', 'general', '086', 'Science', 7, 'How do Organisms Reproduce?'),
  ('10-general-086-08', '10', 'general', '086', 'Science', 8, 'Heredity'),
  ('10-general-086-09', '10', 'general', '086', 'Science', 9, 'Light: Reflection and Refraction'),
  ('10-general-086-10', '10', 'general', '086', 'Science', 10, 'The Human Eye and the Colourful World'),
  ('10-general-086-11', '10', 'general', '086', 'Science', 11, 'Electricity'),
  ('10-general-086-12', '10', 'general', '086', 'Science', 12, 'Magnetic Effects of Electric Current'),
  ('10-general-086-13', '10', 'general', '086', 'Science', 13, 'Our Environment'),
  ('10-general-087-01', '10', 'general', '087', 'Social Science', 1, 'History: The Rise of Nationalism in Europe'),
  ('10-general-087-02', '10', 'general', '087', 'Social Science', 2, 'History: Nationalism in India'),
  ('10-general-087-03', '10', 'general', '087', 'Social Science', 3, 'History: The Making of a Global World (Pre-Modern World)'),
  ('10-general-087-04', '10', 'general', '087', 'Social Science', 4, 'History: The Age of Industrialisation (Periodic Assessment Only)'),
  ('10-general-087-05', '10', 'general', '087', 'Social Science', 5, 'History: Print Culture and the Modern World'),
  ('10-general-087-06', '10', 'general', '087', 'Social Science', 6, 'Geography: Resources and Development'),
  ('10-general-087-07', '10', 'general', '087', 'Social Science', 7, 'Geography: Forest and Wildlife Resources'),
  ('10-general-087-08', '10', 'general', '087', 'Social Science', 8, 'Geography: Water Resources'),
  ('10-general-087-09', '10', 'general', '087', 'Social Science', 9, 'Geography: Agriculture'),
  ('10-general-087-10', '10', 'general', '087', 'Social Science', 10, 'Geography: Minerals and Energy Resources'),
  ('10-general-087-11', '10', 'general', '087', 'Social Science', 11, 'Geography: Manufacturing Industries'),
  ('10-general-087-12', '10', 'general', '087', 'Social Science', 12, 'Geography: Lifelines of National Economy (Map Work Only)'),
  ('10-general-087-13', '10', 'general', '087', 'Social Science', 13, 'Political Science: Power-sharing'),
  ('10-general-087-14', '10', 'general', '087', 'Social Science', 14, 'Political Science: Federalism'),
  ('10-general-087-15', '10', 'general', '087', 'Social Science', 15, 'Political Science: Gender, Religion and Caste'),
  ('10-general-087-16', '10', 'general', '087', 'Social Science', 16, 'Political Science: Political Parties'),
  ('10-general-087-17', '10', 'general', '087', 'Social Science', 17, 'Political Science: Outcomes of Democracy'),
  ('10-general-087-18', '10', 'general', '087', 'Social Science', 18, 'Economics: Development'),
  ('10-general-087-19', '10', 'general', '087', 'Social Science', 19, 'Economics: Sectors of the Indian Economy'),
  ('10-general-087-20', '10', 'general', '087', 'Social Science', 20, 'Economics: Money and Credit'),
  ('10-general-087-21', '10', 'general', '087', 'Social Science', 21, 'Economics: Globalisation and the Indian Economy'),
  ('10-general-087-22', '10', 'general', '087', 'Social Science', 22, 'Economics: Consumer Rights (Project Work)'),
  ('10-general-184-01', '10', 'general', '184', 'English Language and Literature', 1, 'Reading Skills (Discursive & Case-Based)'),
  ('10-general-184-02', '10', 'general', '184', 'English Language and Literature', 2, 'Writing Skills (Formal Letter & Analytical Paragraph)'),
  ('10-general-184-03', '10', 'general', '184', 'English Language and Literature', 3, 'Grammar (Tenses, Modals, Determiners & Reported Speech)'),
  ('10-general-184-04', '10', 'general', '184', 'English Language and Literature', 4, 'First Flight, Ch 1: A Letter to God'),
  ('10-general-184-05', '10', 'general', '184', 'English Language and Literature', 5, 'First Flight, Ch 2: Nelson Mandela: Long Walk to Freedom'),
  ('10-general-184-06', '10', 'general', '184', 'English Language and Literature', 6, 'First Flight, Ch 3: Two Stories about Flying'),
  ('10-general-184-07', '10', 'general', '184', 'English Language and Literature', 7, 'First Flight, Ch 4: From the Diary of Anne Frank'),
  ('10-general-184-08', '10', 'general', '184', 'English Language and Literature', 8, 'First Flight, Ch 5: Glimpses of India'),
  ('10-general-184-09', '10', 'general', '184', 'English Language and Literature', 9, 'First Flight, Ch 6: Mijbil the Otter'),
  ('10-general-184-10', '10', 'general', '184', 'English Language and Literature', 10, 'First Flight, Ch 7: Madam Rides the Bus'),
  ('10-general-184-11', '10', 'general', '184', 'English Language and Literature', 11, 'First Flight, Ch 8: The Sermon at Benares'),
  ('10-general-184-12', '10', 'general', '184', 'English Language and Literature', 12, 'First Flight, Ch 9: The Proposal (Play)'),
  ('10-general-184-13', '10', 'general', '184', 'English Language and Literature', 13, 'First Flight, Poem 1: Dust of Snow'),
  ('10-general-184-14', '10', 'general', '184', 'English Language and Literature', 14, 'First Flight, Poem 2: Fire and Ice'),
  ('10-general-184-15', '10', 'general', '184', 'English Language and Literature', 15, 'First Flight, Poem 3: A Tiger in the Zoo'),
  ('10-general-184-16', '10', 'general', '184', 'English Language and Literature', 16, 'First Flight, Poem 4: How to Tell Wild Animals'),
  ('10-general-184-17', '10', 'general', '184', 'English Language and Literature', 17, 'First Flight, Poem 5: The Ball Poem'),
  ('10-general-184-18', '10', 'general', '184', 'English Language and Literature', 18, 'First Flight, Poem 6: Amanda!'),
  ('10-general-184-19', '10', 'general', '184', 'English Language and Literature', 19, 'First Flight, Poem 7: The Trees'),
  ('10-general-184-20', '10', 'general', '184', 'English Language and Literature', 20, 'First Flight, Poem 8: Fog'),
  ('10-general-184-21', '10', 'general', '184', 'English Language and Literature', 21, 'First Flight, Poem 9: The Tale of Custard the Dragon'),
  ('10-general-184-22', '10', 'general', '184', 'English Language and Literature', 22, 'First Flight, Poem 10: For Anne Gregory'),
  ('10-general-184-23', '10', 'general', '184', 'English Language and Literature', 23, 'Footprints Without Feet, Ch 1: A Triumph of Surgery'),
  ('10-general-184-24', '10', 'general', '184', 'English Language and Literature', 24, 'Footprints Without Feet, Ch 2: The Thief’s Story'),
  ('10-general-184-25', '10', 'general', '184', 'English Language and Literature', 25, 'Footprints Without Feet, Ch 3: The Midnight Visitor'),
  ('10-general-184-26', '10', 'general', '184', 'English Language and Literature', 26, 'Footprints Without Feet, Ch 4: A Question of Trust'),
  ('10-general-184-27', '10', 'general', '184', 'English Language and Literature', 27, 'Footprints Without Feet, Ch 5: Footprints Without Feet'),
  ('10-general-184-28', '10', 'general', '184', 'English Language and Literature', 28, 'Footprints Without Feet, Ch 6: The Making of a Scientist'),
  ('10-general-184-29', '10', 'general', '184', 'English Language and Literature', 29, 'Footprints Without Feet, Ch 7: The Necklace'),
  ('10-general-184-30', '10', 'general', '184', 'English Language and Literature', 30, 'Footprints Without Feet, Ch 8: Bholi'),
  ('10-general-184-31', '10', 'general', '184', 'English Language and Literature', 31, 'Footprints Without Feet, Ch 9: The Book That Saved the Earth'),
  ('10-general-002-01', '10', 'general', '002', 'Hindi Course A', 1, 'अपठित बोध (गद्यांश एवं काव्यांश)'),
  ('10-general-002-02', '10', 'general', '002', 'Hindi Course A', 2, 'व्यावहारिक व्याकरण एवं रचनात्मक लेखन'),
  ('10-general-002-03', '10', 'general', '002', 'Hindi Course A', 3, 'क्षितिज भाग-2, काव्य 1: पद (सूरदास)'),
  ('10-general-002-04', '10', 'general', '002', 'Hindi Course A', 4, 'क्षितिज भाग-2, काव्य 2: राम-लक्ष्मण-परशुराम संवाद (तुलसीदास)'),
  ('10-general-002-05', '10', 'general', '002', 'Hindi Course A', 5, 'क्षितिज भाग-2, काव्य 3: आत्मकथ्य (जयशंकर प्रसाद)'),
  ('10-general-002-06', '10', 'general', '002', 'Hindi Course A', 6, 'क्षितिज भाग-2, काव्य 4: उत्साह, अट नहीं रही है (निराला)'),
  ('10-general-002-07', '10', 'general', '002', 'Hindi Course A', 7, 'क्षितिज भाग-2, काव्य 5: यह दंतुरित मुसकान, फसल (नागार्जुन)'),
  ('10-general-002-08', '10', 'general', '002', 'Hindi Course A', 8, 'क्षितिज भाग-2, काव्य 6: संगतकार (मंगलेश डबराल)'),
  ('10-general-002-09', '10', 'general', '002', 'Hindi Course A', 9, 'क्षितिज भाग-2, गद्य 1: नेताजी का चश्मा (स्वयं प्रकाश)'),
  ('10-general-002-10', '10', 'general', '002', 'Hindi Course A', 10, 'क्षितिज भाग-2, गद्य 2: बालगोबिन भगत (रामवृक्ष बेनीपुरी)'),
  ('10-general-002-11', '10', 'general', '002', 'Hindi Course A', 11, 'क्षितिज भाग-2, गद्य 3: लखनवी अंदाज़ (यशपाल)'),
  ('10-general-002-12', '10', 'general', '002', 'Hindi Course A', 12, 'क्षितिज भाग-2, गद्य 4: एक कहानी यह भी (मन्नू भंडारी)'),
  ('10-general-002-13', '10', 'general', '002', 'Hindi Course A', 13, 'क्षितिज भाग-2, गद्य 5: नौबतखाने में इबादत (यतीन्द्र मिश्र)'),
  ('10-general-002-14', '10', 'general', '002', 'Hindi Course A', 14, 'क्षितिज भाग-2, गद्य 6: संस्कृति (भदंत आनंद कौसल्यायन)'),
  ('10-general-002-15', '10', 'general', '002', 'Hindi Course A', 15, 'कृतिका भाग-2, पाठ 1: माता का अँचल (शिवपूजन सहाय)'),
  ('10-general-002-16', '10', 'general', '002', 'Hindi Course A', 16, 'कृतिका भाग-2, पाठ 2: साना-साना हाथ जोड़ि (मधु कांकरिया)'),
  ('10-general-002-17', '10', 'general', '002', 'Hindi Course A', 17, 'कृतिका भाग-2, पाठ 3: मैं क्यों लिखता हूँ? (अज्ञेय)'),
  ('11-science-042-01', '11', 'science', '042', 'Physics', 1, 'Units and Measurements'),
  ('11-science-042-02', '11', 'science', '042', 'Physics', 2, 'Motion in a Straight Line'),
  ('11-science-042-03', '11', 'science', '042', 'Physics', 3, 'Motion in a Plane'),
  ('11-science-042-04', '11', 'science', '042', 'Physics', 4, 'Laws of Motion'),
  ('11-science-042-05', '11', 'science', '042', 'Physics', 5, 'Work, Energy and Power'),
  ('11-science-042-06', '11', 'science', '042', 'Physics', 6, 'System of Particles and Rotational Motion'),
  ('11-science-042-07', '11', 'science', '042', 'Physics', 7, 'Gravitation'),
  ('11-science-042-08', '11', 'science', '042', 'Physics', 8, 'Mechanical Properties of Solids'),
  ('11-science-042-09', '11', 'science', '042', 'Physics', 9, 'Mechanical Properties of Fluids'),
  ('11-science-042-10', '11', 'science', '042', 'Physics', 10, 'Thermal Properties of Matter'),
  ('11-science-042-11', '11', 'science', '042', 'Physics', 11, 'Thermodynamics'),
  ('11-science-042-12', '11', 'science', '042', 'Physics', 12, 'Kinetic Theory'),
  ('11-science-042-13', '11', 'science', '042', 'Physics', 13, 'Oscillations'),
  ('11-science-042-14', '11', 'science', '042', 'Physics', 14, 'Waves'),
  ('11-science-043-01', '11', 'science', '043', 'Chemistry', 1, 'Some Basic Concepts of Chemistry'),
  ('11-science-043-02', '11', 'science', '043', 'Chemistry', 2, 'Structure of Atom'),
  ('11-science-043-03', '11', 'science', '043', 'Chemistry', 3, 'Classification of Elements and Periodicity in Properties'),
  ('11-science-043-04', '11', 'science', '043', 'Chemistry', 4, 'Chemical Bonding and Molecular Structure'),
  ('11-science-043-05', '11', 'science', '043', 'Chemistry', 5, 'Thermodynamics'),
  ('11-science-043-06', '11', 'science', '043', 'Chemistry', 6, 'Equilibrium'),
  ('11-science-043-07', '11', 'science', '043', 'Chemistry', 7, 'Redox Reactions'),
  ('11-science-043-08', '11', 'science', '043', 'Chemistry', 8, 'Organic Chemistry: Some Basic Principles and Techniques'),
  ('11-science-043-09', '11', 'science', '043', 'Chemistry', 9, 'Hydrocarbons'),
  ('11-science-044-01', '11', 'science', '044', 'Biology', 1, 'The Living World'),
  ('11-science-044-02', '11', 'science', '044', 'Biology', 2, 'Biological Classification'),
  ('11-science-044-03', '11', 'science', '044', 'Biology', 3, 'Plant Kingdom'),
  ('11-science-044-04', '11', 'science', '044', 'Biology', 4, 'Animal Kingdom'),
  ('11-science-044-05', '11', 'science', '044', 'Biology', 5, 'Morphology of Flowering Plants'),
  ('11-science-044-06', '11', 'science', '044', 'Biology', 6, 'Anatomy of Flowering Plants'),
  ('11-science-044-07', '11', 'science', '044', 'Biology', 7, 'Structural Organisation in Animals (Frog)'),
  ('11-science-044-08', '11', 'science', '044', 'Biology', 8, 'Cell: The Unit of Life'),
  ('11-science-044-09', '11', 'science', '044', 'Biology', 9, 'Biomolecules'),
  ('11-science-044-10', '11', 'science', '044', 'Biology', 10, 'Cell Cycle and Cell Division'),
  ('11-science-044-11', '11', 'science', '044', 'Biology', 11, 'Photosynthesis in Higher Plants'),
  ('11-science-044-12', '11', 'science', '044', 'Biology', 12, 'Respiration in Plants'),
  ('11-science-044-13', '11', 'science', '044', 'Biology', 13, 'Plant Growth and Development'),
  ('11-science-044-14', '11', 'science', '044', 'Biology', 14, 'Breathing and Exchange of Gases'),
  ('11-science-044-15', '11', 'science', '044', 'Biology', 15, 'Body Fluids and Circulation'),
  ('11-science-044-16', '11', 'science', '044', 'Biology', 16, 'Excretory Products and their Elimination'),
  ('11-science-044-17', '11', 'science', '044', 'Biology', 17, 'Locomotion and Movement'),
  ('11-science-044-18', '11', 'science', '044', 'Biology', 18, 'Neural Control and Coordination'),
  ('11-science-044-19', '11', 'science', '044', 'Biology', 19, 'Chemical Coordination and Integration'),
  ('11-science-041-01', '11', 'science', '041', 'Mathematics', 1, 'Sets'),
  ('11-science-041-02', '11', 'science', '041', 'Mathematics', 2, 'Relations and Functions'),
  ('11-science-041-03', '11', 'science', '041', 'Mathematics', 3, 'Trigonometric Functions'),
  ('11-science-041-04', '11', 'science', '041', 'Mathematics', 4, 'Complex Numbers and Quadratic Equations'),
  ('11-science-041-05', '11', 'science', '041', 'Mathematics', 5, 'Linear Inequalities'),
  ('11-science-041-06', '11', 'science', '041', 'Mathematics', 6, 'Permutations and Combinations'),
  ('11-science-041-07', '11', 'science', '041', 'Mathematics', 7, 'Binomial Theorem'),
  ('11-science-041-08', '11', 'science', '041', 'Mathematics', 8, 'Sequence and Series'),
  ('11-science-041-09', '11', 'science', '041', 'Mathematics', 9, 'Straight Lines'),
  ('11-science-041-10', '11', 'science', '041', 'Mathematics', 10, 'Conic Sections'),
  ('11-science-041-11', '11', 'science', '041', 'Mathematics', 11, 'Introduction to Three-dimensional Geometry'),
  ('11-science-041-12', '11', 'science', '041', 'Mathematics', 12, 'Limits and Derivatives'),
  ('11-science-041-13', '11', 'science', '041', 'Mathematics', 13, 'Statistics'),
  ('11-science-041-14', '11', 'science', '041', 'Mathematics', 14, 'Probability'),
  ('11-science-083-01', '11', 'science', '083', 'Computer Science', 1, 'Computer Systems and Organisation'),
  ('11-science-083-02', '11', 'science', '083', 'Computer Science', 2, 'Boolean Logic, Number Systems and Encoding Schemes'),
  ('11-science-083-03', '11', 'science', '083', 'Computer Science', 3, 'Problem Solving and Python Basics'),
  ('11-science-083-04', '11', 'science', '083', 'Computer Science', 4, 'Flow of Control: Conditionals and Loops'),
  ('11-science-083-05', '11', 'science', '083', 'Computer Science', 5, 'Strings'),
  ('11-science-083-06', '11', 'science', '083', 'Computer Science', 6, 'Lists and Tuples'),
  ('11-science-083-07', '11', 'science', '083', 'Computer Science', 7, 'Dictionaries and Python Modules'),
  ('11-science-083-08', '11', 'science', '083', 'Computer Science', 8, 'Society, Law and Ethics'),
  ('11-science-046-01', '11', 'science', '046', 'Engineering Graphics', 1, 'Introduction, Lettering and Dimensioning (SP 46:2003)'),
  ('11-science-046-02', '11', 'science', '046', 'Engineering Graphics', 2, 'Construction of Lines, Angles and Rectilinear Figures'),
  ('11-science-046-03', '11', 'science', '046', 'Engineering Graphics', 3, 'Construction of Circles, Inscribing and Circumscribing Polygons'),
  ('11-science-046-04', '11', 'science', '046', 'Engineering Graphics', 4, 'Orthographic Projection of Points and Lines'),
  ('11-science-046-05', '11', 'science', '046', 'Engineering Graphics', 5, 'Orthographic Projection of Regular Plane Figures'),
  ('11-science-046-06', '11', 'science', '046', 'Engineering Graphics', 6, 'Orthographic Projection of Right Regular Solids'),
  ('11-science-046-07', '11', 'science', '046', 'Engineering Graphics', 7, 'Section of Right Regular Solids'),
  ('11-science-046-08', '11', 'science', '046', 'Engineering Graphics', 8, 'Orthographic Projections of Simple Machine Blocks'),
  ('11-science-046-09', '11', 'science', '046', 'Engineering Graphics', 9, 'Isometric Projection of Laminae (Plane Figures)'),
  ('11-science-064-01', '11', 'science', '064', 'Home Science', 1, 'Introduction to Home Science'),
  ('11-science-064-02', '11', 'science', '064', 'Home Science', 2, 'Understanding the Self'),
  ('11-science-064-03', '11', 'science', '064', 'Home Science', 3, 'Food, Nutrition, Health and Fitness'),
  ('11-science-064-04', '11', 'science', '064', 'Home Science', 4, 'Management of Resources'),
  ('11-science-064-05', '11', 'science', '064', 'Home Science', 5, 'Fabric Around Us'),
  ('11-science-064-06', '11', 'science', '064', 'Home Science', 6, 'Media and Communication Technology'),
  ('11-science-064-07', '11', 'science', '064', 'Home Science', 7, 'Concerns and Needs in Diverse Contexts'),
  ('11-science-064-08', '11', 'science', '064', 'Home Science', 8, 'Nutrition, Health and Well-being'),
  ('11-science-064-09', '11', 'science', '064', 'Home Science', 9, 'Our Apparel'),
  ('11-science-064-10', '11', 'science', '064', 'Home Science', 10, 'Financial Management and Planning'),
  ('11-science-064-11', '11', 'science', '064', 'Home Science', 11, 'Care and Maintenance of Fabrics'),
  ('11-science-301-01', '11', 'science', '301', 'English Core', 1, 'Reading Skills (Unseen Passages & Note-Making)'),
  ('11-science-301-02', '11', 'science', '301', 'English Core', 2, 'Creative Writing Skills (Advertisements, Poster, Speech & Debate)'),
  ('11-science-301-03', '11', 'science', '301', 'English Core', 3, 'Grammar (Tenses, Clauses & Sentence Transformation)'),
  ('11-science-301-04', '11', 'science', '301', 'English Core', 4, 'Hornbill, Lesson 1: The Portrait of a Lady'),
  ('11-science-301-05', '11', 'science', '301', 'English Core', 5, 'Hornbill, Lesson 2: We’re Not Afraid to Die… If We Can All Be Together'),
  ('11-science-301-06', '11', 'science', '301', 'English Core', 6, 'Hornbill, Lesson 3: Discovering Tut: The Saga Continues'),
  ('11-science-301-07', '11', 'science', '301', 'English Core', 7, 'Hornbill, Lesson 4: The Adventure'),
  ('11-science-301-08', '11', 'science', '301', 'English Core', 8, 'Hornbill, Lesson 5: Silk Road'),
  ('11-science-301-09', '11', 'science', '301', 'English Core', 9, 'Hornbill, Poem 1: A Photograph'),
  ('11-science-301-10', '11', 'science', '301', 'English Core', 10, 'Hornbill, Poem 2: The Laburnum Top'),
  ('11-science-301-11', '11', 'science', '301', 'English Core', 11, 'Hornbill, Poem 3: The Voice of the Rain'),
  ('11-science-301-12', '11', 'science', '301', 'English Core', 12, 'Hornbill, Poem 4: Childhood'),
  ('11-science-301-13', '11', 'science', '301', 'English Core', 13, 'Hornbill, Poem 5: Father to Son'),
  ('11-science-301-14', '11', 'science', '301', 'English Core', 14, 'Snapshots, Lesson 1: The Summer of the Beautiful White Horse'),
  ('11-science-301-15', '11', 'science', '301', 'English Core', 15, 'Snapshots, Lesson 2: The Address'),
  ('11-science-301-16', '11', 'science', '301', 'English Core', 16, 'Snapshots, Lesson 3: Mother’s Day'),
  ('11-science-301-17', '11', 'science', '301', 'English Core', 17, 'Snapshots, Lesson 4: Birth'),
  ('11-science-301-18', '11', 'science', '301', 'English Core', 18, 'Snapshots, Lesson 5: The Tale of Melon City'),
  ('11-science-065-01', '11', 'science', '065', 'Informatics Practices', 1, 'Introduction to Computer System'),
  ('11-science-065-02', '11', 'science', '065', 'Informatics Practices', 2, 'Python Basics and Control Statements'),
  ('11-science-065-03', '11', 'science', '065', 'Informatics Practices', 3, 'Lists and Dictionaries in Python'),
  ('11-science-065-04', '11', 'science', '065', 'Informatics Practices', 4, 'Introduction to NumPy Arrays'),
  ('11-science-065-05', '11', 'science', '065', 'Informatics Practices', 5, 'Database Concepts and Structured Query Language (SQL)'),
  ('11-science-065-06', '11', 'science', '065', 'Informatics Practices', 6, 'Introduction to Emerging Trends (AI, IoT, Cloud & Blockchain)'),
  ('11-science-048-01', '11', 'science', '048', 'Physical Education', 1, 'Changing Trends and Careers in Physical Education'),
  ('11-science-048-02', '11', 'science', '048', 'Physical Education', 2, 'Olympism Value Education'),
  ('11-science-048-03', '11', 'science', '048', 'Physical Education', 3, 'Yoga'),
  ('11-science-048-04', '11', 'science', '048', 'Physical Education', 4, 'Physical Education and Sports for Children with Special Needs'),
  ('11-science-048-05', '11', 'science', '048', 'Physical Education', 5, 'Physical Fitness, Wellness, and Lifestyle'),
  ('11-science-048-06', '11', 'science', '048', 'Physical Education', 6, 'Test, Measurement and Evaluation'),
  ('11-science-048-07', '11', 'science', '048', 'Physical Education', 7, 'Fundamentals of Anatomy and Physiology in Sports'),
  ('11-science-048-08', '11', 'science', '048', 'Physical Education', 8, 'Fundamentals of Kinesiology and Biomechanics in Sports'),
  ('11-science-048-09', '11', 'science', '048', 'Physical Education', 9, 'Psychology and Sports'),
  ('11-science-048-10', '11', 'science', '048', 'Physical Education', 10, 'Training and Doping in Sports'),
  ('11-commerce-041-01', '11', 'commerce', '041', 'Mathematics', 1, 'Sets'),
  ('11-commerce-041-02', '11', 'commerce', '041', 'Mathematics', 2, 'Relations and Functions'),
  ('11-commerce-041-03', '11', 'commerce', '041', 'Mathematics', 3, 'Trigonometric Functions'),
  ('11-commerce-041-04', '11', 'commerce', '041', 'Mathematics', 4, 'Complex Numbers and Quadratic Equations'),
  ('11-commerce-041-05', '11', 'commerce', '041', 'Mathematics', 5, 'Linear Inequalities'),
  ('11-commerce-041-06', '11', 'commerce', '041', 'Mathematics', 6, 'Permutations and Combinations'),
  ('11-commerce-041-07', '11', 'commerce', '041', 'Mathematics', 7, 'Binomial Theorem'),
  ('11-commerce-041-08', '11', 'commerce', '041', 'Mathematics', 8, 'Sequence and Series'),
  ('11-commerce-041-09', '11', 'commerce', '041', 'Mathematics', 9, 'Straight Lines'),
  ('11-commerce-041-10', '11', 'commerce', '041', 'Mathematics', 10, 'Conic Sections'),
  ('11-commerce-041-11', '11', 'commerce', '041', 'Mathematics', 11, 'Introduction to Three-dimensional Geometry'),
  ('11-commerce-041-12', '11', 'commerce', '041', 'Mathematics', 12, 'Limits and Derivatives'),
  ('11-commerce-041-13', '11', 'commerce', '041', 'Mathematics', 13, 'Statistics'),
  ('11-commerce-041-14', '11', 'commerce', '041', 'Mathematics', 14, 'Probability'),
  ('11-commerce-055-01', '11', 'commerce', '055', 'Accountancy', 1, 'Introduction to Accounting'),
  ('11-commerce-055-02', '11', 'commerce', '055', 'Accountancy', 2, 'Basic Accounting Terms'),
  ('11-commerce-055-03', '11', 'commerce', '055', 'Accountancy', 3, 'Theory Base of Accounting'),
  ('11-commerce-055-04', '11', 'commerce', '055', 'Accountancy', 4, 'Recording of Business Transactions and Ledger'),
  ('11-commerce-055-05', '11', 'commerce', '055', 'Accountancy', 5, 'Special Purpose Books (Cash & Subsidiary Books)'),
  ('11-commerce-055-06', '11', 'commerce', '055', 'Accountancy', 6, 'Bank Reconciliation Statement'),
  ('11-commerce-055-07', '11', 'commerce', '055', 'Accountancy', 7, 'Depreciation, Provisions and Reserves'),
  ('11-commerce-055-08', '11', 'commerce', '055', 'Accountancy', 8, 'Trial Balance and Rectification of Errors'),
  ('11-commerce-055-09', '11', 'commerce', '055', 'Accountancy', 9, 'Financial Statements of Sole Proprietorship'),
  ('11-commerce-055-10', '11', 'commerce', '055', 'Accountancy', 10, 'Accounts from Incomplete Records'),
  ('11-commerce-054-01', '11', 'commerce', '054', 'Business Studies', 1, 'Evolution and Fundamentals of Business'),
  ('11-commerce-054-02', '11', 'commerce', '054', 'Business Studies', 2, 'Forms of Business Organisations'),
  ('11-commerce-054-03', '11', 'commerce', '054', 'Business Studies', 3, 'Public, Private and Global Enterprises'),
  ('11-commerce-054-04', '11', 'commerce', '054', 'Business Studies', 4, 'Business Services'),
  ('11-commerce-054-05', '11', 'commerce', '054', 'Business Studies', 5, 'Emerging Modes of Business'),
  ('11-commerce-054-06', '11', 'commerce', '054', 'Business Studies', 6, 'Social Responsibility of Business and Business Ethics'),
  ('11-commerce-054-07', '11', 'commerce', '054', 'Business Studies', 7, 'Sources of Business Finance'),
  ('11-commerce-054-08', '11', 'commerce', '054', 'Business Studies', 8, 'Small Business and Enterprises'),
  ('11-commerce-054-09', '11', 'commerce', '054', 'Business Studies', 9, 'Internal Trade'),
  ('11-commerce-054-10', '11', 'commerce', '054', 'Business Studies', 10, 'International Trade'),
  ('11-commerce-030-01', '11', 'commerce', '030', 'Economics', 1, 'Statistics: Introduction'),
  ('11-commerce-030-02', '11', 'commerce', '030', 'Economics', 2, 'Collection and Organisation of Data'),
  ('11-commerce-030-03', '11', 'commerce', '030', 'Economics', 3, 'Presentation of Data'),
  ('11-commerce-030-04', '11', 'commerce', '030', 'Economics', 4, 'Measures of Central Tendency (Mean, Median, Mode)'),
  ('11-commerce-030-05', '11', 'commerce', '030', 'Economics', 5, 'Correlation and Index Numbers'),
  ('11-commerce-030-06', '11', 'commerce', '030', 'Economics', 6, 'Microeconomics: Introduction and Central Problems'),
  ('11-commerce-030-07', '11', 'commerce', '030', 'Economics', 7, 'Consumer’s Equilibrium and Demand'),
  ('11-commerce-030-08', '11', 'commerce', '030', 'Economics', 8, 'Production Function, Cost and Revenue'),
  ('11-commerce-030-09', '11', 'commerce', '030', 'Economics', 9, 'Producer’s Equilibrium and Supply'),
  ('11-commerce-030-10', '11', 'commerce', '030', 'Economics', 10, 'Forms of Market and Price Determination under Perfect Competition'),
  ('11-commerce-301-01', '11', 'commerce', '301', 'English Core', 1, 'Reading Skills (Unseen Passages & Note-Making)'),
  ('11-commerce-301-02', '11', 'commerce', '301', 'English Core', 2, 'Creative Writing Skills (Advertisements, Poster, Speech & Debate)'),
  ('11-commerce-301-03', '11', 'commerce', '301', 'English Core', 3, 'Grammar (Tenses, Clauses & Sentence Transformation)'),
  ('11-commerce-301-04', '11', 'commerce', '301', 'English Core', 4, 'Hornbill, Lesson 1: The Portrait of a Lady'),
  ('11-commerce-301-05', '11', 'commerce', '301', 'English Core', 5, 'Hornbill, Lesson 2: We’re Not Afraid to Die… If We Can All Be Together'),
  ('11-commerce-301-06', '11', 'commerce', '301', 'English Core', 6, 'Hornbill, Lesson 3: Discovering Tut: The Saga Continues'),
  ('11-commerce-301-07', '11', 'commerce', '301', 'English Core', 7, 'Hornbill, Lesson 4: The Adventure'),
  ('11-commerce-301-08', '11', 'commerce', '301', 'English Core', 8, 'Hornbill, Lesson 5: Silk Road'),
  ('11-commerce-301-09', '11', 'commerce', '301', 'English Core', 9, 'Hornbill, Poem 1: A Photograph'),
  ('11-commerce-301-10', '11', 'commerce', '301', 'English Core', 10, 'Hornbill, Poem 2: The Laburnum Top'),
  ('11-commerce-301-11', '11', 'commerce', '301', 'English Core', 11, 'Hornbill, Poem 3: The Voice of the Rain'),
  ('11-commerce-301-12', '11', 'commerce', '301', 'English Core', 12, 'Hornbill, Poem 4: Childhood'),
  ('11-commerce-301-13', '11', 'commerce', '301', 'English Core', 13, 'Hornbill, Poem 5: Father to Son'),
  ('11-commerce-301-14', '11', 'commerce', '301', 'English Core', 14, 'Snapshots, Lesson 1: The Summer of the Beautiful White Horse'),
  ('11-commerce-301-15', '11', 'commerce', '301', 'English Core', 15, 'Snapshots, Lesson 2: The Address'),
  ('11-commerce-301-16', '11', 'commerce', '301', 'English Core', 16, 'Snapshots, Lesson 3: Mother’s Day'),
  ('11-commerce-301-17', '11', 'commerce', '301', 'English Core', 17, 'Snapshots, Lesson 4: Birth'),
  ('11-commerce-301-18', '11', 'commerce', '301', 'English Core', 18, 'Snapshots, Lesson 5: The Tale of Melon City'),
  ('11-commerce-002-01', '11', 'commerce', '002', 'Hindi (Elective)', 1, 'अपठित बोध एवं रचनात्मक दृश्य लेखन'),
  ('11-commerce-002-02', '11', 'commerce', '002', 'Hindi (Elective)', 2, 'अभिव्यक्ति और माध्यम: जनसंचार माध्यम एवं पत्रकारिता के विविध आयाम'),
  ('11-commerce-002-03', '11', 'commerce', '002', 'Hindi (Elective)', 3, 'अभिव्यक्ति और माध्यम: डायरी लिखने की कला एवं कथा-पटकथा'),
  ('11-commerce-002-04', '11', 'commerce', '002', 'Hindi (Elective)', 4, 'अभिव्यक्ति और माध्यम: कार्यालयी लेखन, स्ववृत्त और आवेदन पत्र'),
  ('11-commerce-002-05', '11', 'commerce', '002', 'Hindi (Elective)', 5, 'अंतरा भाग-1, गद्य 1: ईदगाह (प्रेमचंद)'),
  ('11-commerce-002-06', '11', 'commerce', '002', 'Hindi (Elective)', 6, 'अंतरा भाग-1, गद्य 2: दोपहर का भोजन (अमरकांत)'),
  ('11-commerce-002-07', '11', 'commerce', '002', 'Hindi (Elective)', 7, 'अंतरा भाग-1, गद्य 3: टॉर्च बेचने वाले (हरिशंकर परसाई)'),
  ('11-commerce-002-08', '11', 'commerce', '002', 'Hindi (Elective)', 8, 'अंतरा भाग-1, गद्य 4: गूँगे (रांगेय राघव)'),
  ('11-commerce-002-09', '11', 'commerce', '002', 'Hindi (Elective)', 9, 'अंतरा भाग-1, गद्य 5: ज्योतिबा फुले (सुधा अरोड़ा)'),
  ('11-commerce-002-10', '11', 'commerce', '002', 'Hindi (Elective)', 10, 'अंतरा भाग-1, गद्य 6: खानाबदोश (ओमप्रकाश वाल्मीकि)'),
  ('11-commerce-002-11', '11', 'commerce', '002', 'Hindi (Elective)', 11, 'अंतरा भाग-1, गद्य 7: उसकी माँ (पांडेय बेचन शर्मा ''उग्र'')'),
  ('11-commerce-002-12', '11', 'commerce', '002', 'Hindi (Elective)', 12, 'अंतरा भाग-1, गद्य 8: भारतवर्ष की उन्नति कैसे हो सकती है? (भारतेंदु हरिश्चंद्र)'),
  ('11-commerce-002-13', '11', 'commerce', '002', 'Hindi (Elective)', 13, 'अंतरा भाग-1, काव्य 1: पद — अरे इन दोहुन राह न पाई / बालम आवो हमारे गेह रे (कबीरदास)'),
  ('11-commerce-002-14', '11', 'commerce', '002', 'Hindi (Elective)', 14, 'अंतरा भाग-1, काव्य 2: पद — खेलन में को काको गुसैयाँ / मुरली तऊ गुपालहिं भावति (सूरदास)'),
  ('11-commerce-002-15', '11', 'commerce', '002', 'Hindi (Elective)', 15, 'अंतरा भाग-1, काव्य 3: हँसी की चोट / सपना / दरबार (देव)'),
  ('11-commerce-002-16', '11', 'commerce', '002', 'Hindi (Elective)', 16, 'अंतरा भाग-1, काव्य 4: संध्या के बाद (सुमित्रानंदन पंत)'),
  ('11-commerce-002-17', '11', 'commerce', '002', 'Hindi (Elective)', 17, 'अंतरा भाग-1, काव्य 5: जाग तुझको दूर जाना (महादेवी वर्मा)'),
  ('11-commerce-002-18', '11', 'commerce', '002', 'Hindi (Elective)', 18, 'अंतरा भाग-1, काव्य 6: बादल को घिरते देखा है (नागार्जुन)'),
  ('11-commerce-002-19', '11', 'commerce', '002', 'Hindi (Elective)', 19, 'अंतरा भाग-1, काव्य 7: हस्तक्षेप (श्रीकांत वर्मा)'),
  ('11-commerce-002-20', '11', 'commerce', '002', 'Hindi (Elective)', 20, 'अंतरा भाग-1, काव्य 8: घर में वापसी (धूमिल)'),
  ('11-commerce-002-21', '11', 'commerce', '002', 'Hindi (Elective)', 21, 'अंतराल भाग-1, पाठ 1: हुसैन की कहानी अपनी ज़बानी (मकबूल फ़िदा हुसैन)'),
  ('11-commerce-002-22', '11', 'commerce', '002', 'Hindi (Elective)', 22, 'अंतराल भाग-1, पाठ 2: आवारा मसीहा (विष्णु प्रभाकर)'),
  ('11-commerce-065-01', '11', 'commerce', '065', 'Informatics Practices', 1, 'Introduction to Computer System'),
  ('11-commerce-065-02', '11', 'commerce', '065', 'Informatics Practices', 2, 'Python Basics and Control Statements'),
  ('11-commerce-065-03', '11', 'commerce', '065', 'Informatics Practices', 3, 'Lists and Dictionaries in Python'),
  ('11-commerce-065-04', '11', 'commerce', '065', 'Informatics Practices', 4, 'Introduction to NumPy Arrays'),
  ('11-commerce-065-05', '11', 'commerce', '065', 'Informatics Practices', 5, 'Database Concepts and Structured Query Language (SQL)'),
  ('11-commerce-065-06', '11', 'commerce', '065', 'Informatics Practices', 6, 'Introduction to Emerging Trends (AI, IoT, Cloud & Blockchain)'),
  ('11-commerce-048-01', '11', 'commerce', '048', 'Physical Education', 1, 'Changing Trends and Careers in Physical Education'),
  ('11-commerce-048-02', '11', 'commerce', '048', 'Physical Education', 2, 'Olympism Value Education'),
  ('11-commerce-048-03', '11', 'commerce', '048', 'Physical Education', 3, 'Yoga'),
  ('11-commerce-048-04', '11', 'commerce', '048', 'Physical Education', 4, 'Physical Education and Sports for Children with Special Needs'),
  ('11-commerce-048-05', '11', 'commerce', '048', 'Physical Education', 5, 'Physical Fitness, Wellness, and Lifestyle'),
  ('11-commerce-048-06', '11', 'commerce', '048', 'Physical Education', 6, 'Test, Measurement and Evaluation'),
  ('11-commerce-048-07', '11', 'commerce', '048', 'Physical Education', 7, 'Fundamentals of Anatomy and Physiology in Sports'),
  ('11-commerce-048-08', '11', 'commerce', '048', 'Physical Education', 8, 'Fundamentals of Kinesiology and Biomechanics in Sports'),
  ('11-commerce-048-09', '11', 'commerce', '048', 'Physical Education', 9, 'Psychology and Sports'),
  ('11-commerce-048-10', '11', 'commerce', '048', 'Physical Education', 10, 'Training and Doping in Sports'),
  ('11-humanities-029-01', '11', 'humanities', '029', 'Geography', 1, 'Geography as a Discipline'),
  ('11-humanities-029-02', '11', 'humanities', '029', 'Geography', 2, 'The Origin and Evolution of the Earth'),
  ('11-humanities-029-03', '11', 'humanities', '029', 'Geography', 3, 'Interior of the Earth'),
  ('11-humanities-029-04', '11', 'humanities', '029', 'Geography', 4, 'Distribution of Oceans and Continents'),
  ('11-humanities-029-05', '11', 'humanities', '029', 'Geography', 5, 'Geomorphic Processes'),
  ('11-humanities-029-06', '11', 'humanities', '029', 'Geography', 6, 'Landforms and their Evolution'),
  ('11-humanities-029-07', '11', 'humanities', '029', 'Geography', 7, 'Composition and Structure of Atmosphere'),
  ('11-humanities-029-08', '11', 'humanities', '029', 'Geography', 8, 'Solar Radiation, Heat Balance and Temperature'),
  ('11-humanities-029-09', '11', 'humanities', '029', 'Geography', 9, 'Atmospheric Circulations and Weather Systems'),
  ('11-humanities-029-10', '11', 'humanities', '029', 'Geography', 10, 'Water in the Atmosphere'),
  ('11-humanities-029-11', '11', 'humanities', '029', 'Geography', 11, 'World Climate and Climate Change (Internal Assessment)'),
  ('11-humanities-029-12', '11', 'humanities', '029', 'Geography', 12, 'Water (Oceans)'),
  ('11-humanities-029-13', '11', 'humanities', '029', 'Geography', 13, 'Movements of Ocean Water'),
  ('11-humanities-029-14', '11', 'humanities', '029', 'Geography', 14, 'Biodiversity and Conservation (Internal Assessment)'),
  ('11-humanities-029-15', '11', 'humanities', '029', 'Geography', 15, 'India: Location'),
  ('11-humanities-029-16', '11', 'humanities', '029', 'Geography', 16, 'Structure and Physiography'),
  ('11-humanities-029-17', '11', 'humanities', '029', 'Geography', 17, 'Drainage System'),
  ('11-humanities-029-18', '11', 'humanities', '029', 'Geography', 18, 'Climate'),
  ('11-humanities-029-19', '11', 'humanities', '029', 'Geography', 19, 'Natural Vegetation'),
  ('11-humanities-029-20', '11', 'humanities', '029', 'Geography', 20, 'Natural Hazards and Disasters (Internal Assessment)'),
  ('11-humanities-029-21', '11', 'humanities', '029', 'Geography', 21, 'Practical: Introduction to Maps'),
  ('11-humanities-029-22', '11', 'humanities', '029', 'Geography', 22, 'Practical: Map Scale'),
  ('11-humanities-029-23', '11', 'humanities', '029', 'Geography', 23, 'Practical: Latitude, Longitude and Time'),
  ('11-humanities-029-24', '11', 'humanities', '029', 'Geography', 24, 'Practical: Map Projections'),
  ('11-humanities-029-25', '11', 'humanities', '029', 'Geography', 25, 'Practical: Topographical Maps'),
  ('11-humanities-029-26', '11', 'humanities', '029', 'Geography', 26, 'Practical: Introduction to Remote Sensing'),
  ('11-humanities-027-01', '11', 'humanities', '027', 'History', 1, 'Writing and City Life'),
  ('11-humanities-027-02', '11', 'humanities', '027', 'History', 2, 'An Empire across Three Continents'),
  ('11-humanities-027-03', '11', 'humanities', '027', 'History', 3, 'Nomadic Empires'),
  ('11-humanities-027-04', '11', 'humanities', '027', 'History', 4, 'The Three Orders'),
  ('11-humanities-027-05', '11', 'humanities', '027', 'History', 5, 'Changing Cultural Traditions'),
  ('11-humanities-027-06', '11', 'humanities', '027', 'History', 6, 'Displacing Indigenous Peoples'),
  ('11-humanities-027-07', '11', 'humanities', '027', 'History', 7, 'Paths to Modernisation'),
  ('11-humanities-028-01', '11', 'humanities', '028', 'Political Science', 1, 'Constitution: Why and How?'),
  ('11-humanities-028-02', '11', 'humanities', '028', 'Political Science', 2, 'Rights in the Indian Constitution'),
  ('11-humanities-028-03', '11', 'humanities', '028', 'Political Science', 3, 'Election and Representation'),
  ('11-humanities-028-04', '11', 'humanities', '028', 'Political Science', 4, 'Executive'),
  ('11-humanities-028-05', '11', 'humanities', '028', 'Political Science', 5, 'Legislature'),
  ('11-humanities-028-06', '11', 'humanities', '028', 'Political Science', 6, 'Judiciary'),
  ('11-humanities-028-07', '11', 'humanities', '028', 'Political Science', 7, 'Federalism'),
  ('11-humanities-028-08', '11', 'humanities', '028', 'Political Science', 8, 'Local Governments'),
  ('11-humanities-028-09', '11', 'humanities', '028', 'Political Science', 9, 'Constitution as a Living Document'),
  ('11-humanities-028-10', '11', 'humanities', '028', 'Political Science', 10, 'The Philosophy of the Constitution'),
  ('11-humanities-028-11', '11', 'humanities', '028', 'Political Science', 11, 'Political Theory: An Introduction'),
  ('11-humanities-028-12', '11', 'humanities', '028', 'Political Science', 12, 'Freedom'),
  ('11-humanities-028-13', '11', 'humanities', '028', 'Political Science', 13, 'Equality'),
  ('11-humanities-028-14', '11', 'humanities', '028', 'Political Science', 14, 'Social Justice'),
  ('11-humanities-028-15', '11', 'humanities', '028', 'Political Science', 15, 'Rights'),
  ('11-humanities-028-16', '11', 'humanities', '028', 'Political Science', 16, 'Citizenship'),
  ('11-humanities-028-17', '11', 'humanities', '028', 'Political Science', 17, 'Nationalism'),
  ('11-humanities-028-18', '11', 'humanities', '028', 'Political Science', 18, 'Secularism'),
  ('11-humanities-039-01', '11', 'humanities', '039', 'Sociology', 1, 'Sociology, Society and its Relationship with Other Social Sciences'),
  ('11-humanities-039-02', '11', 'humanities', '039', 'Sociology', 2, 'Terms, Concepts and their Use in Sociology'),
  ('11-humanities-039-03', '11', 'humanities', '039', 'Sociology', 3, 'Understanding Social Institutions'),
  ('11-humanities-039-04', '11', 'humanities', '039', 'Sociology', 4, 'Culture and Socialization'),
  ('11-humanities-039-05', '11', 'humanities', '039', 'Sociology', 5, 'Social Change and Social Order in Rural and Urban Society'),
  ('11-humanities-039-06', '11', 'humanities', '039', 'Sociology', 6, 'Introducing Western Sociologists'),
  ('11-humanities-039-07', '11', 'humanities', '039', 'Sociology', 7, 'Indian Sociologists'),
  ('11-humanities-030-01', '11', 'humanities', '030', 'Economics', 1, 'Statistics: Introduction'),
  ('11-humanities-030-02', '11', 'humanities', '030', 'Economics', 2, 'Collection and Organisation of Data'),
  ('11-humanities-030-03', '11', 'humanities', '030', 'Economics', 3, 'Presentation of Data'),
  ('11-humanities-030-04', '11', 'humanities', '030', 'Economics', 4, 'Measures of Central Tendency (Mean, Median, Mode)'),
  ('11-humanities-030-05', '11', 'humanities', '030', 'Economics', 5, 'Correlation and Index Numbers'),
  ('11-humanities-030-06', '11', 'humanities', '030', 'Economics', 6, 'Microeconomics: Introduction and Central Problems'),
  ('11-humanities-030-07', '11', 'humanities', '030', 'Economics', 7, 'Consumer’s Equilibrium and Demand'),
  ('11-humanities-030-08', '11', 'humanities', '030', 'Economics', 8, 'Production Function, Cost and Revenue'),
  ('11-humanities-030-09', '11', 'humanities', '030', 'Economics', 9, 'Producer’s Equilibrium and Supply'),
  ('11-humanities-030-10', '11', 'humanities', '030', 'Economics', 10, 'Forms of Market and Price Determination under Perfect Competition'),
  ('11-humanities-301-01', '11', 'humanities', '301', 'English Core', 1, 'Reading Skills (Unseen Passages & Note-Making)'),
  ('11-humanities-301-02', '11', 'humanities', '301', 'English Core', 2, 'Creative Writing Skills (Advertisements, Poster, Speech & Debate)'),
  ('11-humanities-301-03', '11', 'humanities', '301', 'English Core', 3, 'Grammar (Tenses, Clauses & Sentence Transformation)'),
  ('11-humanities-301-04', '11', 'humanities', '301', 'English Core', 4, 'Hornbill, Lesson 1: The Portrait of a Lady'),
  ('11-humanities-301-05', '11', 'humanities', '301', 'English Core', 5, 'Hornbill, Lesson 2: We’re Not Afraid to Die… If We Can All Be Together'),
  ('11-humanities-301-06', '11', 'humanities', '301', 'English Core', 6, 'Hornbill, Lesson 3: Discovering Tut: The Saga Continues'),
  ('11-humanities-301-07', '11', 'humanities', '301', 'English Core', 7, 'Hornbill, Lesson 4: The Adventure'),
  ('11-humanities-301-08', '11', 'humanities', '301', 'English Core', 8, 'Hornbill, Lesson 5: Silk Road'),
  ('11-humanities-301-09', '11', 'humanities', '301', 'English Core', 9, 'Hornbill, Poem 1: A Photograph'),
  ('11-humanities-301-10', '11', 'humanities', '301', 'English Core', 10, 'Hornbill, Poem 2: The Laburnum Top'),
  ('11-humanities-301-11', '11', 'humanities', '301', 'English Core', 11, 'Hornbill, Poem 3: The Voice of the Rain'),
  ('11-humanities-301-12', '11', 'humanities', '301', 'English Core', 12, 'Hornbill, Poem 4: Childhood'),
  ('11-humanities-301-13', '11', 'humanities', '301', 'English Core', 13, 'Hornbill, Poem 5: Father to Son'),
  ('11-humanities-301-14', '11', 'humanities', '301', 'English Core', 14, 'Snapshots, Lesson 1: The Summer of the Beautiful White Horse'),
  ('11-humanities-301-15', '11', 'humanities', '301', 'English Core', 15, 'Snapshots, Lesson 2: The Address'),
  ('11-humanities-301-16', '11', 'humanities', '301', 'English Core', 16, 'Snapshots, Lesson 3: Mother’s Day'),
  ('11-humanities-301-17', '11', 'humanities', '301', 'English Core', 17, 'Snapshots, Lesson 4: Birth'),
  ('11-humanities-301-18', '11', 'humanities', '301', 'English Core', 18, 'Snapshots, Lesson 5: The Tale of Melon City'),
  ('11-humanities-002-01', '11', 'humanities', '002', 'Hindi (Elective)', 1, 'अपठित बोध एवं रचनात्मक दृश्य लेखन'),
  ('11-humanities-002-02', '11', 'humanities', '002', 'Hindi (Elective)', 2, 'अभिव्यक्ति और माध्यम: जनसंचार माध्यम एवं पत्रकारिता के विविध आयाम'),
  ('11-humanities-002-03', '11', 'humanities', '002', 'Hindi (Elective)', 3, 'अभिव्यक्ति और माध्यम: डायरी लिखने की कला एवं कथा-पटकथा'),
  ('11-humanities-002-04', '11', 'humanities', '002', 'Hindi (Elective)', 4, 'अभिव्यक्ति और माध्यम: कार्यालयी लेखन, स्ववृत्त और आवेदन पत्र'),
  ('11-humanities-002-05', '11', 'humanities', '002', 'Hindi (Elective)', 5, 'अंतरा भाग-1, गद्य 1: ईदगाह (प्रेमचंद)'),
  ('11-humanities-002-06', '11', 'humanities', '002', 'Hindi (Elective)', 6, 'अंतरा भाग-1, गद्य 2: दोपहर का भोजन (अमरकांत)'),
  ('11-humanities-002-07', '11', 'humanities', '002', 'Hindi (Elective)', 7, 'अंतरा भाग-1, गद्य 3: टॉर्च बेचने वाले (हरिशंकर परसाई)'),
  ('11-humanities-002-08', '11', 'humanities', '002', 'Hindi (Elective)', 8, 'अंतरा भाग-1, गद्य 4: गूँगे (रांगेय राघव)'),
  ('11-humanities-002-09', '11', 'humanities', '002', 'Hindi (Elective)', 9, 'अंतरा भाग-1, गद्य 5: ज्योतिबा फुले (सुधा अरोड़ा)'),
  ('11-humanities-002-10', '11', 'humanities', '002', 'Hindi (Elective)', 10, 'अंतरा भाग-1, गद्य 6: खानाबदोश (ओमप्रकाश वाल्मीकि)'),
  ('11-humanities-002-11', '11', 'humanities', '002', 'Hindi (Elective)', 11, 'अंतरा भाग-1, गद्य 7: उसकी माँ (पांडेय बेचन शर्मा ''उग्र'')'),
  ('11-humanities-002-12', '11', 'humanities', '002', 'Hindi (Elective)', 12, 'अंतरा भाग-1, गद्य 8: भारतवर्ष की उन्नति कैसे हो सकती है? (भारतेंदु हरिश्चंद्र)'),
  ('11-humanities-002-13', '11', 'humanities', '002', 'Hindi (Elective)', 13, 'अंतरा भाग-1, काव्य 1: पद — अरे इन दोहुन राह न पाई / बालम आवो हमारे गेह रे (कबीरदास)'),
  ('11-humanities-002-14', '11', 'humanities', '002', 'Hindi (Elective)', 14, 'अंतरा भाग-1, काव्य 2: पद — खेलन में को काको गुसैयाँ / मुरली तऊ गुपालहिं भावति (सूरदास)'),
  ('11-humanities-002-15', '11', 'humanities', '002', 'Hindi (Elective)', 15, 'अंतरा भाग-1, काव्य 3: हँसी की चोट / सपना / दरबार (देव)'),
  ('11-humanities-002-16', '11', 'humanities', '002', 'Hindi (Elective)', 16, 'अंतरा भाग-1, काव्य 4: संध्या के बाद (सुमित्रानंदन पंत)'),
  ('11-humanities-002-17', '11', 'humanities', '002', 'Hindi (Elective)', 17, 'अंतरा भाग-1, काव्य 5: जाग तुझको दूर जाना (महादेवी वर्मा)'),
  ('11-humanities-002-18', '11', 'humanities', '002', 'Hindi (Elective)', 18, 'अंतरा भाग-1, काव्य 6: बादल को घिरते देखा है (नागार्जुन)'),
  ('11-humanities-002-19', '11', 'humanities', '002', 'Hindi (Elective)', 19, 'अंतरा भाग-1, काव्य 7: हस्तक्षेप (श्रीकांत वर्मा)'),
  ('11-humanities-002-20', '11', 'humanities', '002', 'Hindi (Elective)', 20, 'अंतरा भाग-1, काव्य 8: घर में वापसी (धूमिल)'),
  ('11-humanities-002-21', '11', 'humanities', '002', 'Hindi (Elective)', 21, 'अंतराल भाग-1, पाठ 1: हुसैन की कहानी अपनी ज़बानी (मकबूल फ़िदा हुसैन)'),
  ('11-humanities-002-22', '11', 'humanities', '002', 'Hindi (Elective)', 22, 'अंतराल भाग-1, पाठ 2: आवारा मसीहा (विष्णु प्रभाकर)'),
  ('11-humanities-048-01', '11', 'humanities', '048', 'Physical Education', 1, 'Changing Trends and Careers in Physical Education'),
  ('11-humanities-048-02', '11', 'humanities', '048', 'Physical Education', 2, 'Olympism Value Education'),
  ('11-humanities-048-03', '11', 'humanities', '048', 'Physical Education', 3, 'Yoga'),
  ('11-humanities-048-04', '11', 'humanities', '048', 'Physical Education', 4, 'Physical Education and Sports for Children with Special Needs'),
  ('11-humanities-048-05', '11', 'humanities', '048', 'Physical Education', 5, 'Physical Fitness, Wellness, and Lifestyle'),
  ('11-humanities-048-06', '11', 'humanities', '048', 'Physical Education', 6, 'Test, Measurement and Evaluation'),
  ('11-humanities-048-07', '11', 'humanities', '048', 'Physical Education', 7, 'Fundamentals of Anatomy and Physiology in Sports'),
  ('11-humanities-048-08', '11', 'humanities', '048', 'Physical Education', 8, 'Fundamentals of Kinesiology and Biomechanics in Sports'),
  ('11-humanities-048-09', '11', 'humanities', '048', 'Physical Education', 9, 'Psychology and Sports'),
  ('11-humanities-048-10', '11', 'humanities', '048', 'Physical Education', 10, 'Training and Doping in Sports'),
  ('12-science-042-01', '12', 'science', '042', 'Physics', 1, 'Electric Charges and Fields'),
  ('12-science-042-02', '12', 'science', '042', 'Physics', 2, 'Electrostatic Potential and Capacitance'),
  ('12-science-042-03', '12', 'science', '042', 'Physics', 3, 'Current Electricity'),
  ('12-science-042-04', '12', 'science', '042', 'Physics', 4, 'Moving Charges and Magnetism'),
  ('12-science-042-05', '12', 'science', '042', 'Physics', 5, 'Magnetism and Matter'),
  ('12-science-042-06', '12', 'science', '042', 'Physics', 6, 'Electromagnetic Induction'),
  ('12-science-042-07', '12', 'science', '042', 'Physics', 7, 'Alternating Current'),
  ('12-science-042-08', '12', 'science', '042', 'Physics', 8, 'Electromagnetic Waves'),
  ('12-science-042-09', '12', 'science', '042', 'Physics', 9, 'Ray Optics and Optical Instruments'),
  ('12-science-042-10', '12', 'science', '042', 'Physics', 10, 'Wave Optics'),
  ('12-science-042-11', '12', 'science', '042', 'Physics', 11, 'Dual Nature of Radiation and Matter'),
  ('12-science-042-12', '12', 'science', '042', 'Physics', 12, 'Atoms'),
  ('12-science-042-13', '12', 'science', '042', 'Physics', 13, 'Nuclei'),
  ('12-science-042-14', '12', 'science', '042', 'Physics', 14, 'Semiconductor Electronics: Materials, Devices and Simple Circuits'),
  ('12-science-043-01', '12', 'science', '043', 'Chemistry', 1, 'Solutions'),
  ('12-science-043-02', '12', 'science', '043', 'Chemistry', 2, 'Electrochemistry'),
  ('12-science-043-03', '12', 'science', '043', 'Chemistry', 3, 'Chemical Kinetics'),
  ('12-science-043-04', '12', 'science', '043', 'Chemistry', 4, 'The d- and f-Block Elements'),
  ('12-science-043-05', '12', 'science', '043', 'Chemistry', 5, 'Coordination Compounds'),
  ('12-science-043-06', '12', 'science', '043', 'Chemistry', 6, 'Haloalkanes and Haloarenes'),
  ('12-science-043-07', '12', 'science', '043', 'Chemistry', 7, 'Alcohols, Phenols and Ethers'),
  ('12-science-043-08', '12', 'science', '043', 'Chemistry', 8, 'Aldehydes, Ketones and Carboxylic Acids'),
  ('12-science-043-09', '12', 'science', '043', 'Chemistry', 9, 'Amines'),
  ('12-science-043-10', '12', 'science', '043', 'Chemistry', 10, 'Biomolecules'),
  ('12-science-044-01', '12', 'science', '044', 'Biology', 1, 'Sexual Reproduction in Flowering Plants'),
  ('12-science-044-02', '12', 'science', '044', 'Biology', 2, 'Human Reproduction'),
  ('12-science-044-03', '12', 'science', '044', 'Biology', 3, 'Reproductive Health'),
  ('12-science-044-04', '12', 'science', '044', 'Biology', 4, 'Principles of Inheritance and Variation'),
  ('12-science-044-05', '12', 'science', '044', 'Biology', 5, 'Molecular Basis of Inheritance'),
  ('12-science-044-06', '12', 'science', '044', 'Biology', 6, 'Evolution'),
  ('12-science-044-07', '12', 'science', '044', 'Biology', 7, 'Human Health and Diseases'),
  ('12-science-044-08', '12', 'science', '044', 'Biology', 8, 'Microbes in Human Welfare'),
  ('12-science-044-09', '12', 'science', '044', 'Biology', 9, 'Biotechnology: Principles and Processes'),
  ('12-science-044-10', '12', 'science', '044', 'Biology', 10, 'Biotechnology and its Applications'),
  ('12-science-044-11', '12', 'science', '044', 'Biology', 11, 'Organisms and Populations'),
  ('12-science-044-12', '12', 'science', '044', 'Biology', 12, 'Ecosystem'),
  ('12-science-044-13', '12', 'science', '044', 'Biology', 13, 'Biodiversity and Conservation'),
  ('12-science-041-01', '12', 'science', '041', 'Mathematics', 1, 'Relations and Functions'),
  ('12-science-041-02', '12', 'science', '041', 'Mathematics', 2, 'Inverse Trigonometric Functions'),
  ('12-science-041-03', '12', 'science', '041', 'Mathematics', 3, 'Matrices'),
  ('12-science-041-04', '12', 'science', '041', 'Mathematics', 4, 'Determinants'),
  ('12-science-041-05', '12', 'science', '041', 'Mathematics', 5, 'Continuity and Differentiability'),
  ('12-science-041-06', '12', 'science', '041', 'Mathematics', 6, 'Applications of Derivatives'),
  ('12-science-041-07', '12', 'science', '041', 'Mathematics', 7, 'Integrals'),
  ('12-science-041-08', '12', 'science', '041', 'Mathematics', 8, 'Applications of the Integrals'),
  ('12-science-041-09', '12', 'science', '041', 'Mathematics', 9, 'Differential Equations'),
  ('12-science-041-10', '12', 'science', '041', 'Mathematics', 10, 'Vector Algebra'),
  ('12-science-041-11', '12', 'science', '041', 'Mathematics', 11, 'Three-dimensional Geometry'),
  ('12-science-041-12', '12', 'science', '041', 'Mathematics', 12, 'Linear Programming'),
  ('12-science-041-13', '12', 'science', '041', 'Mathematics', 13, 'Probability'),
  ('12-science-083-01', '12', 'science', '083', 'Computer Science', 1, 'Functions and Variable Scope'),
  ('12-science-083-02', '12', 'science', '083', 'Computer Science', 2, 'Exception Handling (try-except-finally)'),
  ('12-science-083-03', '12', 'science', '083', 'Computer Science', 3, 'Text File Handling'),
  ('12-science-083-04', '12', 'science', '083', 'Computer Science', 4, 'Binary File Handling (pickle)'),
  ('12-science-083-05', '12', 'science', '083', 'Computer Science', 5, 'CSV File Handling'),
  ('12-science-083-06', '12', 'science', '083', 'Computer Science', 6, 'Data Structure: Stack'),
  ('12-science-083-07', '12', 'science', '083', 'Computer Science', 7, 'Computer Networks and Web Services'),
  ('12-science-083-08', '12', 'science', '083', 'Computer Science', 8, 'Database Concepts, Relational Model and SQL'),
  ('12-science-083-09', '12', 'science', '083', 'Computer Science', 9, 'Interface of Python with an SQL Database'),
  ('12-science-046-01', '12', 'science', '046', 'Engineering Graphics', 1, 'Isometric Projection of Solids'),
  ('12-science-046-02', '12', 'science', '046', 'Engineering Graphics', 2, 'Machine Parts: Screw Threads, Bolts, Nuts and Washers'),
  ('12-science-046-03', '12', 'science', '046', 'Engineering Graphics', 3, 'Free-Hand Sketches: Studs, Screws and Rivets'),
  ('12-science-046-04', '12', 'science', '046', 'Engineering Graphics', 4, 'Assembly & Dis-Assembly: Bearings (Open & Bush)'),
  ('12-science-046-05', '12', 'science', '046', 'Engineering Graphics', 5, 'Assembly & Dis-Assembly: Rod-Joints (Cotter Joints)'),
  ('12-science-046-06', '12', 'science', '046', 'Engineering Graphics', 6, 'Assembly & Dis-Assembly: Tie-Rod (Turnbuckle) and Flange Pipe Joint'),
  ('12-science-064-01', '12', 'science', '064', 'Home Science', 1, 'Work, Livelihood and Career'),
  ('12-science-064-02', '12', 'science', '064', 'Home Science', 2, 'Clinical Nutrition and Dietetics'),
  ('12-science-064-03', '12', 'science', '064', 'Home Science', 3, 'Public Nutrition and Health'),
  ('12-science-064-04', '12', 'science', '064', 'Home Science', 4, 'Food Processing and Technology'),
  ('12-science-064-05', '12', 'science', '064', 'Home Science', 5, 'Food Quality and Food Safety'),
  ('12-science-064-06', '12', 'science', '064', 'Home Science', 6, 'Early Childhood Care and Education'),
  ('12-science-064-07', '12', 'science', '064', 'Home Science', 7, 'Management of Support Services, Institutions and Programmes'),
  ('12-science-064-08', '12', 'science', '064', 'Home Science', 8, 'Design for Fabric and Apparel'),
  ('12-science-064-09', '12', 'science', '064', 'Home Science', 9, 'Fashion Design and Merchandising'),
  ('12-science-064-10', '12', 'science', '064', 'Home Science', 10, 'Care and Maintenance of Fabrics in Institutions'),
  ('12-science-064-11', '12', 'science', '064', 'Home Science', 11, 'Hospitality Management'),
  ('12-science-064-12', '12', 'science', '064', 'Home Science', 12, 'Consumer Education and Protection'),
  ('12-science-064-13', '12', 'science', '064', 'Home Science', 13, 'Development Communication and Journalism'),
  ('12-science-301-01', '12', 'science', '301', 'English Core', 1, 'Reading Skills (Unseen & Case-Based Passages)'),
  ('12-science-301-02', '12', 'science', '301', 'English Core', 2, 'Creative Writing Skills (Notice, Invitation, Letter, Article & Report)'),
  ('12-science-301-03', '12', 'science', '301', 'English Core', 3, 'Flamingo, Lesson 1: The Last Lesson'),
  ('12-science-301-04', '12', 'science', '301', 'English Core', 4, 'Flamingo, Lesson 2: Lost Spring'),
  ('12-science-301-05', '12', 'science', '301', 'English Core', 5, 'Flamingo, Lesson 3: Deep Water'),
  ('12-science-301-06', '12', 'science', '301', 'English Core', 6, 'Flamingo, Lesson 4: The Rattrap'),
  ('12-science-301-07', '12', 'science', '301', 'English Core', 7, 'Flamingo, Lesson 5: Indigo'),
  ('12-science-301-08', '12', 'science', '301', 'English Core', 8, 'Flamingo, Lesson 6: Poets and Pancakes'),
  ('12-science-301-09', '12', 'science', '301', 'English Core', 9, 'Flamingo, Lesson 7: The Interview'),
  ('12-science-301-10', '12', 'science', '301', 'English Core', 10, 'Flamingo, Lesson 8: Going Places'),
  ('12-science-301-11', '12', 'science', '301', 'English Core', 11, 'Flamingo, Poem 1: My Mother at Sixty-six'),
  ('12-science-301-12', '12', 'science', '301', 'English Core', 12, 'Flamingo, Poem 2: Keeping Quiet'),
  ('12-science-301-13', '12', 'science', '301', 'English Core', 13, 'Flamingo, Poem 3: A Thing of Beauty'),
  ('12-science-301-14', '12', 'science', '301', 'English Core', 14, 'Flamingo, Poem 4: A Roadside Stand'),
  ('12-science-301-15', '12', 'science', '301', 'English Core', 15, 'Flamingo, Poem 5: Aunt Jennifer’s Tigers'),
  ('12-science-301-16', '12', 'science', '301', 'English Core', 16, 'Vistas, Lesson 1: The Third Level'),
  ('12-science-301-17', '12', 'science', '301', 'English Core', 17, 'Vistas, Lesson 2: The Tiger King'),
  ('12-science-301-18', '12', 'science', '301', 'English Core', 18, 'Vistas, Lesson 3: Journey to the End of the Earth'),
  ('12-science-301-19', '12', 'science', '301', 'English Core', 19, 'Vistas, Lesson 4: The Enemy'),
  ('12-science-301-20', '12', 'science', '301', 'English Core', 20, 'Vistas, Lesson 5: On the Face of It'),
  ('12-science-301-21', '12', 'science', '301', 'English Core', 21, 'Vistas, Lesson 6: Memories of Childhood'),
  ('12-science-065-01', '12', 'science', '065', 'Informatics Practices', 1, 'Data Handling using Pandas (Series & DataFrames)'),
  ('12-science-065-02', '12', 'science', '065', 'Informatics Practices', 2, 'Data Visualization using Matplotlib'),
  ('12-science-065-03', '12', 'science', '065', 'Informatics Practices', 3, 'SQL Functions (Math, Text, Date & Aggregate)'),
  ('12-science-065-04', '12', 'science', '065', 'Informatics Practices', 4, 'SQL Grouping, Having, Order By & Joins'),
  ('12-science-065-05', '12', 'science', '065', 'Informatics Practices', 5, 'Introduction to Computer Networks & Internet'),
  ('12-science-065-06', '12', 'science', '065', 'Informatics Practices', 6, 'Societal Impacts, Cyber Laws & E-Waste Management'),
  ('12-science-048-01', '12', 'science', '048', 'Physical Education', 1, 'Management of Sporting Events'),
  ('12-science-048-02', '12', 'science', '048', 'Physical Education', 2, 'Children and Women in Sports'),
  ('12-science-048-03', '12', 'science', '048', 'Physical Education', 3, 'Yoga as Preventive Measure for Lifestyle Disease'),
  ('12-science-048-04', '12', 'science', '048', 'Physical Education', 4, 'Physical Education and Sports for CWSN'),
  ('12-science-048-05', '12', 'science', '048', 'Physical Education', 5, 'Sports and Nutrition'),
  ('12-science-048-06', '12', 'science', '048', 'Physical Education', 6, 'Test and Measurement in Sports'),
  ('12-science-048-07', '12', 'science', '048', 'Physical Education', 7, 'Physiology and Injuries in Sports'),
  ('12-science-048-08', '12', 'science', '048', 'Physical Education', 8, 'Biomechanics and Sports'),
  ('12-science-048-09', '12', 'science', '048', 'Physical Education', 9, 'Psychology and Sports'),
  ('12-science-048-10', '12', 'science', '048', 'Physical Education', 10, 'Training in Sports'),
  ('12-commerce-041-01', '12', 'commerce', '041', 'Mathematics', 1, 'Relations and Functions'),
  ('12-commerce-041-02', '12', 'commerce', '041', 'Mathematics', 2, 'Inverse Trigonometric Functions'),
  ('12-commerce-041-03', '12', 'commerce', '041', 'Mathematics', 3, 'Matrices'),
  ('12-commerce-041-04', '12', 'commerce', '041', 'Mathematics', 4, 'Determinants'),
  ('12-commerce-041-05', '12', 'commerce', '041', 'Mathematics', 5, 'Continuity and Differentiability'),
  ('12-commerce-041-06', '12', 'commerce', '041', 'Mathematics', 6, 'Applications of Derivatives'),
  ('12-commerce-041-07', '12', 'commerce', '041', 'Mathematics', 7, 'Integrals'),
  ('12-commerce-041-08', '12', 'commerce', '041', 'Mathematics', 8, 'Applications of the Integrals'),
  ('12-commerce-041-09', '12', 'commerce', '041', 'Mathematics', 9, 'Differential Equations'),
  ('12-commerce-041-10', '12', 'commerce', '041', 'Mathematics', 10, 'Vector Algebra'),
  ('12-commerce-041-11', '12', 'commerce', '041', 'Mathematics', 11, 'Three-dimensional Geometry'),
  ('12-commerce-041-12', '12', 'commerce', '041', 'Mathematics', 12, 'Linear Programming'),
  ('12-commerce-041-13', '12', 'commerce', '041', 'Mathematics', 13, 'Probability'),
  ('12-commerce-055-01', '12', 'commerce', '055', 'Accountancy', 1, 'Accounting for Partnership Firms: Fundamentals'),
  ('12-commerce-055-02', '12', 'commerce', '055', 'Accountancy', 2, 'Goodwill: Nature and Valuation'),
  ('12-commerce-055-03', '12', 'commerce', '055', 'Accountancy', 3, 'Change in Profit-Sharing Ratio'),
  ('12-commerce-055-04', '12', 'commerce', '055', 'Accountancy', 4, 'Admission of a Partner'),
  ('12-commerce-055-05', '12', 'commerce', '055', 'Accountancy', 5, 'Retirement and Death of a Partner'),
  ('12-commerce-055-06', '12', 'commerce', '055', 'Accountancy', 6, 'Dissolution of a Partnership Firm'),
  ('12-commerce-055-07', '12', 'commerce', '055', 'Accountancy', 7, 'Accounting for Share Capital'),
  ('12-commerce-055-08', '12', 'commerce', '055', 'Accountancy', 8, 'Accounting for Debentures (Issue & Terms of Redemption)'),
  ('12-commerce-055-09', '12', 'commerce', '055', 'Accountancy', 9, 'Financial Statements of a Company'),
  ('12-commerce-055-10', '12', 'commerce', '055', 'Accountancy', 10, 'Tools for Financial Statement Analysis (Comparative & Common-Size)'),
  ('12-commerce-055-11', '12', 'commerce', '055', 'Accountancy', 11, 'Accounting Ratios'),
  ('12-commerce-055-12', '12', 'commerce', '055', 'Accountancy', 12, 'Cash Flow Statement'),
  ('12-commerce-054-01', '12', 'commerce', '054', 'Business Studies', 1, 'Nature and Significance of Management'),
  ('12-commerce-054-02', '12', 'commerce', '054', 'Business Studies', 2, 'Principles of Management'),
  ('12-commerce-054-03', '12', 'commerce', '054', 'Business Studies', 3, 'Business Environment'),
  ('12-commerce-054-04', '12', 'commerce', '054', 'Business Studies', 4, 'Planning'),
  ('12-commerce-054-05', '12', 'commerce', '054', 'Business Studies', 5, 'Organising'),
  ('12-commerce-054-06', '12', 'commerce', '054', 'Business Studies', 6, 'Staffing'),
  ('12-commerce-054-07', '12', 'commerce', '054', 'Business Studies', 7, 'Directing'),
  ('12-commerce-054-08', '12', 'commerce', '054', 'Business Studies', 8, 'Controlling'),
  ('12-commerce-054-09', '12', 'commerce', '054', 'Business Studies', 9, 'Financial Management'),
  ('12-commerce-054-10', '12', 'commerce', '054', 'Business Studies', 10, 'Financial Markets'),
  ('12-commerce-054-11', '12', 'commerce', '054', 'Business Studies', 11, 'Marketing Management'),
  ('12-commerce-054-12', '12', 'commerce', '054', 'Business Studies', 12, 'Consumer Protection'),
  ('12-commerce-030-01', '12', 'commerce', '030', 'Economics', 1, 'National Income and Related Aggregates'),
  ('12-commerce-030-02', '12', 'commerce', '030', 'Economics', 2, 'Money and Banking'),
  ('12-commerce-030-03', '12', 'commerce', '030', 'Economics', 3, 'Determination of Income and Employment'),
  ('12-commerce-030-04', '12', 'commerce', '030', 'Economics', 4, 'Government Budget and the Economy'),
  ('12-commerce-030-05', '12', 'commerce', '030', 'Economics', 5, 'Balance of Payments'),
  ('12-commerce-030-06', '12', 'commerce', '030', 'Economics', 6, 'Indian Economy (1947–1990) & Five Year Plans'),
  ('12-commerce-030-07', '12', 'commerce', '030', 'Economics', 7, 'Economic Reforms since 1991 (LPG & GST)'),
  ('12-commerce-030-08', '12', 'commerce', '030', 'Economics', 8, 'Human Capital Formation in India'),
  ('12-commerce-030-09', '12', 'commerce', '030', 'Economics', 9, 'Rural Development'),
  ('12-commerce-030-10', '12', 'commerce', '030', 'Economics', 10, 'Employment & Sustainable Economic Development'),
  ('12-commerce-030-11', '12', 'commerce', '030', 'Economics', 11, 'Comparative Development Experiences (India, Pakistan & China)'),
  ('12-commerce-301-01', '12', 'commerce', '301', 'English Core', 1, 'Reading Skills (Unseen & Case-Based Passages)'),
  ('12-commerce-301-02', '12', 'commerce', '301', 'English Core', 2, 'Creative Writing Skills (Notice, Invitation, Letter, Article & Report)'),
  ('12-commerce-301-03', '12', 'commerce', '301', 'English Core', 3, 'Flamingo, Lesson 1: The Last Lesson'),
  ('12-commerce-301-04', '12', 'commerce', '301', 'English Core', 4, 'Flamingo, Lesson 2: Lost Spring'),
  ('12-commerce-301-05', '12', 'commerce', '301', 'English Core', 5, 'Flamingo, Lesson 3: Deep Water'),
  ('12-commerce-301-06', '12', 'commerce', '301', 'English Core', 6, 'Flamingo, Lesson 4: The Rattrap'),
  ('12-commerce-301-07', '12', 'commerce', '301', 'English Core', 7, 'Flamingo, Lesson 5: Indigo'),
  ('12-commerce-301-08', '12', 'commerce', '301', 'English Core', 8, 'Flamingo, Lesson 6: Poets and Pancakes'),
  ('12-commerce-301-09', '12', 'commerce', '301', 'English Core', 9, 'Flamingo, Lesson 7: The Interview'),
  ('12-commerce-301-10', '12', 'commerce', '301', 'English Core', 10, 'Flamingo, Lesson 8: Going Places'),
  ('12-commerce-301-11', '12', 'commerce', '301', 'English Core', 11, 'Flamingo, Poem 1: My Mother at Sixty-six'),
  ('12-commerce-301-12', '12', 'commerce', '301', 'English Core', 12, 'Flamingo, Poem 2: Keeping Quiet'),
  ('12-commerce-301-13', '12', 'commerce', '301', 'English Core', 13, 'Flamingo, Poem 3: A Thing of Beauty'),
  ('12-commerce-301-14', '12', 'commerce', '301', 'English Core', 14, 'Flamingo, Poem 4: A Roadside Stand'),
  ('12-commerce-301-15', '12', 'commerce', '301', 'English Core', 15, 'Flamingo, Poem 5: Aunt Jennifer’s Tigers'),
  ('12-commerce-301-16', '12', 'commerce', '301', 'English Core', 16, 'Vistas, Lesson 1: The Third Level'),
  ('12-commerce-301-17', '12', 'commerce', '301', 'English Core', 17, 'Vistas, Lesson 2: The Tiger King'),
  ('12-commerce-301-18', '12', 'commerce', '301', 'English Core', 18, 'Vistas, Lesson 3: Journey to the End of the Earth'),
  ('12-commerce-301-19', '12', 'commerce', '301', 'English Core', 19, 'Vistas, Lesson 4: The Enemy'),
  ('12-commerce-301-20', '12', 'commerce', '301', 'English Core', 20, 'Vistas, Lesson 5: On the Face of It'),
  ('12-commerce-301-21', '12', 'commerce', '301', 'English Core', 21, 'Vistas, Lesson 6: Memories of Childhood'),
  ('12-commerce-002-01', '12', 'commerce', '002', 'Hindi (Elective)', 1, 'अपठित बोध एवं अप्रत्याशित विषयों पर रचनात्मक लेखन'),
  ('12-commerce-002-02', '12', 'commerce', '002', 'Hindi (Elective)', 2, 'अभिव्यक्ति और माध्यम: विभिन्न माध्यमों के लिए लेखन एवं पत्रकारीय लेखन'),
  ('12-commerce-002-03', '12', 'commerce', '002', 'Hindi (Elective)', 3, 'अभिव्यक्ति और माध्यम: विशेष लेखन, कविता, नाटक एवं कहानी लेखन'),
  ('12-commerce-002-04', '12', 'commerce', '002', 'Hindi (Elective)', 4, 'अंतरा भाग-2, काव्य 1: देवसेना का गीत / कार्नेलिया का गीत (जयशंकर प्रसाद)'),
  ('12-commerce-002-05', '12', 'commerce', '002', 'Hindi (Elective)', 5, 'अंतरा भाग-2, काव्य 2: सरोज स्मृति (सूर्यकांत त्रिपाठी ''निराला'')'),
  ('12-commerce-002-06', '12', 'commerce', '002', 'Hindi (Elective)', 6, 'अंतरा भाग-2, काव्य 3: यह दीप अकेला / मैंने देखा, एक बूँद (अज्ञेय)'),
  ('12-commerce-002-07', '12', 'commerce', '002', 'Hindi (Elective)', 7, 'अंतरा भाग-2, काव्य 4: बनारस / दिशा (केदारनाथ सिंह)'),
  ('12-commerce-002-08', '12', 'commerce', '002', 'Hindi (Elective)', 8, 'अंतरा भाग-2, काव्य 5: वसंत आया / तोड़ो (रघुवीर सहाय)'),
  ('12-commerce-002-09', '12', 'commerce', '002', 'Hindi (Elective)', 9, 'अंतरा भाग-2, काव्य 6: भरत-राम का प्रेम, पद (तुलसीदास)'),
  ('12-commerce-002-10', '12', 'commerce', '002', 'Hindi (Elective)', 10, 'अंतरा भाग-2, काव्य 7: बारहमासा (मलिक मुहम्मद जायसी)'),
  ('12-commerce-002-11', '12', 'commerce', '002', 'Hindi (Elective)', 11, 'अंतरा भाग-2, काव्य 8: पद (विद्यापति)'),
  ('12-commerce-002-12', '12', 'commerce', '002', 'Hindi (Elective)', 12, 'अंतरा भाग-2, काव्य 9: कवित्त (घनानंद)'),
  ('12-commerce-002-13', '12', 'commerce', '002', 'Hindi (Elective)', 13, 'अंतरा भाग-2, गद्य 1: प्रेमघन की छाया स्मृति (रामचंद्र शुक्ल)'),
  ('12-commerce-002-14', '12', 'commerce', '002', 'Hindi (Elective)', 14, 'अंतरा भाग-2, गद्य 2: सुमिरिनी के मनके (पं. चंद्रधर शर्मा गुलेरी)'),
  ('12-commerce-002-15', '12', 'commerce', '002', 'Hindi (Elective)', 15, 'अंतरा भाग-2, गद्य 3: संवदिया (फणीश्वरनाथ ''रेणु'')'),
  ('12-commerce-002-16', '12', 'commerce', '002', 'Hindi (Elective)', 16, 'अंतरा भाग-2, गद्य 4: गांधी, नेहरू और यास्सेर अराफ़ात (भीष्म साहनी)'),
  ('12-commerce-002-17', '12', 'commerce', '002', 'Hindi (Elective)', 17, 'अंतरा भाग-2, गद्य 5: शेर, पहचान, चार हाथ, साझा (असगर वजाहत)'),
  ('12-commerce-002-18', '12', 'commerce', '002', 'Hindi (Elective)', 18, 'अंतरा भाग-2, गद्य 6: जहाँ कोई वापसी नहीं (निर्मल वर्मा)'),
  ('12-commerce-002-19', '12', 'commerce', '002', 'Hindi (Elective)', 19, 'अंतरा भाग-2, गद्य 7: दूसरा देवदास (ममता कालिया)'),
  ('12-commerce-002-20', '12', 'commerce', '002', 'Hindi (Elective)', 20, 'अंतरा भाग-2, गद्य 8: कुटज (हजारी प्रसाद द्विवेदी)'),
  ('12-commerce-002-21', '12', 'commerce', '002', 'Hindi (Elective)', 21, 'अंतराल भाग-2, पाठ 1: सूरदास की झोंपड़ी (प्रेमचंद)'),
  ('12-commerce-002-22', '12', 'commerce', '002', 'Hindi (Elective)', 22, 'अंतराल भाग-2, पाठ 2: बिस्कोहर की माटी (विश्वनाथ त्रिपाठी)'),
  ('12-commerce-002-23', '12', 'commerce', '002', 'Hindi (Elective)', 23, 'अंतराल भाग-2, पाठ 3: अपना मालवा — खाऊ-उजाड़ू सभ्यता में (प्रभाष जोशी)'),
  ('12-commerce-065-01', '12', 'commerce', '065', 'Informatics Practices', 1, 'Data Handling using Pandas (Series & DataFrames)'),
  ('12-commerce-065-02', '12', 'commerce', '065', 'Informatics Practices', 2, 'Data Visualization using Matplotlib'),
  ('12-commerce-065-03', '12', 'commerce', '065', 'Informatics Practices', 3, 'SQL Functions (Math, Text, Date & Aggregate)'),
  ('12-commerce-065-04', '12', 'commerce', '065', 'Informatics Practices', 4, 'SQL Grouping, Having, Order By & Joins'),
  ('12-commerce-065-05', '12', 'commerce', '065', 'Informatics Practices', 5, 'Introduction to Computer Networks & Internet'),
  ('12-commerce-065-06', '12', 'commerce', '065', 'Informatics Practices', 6, 'Societal Impacts, Cyber Laws & E-Waste Management'),
  ('12-commerce-048-01', '12', 'commerce', '048', 'Physical Education', 1, 'Management of Sporting Events'),
  ('12-commerce-048-02', '12', 'commerce', '048', 'Physical Education', 2, 'Children and Women in Sports'),
  ('12-commerce-048-03', '12', 'commerce', '048', 'Physical Education', 3, 'Yoga as Preventive Measure for Lifestyle Disease'),
  ('12-commerce-048-04', '12', 'commerce', '048', 'Physical Education', 4, 'Physical Education and Sports for CWSN'),
  ('12-commerce-048-05', '12', 'commerce', '048', 'Physical Education', 5, 'Sports and Nutrition'),
  ('12-commerce-048-06', '12', 'commerce', '048', 'Physical Education', 6, 'Test and Measurement in Sports'),
  ('12-commerce-048-07', '12', 'commerce', '048', 'Physical Education', 7, 'Physiology and Injuries in Sports'),
  ('12-commerce-048-08', '12', 'commerce', '048', 'Physical Education', 8, 'Biomechanics and Sports'),
  ('12-commerce-048-09', '12', 'commerce', '048', 'Physical Education', 9, 'Psychology and Sports'),
  ('12-commerce-048-10', '12', 'commerce', '048', 'Physical Education', 10, 'Training in Sports'),
  ('12-humanities-029-01', '12', 'humanities', '029', 'Geography', 1, 'Human Geography: Nature and Scope'),
  ('12-humanities-029-02', '12', 'humanities', '029', 'Geography', 2, 'The World Population: Distribution, Density and Growth'),
  ('12-humanities-029-03', '12', 'humanities', '029', 'Geography', 3, 'Human Development'),
  ('12-humanities-029-04', '12', 'humanities', '029', 'Geography', 4, 'Primary Activities'),
  ('12-humanities-029-05', '12', 'humanities', '029', 'Geography', 5, 'Secondary Activities'),
  ('12-humanities-029-06', '12', 'humanities', '029', 'Geography', 6, 'Tertiary and Quaternary Activities'),
  ('12-humanities-029-07', '12', 'humanities', '029', 'Geography', 7, 'Transport, Communication and Trade'),
  ('12-humanities-029-08', '12', 'humanities', '029', 'Geography', 8, 'International Trade (World)'),
  ('12-humanities-029-09', '12', 'humanities', '029', 'Geography', 9, 'Population: Distribution, Density, Growth and Composition'),
  ('12-humanities-029-10', '12', 'humanities', '029', 'Geography', 10, 'Human Settlements (India)'),
  ('12-humanities-029-11', '12', 'humanities', '029', 'Geography', 11, 'Land Resources and Agriculture'),
  ('12-humanities-029-12', '12', 'humanities', '029', 'Geography', 12, 'Water Resources'),
  ('12-humanities-029-13', '12', 'humanities', '029', 'Geography', 13, 'Mineral and Energy Resources'),
  ('12-humanities-029-14', '12', 'humanities', '029', 'Geography', 14, 'Planning and Sustainable Development in Indian Context'),
  ('12-humanities-029-15', '12', 'humanities', '029', 'Geography', 15, 'Transport and Communication (India)'),
  ('12-humanities-029-16', '12', 'humanities', '029', 'Geography', 16, 'International Trade (India)'),
  ('12-humanities-029-17', '12', 'humanities', '029', 'Geography', 17, 'Geographical Perspective on Selected Issues and Problems'),
  ('12-humanities-029-18', '12', 'humanities', '029', 'Geography', 18, 'Practical: Data – Its Source and Compilation'),
  ('12-humanities-029-19', '12', 'humanities', '029', 'Geography', 19, 'Practical: Data Processing'),
  ('12-humanities-029-20', '12', 'humanities', '029', 'Geography', 20, 'Practical: Graphical Representation of Data'),
  ('12-humanities-029-21', '12', 'humanities', '029', 'Geography', 21, 'Practical: Spatial Information Technology'),
  ('12-humanities-027-01', '12', 'humanities', '027', 'History', 1, 'Bricks, Beads and Bones: The Harappan Civilisation'),
  ('12-humanities-027-02', '12', 'humanities', '027', 'History', 2, 'Kings, Farmers and Towns: Early States and Economies'),
  ('12-humanities-027-03', '12', 'humanities', '027', 'History', 3, 'Kinship, Caste and Class: Early Societies'),
  ('12-humanities-027-04', '12', 'humanities', '027', 'History', 4, 'Thinkers, Beliefs and Buildings: Cultural Developments'),
  ('12-humanities-027-05', '12', 'humanities', '027', 'History', 5, 'Through the Eyes of Travellers: Perceptions of Society'),
  ('12-humanities-027-06', '12', 'humanities', '027', 'History', 6, 'The Bhakti-Sufi Traditions: Religious Beliefs and Devotional Texts'),
  ('12-humanities-027-07', '12', 'humanities', '027', 'History', 7, 'An Imperial Capital: Vijayanagara'),
  ('12-humanities-027-08', '12', 'humanities', '027', 'History', 8, 'Peasants, Zamindars and the State: Agrarian Society and the Mughal Empire'),
  ('12-humanities-027-09', '12', 'humanities', '027', 'History', 9, 'Colonialism and the Countryside: Exploring Official Archives'),
  ('12-humanities-027-10', '12', 'humanities', '027', 'History', 10, 'Rebels and the Raj: The Revolt of 1857 and Its Representations'),
  ('12-humanities-027-11', '12', 'humanities', '027', 'History', 11, 'Mahatma Gandhi and the Nationalist Movement: Civil Disobedience and Beyond'),
  ('12-humanities-027-12', '12', 'humanities', '027', 'History', 12, 'Framing the Constitution: The Beginning of a New Era'),
  ('12-humanities-028-01', '12', 'humanities', '028', 'Political Science', 1, 'The End of Bipolarity'),
  ('12-humanities-028-02', '12', 'humanities', '028', 'Political Science', 2, 'Contemporary Centres of Power'),
  ('12-humanities-028-03', '12', 'humanities', '028', 'Political Science', 3, 'Contemporary South Asia'),
  ('12-humanities-028-04', '12', 'humanities', '028', 'Political Science', 4, 'International Organisations'),
  ('12-humanities-028-05', '12', 'humanities', '028', 'Political Science', 5, 'Security in the Contemporary World'),
  ('12-humanities-028-06', '12', 'humanities', '028', 'Political Science', 6, 'Environment and Natural Resources'),
  ('12-humanities-028-07', '12', 'humanities', '028', 'Political Science', 7, 'Globalisation'),
  ('12-humanities-028-08', '12', 'humanities', '028', 'Political Science', 8, 'Challenges of Nation-Building'),
  ('12-humanities-028-09', '12', 'humanities', '028', 'Political Science', 9, 'Era of One-Party Dominance'),
  ('12-humanities-028-10', '12', 'humanities', '028', 'Political Science', 10, 'Politics of Planned Development'),
  ('12-humanities-028-11', '12', 'humanities', '028', 'Political Science', 11, 'India’s External Relations'),
  ('12-humanities-028-12', '12', 'humanities', '028', 'Political Science', 12, 'Challenges to and Restoration of the Congress System'),
  ('12-humanities-028-13', '12', 'humanities', '028', 'Political Science', 13, 'The Crisis of Democratic Order'),
  ('12-humanities-028-14', '12', 'humanities', '028', 'Political Science', 14, 'Regional Aspirations'),
  ('12-humanities-028-15', '12', 'humanities', '028', 'Political Science', 15, 'Recent Developments in Indian Politics'),
  ('12-humanities-039-01', '12', 'humanities', '039', 'Sociology', 1, 'Introducing Indian Society (Non-evaluative)'),
  ('12-humanities-039-02', '12', 'humanities', '039', 'Sociology', 2, 'The Demographic Structure of the Indian Society'),
  ('12-humanities-039-03', '12', 'humanities', '039', 'Sociology', 3, 'Social Institutions: Continuity and Change'),
  ('12-humanities-039-04', '12', 'humanities', '039', 'Sociology', 4, 'Patterns of Social Inequality and Exclusion'),
  ('12-humanities-039-05', '12', 'humanities', '039', 'Sociology', 5, 'The Challenges of Cultural Diversity'),
  ('12-humanities-039-06', '12', 'humanities', '039', 'Sociology', 6, 'Structural Change'),
  ('12-humanities-039-07', '12', 'humanities', '039', 'Sociology', 7, 'Cultural Change'),
  ('12-humanities-039-08', '12', 'humanities', '039', 'Sociology', 8, 'Change and Development in Rural Society'),
  ('12-humanities-039-09', '12', 'humanities', '039', 'Sociology', 9, 'Change and Development in Industrial Society'),
  ('12-humanities-039-10', '12', 'humanities', '039', 'Sociology', 10, 'Social Movements'),
  ('12-humanities-030-01', '12', 'humanities', '030', 'Economics', 1, 'National Income and Related Aggregates'),
  ('12-humanities-030-02', '12', 'humanities', '030', 'Economics', 2, 'Money and Banking'),
  ('12-humanities-030-03', '12', 'humanities', '030', 'Economics', 3, 'Determination of Income and Employment'),
  ('12-humanities-030-04', '12', 'humanities', '030', 'Economics', 4, 'Government Budget and the Economy'),
  ('12-humanities-030-05', '12', 'humanities', '030', 'Economics', 5, 'Balance of Payments'),
  ('12-humanities-030-06', '12', 'humanities', '030', 'Economics', 6, 'Indian Economy (1947–1990) & Five Year Plans'),
  ('12-humanities-030-07', '12', 'humanities', '030', 'Economics', 7, 'Economic Reforms since 1991 (LPG & GST)'),
  ('12-humanities-030-08', '12', 'humanities', '030', 'Economics', 8, 'Human Capital Formation in India'),
  ('12-humanities-030-09', '12', 'humanities', '030', 'Economics', 9, 'Rural Development'),
  ('12-humanities-030-10', '12', 'humanities', '030', 'Economics', 10, 'Employment & Sustainable Economic Development'),
  ('12-humanities-030-11', '12', 'humanities', '030', 'Economics', 11, 'Comparative Development Experiences (India, Pakistan & China)'),
  ('12-humanities-301-01', '12', 'humanities', '301', 'English Core', 1, 'Reading Skills (Unseen & Case-Based Passages)'),
  ('12-humanities-301-02', '12', 'humanities', '301', 'English Core', 2, 'Creative Writing Skills (Notice, Invitation, Letter, Article & Report)'),
  ('12-humanities-301-03', '12', 'humanities', '301', 'English Core', 3, 'Flamingo, Lesson 1: The Last Lesson'),
  ('12-humanities-301-04', '12', 'humanities', '301', 'English Core', 4, 'Flamingo, Lesson 2: Lost Spring'),
  ('12-humanities-301-05', '12', 'humanities', '301', 'English Core', 5, 'Flamingo, Lesson 3: Deep Water'),
  ('12-humanities-301-06', '12', 'humanities', '301', 'English Core', 6, 'Flamingo, Lesson 4: The Rattrap'),
  ('12-humanities-301-07', '12', 'humanities', '301', 'English Core', 7, 'Flamingo, Lesson 5: Indigo'),
  ('12-humanities-301-08', '12', 'humanities', '301', 'English Core', 8, 'Flamingo, Lesson 6: Poets and Pancakes'),
  ('12-humanities-301-09', '12', 'humanities', '301', 'English Core', 9, 'Flamingo, Lesson 7: The Interview'),
  ('12-humanities-301-10', '12', 'humanities', '301', 'English Core', 10, 'Flamingo, Lesson 8: Going Places'),
  ('12-humanities-301-11', '12', 'humanities', '301', 'English Core', 11, 'Flamingo, Poem 1: My Mother at Sixty-six'),
  ('12-humanities-301-12', '12', 'humanities', '301', 'English Core', 12, 'Flamingo, Poem 2: Keeping Quiet'),
  ('12-humanities-301-13', '12', 'humanities', '301', 'English Core', 13, 'Flamingo, Poem 3: A Thing of Beauty'),
  ('12-humanities-301-14', '12', 'humanities', '301', 'English Core', 14, 'Flamingo, Poem 4: A Roadside Stand'),
  ('12-humanities-301-15', '12', 'humanities', '301', 'English Core', 15, 'Flamingo, Poem 5: Aunt Jennifer’s Tigers'),
  ('12-humanities-301-16', '12', 'humanities', '301', 'English Core', 16, 'Vistas, Lesson 1: The Third Level'),
  ('12-humanities-301-17', '12', 'humanities', '301', 'English Core', 17, 'Vistas, Lesson 2: The Tiger King'),
  ('12-humanities-301-18', '12', 'humanities', '301', 'English Core', 18, 'Vistas, Lesson 3: Journey to the End of the Earth'),
  ('12-humanities-301-19', '12', 'humanities', '301', 'English Core', 19, 'Vistas, Lesson 4: The Enemy'),
  ('12-humanities-301-20', '12', 'humanities', '301', 'English Core', 20, 'Vistas, Lesson 5: On the Face of It'),
  ('12-humanities-301-21', '12', 'humanities', '301', 'English Core', 21, 'Vistas, Lesson 6: Memories of Childhood'),
  ('12-humanities-002-01', '12', 'humanities', '002', 'Hindi (Elective)', 1, 'अपठित बोध एवं अप्रत्याशित विषयों पर रचनात्मक लेखन'),
  ('12-humanities-002-02', '12', 'humanities', '002', 'Hindi (Elective)', 2, 'अभिव्यक्ति और माध्यम: विभिन्न माध्यमों के लिए लेखन एवं पत्रकारीय लेखन'),
  ('12-humanities-002-03', '12', 'humanities', '002', 'Hindi (Elective)', 3, 'अभिव्यक्ति और माध्यम: विशेष लेखन, कविता, नाटक एवं कहानी लेखन'),
  ('12-humanities-002-04', '12', 'humanities', '002', 'Hindi (Elective)', 4, 'अंतरा भाग-2, काव्य 1: देवसेना का गीत / कार्नेलिया का गीत (जयशंकर प्रसाद)'),
  ('12-humanities-002-05', '12', 'humanities', '002', 'Hindi (Elective)', 5, 'अंतरा भाग-2, काव्य 2: सरोज स्मृति (सूर्यकांत त्रिपाठी ''निराला'')'),
  ('12-humanities-002-06', '12', 'humanities', '002', 'Hindi (Elective)', 6, 'अंतरा भाग-2, काव्य 3: यह दीप अकेला / मैंने देखा, एक बूँद (अज्ञेय)'),
  ('12-humanities-002-07', '12', 'humanities', '002', 'Hindi (Elective)', 7, 'अंतरा भाग-2, काव्य 4: बनारस / दिशा (केदारनाथ सिंह)'),
  ('12-humanities-002-08', '12', 'humanities', '002', 'Hindi (Elective)', 8, 'अंतरा भाग-2, काव्य 5: वसंत आया / तोड़ो (रघुवीर सहाय)'),
  ('12-humanities-002-09', '12', 'humanities', '002', 'Hindi (Elective)', 9, 'अंतरा भाग-2, काव्य 6: भरत-राम का प्रेम, पद (तुलसीदास)'),
  ('12-humanities-002-10', '12', 'humanities', '002', 'Hindi (Elective)', 10, 'अंतरा भाग-2, काव्य 7: बारहमासा (मलिक मुहम्मद जायसी)'),
  ('12-humanities-002-11', '12', 'humanities', '002', 'Hindi (Elective)', 11, 'अंतरा भाग-2, काव्य 8: पद (विद्यापति)'),
  ('12-humanities-002-12', '12', 'humanities', '002', 'Hindi (Elective)', 12, 'अंतरा भाग-2, काव्य 9: कवित्त (घनानंद)'),
  ('12-humanities-002-13', '12', 'humanities', '002', 'Hindi (Elective)', 13, 'अंतरा भाग-2, गद्य 1: प्रेमघन की छाया स्मृति (रामचंद्र शुक्ल)'),
  ('12-humanities-002-14', '12', 'humanities', '002', 'Hindi (Elective)', 14, 'अंतरा भाग-2, गद्य 2: सुमिरिनी के मनके (पं. चंद्रधर शर्मा गुलेरी)'),
  ('12-humanities-002-15', '12', 'humanities', '002', 'Hindi (Elective)', 15, 'अंतरा भाग-2, गद्य 3: संवदिया (फणीश्वरनाथ ''रेणु'')'),
  ('12-humanities-002-16', '12', 'humanities', '002', 'Hindi (Elective)', 16, 'अंतरा भाग-2, गद्य 4: गांधी, नेहरू और यास्सेर अराफ़ात (भीष्म साहनी)'),
  ('12-humanities-002-17', '12', 'humanities', '002', 'Hindi (Elective)', 17, 'अंतरा भाग-2, गद्य 5: शेर, पहचान, चार हाथ, साझा (असगर वजाहत)'),
  ('12-humanities-002-18', '12', 'humanities', '002', 'Hindi (Elective)', 18, 'अंतरा भाग-2, गद्य 6: जहाँ कोई वापसी नहीं (निर्मल वर्मा)'),
  ('12-humanities-002-19', '12', 'humanities', '002', 'Hindi (Elective)', 19, 'अंतरा भाग-2, गद्य 7: दूसरा देवदास (ममता कालिया)'),
  ('12-humanities-002-20', '12', 'humanities', '002', 'Hindi (Elective)', 20, 'अंतरा भाग-2, गद्य 8: कुटज (हजारी प्रसाद द्विवेदी)'),
  ('12-humanities-002-21', '12', 'humanities', '002', 'Hindi (Elective)', 21, 'अंतराल भाग-2, पाठ 1: सूरदास की झोंपड़ी (प्रेमचंद)'),
  ('12-humanities-002-22', '12', 'humanities', '002', 'Hindi (Elective)', 22, 'अंतराल भाग-2, पाठ 2: बिस्कोहर की माटी (विश्वनाथ त्रिपाठी)'),
  ('12-humanities-002-23', '12', 'humanities', '002', 'Hindi (Elective)', 23, 'अंतराल भाग-2, पाठ 3: अपना मालवा — खाऊ-उजाड़ू सभ्यता में (प्रभाष जोशी)'),
  ('12-humanities-048-01', '12', 'humanities', '048', 'Physical Education', 1, 'Management of Sporting Events'),
  ('12-humanities-048-02', '12', 'humanities', '048', 'Physical Education', 2, 'Children and Women in Sports'),
  ('12-humanities-048-03', '12', 'humanities', '048', 'Physical Education', 3, 'Yoga as Preventive Measure for Lifestyle Disease'),
  ('12-humanities-048-04', '12', 'humanities', '048', 'Physical Education', 4, 'Physical Education and Sports for CWSN'),
  ('12-humanities-048-05', '12', 'humanities', '048', 'Physical Education', 5, 'Sports and Nutrition'),
  ('12-humanities-048-06', '12', 'humanities', '048', 'Physical Education', 6, 'Test and Measurement in Sports'),
  ('12-humanities-048-07', '12', 'humanities', '048', 'Physical Education', 7, 'Physiology and Injuries in Sports'),
  ('12-humanities-048-08', '12', 'humanities', '048', 'Physical Education', 8, 'Biomechanics and Sports'),
  ('12-humanities-048-09', '12', 'humanities', '048', 'Physical Education', 9, 'Psychology and Sports'),
  ('12-humanities-048-10', '12', 'humanities', '048', 'Physical Education', 10, 'Training in Sports')
on conflict (id) do update
  set class_code = excluded.class_code,
      stream = excluded.stream,
      subject_code = excluded.subject_code,
      subject_name = excluded.subject_name,
      chapter_no = excluded.chapter_no,
      title = excluded.title;

delete from public.syllabus_chapters
where id not in (
  '9-general-041-01',
  '9-general-041-02',
  '9-general-041-03',
  '9-general-041-04',
  '9-general-041-05',
  '9-general-041-06',
  '9-general-041-07',
  '9-general-041-08',
  '9-general-041-09',
  '9-general-041-10',
  '9-general-041-11',
  '9-general-041-12',
  '9-general-041-13',
  '9-general-041-14',
  '9-general-041-15',
  '9-general-086-01',
  '9-general-086-02',
  '9-general-086-03',
  '9-general-086-04',
  '9-general-086-05',
  '9-general-086-06',
  '9-general-086-07',
  '9-general-086-08',
  '9-general-086-09',
  '9-general-086-10',
  '9-general-086-11',
  '9-general-086-12',
  '9-general-087-01',
  '9-general-087-02',
  '9-general-087-03',
  '9-general-087-04',
  '9-general-087-05',
  '9-general-087-06',
  '9-general-087-07',
  '9-general-087-08',
  '9-general-087-09',
  '9-general-087-10',
  '9-general-087-11',
  '9-general-087-12',
  '9-general-087-13',
  '9-general-087-14',
  '9-general-087-15',
  '9-general-184-01',
  '9-general-184-02',
  '9-general-184-03',
  '9-general-184-04',
  '9-general-184-05',
  '9-general-184-06',
  '9-general-184-07',
  '9-general-184-08',
  '9-general-184-09',
  '9-general-184-10',
  '9-general-184-11',
  '9-general-184-12',
  '9-general-184-13',
  '9-general-184-14',
  '9-general-184-15',
  '9-general-184-16',
  '9-general-184-17',
  '9-general-184-18',
  '9-general-002-01',
  '9-general-002-02',
  '9-general-002-03',
  '9-general-002-04',
  '9-general-002-05',
  '9-general-002-06',
  '9-general-002-07',
  '9-general-002-08',
  '9-general-002-09',
  '9-general-002-10',
  '9-general-002-11',
  '9-general-002-12',
  '9-general-002-13',
  '9-general-002-14',
  '10-general-041-01',
  '10-general-041-02',
  '10-general-041-03',
  '10-general-041-04',
  '10-general-041-05',
  '10-general-041-06',
  '10-general-041-07',
  '10-general-041-08',
  '10-general-041-09',
  '10-general-041-10',
  '10-general-041-11',
  '10-general-041-12',
  '10-general-041-13',
  '10-general-041-14',
  '10-general-086-01',
  '10-general-086-02',
  '10-general-086-03',
  '10-general-086-04',
  '10-general-086-05',
  '10-general-086-06',
  '10-general-086-07',
  '10-general-086-08',
  '10-general-086-09',
  '10-general-086-10',
  '10-general-086-11',
  '10-general-086-12',
  '10-general-086-13',
  '10-general-087-01',
  '10-general-087-02',
  '10-general-087-03',
  '10-general-087-04',
  '10-general-087-05',
  '10-general-087-06',
  '10-general-087-07',
  '10-general-087-08',
  '10-general-087-09',
  '10-general-087-10',
  '10-general-087-11',
  '10-general-087-12',
  '10-general-087-13',
  '10-general-087-14',
  '10-general-087-15',
  '10-general-087-16',
  '10-general-087-17',
  '10-general-087-18',
  '10-general-087-19',
  '10-general-087-20',
  '10-general-087-21',
  '10-general-087-22',
  '10-general-184-01',
  '10-general-184-02',
  '10-general-184-03',
  '10-general-184-04',
  '10-general-184-05',
  '10-general-184-06',
  '10-general-184-07',
  '10-general-184-08',
  '10-general-184-09',
  '10-general-184-10',
  '10-general-184-11',
  '10-general-184-12',
  '10-general-184-13',
  '10-general-184-14',
  '10-general-184-15',
  '10-general-184-16',
  '10-general-184-17',
  '10-general-184-18',
  '10-general-184-19',
  '10-general-184-20',
  '10-general-184-21',
  '10-general-184-22',
  '10-general-184-23',
  '10-general-184-24',
  '10-general-184-25',
  '10-general-184-26',
  '10-general-184-27',
  '10-general-184-28',
  '10-general-184-29',
  '10-general-184-30',
  '10-general-184-31',
  '10-general-002-01',
  '10-general-002-02',
  '10-general-002-03',
  '10-general-002-04',
  '10-general-002-05',
  '10-general-002-06',
  '10-general-002-07',
  '10-general-002-08',
  '10-general-002-09',
  '10-general-002-10',
  '10-general-002-11',
  '10-general-002-12',
  '10-general-002-13',
  '10-general-002-14',
  '10-general-002-15',
  '10-general-002-16',
  '10-general-002-17',
  '11-science-042-01',
  '11-science-042-02',
  '11-science-042-03',
  '11-science-042-04',
  '11-science-042-05',
  '11-science-042-06',
  '11-science-042-07',
  '11-science-042-08',
  '11-science-042-09',
  '11-science-042-10',
  '11-science-042-11',
  '11-science-042-12',
  '11-science-042-13',
  '11-science-042-14',
  '11-science-043-01',
  '11-science-043-02',
  '11-science-043-03',
  '11-science-043-04',
  '11-science-043-05',
  '11-science-043-06',
  '11-science-043-07',
  '11-science-043-08',
  '11-science-043-09',
  '11-science-044-01',
  '11-science-044-02',
  '11-science-044-03',
  '11-science-044-04',
  '11-science-044-05',
  '11-science-044-06',
  '11-science-044-07',
  '11-science-044-08',
  '11-science-044-09',
  '11-science-044-10',
  '11-science-044-11',
  '11-science-044-12',
  '11-science-044-13',
  '11-science-044-14',
  '11-science-044-15',
  '11-science-044-16',
  '11-science-044-17',
  '11-science-044-18',
  '11-science-044-19',
  '11-science-041-01',
  '11-science-041-02',
  '11-science-041-03',
  '11-science-041-04',
  '11-science-041-05',
  '11-science-041-06',
  '11-science-041-07',
  '11-science-041-08',
  '11-science-041-09',
  '11-science-041-10',
  '11-science-041-11',
  '11-science-041-12',
  '11-science-041-13',
  '11-science-041-14',
  '11-science-083-01',
  '11-science-083-02',
  '11-science-083-03',
  '11-science-083-04',
  '11-science-083-05',
  '11-science-083-06',
  '11-science-083-07',
  '11-science-083-08',
  '11-science-046-01',
  '11-science-046-02',
  '11-science-046-03',
  '11-science-046-04',
  '11-science-046-05',
  '11-science-046-06',
  '11-science-046-07',
  '11-science-046-08',
  '11-science-046-09',
  '11-science-064-01',
  '11-science-064-02',
  '11-science-064-03',
  '11-science-064-04',
  '11-science-064-05',
  '11-science-064-06',
  '11-science-064-07',
  '11-science-064-08',
  '11-science-064-09',
  '11-science-064-10',
  '11-science-064-11',
  '11-science-301-01',
  '11-science-301-02',
  '11-science-301-03',
  '11-science-301-04',
  '11-science-301-05',
  '11-science-301-06',
  '11-science-301-07',
  '11-science-301-08',
  '11-science-301-09',
  '11-science-301-10',
  '11-science-301-11',
  '11-science-301-12',
  '11-science-301-13',
  '11-science-301-14',
  '11-science-301-15',
  '11-science-301-16',
  '11-science-301-17',
  '11-science-301-18',
  '11-science-065-01',
  '11-science-065-02',
  '11-science-065-03',
  '11-science-065-04',
  '11-science-065-05',
  '11-science-065-06',
  '11-science-048-01',
  '11-science-048-02',
  '11-science-048-03',
  '11-science-048-04',
  '11-science-048-05',
  '11-science-048-06',
  '11-science-048-07',
  '11-science-048-08',
  '11-science-048-09',
  '11-science-048-10',
  '11-commerce-041-01',
  '11-commerce-041-02',
  '11-commerce-041-03',
  '11-commerce-041-04',
  '11-commerce-041-05',
  '11-commerce-041-06',
  '11-commerce-041-07',
  '11-commerce-041-08',
  '11-commerce-041-09',
  '11-commerce-041-10',
  '11-commerce-041-11',
  '11-commerce-041-12',
  '11-commerce-041-13',
  '11-commerce-041-14',
  '11-commerce-055-01',
  '11-commerce-055-02',
  '11-commerce-055-03',
  '11-commerce-055-04',
  '11-commerce-055-05',
  '11-commerce-055-06',
  '11-commerce-055-07',
  '11-commerce-055-08',
  '11-commerce-055-09',
  '11-commerce-055-10',
  '11-commerce-054-01',
  '11-commerce-054-02',
  '11-commerce-054-03',
  '11-commerce-054-04',
  '11-commerce-054-05',
  '11-commerce-054-06',
  '11-commerce-054-07',
  '11-commerce-054-08',
  '11-commerce-054-09',
  '11-commerce-054-10',
  '11-commerce-030-01',
  '11-commerce-030-02',
  '11-commerce-030-03',
  '11-commerce-030-04',
  '11-commerce-030-05',
  '11-commerce-030-06',
  '11-commerce-030-07',
  '11-commerce-030-08',
  '11-commerce-030-09',
  '11-commerce-030-10',
  '11-commerce-301-01',
  '11-commerce-301-02',
  '11-commerce-301-03',
  '11-commerce-301-04',
  '11-commerce-301-05',
  '11-commerce-301-06',
  '11-commerce-301-07',
  '11-commerce-301-08',
  '11-commerce-301-09',
  '11-commerce-301-10',
  '11-commerce-301-11',
  '11-commerce-301-12',
  '11-commerce-301-13',
  '11-commerce-301-14',
  '11-commerce-301-15',
  '11-commerce-301-16',
  '11-commerce-301-17',
  '11-commerce-301-18',
  '11-commerce-002-01',
  '11-commerce-002-02',
  '11-commerce-002-03',
  '11-commerce-002-04',
  '11-commerce-002-05',
  '11-commerce-002-06',
  '11-commerce-002-07',
  '11-commerce-002-08',
  '11-commerce-002-09',
  '11-commerce-002-10',
  '11-commerce-002-11',
  '11-commerce-002-12',
  '11-commerce-002-13',
  '11-commerce-002-14',
  '11-commerce-002-15',
  '11-commerce-002-16',
  '11-commerce-002-17',
  '11-commerce-002-18',
  '11-commerce-002-19',
  '11-commerce-002-20',
  '11-commerce-002-21',
  '11-commerce-002-22',
  '11-commerce-065-01',
  '11-commerce-065-02',
  '11-commerce-065-03',
  '11-commerce-065-04',
  '11-commerce-065-05',
  '11-commerce-065-06',
  '11-commerce-048-01',
  '11-commerce-048-02',
  '11-commerce-048-03',
  '11-commerce-048-04',
  '11-commerce-048-05',
  '11-commerce-048-06',
  '11-commerce-048-07',
  '11-commerce-048-08',
  '11-commerce-048-09',
  '11-commerce-048-10',
  '11-humanities-029-01',
  '11-humanities-029-02',
  '11-humanities-029-03',
  '11-humanities-029-04',
  '11-humanities-029-05',
  '11-humanities-029-06',
  '11-humanities-029-07',
  '11-humanities-029-08',
  '11-humanities-029-09',
  '11-humanities-029-10',
  '11-humanities-029-11',
  '11-humanities-029-12',
  '11-humanities-029-13',
  '11-humanities-029-14',
  '11-humanities-029-15',
  '11-humanities-029-16',
  '11-humanities-029-17',
  '11-humanities-029-18',
  '11-humanities-029-19',
  '11-humanities-029-20',
  '11-humanities-029-21',
  '11-humanities-029-22',
  '11-humanities-029-23',
  '11-humanities-029-24',
  '11-humanities-029-25',
  '11-humanities-029-26',
  '11-humanities-027-01',
  '11-humanities-027-02',
  '11-humanities-027-03',
  '11-humanities-027-04',
  '11-humanities-027-05',
  '11-humanities-027-06',
  '11-humanities-027-07',
  '11-humanities-028-01',
  '11-humanities-028-02',
  '11-humanities-028-03',
  '11-humanities-028-04',
  '11-humanities-028-05',
  '11-humanities-028-06',
  '11-humanities-028-07',
  '11-humanities-028-08',
  '11-humanities-028-09',
  '11-humanities-028-10',
  '11-humanities-028-11',
  '11-humanities-028-12',
  '11-humanities-028-13',
  '11-humanities-028-14',
  '11-humanities-028-15',
  '11-humanities-028-16',
  '11-humanities-028-17',
  '11-humanities-028-18',
  '11-humanities-039-01',
  '11-humanities-039-02',
  '11-humanities-039-03',
  '11-humanities-039-04',
  '11-humanities-039-05',
  '11-humanities-039-06',
  '11-humanities-039-07',
  '11-humanities-030-01',
  '11-humanities-030-02',
  '11-humanities-030-03',
  '11-humanities-030-04',
  '11-humanities-030-05',
  '11-humanities-030-06',
  '11-humanities-030-07',
  '11-humanities-030-08',
  '11-humanities-030-09',
  '11-humanities-030-10',
  '11-humanities-301-01',
  '11-humanities-301-02',
  '11-humanities-301-03',
  '11-humanities-301-04',
  '11-humanities-301-05',
  '11-humanities-301-06',
  '11-humanities-301-07',
  '11-humanities-301-08',
  '11-humanities-301-09',
  '11-humanities-301-10',
  '11-humanities-301-11',
  '11-humanities-301-12',
  '11-humanities-301-13',
  '11-humanities-301-14',
  '11-humanities-301-15',
  '11-humanities-301-16',
  '11-humanities-301-17',
  '11-humanities-301-18',
  '11-humanities-002-01',
  '11-humanities-002-02',
  '11-humanities-002-03',
  '11-humanities-002-04',
  '11-humanities-002-05',
  '11-humanities-002-06',
  '11-humanities-002-07',
  '11-humanities-002-08',
  '11-humanities-002-09',
  '11-humanities-002-10',
  '11-humanities-002-11',
  '11-humanities-002-12',
  '11-humanities-002-13',
  '11-humanities-002-14',
  '11-humanities-002-15',
  '11-humanities-002-16',
  '11-humanities-002-17',
  '11-humanities-002-18',
  '11-humanities-002-19',
  '11-humanities-002-20',
  '11-humanities-002-21',
  '11-humanities-002-22',
  '11-humanities-048-01',
  '11-humanities-048-02',
  '11-humanities-048-03',
  '11-humanities-048-04',
  '11-humanities-048-05',
  '11-humanities-048-06',
  '11-humanities-048-07',
  '11-humanities-048-08',
  '11-humanities-048-09',
  '11-humanities-048-10',
  '12-science-042-01',
  '12-science-042-02',
  '12-science-042-03',
  '12-science-042-04',
  '12-science-042-05',
  '12-science-042-06',
  '12-science-042-07',
  '12-science-042-08',
  '12-science-042-09',
  '12-science-042-10',
  '12-science-042-11',
  '12-science-042-12',
  '12-science-042-13',
  '12-science-042-14',
  '12-science-043-01',
  '12-science-043-02',
  '12-science-043-03',
  '12-science-043-04',
  '12-science-043-05',
  '12-science-043-06',
  '12-science-043-07',
  '12-science-043-08',
  '12-science-043-09',
  '12-science-043-10',
  '12-science-044-01',
  '12-science-044-02',
  '12-science-044-03',
  '12-science-044-04',
  '12-science-044-05',
  '12-science-044-06',
  '12-science-044-07',
  '12-science-044-08',
  '12-science-044-09',
  '12-science-044-10',
  '12-science-044-11',
  '12-science-044-12',
  '12-science-044-13',
  '12-science-041-01',
  '12-science-041-02',
  '12-science-041-03',
  '12-science-041-04',
  '12-science-041-05',
  '12-science-041-06',
  '12-science-041-07',
  '12-science-041-08',
  '12-science-041-09',
  '12-science-041-10',
  '12-science-041-11',
  '12-science-041-12',
  '12-science-041-13',
  '12-science-083-01',
  '12-science-083-02',
  '12-science-083-03',
  '12-science-083-04',
  '12-science-083-05',
  '12-science-083-06',
  '12-science-083-07',
  '12-science-083-08',
  '12-science-083-09',
  '12-science-046-01',
  '12-science-046-02',
  '12-science-046-03',
  '12-science-046-04',
  '12-science-046-05',
  '12-science-046-06',
  '12-science-064-01',
  '12-science-064-02',
  '12-science-064-03',
  '12-science-064-04',
  '12-science-064-05',
  '12-science-064-06',
  '12-science-064-07',
  '12-science-064-08',
  '12-science-064-09',
  '12-science-064-10',
  '12-science-064-11',
  '12-science-064-12',
  '12-science-064-13',
  '12-science-301-01',
  '12-science-301-02',
  '12-science-301-03',
  '12-science-301-04',
  '12-science-301-05',
  '12-science-301-06',
  '12-science-301-07',
  '12-science-301-08',
  '12-science-301-09',
  '12-science-301-10',
  '12-science-301-11',
  '12-science-301-12',
  '12-science-301-13',
  '12-science-301-14',
  '12-science-301-15',
  '12-science-301-16',
  '12-science-301-17',
  '12-science-301-18',
  '12-science-301-19',
  '12-science-301-20',
  '12-science-301-21',
  '12-science-065-01',
  '12-science-065-02',
  '12-science-065-03',
  '12-science-065-04',
  '12-science-065-05',
  '12-science-065-06',
  '12-science-048-01',
  '12-science-048-02',
  '12-science-048-03',
  '12-science-048-04',
  '12-science-048-05',
  '12-science-048-06',
  '12-science-048-07',
  '12-science-048-08',
  '12-science-048-09',
  '12-science-048-10',
  '12-commerce-041-01',
  '12-commerce-041-02',
  '12-commerce-041-03',
  '12-commerce-041-04',
  '12-commerce-041-05',
  '12-commerce-041-06',
  '12-commerce-041-07',
  '12-commerce-041-08',
  '12-commerce-041-09',
  '12-commerce-041-10',
  '12-commerce-041-11',
  '12-commerce-041-12',
  '12-commerce-041-13',
  '12-commerce-055-01',
  '12-commerce-055-02',
  '12-commerce-055-03',
  '12-commerce-055-04',
  '12-commerce-055-05',
  '12-commerce-055-06',
  '12-commerce-055-07',
  '12-commerce-055-08',
  '12-commerce-055-09',
  '12-commerce-055-10',
  '12-commerce-055-11',
  '12-commerce-055-12',
  '12-commerce-054-01',
  '12-commerce-054-02',
  '12-commerce-054-03',
  '12-commerce-054-04',
  '12-commerce-054-05',
  '12-commerce-054-06',
  '12-commerce-054-07',
  '12-commerce-054-08',
  '12-commerce-054-09',
  '12-commerce-054-10',
  '12-commerce-054-11',
  '12-commerce-054-12',
  '12-commerce-030-01',
  '12-commerce-030-02',
  '12-commerce-030-03',
  '12-commerce-030-04',
  '12-commerce-030-05',
  '12-commerce-030-06',
  '12-commerce-030-07',
  '12-commerce-030-08',
  '12-commerce-030-09',
  '12-commerce-030-10',
  '12-commerce-030-11',
  '12-commerce-301-01',
  '12-commerce-301-02',
  '12-commerce-301-03',
  '12-commerce-301-04',
  '12-commerce-301-05',
  '12-commerce-301-06',
  '12-commerce-301-07',
  '12-commerce-301-08',
  '12-commerce-301-09',
  '12-commerce-301-10',
  '12-commerce-301-11',
  '12-commerce-301-12',
  '12-commerce-301-13',
  '12-commerce-301-14',
  '12-commerce-301-15',
  '12-commerce-301-16',
  '12-commerce-301-17',
  '12-commerce-301-18',
  '12-commerce-301-19',
  '12-commerce-301-20',
  '12-commerce-301-21',
  '12-commerce-002-01',
  '12-commerce-002-02',
  '12-commerce-002-03',
  '12-commerce-002-04',
  '12-commerce-002-05',
  '12-commerce-002-06',
  '12-commerce-002-07',
  '12-commerce-002-08',
  '12-commerce-002-09',
  '12-commerce-002-10',
  '12-commerce-002-11',
  '12-commerce-002-12',
  '12-commerce-002-13',
  '12-commerce-002-14',
  '12-commerce-002-15',
  '12-commerce-002-16',
  '12-commerce-002-17',
  '12-commerce-002-18',
  '12-commerce-002-19',
  '12-commerce-002-20',
  '12-commerce-002-21',
  '12-commerce-002-22',
  '12-commerce-002-23',
  '12-commerce-065-01',
  '12-commerce-065-02',
  '12-commerce-065-03',
  '12-commerce-065-04',
  '12-commerce-065-05',
  '12-commerce-065-06',
  '12-commerce-048-01',
  '12-commerce-048-02',
  '12-commerce-048-03',
  '12-commerce-048-04',
  '12-commerce-048-05',
  '12-commerce-048-06',
  '12-commerce-048-07',
  '12-commerce-048-08',
  '12-commerce-048-09',
  '12-commerce-048-10',
  '12-humanities-029-01',
  '12-humanities-029-02',
  '12-humanities-029-03',
  '12-humanities-029-04',
  '12-humanities-029-05',
  '12-humanities-029-06',
  '12-humanities-029-07',
  '12-humanities-029-08',
  '12-humanities-029-09',
  '12-humanities-029-10',
  '12-humanities-029-11',
  '12-humanities-029-12',
  '12-humanities-029-13',
  '12-humanities-029-14',
  '12-humanities-029-15',
  '12-humanities-029-16',
  '12-humanities-029-17',
  '12-humanities-029-18',
  '12-humanities-029-19',
  '12-humanities-029-20',
  '12-humanities-029-21',
  '12-humanities-027-01',
  '12-humanities-027-02',
  '12-humanities-027-03',
  '12-humanities-027-04',
  '12-humanities-027-05',
  '12-humanities-027-06',
  '12-humanities-027-07',
  '12-humanities-027-08',
  '12-humanities-027-09',
  '12-humanities-027-10',
  '12-humanities-027-11',
  '12-humanities-027-12',
  '12-humanities-028-01',
  '12-humanities-028-02',
  '12-humanities-028-03',
  '12-humanities-028-04',
  '12-humanities-028-05',
  '12-humanities-028-06',
  '12-humanities-028-07',
  '12-humanities-028-08',
  '12-humanities-028-09',
  '12-humanities-028-10',
  '12-humanities-028-11',
  '12-humanities-028-12',
  '12-humanities-028-13',
  '12-humanities-028-14',
  '12-humanities-028-15',
  '12-humanities-039-01',
  '12-humanities-039-02',
  '12-humanities-039-03',
  '12-humanities-039-04',
  '12-humanities-039-05',
  '12-humanities-039-06',
  '12-humanities-039-07',
  '12-humanities-039-08',
  '12-humanities-039-09',
  '12-humanities-039-10',
  '12-humanities-030-01',
  '12-humanities-030-02',
  '12-humanities-030-03',
  '12-humanities-030-04',
  '12-humanities-030-05',
  '12-humanities-030-06',
  '12-humanities-030-07',
  '12-humanities-030-08',
  '12-humanities-030-09',
  '12-humanities-030-10',
  '12-humanities-030-11',
  '12-humanities-301-01',
  '12-humanities-301-02',
  '12-humanities-301-03',
  '12-humanities-301-04',
  '12-humanities-301-05',
  '12-humanities-301-06',
  '12-humanities-301-07',
  '12-humanities-301-08',
  '12-humanities-301-09',
  '12-humanities-301-10',
  '12-humanities-301-11',
  '12-humanities-301-12',
  '12-humanities-301-13',
  '12-humanities-301-14',
  '12-humanities-301-15',
  '12-humanities-301-16',
  '12-humanities-301-17',
  '12-humanities-301-18',
  '12-humanities-301-19',
  '12-humanities-301-20',
  '12-humanities-301-21',
  '12-humanities-002-01',
  '12-humanities-002-02',
  '12-humanities-002-03',
  '12-humanities-002-04',
  '12-humanities-002-05',
  '12-humanities-002-06',
  '12-humanities-002-07',
  '12-humanities-002-08',
  '12-humanities-002-09',
  '12-humanities-002-10',
  '12-humanities-002-11',
  '12-humanities-002-12',
  '12-humanities-002-13',
  '12-humanities-002-14',
  '12-humanities-002-15',
  '12-humanities-002-16',
  '12-humanities-002-17',
  '12-humanities-002-18',
  '12-humanities-002-19',
  '12-humanities-002-20',
  '12-humanities-002-21',
  '12-humanities-002-22',
  '12-humanities-002-23',
  '12-humanities-048-01',
  '12-humanities-048-02',
  '12-humanities-048-03',
  '12-humanities-048-04',
  '12-humanities-048-05',
  '12-humanities-048-06',
  '12-humanities-048-07',
  '12-humanities-048-08',
  '12-humanities-048-09',
  '12-humanities-048-10'
);
