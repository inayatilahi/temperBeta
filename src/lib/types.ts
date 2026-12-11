/**
 * Shared domain types for Temper v1.0.
 * Kept centralized so UI components, Supabase queries, and future AI iterations share exact contracts.
 */

export type ClassCode = "9" | "10" | "11" | "12";
export type StreamCode = "general" | "science" | "commerce" | "humanities";

/** Objective 4-state syllabus cycle (no subjective confidence score). */
export type SyllabusStatus = "not_started" | "in_progress" | "not_revised" | "revised";

export type TodoStatus = "todo" | "doing" | "done";

export type WidgetId =
  | "todo-list"
  | "focus-timer"
  | "next-revision"
  | "exam-pace"
  | "score-log"
  | "recent-files";

export interface UserProfile {
  id: string;
  full_name: string;
  class_code: ClassCode | null;
  stream: StreamCode | null;
  selected_subjects: string[];
  term_label: string;
  enabled_widgets: WidgetId[];
  setup_done: boolean;
  created_at: string;
  updated_at: string;
}

export interface SyllabusChapter {
  id: string;
  class_code: ClassCode;
  stream: StreamCode;
  subject_code: string;
  subject_name: string;
  chapter_no: number;
  title: string;
}

export interface UserProgressRow {
  id: string;
  user_id: string;
  chapter_id: string;
  status: SyllabusStatus;
  linked_pdf_id: string | null;
  updated_at: string;
}

export interface ExamSitting {
  id: string;
  user_id: string;
  title: string;
  exam_date: string; // YYYY-MM-DD
  notes: string | null;
  is_primary: boolean;
  created_at: string;
}

export interface ExamPaper {
  id: string;
  class_code: ClassCode;
  stream: StreamCode;
  subject_code: string;
  subject_name: string;
  title: string;
  source_name: string; // e.g. "Delhi DoE", "CBSE Official"
  paper_type: "Mid-Term" | "Pre-Board" | "Annual" | "Sample Paper";
  academic_year: string;
  duration_minutes: number;
  max_marks: number;
  storage_path: string;
  created_at: string;
}

export interface UserPdf {
  id: string;
  user_id: string;
  file_name: string;
  subject_code: string | null;
  storage_path: string;
  file_size_bytes: number;
  page_count: number;
  is_scanned: boolean;
  chunk_count: number;
  last_opened_at: string | null;
  created_at: string;
}

export interface PdfChunk {
  id: string;
  user_id: string;
  pdf_id: string;
  page_no: number;
  chunk_index: number;
  chunk_text: string;
}

export interface TodoItem {
  id: string;
  user_id: string;
  title: string;
  status: TodoStatus;
  subject_code: string | null;
  due_date: string | null; // YYYY-MM-DD
  position: number;
  created_at: string;
  updated_at: string;
}

export interface TestScore {
  id: string;
  user_id: string;
  subject_code: string;
  subject_name: string;
  assessment_name: string;
  marks_obtained: number;
  max_marks: number;
  taken_on: string; // YYYY-MM-DD
  created_at: string;
}

export interface AskTemperMatch {
  pdfId: string;
  fileName: string;
  pageNo: number;
  excerpt: string;
  matchedNgrams: string[];
  score: number;
}
