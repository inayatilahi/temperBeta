"use client";

import type { WidgetId } from "@/lib/types";
import { TodoListWidget } from "@/components/widgets/TodoListWidget";
import { FocusTimerWidget } from "@/components/widgets/FocusTimerWidget";
import { NextRevisionWidget } from "@/components/widgets/NextRevisionWidget";
import { ExamPaceWidget } from "@/components/widgets/ExamPaceWidget";
import { ScoreLogWidget } from "@/components/widgets/ScoreLogWidget";
import { RecentFilesWidget } from "@/components/widgets/RecentFilesWidget";

interface WidgetsGridProps {
  enabledWidgets: WidgetId[];
  basePath?: "/app" | "/demo";
}

export function WidgetsGrid({
  enabledWidgets,
  basePath = "/app",
}: WidgetsGridProps) {
  const active = new Set(enabledWidgets);

  return (
    <div className="grid grid-flow-dense gap-4 md:grid-cols-2 lg:grid-cols-4">
      {active.has("todo-list") ? <TodoListWidget /> : null}
      {active.has("focus-timer") ? <FocusTimerWidget /> : null}
      {active.has("exam-pace") ? <ExamPaceWidget /> : null}
      {active.has("next-revision") ? (
        <NextRevisionWidget basePath={basePath} />
      ) : null}
      {active.has("score-log") ? <ScoreLogWidget /> : null}
      {active.has("recent-files") ? (
        <RecentFilesWidget basePath={basePath} />
      ) : null}
    </div>
  );
}
