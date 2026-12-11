"use client";

import { useEffect, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { HairlineCard } from "@/components/ui/HairlineCard";

type TimerMode = "countdown" | "stopwatch";

/** Minimal editorial study stopwatch & Pomodoro block timer (zero fake streaks). */
export function FocusTimerWidget() {
  const [mode, setMode] = useState<TimerMode>("countdown");
  const [presetMinutes, setPresetMinutes] = useState(25);
  const [seconds, setSeconds] = useState(25 * 60);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSeconds((prev) => {
        if (mode === "stopwatch") return prev + 1;
        if (prev <= 1) {
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [mode, running]);

  function selectPreset(mins: number) {
    setMode("countdown");
    setPresetMinutes(mins);
    setSeconds(mins * 60);
    setRunning(false);
  }

  function switchToStopwatch() {
    setMode("stopwatch");
    setSeconds(0);
    setRunning(false);
  }

  function resetClock() {
    setRunning(false);
    setSeconds(mode === "stopwatch" ? 0 : presetMinutes * 60);
  }

  const mins = Math.floor(seconds / 60);
  const remSec = seconds % 60;
  const formatted = `${String(mins).padStart(2, "0")}:${String(remSec).padStart(
    2,
    "0"
  )}`;

  return (
    <HairlineCard className="flex flex-col justify-between p-5">
      <div>
        <div className="flex items-center justify-between gap-2">
          <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#c89b54]">
            W-02 · FOCUS TIMER
          </p>
          <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#827b70]">
            {mode === "stopwatch" ? "STOPWATCH" : `${presetMinutes}M BLOCK`}
          </span>
        </div>

        <p className="mt-5 font-serif text-5xl leading-none tracking-tight text-[#f0eae0]">
          {formatted}
        </p>

        {mode === "countdown" && seconds === 0 ? (
          <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#7d9b76]">
            BLOCK COMPLETE · TAKE A SHORT BREAK
          </p>
        ) : (
          <p className="mt-2 text-xs text-[#827b70]">
            Quiet session clock. No distractions.
          </p>
        )}
      </div>

      <div className="mt-5 space-y-3 border-t border-[#2d2a25] pt-4">
        <div className="flex flex-wrap gap-1.5">
          {[25, 50].map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => selectPreset(m)}
              className={`border px-2.5 py-1 font-mono text-[9px] uppercase ${
                mode === "countdown" && presetMinutes === m
                  ? "border-[#c96a4b] bg-[#c96a4b]/18 text-[#f0eae0]"
                  : "border-[#2d2a25] bg-[#211f1b] text-[#827b70] hover:text-[#f0eae0]"
              }`}
            >
              {m}m
            </button>
          ))}
          <button
            type="button"
            onClick={switchToStopwatch}
            className={`border px-2.5 py-1 font-mono text-[9px] uppercase ${
              mode === "stopwatch"
                ? "border-[#c96a4b] bg-[#c96a4b]/18 text-[#f0eae0]"
                : "border-[#2d2a25] bg-[#211f1b] text-[#827b70] hover:text-[#f0eae0]"
            }`}
          >
            Stopwatch
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setRunning((r) => !r)}
            className="inline-flex flex-1 items-center justify-center gap-1.5 border border-[#c9bfa9] bg-[#e8e0d0] py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#161412] hover:bg-[#f0eae0]"
          >
            {running ? (
              <>
                <Pause className="h-3.5 w-3.5" /> Pause
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5" /> Start
              </>
            )}
          </button>
          <button
            type="button"
            onClick={resetClock}
            aria-label="Reset focus timer"
            className="border border-[#2d2a25] bg-[#211f1b] px-3 py-1.5 text-[#827b70] hover:text-[#f0eae0]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </HairlineCard>
  );
}
