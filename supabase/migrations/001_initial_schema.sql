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
