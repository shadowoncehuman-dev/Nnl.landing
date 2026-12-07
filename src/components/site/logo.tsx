import Link from "next/link";

import { cn } from "@/lib/utils";

type LogoProps = {
  tone?: "dark" | "light";
  className?: string;
  compact?: boolean;
};

export function Logo({ tone = "dark", className, compact = false }: LogoProps) {
  const isLight = tone === "light";

  return (
    <Link
      href="/"
      aria-label="Nursing Alga Next — home"
      className={cn("group inline-flex items-center gap-2.5", className)}
    >
      <span
        className={cn(
          "relative grid size-10 shrink-0 place-items-center overflow-hidden rounded-[11px] transition-transform duration-300 group-hover:-translate-y-0.5",
          isLight ? "bg-paper" : "bg-ink",
        )}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="size-[22px]"
        >
          <path
            d="M6.5 18V6l11 12V6"
            stroke={isLight ? "#0a1628" : "#f6f4ee"}
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="17.5" cy="6" r="2.4" fill="#0fa98c" />
        </svg>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
      </span>
      <span className="flex flex-col">
        <span
          className={cn(
            "font-display text-[15px] leading-none font-semibold tracking-[-0.02em]",
            isLight ? "text-paper" : "text-ink",
          )}
        >
          Nursing Alga <span className="text-teal">Next</span>
        </span>
        {!compact && (
          <span
            className={cn(
              "mt-1.5 font-mono text-[8.5px] leading-none tracking-[0.24em] uppercase",
              isLight ? "text-paper/50" : "text-mutedink",
            )}
          >
            NNL · Nursing Education
          </span>
        )}
      </span>
    </Link>
  );
}
