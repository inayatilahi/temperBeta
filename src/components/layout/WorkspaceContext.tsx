"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { createBrowserSupabaseClient } from "@/lib/supabase/client";
import { getNextSyllabusStatus } from "@/components/ui/StatusPill";
import {
  getSubjectChaptersForSelection,
  getTrackSubjects,
} from "@/lib/cbse-catalog";
import type {
  ExamPaper,
  ExamSitting,
  SyllabusChapter,
  SyllabusStatus,
  TestScore,
  TodoItem,
  TodoStatus,
  UserPdf,
  UserProfile,
  UserProgressRow,
  WidgetId,
} from "@/lib/types";
import type { WorkspaceSnapshot } from "@/lib/workspace-data";

interface WorkspaceContextValue {
  mode: "live" | "sandbox";
  profile: UserProfile;
  chapters: SyllabusChapter[];
  statusMap: Record<string, SyllabusStatus>;
  linkedPdfMap: Record<string, string | null>;
  sittings: ExamSitting[];
  examPapers: ExamPaper[];
  pdfs: UserPdf[];
  todos: TodoItem[];
  scores: TestScore[];
  accentByCode: Record<string, string>;
  errorBanner: string | null;
  clearError: () => void;
  cycleChapterStatus: (chapterId: string) => Promise<void>;
  setChapterStatus: (chapterId: string, status: SyllabusStatus) => Promise<void>;
  linkChapterPdf: (chapterId: string, pdfId: string | null) => Promise<void>;
  addExamSitting: (title: string, examDate: string) => Promise<void>;
  setPrimarySitting: (sittingId: string) => Promise<void>;
  deleteExamSitting: (sittingId: string) => Promise<void>;
  toggleWidget: (widgetId: WidgetId) => Promise<void>;
  addTodo: (
    title: string,
    subjectCode?: string | null,
    dueDate?: string | null
  ) => Promise<void>;
  updateTodo: (
    todoId: string,
    patch: Partial<Pick<TodoItem, "title" | "status" | "subject_code" | "due_date">>
  ) => Promise<void>;
  deleteTodo: (todoId: string) => Promise<void>;
  addScore: (input: {
    subject_code: string;
    subject_name: string;
    assessment_name: string;
    marks_obtained: number;
    max_marks: number;
    taken_on: string;
  }) => Promise<void>;
  deleteScore: (scoreId: string) => Promise<void>;
  addPdfRecord: (pdf: UserPdf) => void;
  removePdfRecord: (pdfId: string) => void;
  markPdfOpened: (pdfId: string) => Promise<void>;
  updateProfileLocal: (patch: Partial<UserProfile>) => void;
}

const WorkspaceContext = createContext<WorkspaceContextValue | null>(null);

