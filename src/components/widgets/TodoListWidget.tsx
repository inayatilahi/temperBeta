"use client";

import { useMemo, useState, type FormEvent } from "react";
import { Plus, Trash2 } from "lucide-react";
import { HairlineCard } from "@/components/ui/HairlineCard";
import { useWorkspace } from "@/components/layout/WorkspaceContext";
import { getTrackSubjects } from "@/lib/cbse-catalog";
import type { TodoItem, TodoStatus } from "@/lib/types";

const STATUS_BADGE: Record<
  TodoStatus,
  { symbol: string; label: string; badgeClass: string }
> = {
  todo: {
    symbol: "□",
    label: "TO DO",
    badgeClass: "border-[#3a362f] bg-[#131210] text-[#9e9689]",
  },
  doing: {
    symbol: "◧",
    label: "DOING",
    badgeClass: "border-[#c89b54]/50 bg-[#c89b54]/14 text-[#e0b872]",
  },
  done: {
    symbol: "■",
    label: "DONE",
    badgeClass: "border-[#7d9b76]/50 bg-[#7d9b76]/15 text-[#a4c39d]",
  },
};

function nextTodoStatus(current: TodoStatus): TodoStatus {
  if (current === "todo") return "doing";
  if (current === "doing") return "done";
  return "todo";
}

