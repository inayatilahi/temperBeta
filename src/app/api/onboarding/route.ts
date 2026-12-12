import { NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { getErrorMessage } from "@/lib/errors";
import { DEFAULT_ENABLED_WIDGETS } from "@/components/widgets/widget-registry";
import type { ClassCode, StreamCode } from "@/lib/types";

const VALID_CLASSES = new Set<ClassCode>(["9", "10", "11", "12"]);
const VALID_STREAMS = new Set<StreamCode>([
  "general",
  "science",
  "commerce",
  "humanities",
]);

interface OnboardingBody {
  fullName?: unknown;
  classCode?: unknown;
  stream?: unknown;
  selectedSubjects?: unknown;
  examTitle?: unknown;
  examDate?: unknown;
  termLabel?: unknown;
}

export async function POST(request: Request) {
  try {
    const supabase = await createServerSupabaseClient();
    if (!supabase) {
      return NextResponse.json(
        { error: "Supabase is not configured on the server." },
        { status: 500 }
      );
    }

    const {
      data: { user },
      error: authErr,
    } = await supabase.auth.getUser();

    if (authErr || !user) {
      return NextResponse.json(
        {
          error:
            authErr?.message ||
            "Your session expired. Please log out and log back in.",
        },
        { status: 401 }
      );
    }

    const body = (await request.json()) as OnboardingBody;
    const fullName =
      typeof body.fullName === "string" ? body.fullName.trim() : "";
    const classCode = body.classCode as ClassCode;
    const rawStream = body.stream as StreamCode;
    const selectedSubjects = Array.isArray(body.selectedSubjects)
      ? body.selectedSubjects.filter((s): s is string => typeof s === "string")
      : [];
    const examTitle =
      typeof body.examTitle === "string" && body.examTitle.trim()
        ? body.examTitle.trim()
        : "Next Major Examination";
    const examDate =
      typeof body.examDate === "string" ? body.examDate.trim() : "";
    const termLabel =
      typeof body.termLabel === "string" && body.termLabel.trim()
        ? body.termLabel.trim()
        : "2026-27";

    if (!fullName) {
      return NextResponse.json(
        { error: "Please enter your name." },
        { status: 400 }
      );
    }
    if (!VALID_CLASSES.has(classCode)) {
      return NextResponse.json(
        { error: "Please select a valid CBSE class (9 to 12)." },
        { status: 400 }
      );
    }
    if (selectedSubjects.length === 0) {
      return NextResponse.json(
        { error: "Select at least one subject to build your syllabus." },
        { status: 400 }
      );
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(examDate)) {
      return NextResponse.json(
        { error: "Please choose a valid target exam date." },
        { status: 400 }
      );
    }

    const effectiveStream: StreamCode =
      classCode === "9" || classCode === "10"
        ? "general"
        : VALID_STREAMS.has(rawStream) && rawStream !== "general"
          ? rawStream
          : "science";

    const { data: existingProfile, error: lookupErr } = await supabase
      .from("profiles")
      .select("id")
      .eq("id", user.id)
      .maybeSingle();

    if (lookupErr) {
      return NextResponse.json(
        { error: `Profile lookup failed: ${getErrorMessage(lookupErr, "Database error.")}` },
        { status: 500 }
      );
    }

    const profilePayload = {
      full_name: fullName,
      class_code: classCode,
      stream: effectiveStream,
      selected_subjects: selectedSubjects,
      term_label: termLabel,
      enabled_widgets: DEFAULT_ENABLED_WIDGETS,
      setup_done: true,
    };

    const { error: profileErr } = existingProfile
      ? await supabase
          .from("profiles")
          .update(profilePayload)
          .eq("id", user.id)
      : await supabase
          .from("profiles")
          .insert({ id: user.id, ...profilePayload });

    if (profileErr) {
      return NextResponse.json(
        {
          error: `Profile save failed: ${getErrorMessage(profileErr, "Could not save profile.")}`,
        },
        { status: 500 }
      );
    }

    const { data: existingSittings, error: sittingLookupErr } = await supabase
      .from("exam_sittings")
      .select("id")
      .eq("user_id", user.id)
      .limit(1);

    if (sittingLookupErr) {
      return NextResponse.json(
        {
          error: `Exam check failed: ${getErrorMessage(sittingLookupErr, "Could not check exam dates.")}`,
        },
        { status: 500 }
      );
    }

    if (!existingSittings || existingSittings.length === 0) {
      const { error: sittingErr } = await supabase
        .from("exam_sittings")
        .insert({
          user_id: user.id,
          title: examTitle,
          exam_date: examDate,
          is_primary: true,
        });
      if (sittingErr) {
        return NextResponse.json(
          {
            error: `Exam target save failed: ${getErrorMessage(sittingErr, "Could not save exam date.")}`,
          },
          { status: 500 }
        );
      }
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: getErrorMessage(err, "Failed to save onboarding setup.") },
      { status: 500 }
    );
  }
}
