import { NextResponse } from "next/server";

import { db } from "@/lib/db";
import { waitlistSignups } from "@/lib/db/schema";
import { waitlistSchema } from "@/lib/validations";

export const runtime = "nodejs";

export async function POST(request: Request) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const parsed = waitlistSchema.safeParse(payload);

  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if (typeof key === "string" && !fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    return NextResponse.json(
      { error: "Please enter a valid email address.", fieldErrors },
      { status: 422 },
    );
  }

  if (parsed.data.company) {
    return NextResponse.json({ ok: true });
  }

  try {
    await db
      .insert(waitlistSignups)
      .values({
        email: parsed.data.email,
        goal: parsed.data.goal ?? null,
        source: parsed.data.source ?? "site",
      })
      .onConflictDoNothing({ target: waitlistSignups.email });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[waitlist] failed to store signup", error);
    return NextResponse.json(
      { error: "We could not save your email right now. Please try again." },
      { status: 500 },
    );
  }
}
