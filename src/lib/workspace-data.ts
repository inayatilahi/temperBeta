import { createServerSupabaseClient } from "@/lib/supabase/server";
import { getSubjectChaptersForSelection, getTrackSubjects } from "@/lib/cbse-catalog";
import { DEFAULT_ENABLED_WIDGETS } from "@/components/widgets/widget-registry";
import type {
  ExamPaper,
  ExamSitting,
  SyllabusChapter,
  TestScore,
  TodoItem,
  UserPdf,
  UserProfile,
  UserProgressRow,
  WidgetId,
} from "@/lib/types";

export interface WorkspaceSnapshot {
  mode: "live" | "sandbox";
  profile: UserProfile;
  chapters: SyllabusChapter[];
  progress: UserProgressRow[];
  sittings: ExamSitting[];
  examPapers: ExamPaper[];
  pdfs: UserPdf[];
  todos: TodoItem[];
  scores: TestScore[];
  accentByCode: Record<string, string>;
}

export type LiveWorkspaceResult =
  | { status: "unauthenticated" }
  | { status: "needs_setup" }
  | { status: "ready"; snapshot: WorkspaceSnapshot };

export async function loadLiveWorkspaceState(): Promise<LiveWorkspaceResult> {
  const supabase = await createServerSupabaseClient();
  if (!supabase) return { status: "unauthenticated" };

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { status: "unauthenticated" };

  const { data: profileData } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .maybeSingle();

  if (!profileData || !profileData.setup_done) {
    return { status: "needs_setup" };
  }

  const profile = profileData as UserProfile;
  const effectiveStream =
    profile.class_code === "9" || profile.class_code === "10"
      ? "general"
      : (profile.stream ?? "science");

  const trackSubjects = getTrackSubjects(profile.class_code, effectiveStream);
  const accentByCode: Record<string, string> = {};
  for (const s of trackSubjects) {
    accentByCode[s.code] = s.accentColor;
  }

  let chaptersQuery = supabase
    .from("syllabus_chapters")
    .select("*")
    .eq("class_code", profile.class_code)
    .eq("stream", effectiveStream)
    .order("subject_code", { ascending: true })
    .order("chapter_no", { ascending: true });

  if (profile.selected_subjects.length > 0) {
    chaptersQuery = chaptersQuery.in("subject_code", profile.selected_subjects);
  }

  const [
    chaptersRes,
    progressRes,
    sittingsRes,
    papersRes,
    pdfsRes,
    todosRes,
    scoresRes,
  ] = await Promise.all([
    chaptersQuery,
    supabase.from("user_progress").select("*").eq("user_id", user.id),
    supabase
      .from("exam_sittings")
      .select("*")
      .eq("user_id", user.id)
      .order("exam_date", { ascending: true }),
    supabase
      .from("exam_papers")
      .select("*")
      .eq("class_code", profile.class_code)
      .eq("stream", effectiveStream)
      .order("created_at", { ascending: false }),
    supabase
      .from("user_pdfs")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false }),
    supabase
      .from("todos")
      .select("*")
      .eq("user_id", user.id)
      .order("position", { ascending: true })
      .order("created_at", { ascending: false }),
    supabase
      .from("test_scores")
      .select("*")
      .eq("user_id", user.id)
      .order("taken_on", { ascending: false }),
  ]);

  const dbChapters = (chaptersRes.data ?? []) as SyllabusChapter[];
  const chapters =
    dbChapters.length > 0
      ? dbChapters
      : getSubjectChaptersForSelection(
          profile.class_code,
          effectiveStream,
          profile.selected_subjects
        );

  return {
    status: "ready",
    snapshot: {
      mode: "live",
      profile: {
        ...profile,
        enabled_widgets: (profile.enabled_widgets?.length
          ? profile.enabled_widgets
          : DEFAULT_ENABLED_WIDGETS) as WidgetId[],
      },
      chapters,
      progress: (progressRes.data ?? []) as UserProgressRow[],
      sittings: (sittingsRes.data ?? []) as ExamSitting[],
      examPapers: (papersRes.data ?? []) as ExamPaper[],
      pdfs: (pdfsRes.data ?? []) as UserPdf[],
      todos: (todosRes.data ?? []) as TodoItem[],
      scores: (scoresRes.data ?? []) as TestScore[],
      accentByCode,
    },
  };
}

export async function loadLiveWorkspace(): Promise<WorkspaceSnapshot | null> {
  const result = await loadLiveWorkspaceState();
  return result.status === "ready" ? result.snapshot : null;
}

export function buildSandboxWorkspace(): WorkspaceSnapshot {
  const subjects = getTrackSubjects("12", "commerce");
  const selectedCodes = ["055", "054", "030", "041", "301"];
  const accentByCode: Record<string, string> = {};
  for (const s of subjects) accentByCode[s.code] = s.accentColor;

  const chapters = getSubjectChaptersForSelection("12", "commerce", selectedCodes);
  const progress: UserProgressRow[] = chapters.slice(0, 26).map((ch, idx) => ({
    id: `sandbox-prog-${ch.id}`,
    user_id: "sandbox",
    chapter_id: ch.id,
    status:
      idx % 4 === 0
        ? "revised"
        : idx % 4 === 1
        ? "not_revised"
        : idx % 4 === 2
        ? "in_progress"
        : "revised",
    linked_pdf_id: null,
    updated_at: new Date().toISOString(),
  }));

  const targetDate = new Date();
  targetDate.setDate(targetDate.getDate() + 18);
  const iso = targetDate.toISOString().slice(0, 10);

  return {
    mode: "sandbox",
    profile: {
      id: "sandbox",
      full_name: "Ada",
      class_code: "12",
      stream: "commerce",
      selected_subjects: selectedCodes,
      term_label: "2026-27",
      enabled_widgets: DEFAULT_ENABLED_WIDGETS,
      setup_done: true,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
    chapters,
    progress,
    sittings: [
      {
        id: "sandbox-sitting-1",
        user_id: "sandbox",
        title: "Mid-Term Examination",
        exam_date: iso,
        notes: "Focus on Goodwill & Ratio chapters first.",
        is_primary: true,
        created_at: new Date().toISOString(),
      },
    ],
    examPapers: [],
    pdfs: [],
    todos: [
      {
        id: "sandbox-todo-1",
        user_id: "sandbox",
        title: "Solve 20 Cash Flow Statement adjustments",
        status: "doing",
        subject_code: "055",
        due_date: iso,
        position: 0,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
      {
        id: "sandbox-todo-2",
        user_id: "sandbox",
        title: "Revise Money & Banking credit multiplier numericals",
        status: "todo",
        subject_code: "030",
        due_date: null,
        position: 1,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
    ],
    scores: [
      {
        id: "sandbox-score-1",
        user_id: "sandbox",
        subject_code: "055",
        subject_name: "Accountancy",
        assessment_name: "Unit Test I",
        marks_obtained: 34,
        max_marks: 40,
        taken_on: new Date().toISOString().slice(0, 10),
        created_at: new Date().toISOString(),
      },
    ],
    accentByCode,
  };
}
