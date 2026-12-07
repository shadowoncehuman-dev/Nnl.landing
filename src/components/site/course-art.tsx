import { cn } from "@/lib/utils";
import type { Course } from "@/lib/site";

const labels: Record<Course["motif"], string> = {
  ecg: "Clinical",
  cells: "Foundation",
  pulse: "Practice",
  grid: "Community",
  capsule: "Pharmacology",
  compass: "Management",
};

export function CourseArt({
  motif,
  className,
  label,
  compact = false,
}: {
  motif: Course["motif"];
  className?: string;
  label?: string;
  compact?: boolean;
}) {
  return (
    <div
      className={cn(
        "relative isolate overflow-hidden bg-ink",
        className,
      )}
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-[radial-gradient(120%_120%_at_15%_0%,#2456d9_0%,#12294a_48%,#0a1628_100%)]" />
      <div className="absolute inset-0 bg-grid-ink opacity-50" />
      <div className="absolute -right-16 -bottom-20 size-56 rounded-full border border-paper/10" />
      <div className="absolute -right-8 -bottom-10 size-40 rounded-full border border-teal/20" />

      <svg
        viewBox="0 0 400 240"
        fill="none"
        className="absolute inset-0 h-full w-full"
        preserveAspectRatio="xMidYMid slice"
      >
        {motif === "ecg" && (
          <g stroke="rgba(246,244,238,0.45)" strokeWidth="1.5" strokeLinecap="round">
            <path d="M-10 150h74l14-46 18 92 20-122 20 150 16-74h58l12-34 16 68 20-90 14 46h150" />
            <path
              d="M-10 190h96l12-22 14 44 16-62 18 80 14-40h40"
              stroke="rgba(15,169,140,0.55)"
            />
          </g>
        )}
        {motif === "cells" && (
          <g stroke="rgba(246,244,238,0.4)" strokeWidth="1.4">
            {[
              [70, 80, 26],
              [120, 130, 16],
              [150, 70, 10],
              [220, 110, 34],
              [285, 70, 18],
              [320, 140, 24],
              [250, 180, 12],
              [60, 180, 20],
            ].map(([cx, cy, r], index) => (
              <g key={index}>
                <circle cx={cx} cy={cy} r={r} />
                <circle cx={cx} cy={cy} r={r * 0.35} stroke="rgba(15,169,140,0.6)" />
              </g>
            ))}
          </g>
        )}
        {motif === "pulse" && (
          <g stroke="rgba(246,244,238,0.35)" strokeWidth="1.3">
            {[40, 70, 100, 130, 160, 190, 220].map((r, index) => (
              <circle
                key={r}
                cx="300"
                cy="120"
                r={r}
                stroke={index % 2 === 0 ? "rgba(15,169,140,0.35)" : undefined}
              />
            ))}
            <path d="M40 120h70l10-24 14 48 16-62 14 38h60" stroke="rgba(246,244,238,0.5)" />
          </g>
        )}
        {motif === "grid" && (
          <g fill="rgba(246,244,238,0.32)">
            {Array.from({ length: 12 }).map((_, row) =>
              Array.from({ length: 18 }).map((__, col) => (
                <circle
                  key={`${row}-${col}`}
                  cx={24 + col * 22}
                  cy={24 + row * 18}
                  r={row % 3 === 0 && col % 4 === 0 ? 3 : 1.5}
                  fill={
                    row % 3 === 0 && col % 4 === 0
                      ? "rgba(15,169,140,0.75)"
                      : undefined
                  }
                />
              )),
            )}
          </g>
        )}
        {motif === "capsule" && (
          <g stroke="rgba(246,244,238,0.4)" strokeWidth="1.4">
            {[0, 1, 2, 3, 4].map((index) => (
              <g
                key={index}
                transform={`translate(${60 + index * 66} ${70 + (index % 2) * 60}) rotate(${-32 + index * 12})`}
              >
                <rect width="74" height="30" rx="15" />
                <path d="M37 0v30" />
                <circle cx="18" cy="15" r="3" fill="rgba(15,169,140,0.6)" stroke="none" />
              </g>
            ))}
          </g>
        )}
        {motif === "compass" && (
          <g stroke="rgba(246,244,238,0.35)" strokeWidth="1.3">
            <circle cx="300" cy="120" r="82" />
            <circle cx="300" cy="120" r="54" stroke="rgba(15,169,140,0.45)" />
            <path d="M300 20v200M200 120h200" stroke="rgba(246,244,238,0.14)" />
            <path d="m300 76 18 44-18-10-18 10 18-44Z" fill="rgba(15,169,140,0.5)" stroke="none" />
            <path d="M40 120h60l12-20 16 40 14-52 12 32h42" />
          </g>
        )}
      </svg>

      <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-ink/40 to-transparent" />
      {!compact && (
        <span className="absolute bottom-4 left-4 font-mono text-[9px] tracking-[0.2em] text-paper/55 uppercase">
          {label ?? labels[motif]}
        </span>
      )}
    </div>
  );
}
