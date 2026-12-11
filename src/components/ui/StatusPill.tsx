import type { SyllabusStatus } from "@/lib/types";

export const SYLLABUS_STATUS_ORDER: SyllabusStatus[] = [
  "not_started",
  "in_progress",
  "not_revised",
  "revised",
];

export const SYLLABUS_STATUS_META: Record<
  SyllabusStatus,
  { label: string; dotColor: string; pillClass: string }
> = {
  not_started: {
    label: "NOT STARTED",
    dotColor: "#8a8276",
    pillClass:
      "border-white/12 bg-white/[0.04] text-[#a79f92] hover:border-white/25",
  },
  in_progress: {
    label: "IN PROGRESS",
    dotColor: "#c89b54",
    pillClass:
      "border-[#c89b54]/40 bg-[#c89b54]/14 text-[#e7c27c] hover:border-[#c89b54]/70",
  },
  not_revised: {
    label: "NOT REVISED",
    dotColor: "#6e8ca0",
    pillClass:
      "border-[#6e8ca0]/45 bg-[#6e8ca0]/14 text-[#a4c1d5] hover:border-[#6e8ca0]/75",
  },
  revised: {
    label: "REVISED",
    dotColor: "#7d9b76",
    pillClass:
      "border-[#7d9b76]/45 bg-[#7d9b76]/16 text-[#add0a4] hover:border-[#7d9b76]/75",
  },
};

export function getNextSyllabusStatus(current: SyllabusStatus): SyllabusStatus {
  const index = SYLLABUS_STATUS_ORDER.indexOf(current);
  return SYLLABUS_STATUS_ORDER[(index + 1) % SYLLABUS_STATUS_ORDER.length];
}

interface StatusPillProps {
  status: SyllabusStatus;
  onClick?: () => void;
  disabled?: boolean;
}

/** Objective 4-state syllabus status pill with curved Liquid Glass sheen. */
export function StatusPill({ status, onClick, disabled }: StatusPillProps) {
  const meta = SYLLABUS_STATUS_META[status];
  const interactive = typeof onClick === "function";

  const baseClass =
    "inline-flex shrink-0 whitespace-nowrap items-center gap-2 rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] transition-[border-color,transform] duration-150";
  const interactiveClass = interactive
    ? "cursor-pointer active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-50"
    : "";

  if (!interactive) {
    return (
      <span className={`${baseClass} ${meta.pillClass}`}>
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 rounded-full"
          style={{ backgroundColor: meta.dotColor }}
        />
        {meta.label}
      </span>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      title="Click to cycle status"
      className={`${baseClass} ${meta.pillClass} ${interactiveClass}`}
    >
      <span
        aria-hidden="true"
        className="h-1.5 w-1.5 rounded-full"
        style={{ backgroundColor: meta.dotColor }}
      />
      {meta.label}
    </button>
  );
}
