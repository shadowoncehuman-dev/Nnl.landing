"use client";

import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import {
  ArrowUpRight,
  Check,
  Circle,
  Clock3,
  Play,
  TrendingUp,
} from "lucide-react";

import { cn } from "@/lib/utils";

const plan = [
  {
    time: "08:00",
    title: "Medical-Surgical Nursing",
    detail: "Wound care & dressings",
    status: "done" as const,
  },
  {
    time: "17:30",
    title: "Practice set · 30 questions",
    detail: "Pharmacology · timed",
    status: "active" as const,
  },
  {
    time: "20:00",
    title: "Revise high-yield tables",
    detail: "Fluid & electrolytes",
    status: "next" as const,
  },
];

export function HeroConsole() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const yMain = useTransform(scrollY, [0, 700], [0, reduce ? 0 : -26]);
  const yAccuracy = useTransform(scrollY, [0, 700], [0, reduce ? 0 : 26]);
  const yNext = useTransform(scrollY, [0, 700], [0, reduce ? 0 : -46]);

  return (
    <div ref={ref} className="relative mx-auto w-full max-w-[560px] lg:max-w-none">
      <div
        aria-hidden="true"
        className="absolute -inset-x-4 -inset-y-8 rounded-[40px] bg-[radial-gradient(60%_60%_at_60%_35%,rgba(15,169,140,0.16),transparent_70%)]"
      />

      <motion.div style={{ y: yMain }} className="relative">
        <div className="overflow-hidden rounded-[22px] border border-ink/10 bg-paper shadow-[0_1px_0_rgba(255,255,255,0.8)_inset,0_40px_90px_-40px_rgba(10,22,40,0.45)]">
          <div className="flex items-center justify-between border-b border-ink/[0.07] px-5 py-3.5">
            <div className="flex items-center gap-2.5">
              <span className="flex gap-1.5" aria-hidden="true">
                <span className="size-2 rounded-full bg-ink/15" />
                <span className="size-2 rounded-full bg-ink/15" />
                <span className="size-2 rounded-full bg-teal" />
              </span>
              <span className="font-mono text-[10px] tracking-[0.16em] text-mutedink uppercase">
                NNL · Study console
              </span>
            </div>
            <span className="rounded-full border border-ink/10 px-2 py-0.5 font-mono text-[8.5px] tracking-[0.14em] text-mutedink uppercase">
              Product preview
            </span>
          </div>

          <div className="p-5 sm:p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[9px] tracking-[0.18em] text-mutedink uppercase">
                  Today · Tuesday
                </p>
                <h3 className="mt-1.5 font-display text-[19px] font-semibold tracking-tight text-ink sm:text-[21px]">
                  Your plan is ready.
                </h3>
              </div>
              <div className="flex items-center gap-1.5 rounded-full bg-teal-soft px-2.5 py-1.5 text-teal-deep">
                <TrendingUp className="size-3.5" aria-hidden="true" />
                <span className="text-[11px] font-semibold">+8% this week</span>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-[auto_1fr] items-center gap-5 rounded-2xl border border-ink/[0.07] bg-sand/70 p-4">
              <div className="relative grid size-[86px] place-items-center">
                <svg viewBox="0 0 100 100" className="absolute inset-0 -rotate-90">
                  <circle
                    cx="50"
                    cy="50"
                    r="42"
                    fill="none"
                    stroke="rgba(10,22,40,0.08)"
                    strokeWidth="7"
                  />
                  <motion.circle
                    cx="50"
                    cy="50"
                    r="42"
                    fill="none"
                    stroke="#0fa98c"
                    strokeWidth="7"
                    strokeLinecap="round"
                    strokeDasharray="264"
                    initial={{ strokeDashoffset: 264 }}
                    animate={{ strokeDashoffset: 84 }}
                    transition={{ duration: 1.4, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  />
                </svg>
                <div className="text-center">
                  <p className="font-display text-[22px] leading-none font-semibold text-ink">
                    68%
                  </p>
                  <p className="mt-1 font-mono text-[7.5px] tracking-[0.12em] text-mutedink uppercase">
                    Weekly goal
                  </p>
                </div>
              </div>
              <div className="space-y-2.5">
                {[
                  { label: "Lessons completed", value: "18", width: "72%" },
                  { label: "Questions attempted", value: "264", width: "58%" },
                  { label: "Mock tests", value: "4", width: "40%" },
                ].map((row, index) => (
                  <div key={row.label}>
                    <div className="flex items-baseline justify-between text-[10.5px]">
                      <span className="text-mutedink">{row.label}</span>
                      <span className="font-medium tabular text-ink">{row.value}</span>
                    </div>
                    <div className="mt-1 h-1 overflow-hidden rounded-full bg-ink/[0.07]">
                      <motion.div
                        className={cn(
                          "h-full rounded-full",
                          index === 0 ? "bg-teal" : "bg-royal/70",
                        )}
                        initial={{ width: 0 }}
                        animate={{ width: row.width }}
                        transition={{ duration: 1, delay: 0.5 + index * 0.12, ease: "easeOut" }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5">
              <div className="flex items-center justify-between">
                <p className="font-mono text-[9px] tracking-[0.18em] text-mutedink uppercase">
                  Today&apos;s sessions
                </p>
                <span className="text-[10px] text-mutedink">3 planned</span>
              </div>
              <ul className="mt-2.5 divide-y divide-ink/[0.06]">
                {plan.map((item, index) => (
                  <motion.li
                    key={item.title}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + index * 0.1, duration: 0.5 }}
                    className="flex items-center gap-3 py-2.5"
                  >
                    <span
                      className={cn(
                        "grid size-7 shrink-0 place-items-center rounded-full border",
                        item.status === "done" &&
                          "border-teal/25 bg-teal-soft text-teal-deep",
                        item.status === "active" &&
                          "border-royal/20 bg-royal/10 text-royal",
                        item.status === "next" &&
                          "border-ink/10 bg-transparent text-mutedink",
                      )}
                    >
                      {item.status === "done" ? (
                        <Check className="size-3.5" aria-hidden="true" />
                      ) : item.status === "active" ? (
                        <Play className="size-3" aria-hidden="true" />
                      ) : (
                        <Circle className="size-3" aria-hidden="true" />
                      )}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p
                        className={cn(
                          "truncate text-[12px] font-medium",
                          item.status === "done" ? "text-mutedink line-through" : "text-ink",
                        )}
                      >
                        {item.title}
                      </p>
                      <p className="text-[10px] text-mutedink">{item.detail}</p>
                    </div>
                    <span className="flex items-center gap-1 font-mono text-[9.5px] text-mutedink">
                      <Clock3 className="size-3" aria-hidden="true" />
                      {item.time}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-ink/[0.07] bg-sand/50 px-5 py-3">
            <p className="text-[10px] text-mutedink">Plan generated from your syllabus</p>
            <Link
              href="/download"
              className="inline-flex items-center gap-1 text-[11px] font-medium text-ink transition-colors hover:text-royal"
            >
              Open in app
              <ArrowUpRight className="size-3" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </motion.div>

      <motion.div
        style={{ y: yAccuracy }}
        className="absolute -bottom-14 left-4 hidden w-[196px] sm:block lg:-left-6"
      >
        <div className="rounded-2xl border border-ink/10 bg-paper/95 p-4 shadow-[0_24px_50px_-24px_rgba(10,22,40,0.35)] backdrop-blur">
          <div className="flex items-center justify-between">
            <p className="font-mono text-[8.5px] tracking-[0.16em] text-mutedink uppercase">
              Mock accuracy
            </p>
            <span className="rounded-full bg-teal-soft px-1.5 py-0.5 text-[8px] font-semibold text-teal-deep">
              +6%
            </span>
          </div>
          <p className="mt-1 font-display text-[24px] font-semibold text-ink">78%</p>
          <svg viewBox="0 0 180 44" className="mt-1 h-11 w-full" aria-hidden="true">
            <defs>
              <linearGradient id="hero-spark" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0fa98c" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#0fa98c" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M0 34 22 30 44 33 66 22 88 25 110 14 132 18 154 9 180 6V44H0Z"
              fill="url(#hero-spark)"
            />
            <motion.path
              d="M0 34 22 30 44 33 66 22 88 25 110 14 132 18 154 9 180 6"
              fill="none"
              stroke="#0fa98c"
              strokeWidth="2"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.6, delay: 0.8, ease: "easeOut" }}
            />
          </svg>
          <p className="mt-1 text-[9.5px] text-mutedink">Last 8 attempts</p>
        </div>
      </motion.div>

      <motion.div
        style={{ y: yNext }}
        className="absolute -top-12 right-4 hidden w-[176px] lg:block"
      >
        <div className="rounded-2xl border border-ink/10 bg-ink p-4 text-paper shadow-[0_24px_50px_-24px_rgba(10,22,40,0.5)]">
          <div className="flex items-center gap-2">
            <span className="size-1.5 animate-pulse rounded-full bg-teal" />
            <p className="font-mono text-[8px] tracking-[0.16em] text-paper/50 uppercase">
              Up next
            </p>
          </div>
          <p className="mt-2 font-display text-[13px] leading-snug font-semibold">
            NORCET Mock 04
          </p>
          <p className="mt-1 text-[9px] text-paper/50">120 questions · 120 min</p>
          <div className="mt-3 h-1 overflow-hidden rounded-full bg-paper/15">
            <div className="h-full w-[38%] rounded-full bg-teal" />
          </div>
          <p className="mt-1.5 text-[8.5px] text-paper/40">38% prepared</p>
        </div>
      </motion.div>
    </div>
  );
}
