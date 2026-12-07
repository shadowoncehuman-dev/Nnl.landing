"use client";

import { AlertTriangle, RotateCcw } from "lucide-react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="pt-[140px] pb-24">
      <div className="container-page">
        <div className="mx-auto max-w-lg text-center">
          <span className="mx-auto grid size-14 place-items-center rounded-2xl border border-amber-500/25 bg-amber-50 text-amber-700">
            <AlertTriangle className="size-6" aria-hidden="true" />
          </span>
          <p className="mt-7 font-mono text-[10px] tracking-[0.24em] text-mutedink uppercase">
            Something went wrong
          </p>
          <h1 className="mt-4 text-[clamp(1.9rem,4.5vw,2.6rem)] leading-[1.08] font-semibold tracking-[-0.04em] text-ink">
            This page could not load.
          </h1>
          <p className="mx-auto mt-4 max-w-sm text-[13.5px] leading-relaxed text-mutedink">
            It is usually temporary. Try again, and if it keeps happening, let us know
            through the contact form.
          </p>
          {error.digest && (
            <p className="mt-3 font-mono text-[9.5px] text-mutedink/60">
              Reference: {error.digest}
            </p>
          )}
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={reset}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-ink px-6 text-[13.5px] font-medium text-sand transition-colors hover:bg-royal"
            >
              <RotateCcw className="size-4" aria-hidden="true" />
              Try again
            </button>
            <a
              href="/"
              className="inline-flex h-12 items-center justify-center rounded-full border border-ink/15 px-6 text-[13.5px] font-medium text-ink transition-colors hover:bg-ink/[0.04]"
            >
              Back home
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
