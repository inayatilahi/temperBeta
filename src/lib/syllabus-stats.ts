import type { SyllabusChapter, SyllabusStatus } from "@/lib/types";

export interface ProgressStats {
  total: number;
  revised: number;
  notRevised: number;
  inProgress: number;
  notStarted: number;
  percentTempered: number;
}

export interface SubjectSummary {
  code: string;
  name: string;
  accentColor: string;
  total: number;
  revised: number;
  notRevised: number;
  inProgress: number;
  notStarted: number;
  percentTempered: number;
}

export function computeProgressStats(
  chapters: SyllabusChapter[],
  statusMap: Record<string, SyllabusStatus>
): ProgressStats {
  let revised = 0;
  let notRevised = 0;
  let inProgress = 0;
  let notStarted = 0;

  for (const ch of chapters) {
    const status = statusMap[ch.id] ?? "not_started";
    if (status === "revised") revised += 1;
    else if (status === "not_revised") notRevised += 1;
    else if (status === "in_progress") inProgress += 1;
    else notStarted += 1;
  }

  const total = chapters.length;
  const percentTempered = total > 0 ? Math.round((revised / total) * 100) : 0;

  return {
    total,
    revised,
    notRevised,
    inProgress,
    notStarted,
    percentTempered,
  };
}

export function computeSubjectSummaries(
  chapters: SyllabusChapter[],
  statusMap: Record<string, SyllabusStatus>,
  accentByCode: Record<string, string>
): SubjectSummary[] {
  const groups = new Map<string, SyllabusChapter[]>();

  for (const ch of chapters) {
    const list = groups.get(ch.subject_code) ?? [];
    list.push(ch);
    groups.set(ch.subject_code, list);
  }

  const summaries: SubjectSummary[] = [];
  for (const [code, list] of groups.entries()) {
    const stats = computeProgressStats(list, statusMap);
    summaries.push({
      code,
      name: list[0]?.subject_name ?? code,
      accentColor: accentByCode[code] ?? "#c96a4b",
      ...stats,
    });
  }

  return summaries;
}

/** Local-timezone safe day difference from today to YYYY-MM-DD. */
export function daysUntilDate(yyyyMmDd: string): number {
  const [y, m, d] = yyyyMmDd.split("-").map(Number);
  if (!y || !m || !d) return 0;

  const target = new Date(y, m - 1, d);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
}

export function formatShortDate(yyyyMmDd: string): string {
  const [y, m, d] = yyyyMmDd.split("-").map(Number);
  if (!y || !m || !d) return yyyyMmDd;
  const dt = new Date(y, m - 1, d);
  return dt
    .toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    })
    .toUpperCase();
}

export function formatEditorialToday(): string {
  return new Date()
    .toLocaleDateString("en-IN", {
      weekday: "long",
      day: "2-digit",
      month: "long",
      year: "numeric",
    })
    .toUpperCase();
}

export function getTimeGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}
