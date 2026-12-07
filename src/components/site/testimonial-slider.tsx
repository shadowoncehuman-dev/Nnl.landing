"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { testimonials } from "@/lib/site";
import { cn } from "@/lib/utils";

export function TestimonialSlider() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const reduce = useReducedMotion();
  const total = testimonials.length;
  const active = testimonials[index];

  function go(nextIndex: number, nextDirection: number) {
    setDirection(nextDirection);
    setIndex((nextIndex + total) % total);
  }

  return (
    <div className="relative">
      <div className="overflow-hidden rounded-[22px] border border-ink/10 bg-paper shadow-[0_1px_0_rgba(255,255,255,0.9)_inset,0_30px_70px_-40px_rgba(10,22,40,0.35)]">
        <div className="flex items-center justify-between border-b border-ink/[0.07] px-6 py-3.5">
          <span className="font-mono text-[9px] tracking-[0.18em] text-mutedink uppercase">
            Student experience
          </span>
          <span className="rounded-full border border-amber-500/25 bg-amber-50 px-2 py-0.5 font-mono text-[8px] tracking-[0.14em] text-amber-700 uppercase">
            Demo content
          </span>
        </div>

        <div className="relative min-h-[290px] px-6 py-7 sm:min-h-[300px] sm:px-8 sm:py-9">
          <svg
            viewBox="0 0 48 48"
            aria-hidden="true"
            className="absolute top-5 right-7 size-10 text-ink/[0.06]"
          >
            <path
              d="M18 10c-7 4-11 10-11 18 0 6 3 10 8 10 4 0 7-3 7-7s-3-6-6-6h-2c1-5 4-8 8-10l-4-5Zm20 0c-7 4-11 10-11 18 0 6 3 10 8 10 4 0 7-3 7-7s-3-6-6-6h-2c1-5 4-8 8-10l-4-5Z"
              fill="currentColor"
            />
          </svg>

          <div aria-live="polite" className="relative">
            <AnimatePresence mode="wait" custom={direction} initial={false}>
              <motion.figure
                key={index}
                custom={direction}
                initial={reduce ? false : { opacity: 0, x: direction * 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reduce ? undefined : { opacity: 0, x: direction * -40 }}
                transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              >
                <blockquote className="max-w-[34ch] font-display text-[20px] leading-[1.4] font-medium tracking-tight text-ink sm:max-w-[40ch] sm:text-[24px]">
                  {active.quote}
                </blockquote>

                <figcaption className="mt-7 flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-full bg-ink font-mono text-[10px] tracking-wider text-sand">
                    SL
                  </span>
                  <div>
                    <p className="text-[12.5px] font-medium text-ink">{active.role}</p>
                    <p className="text-[10.5px] text-mutedink">{active.context}</p>
                  </div>
                  <span className="ml-auto font-mono text-[9px] text-mutedink/50">
                    {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
                  </span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-ink/[0.07] bg-sand/50 px-6 py-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            {testimonials.map((_, dot) => (
              <span
                key={dot}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-300",
                  dot === index ? "w-6 bg-ink" : "w-1.5 bg-ink/15",
                )}
              />
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => go(index - 1, -1)}
              aria-label="Previous testimonial"
              className="grid size-9 place-items-center rounded-full border border-ink/10 text-ink transition-colors hover:border-ink/25 hover:bg-paper"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => go(index + 1, 1)}
              aria-label="Next testimonial"
              className="grid size-9 place-items-center rounded-full border border-ink/10 text-ink transition-colors hover:border-ink/25 hover:bg-paper"
            >
              <ArrowRight className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
