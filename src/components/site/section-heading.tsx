import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/reveal";

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  tone = "dark",
  align = "left",
  className,
  descriptionClassName,
}: {
  index?: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  tone?: "dark" | "light";
  align?: "left" | "center";
  className?: string;
  descriptionClassName?: string;
}) {
  const light = tone === "light";

  return (
    <div
      className={cn(
        "flex flex-col gap-5",
        align === "center" && "items-center text-center",
        className,
      )}
    >
      <Reveal>
        <div className="flex items-center gap-3">
          {index && (
            <span
              className={cn(
                "font-mono text-[10.5px] tracking-[0.2em]",
                light ? "text-paper/40" : "text-mutedink/80",
              )}
            >
              {index}
            </span>
          )}
          <span
            aria-hidden="true"
            className={cn("h-px w-7", light ? "bg-paper/20" : "bg-ink/15")}
          />
          <span
            className={cn(
              "font-mono text-[10.5px] tracking-[0.22em] uppercase",
              light ? "text-teal-soft/80" : "text-mutedink",
            )}
          >
            {eyebrow}
          </span>
        </div>
      </Reveal>
      <Reveal delay={0.06}>
        <h2
          className={cn(
            "max-w-[22ch] text-[2rem] leading-[1.06] font-semibold sm:text-[2.6rem] lg:text-[3.1rem]",
            light ? "text-paper" : "text-ink",
            align === "center" && "mx-auto max-w-[24ch]",
          )}
        >
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={0.12}>
          <p
            className={cn(
              "max-w-xl text-[15px] leading-relaxed sm:text-base",
              light ? "text-paper/60" : "text-mutedink",
              align === "center" && "mx-auto",
              descriptionClassName,
            )}
          >
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
