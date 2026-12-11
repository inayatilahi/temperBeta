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