function TodoRow({
  item,
  subjects,
  onUpdate,
  onDelete,
}: {
  item: TodoItem;
  subjects: { code: string; name: string }[];
  onUpdate: (
    id: string,
    patch: Partial<Pick<TodoItem, "title" | "status" | "subject_code" | "due_date">>
  ) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}) {
  const [editing, setEditing] = useState(false);
  const [draftTitle, setDraftTitle] = useState(item.title);
  const badge = STATUS_BADGE[item.status];

  function commitTitle() {
    setEditing(false);
    const trimmed = draftTitle.trim();
    if (!trimmed) {
      setDraftTitle(item.title);
      return;
    }
    if (trimmed !== item.title) {
      void onUpdate(item.id, { title: trimmed });
    }
  }

  return (
    <div className="group flex flex-col gap-2 border-b border-[#2d2a25] py-2.5 last:border-b-0 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <button
          type="button"
          onClick={() =>
            void onUpdate(item.id, { status: nextTodoStatus(item.status) })
          }
          title="Click to cycle To Do / Doing / Done"
          className={`inline-flex shrink-0 items-center gap-1.5 border px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.1em] transition-colors ${badge.badgeClass}`}
        >
          <span>{badge.symbol}</span>
          <span>{badge.label}</span>
        </button>

        {editing ? (
          <input
            type="text"
            autoFocus
            value={draftTitle}
            onChange={(e) => setDraftTitle(e.target.value)}
            onBlur={commitTitle}
            onKeyDown={(e) => {
              if (e.key === "Enter") commitTitle();
              if (e.key === "Escape") {
                setDraftTitle(item.title);
                setEditing(false);
              }
            }}
            className="w-full border border-[#c96a4b] bg-[#131210] px-2 py-1 text-xs text-[#f0eae0] focus:outline-none"
          />
        ) : (
          <button
            type="button"
            onClick={() => {
              setDraftTitle(item.title);
              setEditing(true);
            }}
            className={`truncate text-left text-xs ${
              item.status === "done"
                ? "text-[#827b70] line-through"
                : "text-[#f0eae0] hover:text-[#e8e0d0]"
            }`}
          >
            {item.title}
          </button>
        )}
      </div>

      <div className="flex items-center gap-2 pl-12 sm:pl-0">
        <select
          aria-label={`Subject for ${item.title}`}
          value={item.subject_code ?? ""}
          onChange={(e) =>
            void onUpdate(item.id, { subject_code: e.target.value || null })
          }
          className="border border-[#2d2a25] bg-[#131210] px-1.5 py-0.5 font-mono text-[9px] uppercase text-[#beb6a8] focus:outline-none"
        >
          <option value="">General</option>
          {subjects.map((s) => (
            <option key={s.code} value={s.code}>
              {s.name}
            </option>
          ))}
        </select>

        <input
          type="date"
          aria-label={`Due date for ${item.title}`}
          value={item.due_date ?? ""}
          onChange={(e) =>
            void onUpdate(item.id, { due_date: e.target.value || null })
          }
          className="border border-[#2d2a25] bg-[#131210] px-1.5 py-0.5 font-mono text-[9px] text-[#827b70] focus:outline-none"
        />

        <button
          type="button"
          onClick={() => void onDelete(item.id)}
          aria-label={`Delete task ${item.title}`}
          className="p-1 text-[#827b70] opacity-75 transition-opacity hover:text-[#c96a4b] sm:opacity-0 sm:group-hover:opacity-100"
        >
          <Trash2 className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}

/** Notion-List style Study To-Do List widget. */
export function TodoListWidget() {
  const { profile, todos, addTodo, updateTodo, deleteTodo } = useWorkspace();
  const [filter, setFilter] = useState<"active" | "all" | "done">("active");
  const [newTitle, setNewTitle] = useState("");
  const [newSubject, setNewSubject] = useState("");
  const [newDue, setNewDue] = useState("");

  const subjects = useMemo(
    () =>
      getTrackSubjects(profile.class_code, profile.stream).filter(
        (s) =>
          profile.selected_subjects.length === 0 ||
          profile.selected_subjects.includes(s.code)
      ),
    [profile.class_code, profile.selected_subjects, profile.stream]
  );

  const visibleTodos = useMemo(() => {
    return todos.filter((t) => {
      if (filter === "active") return t.status !== "done";
      if (filter === "done") return t.status === "done";
      return true;
    });
  }, [filter, todos]);

  async function handleCreate(e: FormEvent) {
    e.preventDefault();
    const trimmed = newTitle.trim();
    if (!trimmed) return;
    await addTodo(trimmed, newSubject || null, newDue || null);
    setNewTitle("");
    setNewDue("");
  }

  return (
    <HairlineCard className="p-5 md:col-span-2">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#2d2a25] pb-3">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#c89b54]">
            W-01 · STUDY TO-DO LIST (NOTION LIST VIEW)
          </p>
          <p className="mt-0.5 text-xs text-[#827b70]">
            Click any title to edit inline, or click the badge to cycle status.
          </p>
        </div>

        <div className="flex border border-[#2d2a25] bg-[#131210]">
          {(["active", "all", "done"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em] ${
                filter === tab
                  ? "bg-[#e8e0d0] text-[#161412]"
                  : "text-[#827b70] hover:text-[#f0eae0]"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Inline Notion-like + New Task bar */}
      <form
        onSubmit={handleCreate}
        className="mt-3 flex flex-col gap-2 border border-[#2d2a25] bg-[#211f1b] p-2 sm:flex-row sm:items-center"
      >
        <input
          type="text"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder="+ New study task..."
          className="min-w-0 flex-1 bg-transparent px-2 py-1 text-xs text-[#f0eae0] placeholder:text-[#827b70] focus:outline-none"
        />
        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="New task subject"
            value={newSubject}
            onChange={(e) => setNewSubject(e.target.value)}
            className="border border-[#2d2a25] bg-[#131210] px-2 py-1 font-mono text-[9px] uppercase text-[#beb6a8] focus:outline-none"
          >
            <option value="">General</option>
            {subjects.map((s) => (
              <option key={s.code} value={s.code}>
                {s.name}
              </option>
            ))}
          </select>
          <input
            type="date"
            aria-label="New task due date"
            value={newDue}
            onChange={(e) => setNewDue(e.target.value)}
            className="border border-[#2d2a25] bg-[#131210] px-2 py-1 font-mono text-[9px] text-[#827b70] focus:outline-none"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1 border border-[#c9bfa9] bg-[#e8e0d0] px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-[#161412] hover:bg-[#f0eae0]"
          >
            <Plus className="h-3 w-3" />
            Add
          </button>
        </div>
      </form>

      <div className="mt-3">
        {visibleTodos.length === 0 ? (
          <p className="py-5 text-center font-mono text-[10px] uppercase tracking-[0.14em] text-[#827b70]">
            {filter === "done"
              ? "NO COMPLETED TASKS YET"
              : "LIST CLEAR — ADD A FOCUSED TASK ABOVE"}
          </p>
        ) : (
          visibleTodos.map((item) => (
            <TodoRow
              key={item.id}
              item={item}
              subjects={subjects}
              onUpdate={updateTodo}
              onDelete={deleteTodo}
            />
          ))
        )}
      </div>
    </HairlineCard>
  );
}