export function WorkspaceProvider({
  initial,
  children,
}: {
  initial: WorkspaceSnapshot;
  children: ReactNode;
}) {
  const [profile, setProfile] = useState<UserProfile>(initial.profile);
  const [progressRows, setProgressRows] = useState<UserProgressRow[]>(
    initial.progress
  );
  const [sittings, setSittings] = useState<ExamSitting[]>(initial.sittings);
  const [pdfs, setPdfs] = useState<UserPdf[]>(initial.pdfs);
  const [todos, setTodos] = useState<TodoItem[]>(initial.todos);
  const [scores, setScores] = useState<TestScore[]>(initial.scores);
  const [errorBanner, setErrorBanner] = useState<string | null>(null);

  const clearError = useCallback(() => setErrorBanner(null), []);

  const statusMap = useMemo(() => {
    const map: Record<string, SyllabusStatus> = {};
    for (const row of progressRows) map[row.chapter_id] = row.status;
    return map;
  }, [progressRows]);

  const linkedPdfMap = useMemo(() => {
    const map: Record<string, string | null> = {};
    for (const row of progressRows) map[row.chapter_id] = row.linked_pdf_id;
    return map;
  }, [progressRows]);

  const setChapterStatus = useCallback(
    async (chapterId: string, nextStatus: SyllabusStatus) => {
      const prevRows = progressRows;
      const now = new Date().toISOString();
      const existing = prevRows.find((r) => r.chapter_id === chapterId);

      const updated: UserProgressRow[] = existing
        ? prevRows.map((r) =>
            r.chapter_id === chapterId
              ? { ...r, status: nextStatus, updated_at: now }
              : r
          )
        : [
            ...prevRows,
            {
              id: `temp-${chapterId}`,
              user_id: profile.id,
              chapter_id: chapterId,
              status: nextStatus,
              linked_pdf_id: null,
              updated_at: now,
            },
          ];

      setProgressRows(updated);
      if (initial.mode === "sandbox") return;

      const supabase = createBrowserSupabaseClient();
      if (!supabase) return;

      const { error } = await supabase.from("user_progress").upsert(
        {
          user_id: profile.id,
          chapter_id: chapterId,
          status: nextStatus,
          linked_pdf_id: existing?.linked_pdf_id ?? null,
        },
        { onConflict: "user_id,chapter_id" }
      );

      if (error) {
        setProgressRows(prevRows);
        setErrorBanner("Could not save syllabus status. Changes were reverted.");
      }
    },
    [initial.mode, profile.id, progressRows]
  );

  const cycleChapterStatus = useCallback(
    async (chapterId: string) => {
      const current = statusMap[chapterId] ?? "not_started";
      await setChapterStatus(chapterId, getNextSyllabusStatus(current));
    },
    [setChapterStatus, statusMap]
  );

  const linkChapterPdf = useCallback(
    async (chapterId: string, pdfId: string | null) => {
      const prevRows = progressRows;
      const currentStatus = statusMap[chapterId] ?? "not_started";
      const now = new Date().toISOString();
      const existing = prevRows.find((r) => r.chapter_id === chapterId);

      const updated = existing
        ? prevRows.map((r) =>
            r.chapter_id === chapterId
              ? { ...r, linked_pdf_id: pdfId, updated_at: now }
              : r
          )
        : [
            ...prevRows,
            {
              id: `temp-${chapterId}`,
              user_id: profile.id,
              chapter_id: chapterId,
              status: currentStatus,
              linked_pdf_id: pdfId,
              updated_at: now,
            },
          ];

      setProgressRows(updated);
      if (initial.mode === "sandbox") return;

      const supabase = createBrowserSupabaseClient();
      if (!supabase) return;

      const { error } = await supabase.from("user_progress").upsert(
        {
          user_id: profile.id,
          chapter_id: chapterId,
          status: currentStatus,
          linked_pdf_id: pdfId,
        },
        { onConflict: "user_id,chapter_id" }
      );

      if (error) {
        setProgressRows(prevRows);
        setErrorBanner("Could not update PDF chapter link.");
      }
    },
    [initial.mode, profile.id, progressRows, statusMap]
  );

  const addExamSitting = useCallback(
    async (title: string, examDate: string) => {
      const tempId = `temp-sit-${Date.now()}`;
      const newSitting: ExamSitting = {
        id: tempId,
        user_id: profile.id,
        title,
        exam_date: examDate,
        notes: null,
        is_primary: sittings.length === 0,
        created_at: new Date().toISOString(),
      };
      setSittings((prev) =>
        [...prev, newSitting].sort((a, b) =>
          a.exam_date.localeCompare(b.exam_date)
        )
      );

      if (initial.mode === "sandbox") return;
      const supabase = createBrowserSupabaseClient();
      if (!supabase) return;

      const { data, error } = await supabase
        .from("exam_sittings")
        .insert({
          user_id: profile.id,
          title,
          exam_date: examDate,
          is_primary: sittings.length === 0,
        })
        .select("*")
        .single();

      if (error || !data) {
        setSittings((prev) => prev.filter((s) => s.id !== tempId));
        setErrorBanner("Could not save exam sitting.");
        return;
      }

      setSittings((prev) =>
        prev.map((s) => (s.id === tempId ? (data as ExamSitting) : s))
      );
    },
    [initial.mode, profile.id, sittings.length]
  );

  const setPrimarySitting = useCallback(
    async (sittingId: string) => {
      const prev = sittings;
      setSittings((list) =>
        list.map((s) => ({ ...s, is_primary: s.id === sittingId }))
      );
      if (initial.mode === "sandbox") return;

      const supabase = createBrowserSupabaseClient();
      if (!supabase) return;

      await supabase
        .from("exam_sittings")
        .update({ is_primary: false })
        .eq("user_id", profile.id);
      const { error } = await supabase
        .from("exam_sittings")
        .update({ is_primary: true })
        .eq("id", sittingId)
        .eq("user_id", profile.id);

      if (error) {
        setSittings(prev);
        setErrorBanner("Could not switch primary exam sitting.");
      }
    },
    [initial.mode, profile.id, sittings]
  );

  const deleteExamSitting = useCallback(
    async (sittingId: string) => {
      const prev = sittings;
      setSittings((list) => list.filter((s) => s.id !== sittingId));
      if (initial.mode === "sandbox") return;

      const supabase = createBrowserSupabaseClient();
      if (!supabase) return;
      const { error } = await supabase
        .from("exam_sittings")
        .delete()
        .eq("id", sittingId)
        .eq("user_id", profile.id);

      if (error) {
        setSittings(prev);
        setErrorBanner("Could not delete exam sitting.");
      }
    },
    [initial.mode, profile.id, sittings]
  );

  const toggleWidget = useCallback(
    async (widgetId: WidgetId) => {
      const prevWidgets = profile.enabled_widgets;
      const nextWidgets = prevWidgets.includes(widgetId)
        ? prevWidgets.filter((id) => id !== widgetId)
        : [...prevWidgets, widgetId];

      setProfile((p) => ({ ...p, enabled_widgets: nextWidgets }));
      if (initial.mode === "sandbox") return;

      const supabase = createBrowserSupabaseClient();
      if (!supabase) return;

      const { error } = await supabase
        .from("profiles")
        .update({ enabled_widgets: nextWidgets })
        .eq("id", profile.id);

      if (error) {
        setProfile((p) => ({ ...p, enabled_widgets: prevWidgets }));
        setErrorBanner("Could not update widget preferences.");
      }
    },
    [initial.mode, profile.enabled_widgets, profile.id]
  );

  const addTodo = useCallback(
    async (
      title: string,
      subjectCode: string | null = null,
      dueDate: string | null = null
    ) => {
      const tempId = `temp-todo-${Date.now()}`;
      const now = new Date().toISOString();
      const item: TodoItem = {
        id: tempId,
        user_id: profile.id,
        title,
        status: "todo",
        subject_code: subjectCode,
        due_date: dueDate,
        position: 0,
        created_at: now,
        updated_at: now,
      };
      setTodos((prev) => [item, ...prev]);
      if (initial.mode === "sandbox") return;

      const supabase = createBrowserSupabaseClient();
      if (!supabase) return;

      const { data, error } = await supabase
        .from("todos")
        .insert({
          user_id: profile.id,
          title,
          status: "todo",
          subject_code: subjectCode,
          due_date: dueDate,
          position: 0,
        })
        .select("*")
        .single();

      if (error || !data) {
        setTodos((prev) => prev.filter((t) => t.id !== tempId));
        setErrorBanner("Could not save task.");
        return;
      }
      setTodos((prev) =>
        prev.map((t) => (t.id === tempId ? (data as TodoItem) : t))
      );
    },
    [initial.mode, profile.id]
  );

  const updateTodo = useCallback(
    async (
      todoId: string,
      patch: Partial<
        Pick<TodoItem, "title" | "status" | "subject_code" | "due_date">
      >
    ) => {
      const prev = todos;
      const now = new Date().toISOString();
      setTodos((list) =>
        list.map((t) =>
          t.id === todoId ? { ...t, ...patch, updated_at: now } : t
        )
      );
      if (initial.mode === "sandbox") return;

      const supabase = createBrowserSupabaseClient();
      if (!supabase) return;
      const { error } = await supabase
        .from("todos")
        .update(patch)
        .eq("id", todoId)
        .eq("user_id", profile.id);

      if (error) {
        setTodos(prev);
        setErrorBanner("Could not update task.");
      }
    },
    [initial.mode, profile.id, todos]
  );

  const deleteTodo = useCallback(
    async (todoId: string) => {
      const prev = todos;
      setTodos((list) => list.filter((t) => t.id !== todoId));
      if (initial.mode === "sandbox") return;

      const supabase = createBrowserSupabaseClient();
      if (!supabase) return;
      const { error } = await supabase
        .from("todos")
        .delete()
        .eq("id", todoId)
        .eq("user_id", profile.id);

      if (error) {
        setTodos(prev);
        setErrorBanner("Could not delete task.");
      }
    },
    [initial.mode, profile.id, todos]
  );

  const addScore = useCallback(
    async (input: {
      subject_code: string;
      subject_name: string;
      assessment_name: string;
      marks_obtained: number;
      max_marks: number;
      taken_on: string;
    }) => {
      const tempId = `temp-score-${Date.now()}`;
      const row: TestScore = {
        id: tempId,
        user_id: profile.id,
        ...input,
        created_at: new Date().toISOString(),
      };
      setScores((prev) => [row, ...prev]);
      if (initial.mode === "sandbox") return;

      const supabase = createBrowserSupabaseClient();
      if (!supabase) return;

      const { data, error } = await supabase
        .from("test_scores")
        .insert({ user_id: profile.id, ...input })
        .select("*")
        .single();

      if (error || !data) {
        setScores((prev) => prev.filter((s) => s.id !== tempId));
        setErrorBanner("Could not save test score.");
        return;
      }
      setScores((prev) =>
        prev.map((s) => (s.id === tempId ? (data as TestScore) : s))
      );
    },
    [initial.mode, profile.id]
  );

  const deleteScore = useCallback(
    async (scoreId: string) => {
      const prev = scores;
      setScores((list) => list.filter((s) => s.id !== scoreId));
      if (initial.mode === "sandbox") return;

      const supabase = createBrowserSupabaseClient();
      if (!supabase) return;
      const { error } = await supabase
        .from("test_scores")
        .delete()
        .eq("id", scoreId)
        .eq("user_id", profile.id);

      if (error) {
        setScores(prev);
        setErrorBanner("Could not delete test score.");
      }
    },
    [initial.mode, profile.id, scores]
  );

  const addPdfRecord = useCallback((pdf: UserPdf) => {
    setPdfs((prev) => [pdf, ...prev]);
  }, []);

  const removePdfRecord = useCallback((pdfId: string) => {
    setPdfs((prev) => prev.filter((p) => p.id !== pdfId));
    setProgressRows((prev) =>
      prev.map((r) =>
        r.linked_pdf_id === pdfId ? { ...r, linked_pdf_id: null } : r
      )
    );
  }, []);

  const markPdfOpened = useCallback(
    async (pdfId: string) => {
      const now = new Date().toISOString();
      setPdfs((prev) =>
        prev.map((p) => (p.id === pdfId ? { ...p, last_opened_at: now } : p))
      );
      if (initial.mode === "sandbox") return;

      const supabase = createBrowserSupabaseClient();
      if (!supabase) return;
      await supabase
        .from("user_pdfs")
        .update({ last_opened_at: now })
        .eq("id", pdfId)
        .eq("user_id", profile.id);
    },
    [initial.mode, profile.id]
  );

  const updateProfileLocal = useCallback((patch: Partial<UserProfile>) => {
    setProfile((p) => ({ ...p, ...patch }));
  }, []);

  const effectiveStream =
    profile.class_code === "9" || profile.class_code === "10"
      ? "general"
      : (profile.stream ?? "science");

  const resolvedChapters = useMemo(() => {
    const sameTrackAsInitial =
      profile.class_code === initial.profile.class_code &&
      profile.stream === initial.profile.stream &&
      profile.selected_subjects.join(",") ===
        initial.profile.selected_subjects.join(",");

    if (initial.mode === "live" && sameTrackAsInitial) {
      return initial.chapters;
    }

    return getSubjectChaptersForSelection(
      profile.class_code,
      effectiveStream,
      profile.selected_subjects
    );
  }, [
    effectiveStream,
    initial.chapters,
    initial.mode,
    initial.profile.class_code,
    initial.profile.selected_subjects,
    initial.profile.stream,
    profile.class_code,
    profile.selected_subjects,
    profile.stream,
  ]);

  const resolvedAccents = useMemo(() => {
    const sameTrackAsInitial =
      profile.class_code === initial.profile.class_code &&
      profile.stream === initial.profile.stream;

    if (initial.mode === "live" && sameTrackAsInitial) {
      return initial.accentByCode;
    }

    const map: Record<string, string> = {};
    for (const subject of getTrackSubjects(profile.class_code, effectiveStream)) {
      map[subject.code] = subject.accentColor;
    }
    return map;
  }, [
    effectiveStream,
    initial.accentByCode,
    initial.mode,
    initial.profile.class_code,
    initial.profile.stream,
    profile.class_code,
    profile.stream,
  ]);

  const value: WorkspaceContextValue = {
    mode: initial.mode,
    profile,
    chapters: resolvedChapters,
    statusMap,
    linkedPdfMap,
    sittings,
    examPapers: initial.examPapers,
    pdfs,
    todos,
    scores,
    accentByCode: resolvedAccents,
    errorBanner,
    clearError,
    cycleChapterStatus,
    setChapterStatus,
    linkChapterPdf,
    addExamSitting,
    setPrimarySitting,
    deleteExamSitting,
    toggleWidget,
    addTodo,
    updateTodo,
    deleteTodo,
    addScore,
    deleteScore,
    addPdfRecord,
    removePdfRecord,
    markPdfOpened,
    updateProfileLocal,
  };

  return (
    <WorkspaceContext.Provider value={value}>
      {children}
    </WorkspaceContext.Provider>
  );
}

export function useWorkspace() {
  const ctx = useContext(WorkspaceContext);
  if (!ctx) {
    throw new Error("useWorkspace must be used inside WorkspaceProvider.");
  }
  return ctx;
}
