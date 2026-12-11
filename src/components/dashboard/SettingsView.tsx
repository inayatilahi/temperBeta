"use client";

import { useMemo, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { HairlineCard } from "@/components/ui/HairlineCard";
import { useWorkspace } from "@/components/layout/WorkspaceContext";
import { createBrowserSupabaseClient } from "@/lib/supabase/client";
import { getTrackSubjects } from "@/lib/cbse-catalog";
import type { ClassCode, StreamCode } from "@/lib/types";

export function SettingsView() {
  const router = useRouter();
  const { mode, profile, updateProfileLocal } = useWorkspace();

  const [fullName, setFullName] = useState(profile.full_name);
  const [classCode, setClassCode] = useState<ClassCode>(
    profile.class_code ?? "12"
  );
  const [stream, setStream] = useState<StreamCode>(profile.stream ?? "science");
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>(
    profile.selected_subjects
  );
  const [termLabel, setTermLabel] = useState(profile.term_label);
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const effectiveStream: StreamCode =
    classCode === "9" || classCode === "10" ? "general" : stream;

  const availableSubjects = useMemo(
    () => getTrackSubjects(classCode, effectiveStream),
    [classCode, effectiveStream]
  );

  function handleTrackSwitch(nextClass: ClassCode, nextStream: StreamCode) {
    setClassCode(nextClass);
    setStream(nextStream);
    const resolved: StreamCode =
      nextClass === "9" || nextClass === "10" ? "general" : nextStream;
    setSelectedSubjects(
      getTrackSubjects(nextClass, resolved)
        .slice(0, 5)
        .map((s) => s.code)
    );
  }

  function toggleSubject(code: string) {
    setSelectedSubjects((prev) =>
      prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code]
    );
  }

  async function handleSave(e: FormEvent) {
    e.preventDefault();
    setStatusMsg(null);
    if (selectedSubjects.length === 0) {
      setStatusMsg("Keep at least one subject selected.");
      return;
    }

    if (mode === "sandbox") {
      updateProfileLocal({
        full_name: fullName.trim() || "Student",
        class_code: classCode,
        stream: effectiveStream,
        selected_subjects: selectedSubjects,
        term_label: termLabel.trim() || "2026-27",
      });
      setStatusMsg("Updated in sandbox memory.");
      return;
    }

    const supabase = createBrowserSupabaseClient();
    if (!supabase) return;

    setSaving(true);
    const { error } = await supabase
      .from("profiles")
      .update({
        full_name: fullName.trim() || "Student",
        class_code: classCode,
        stream: effectiveStream,
        selected_subjects: selectedSubjects,
        term_label: termLabel.trim() || "2026-27",
      })
      .eq("id", profile.id);

    setSaving(false);
    if (error) {
      setStatusMsg(error.message);
      return;
    }

    setStatusMsg("Profile saved. Refreshing your syllabus track...");
    router.refresh();
  }

  async function handleLogout() {
    if (mode === "sandbox") {
      router.push("/");
      return;
    }
    const supabase = createBrowserSupabaseClient();
    if (supabase) await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="border-b border-[#2d2a25] pb-5">
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#827b70]">
          ACCOUNT &amp; CURRICULUM SETTINGS
        </p>
        <h1 className="mt-2 font-serif text-4xl text-[#f0eae0]">
          Your almanac profile.
        </h1>
      </div>

      <HairlineCard className="p-6">
        <form onSubmit={handleSave} className="space-y-5">
          {statusMsg ? (
            <div className="border border-[#7d9b76]/50 bg-[#7d9b76]/12 p-3 text-xs text-[#f0eae0]">
              {statusMsg}
            </div>
          ) : null}

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="settings-name"
                className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#827b70]"
              >
                Student Name
              </label>
              <input
                id="settings-name"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="mt-1.5 w-full border border-[#2d2a25] bg-[#131210] px-3.5 py-2 text-sm text-[#f0eae0] focus:border-[#c96a4b] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="settings-term"
                className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#827b70]"
              >
                Session Label
              </label>
              <input
                id="settings-term"
                type="text"
                value={termLabel}
                onChange={(e) => setTermLabel(e.target.value)}
                className="mt-1.5 w-full border border-[#2d2a25] bg-[#131210] px-3.5 py-2 text-sm text-[#f0eae0] focus:border-[#c96a4b] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="settings-class"
                className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#827b70]"
              >
                Class
              </label>
              <select
                id="settings-class"
                value={classCode}
                onChange={(e) =>
                  handleTrackSwitch(e.target.value as ClassCode, stream)
                }
                className="mt-1.5 w-full border border-[#2d2a25] bg-[#131210] px-3.5 py-2 text-sm text-[#f0eae0] focus:border-[#c96a4b] focus:outline-none"
              >
                <option value="9">Class 9</option>
                <option value="10">Class 10</option>
                <option value="11">Class 11</option>
                <option value="12">Class 12</option>
              </select>
            </div>

            {classCode === "11" || classCode === "12" ? (
              <div>
                <label
                  htmlFor="settings-stream"
                  className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#827b70]"
                >
                  Stream
                </label>
                <select
                  id="settings-stream"
                  value={stream}
                  onChange={(e) =>
                    handleTrackSwitch(classCode, e.target.value as StreamCode)
                  }
                  className="mt-1.5 w-full border border-[#2d2a25] bg-[#131210] px-3.5 py-2 text-sm text-[#f0eae0] focus:border-[#c96a4b] focus:outline-none"
                >
                  <option value="science">Science</option>
                  <option value="commerce">Commerce</option>
                  <option value="humanities">Humanities / Arts</option>
                </select>
              </div>
            ) : null}
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#827b70]">
              Active Subjects
            </p>
            <div className="mt-2 grid gap-2 sm:grid-cols-2">
              {availableSubjects.map((subj) => {
                const active = selectedSubjects.includes(subj.code);
                return (
                  <button
                    key={subj.code}
                    type="button"
                    onClick={() => toggleSubject(subj.code)}
                    className={`flex items-center justify-between border px-3 py-2 text-left text-xs ${
                      active
                        ? "border-[#c96a4b] bg-[#211f1b] text-[#f0eae0]"
                        : "border-[#2d2a25] bg-[#131210] text-[#827b70]"
                    }`}
                  >
                    <span>{subj.name}</span>
                    <span className="font-mono text-[10px]">{subj.code}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#2d2a25] pt-5">
            <button
              type="button"
              onClick={handleLogout}
              className="border border-[#2d2a25] bg-[#211f1b] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#beb6a8] hover:border-[#c96a4b] hover:text-[#f0eae0]"
            >
              {mode === "sandbox" ? "Exit Sandbox" : "Log Out"}
            </button>

            <button
              type="submit"
              disabled={saving}
              className="border border-[#c9bfa9] bg-[#e8e0d0] px-5 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#161412] hover:bg-[#f0eae0] disabled:opacity-60"
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </HairlineCard>
    </div>
  );
}
