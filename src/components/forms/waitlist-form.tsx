"use client";

import { useState } from "react";
import { AlertCircle, CheckCircle2, Loader2, Mail } from "lucide-react";

import { cn } from "@/lib/utils";
import { waitlistSchema, examGoals } from "@/lib/validations";

export function WaitlistForm({
  source = "download",
  tone = "light",
  className,
}: {
  source?: string;
  tone?: "light" | "dark";
  className?: string;
}) {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle",
  );
  const [error, setError] = useState<string | null>(null);
  const dark = tone === "dark";

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      email: String(formData.get("email") ?? ""),
      goal: String(formData.get("goal") ?? "") || undefined,
      source,
      company: String(formData.get("company") ?? ""),
    };

    const parsed = waitlistSchema.safeParse(payload);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Enter a valid email address.");
      setStatus("error");
      return;
    }

    setError(null);
    setStatus("submitting");

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const data = (await response.json()) as { ok?: boolean; error?: string };

      if (!response.ok) {
        setError(data.error ?? "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }

      form.reset();
      setStatus("success");
    } catch {
      setError("Network error. Please check your connection and try again.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        className={cn(
          "flex items-center gap-3 rounded-xl border px-4 py-3.5",
          dark
            ? "border-teal/30 bg-teal/10 text-paper"
            : "border-teal/25 bg-teal-soft/70 text-ink",
          className,
        )}
        role="status"
      >
        <CheckCircle2
          className={cn("size-4 shrink-0", dark ? "text-teal" : "text-teal-deep")}
          aria-hidden="true"
        />
        <p className="text-[12px] leading-relaxed">
          You&apos;re on the list. We&apos;ll email you as soon as the Android build
          is available.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className={cn("space-y-2.5", className)}>
      <div className="flex flex-col gap-2 sm:flex-row">
        <div className="relative flex-1">
          <Mail
            className={cn(
              "pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2",
              dark ? "text-paper/40" : "text-mutedink",
            )}
            aria-hidden="true"
          />
          <label htmlFor="waitlist-email" className="sr-only">
            Email address
          </label>
          <input
            id="waitlist-email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            placeholder="you@example.com"
            aria-invalid={status === "error"}
            className={cn(
              "h-12 w-full rounded-full border pr-4 pl-10 text-[13.5px] outline-none transition-colors",
              dark
                ? "border-paper/20 bg-paper/5 text-paper placeholder:text-paper/35 focus:border-teal"
                : "border-ink/15 bg-paper text-ink placeholder:text-mutedink/60 focus:border-teal",
            )}
          />
        </div>
        <label htmlFor="waitlist-goal" className="sr-only">
          Exam goal
        </label>
        <select
          id="waitlist-goal"
          name="goal"
          defaultValue=""
          className={cn(
            "h-12 rounded-full border px-4 text-[12.5px] outline-none transition-colors sm:w-[150px]",
            dark
              ? "border-paper/20 bg-paper/5 text-paper focus:border-teal"
              : "border-ink/15 bg-paper text-ink focus:border-teal",
          )}
        >
          <option value="">Goal (optional)</option>
          {examGoals.map((goal) => (
            <option key={goal.value} value={goal.value} className="text-ink">
              {goal.label}
            </option>
          ))}
        </select>
        <button
          type="submit"
          disabled={status === "submitting"}
          className={cn(
            "inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full px-5 text-[13px] font-medium transition-colors disabled:opacity-60",
            dark
              ? "bg-teal text-white hover:bg-teal-deep"
              : "bg-ink text-sand hover:bg-royal",
          )}
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              Saving…
            </>
          ) : (
            "Notify me"
          )}
        </button>
      </div>

      <div className="absolute -left-[9999px]" aria-hidden="true">
        <input name="company" tabIndex={-1} autoComplete="off" />
      </div>

      {error && (
        <p
          role="alert"
          className={cn(
            "flex items-center gap-1.5 text-[11px]",
            dark ? "text-red-300" : "text-red-600",
          )}
        >
          <AlertCircle className="size-3.5" aria-hidden="true" />
          {error}
        </p>
      )}
    </form>
  );
}
