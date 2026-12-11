import type { WidgetId } from "@/lib/types";

export interface WidgetDefinition {
  id: WidgetId;
  code: string;
  title: string;
  description: string;
  defaultEnabled: boolean;
}

/**
 * Single registry for all pluggable micro-widgets on /app Overview.
 * Future AI iterations can add/reorder widgets here in 1 entry.
 */
export const WIDGET_REGISTRY: WidgetDefinition[] = [
  {
    id: "todo-list",
    code: "W-01",
    title: "Study To-Do List",
    description:
      "Notion-style list with inline task editing, status check, subject tag, and due date.",
    defaultEnabled: true,
  },
  {
    id: "focus-timer",
    code: "W-02",
    title: "Focus Timer",
    description:
      "Minimal editorial stopwatch and 25m / 50m study blocks without distracting streaks.",
    defaultEnabled: true,
  },
  {
    id: "next-revision",
    code: "W-03",
    title: "Next Up to Revise",
    description:
      "Automatically surfaces 3 syllabus chapters currently marked Not revised or In progress.",
    defaultEnabled: true,
  },
  {
    id: "exam-pace",
    code: "W-04",
    title: "Exam Pace Calculator",
    description:
      "Objective chapters-per-day pacing math derived from your next exam date.",
    defaultEnabled: true,
  },
  {
    id: "score-log",
    code: "W-05",
    title: "Objective Score Log",
    description:
      "Compact ledger for real mock and school test scores (marks obtained / max marks).",
    defaultEnabled: true,
  },
  {
    id: "recent-files",
    code: "W-06",
    title: "Recent Files",
    description:
      "One-click resume for your last 3 opened personal PDFs or sample papers.",
    defaultEnabled: true,
  },
];

export const DEFAULT_ENABLED_WIDGETS: WidgetId[] = WIDGET_REGISTRY.filter(
  (w) => w.defaultEnabled
).map((w) => w.id);
