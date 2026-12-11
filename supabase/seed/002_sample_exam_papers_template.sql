-- ============================================================================
-- Temper v1.0 — Exam Papers Catalog Template (Curated Sample Papers Only)
-- Notice: NO marking schemes. Add rows here after uploading PDFs to the public
-- Supabase Storage bucket `exam-papers`.
--
-- Example storage path after uploading to bucket `exam-papers`:
--   class-12/commerce/055-doe-midterm-2026.pdf
-- ============================================================================

-- Uncomment and customize rows once you upload real Delhi DoE / CBSE PDFs:
/*
insert into public.exam_papers (
  class_code,
  stream,
  subject_code,
  subject_name,
  title,
  source_name,
  paper_type,
  academic_year,
  duration_minutes,
  max_marks,
  storage_path
)
values
  (
    '12',
    'commerce',
    '055',
    'Accountancy',
    'Class XII Accountancy Mid-Term Practice Paper',
    'Delhi DoE',
    'Mid-Term',
    '2026-27',
    180,
    80,
    'class-12/commerce/055-doe-midterm-2026.pdf'
  ),
  (
    '12',
    'science',
    '042',
    'Physics',
    'Class XII Physics Sample Question Paper',
    'CBSE Official',
    'Sample Paper',
    '2026-27',
    180,
    70,
    'class-12/science/042-cbse-sqp-2026.pdf'
  );
*/
