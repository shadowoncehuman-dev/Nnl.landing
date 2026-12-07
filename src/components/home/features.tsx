"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  BarChart3,
  BookOpen,
  CalendarCheck,
  Check,
  ChevronRight,
  ClipboardCheck,
  FileText,
  Layers,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { CtaLink } from "@/components/site/cta";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";

const cardBase =
  "group relative flex h-full flex-col overflow-hidden rounded-[20px] border border-ink/10 p-6 transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-ink/20 hover:shadow-lift sm:p-7";

function CardTop({
  icon: Icon,
  index,
  tone = "dark",
}: {
  icon: React.ElementType;
  index: string;
  tone?: "dark" | "light";
}) {
  return (
    <div className="flex items-center justify-between">
      <span
        className={cn(
          "grid size-10 place-items-center rounded-xl transition-transform duration-300 group-hover:-rotate-6",
          tone === "light" ? "bg-teal-soft text-teal-deep" : "bg-ink/[0.05] text-ink",
        )}
      >
        <Icon className="size-[18px]" aria-hidden="true" />
      </span>
      <span
        className={cn(
          "font-mono text-[9.5px] tracking-[0.18em] uppercase",
          tone === "light" ? "text-paper/35" : "text-mutedink/60",
        )}
      >
        {index}
      </span>
    </div>
  );
}

export function Features() {
  return (
    <section id="platform" className="relative py-20 sm:py-24 lg:py-28">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <h2 className="font-display text-[26px] font-semibold tracking-tight text-ink">
            One place for the whole syllabus.
          </h2>
          <p className="text-[13px] text-mutedink sm:text-[14px]">
            Courses, tests, notes and analytics are designed to work together — not as five disconnected tools.
          </p>
          <div className="mt-6 sm:flex-row sm:items-end">
            <a
              href="/download"
              className="group inline-flex items-center gap-2 border-b border-ink/20 pb-1 text-[13px] font-medium text-ink transition-colors hover:border-ink"
            >
              See it inside the app
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>

        <RevealGroup className="mt-12 grid gap-4 lg:grid-cols-12">
          <RevealItem className="lg:col-span-7">
            <article className={cn(cardBase, "grain bg-ink text-paper")}>
              <div aria-hidden="true" className="absolute inset-0 bg-grid-ink opacity-30" />
              <div aria-hidden="true" className="absolute -top-20 -right-16 size-52 rounded-full bg-teal/15 blur-3xl" />
              <div className="relative">
                <CardTop icon={BookOpen} index="01" tone="light" />
                <h3 className="mt-6 font-display text-[22px] font-semibold tracking-tight">
                  Online Courses
                </h3>
                <p className="mt-2 max-w-sm text-[13.5px] leading-relaxed text-paper/55">
                  Structured lectures and organised notes, sequenced so you always know what to study next.
                </p>

                <div className="mt-6 space-y-1.5">
                  {[

                    { title: "Fundamentals of Nursing", meta: "42 lessons", done: true },

                    { title: "Medical-Surgical Nursing", meta: "56 lessons", done: false },

                    { title: "Pharmacology Essentials", meta: "36 lessons", done: false },

                  ].map((course, i) => (
                    <div
                      key={course.title}
                      className="flex items-center gap-3 rounded-xl border border-paper/10 bg-paper/[0.04] px-3 py-2.5 transition-colors group-hover:border-paper/15 hover:bg-paper/[0.07]"
                    >
                      <span className="font-mono text-[9px] text-paper/35">
                        0{i + 1}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[12px] font-medium text-paper/90">
                          {course.title}
                        </p>
                        <p className="text-[9.5px] text-paper/40">{course.meta}</p>
                      </div>
                      {course.done ? (
                        <span className="grid size-5 place-items-center rounded-full bg-teal/20 text-teal">
                          <Check className="size-3" aria-hidden="true" />
                        </span>
                      ) : (
                        <ChevronRight className="size-3.5 text-paper/30" aria-hidden="true" />
                      )}
                    </div>
                  ))}
                </div>

                <a
                  href="/courses"
                  className="mt-5 inline-flex items-center gap-1.5 text-[12px] font-medium text-teal transition-colors hover:text-teal-soft"
                >
                  Browse the catalogue
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          </RevealItem>

          <RevealItem className="lg:col-span-5">
            <article className={cn(cardBase, "bg-paper")}>
              <CardTop icon={ClipboardCheck} index="02" />
              <h3 className="mt-6 font-display text-[22px] font-semibold tracking-tight text-ink">
                Test Series
              </h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-paper/60">
                Exam-oriented mocks with rationales and reports that show where your preparation actually stands.
              </p>

              <div className="mt-6 flex items-center gap-5 rounded-2xl border border-ink/[0.07] bg-sand/60 p-4">
                <div className="relative grid size-20 shrink-0 place-items-center">
                  <svg viewBox="0 0 100 100" className="absolute inset-0 -rotate-90">
                    <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(10,22,40,0.08)" strokeWidth="8" />
                    <circle
                      cx="50"
                      cy="50"
                      r="42"
                      fill="none"
                      stroke="#2456d9"
                      strokeWidth="8"
                      strokeLinecap="round"
                      strokeDasharray="264"
                      strokeDashoffset="58"
                    />
                  </svg>
                  <div className="text-center">
                    <p className="font-display text-[20px] leading-none font-semibold text-ink">78%</p>
                    <p className="mt-0.5 text-[8px] text-paper/60">accuracy</p>
                  </div>
                </div>
                <div className="flex-1 space-y-2">
                  {[

                    { label: "Fundamentals", value: "86%" },

                    { label: "Medical-surgical", value: "74%" },

                    { label: "Pharmacology", value: "69%" },

                  ].map((row) => (
                    <div key={row.label} className="flex items-center justify-between text-[10.5px]">
                      <span className="text-paper/60">{row.label}</span>
                      <span className="font-medium text-paper">{row.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <CtaLink
                href="/test-series"
                variant="primary"
                size="md"
                className="w-full sm:w-auto"
              >
                Explore test series
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </CtaLink>
            </article>
          </RevealItem>

          <RevealItem className="lg:col-span-4">
            <article className={cn(cardBase, "bg-paper")}>
              <CardTop icon={Layers} index="03" />
              <h3 className="mt-5 font-display text-[19px] font-semibold tracking-tight text-ink">
                Study Materials
              </h3>
              <p className="mt-2 text-[13px] leading-relaxed text-paper/60">
                Revision notes, tables and summaries in one organised place.
              </p>
              <div className="mt-5 space-y-2">
                {[

                  { name: "Fluid & electrolytes", type: "Notes" },

                  { name: "Drug comparison tables", type: "Table" },

                  { name: "Normal values", type: "Sheet" },

                ].map((file) => (
                  <div
                    key={file.name}
                    className="flex items-center gap-2.5 rounded-lg border border-ink/[0.07] px-2.5 py-2 transition-colors hover:border-teal/30 hover:bg-teal-soft/40"
                  >
                    <FileText className="size-3.5 shrink-0 text-paper/35" aria-hidden="true" />
                    <span className="min-w-0 flex-1 truncate text-[11px] text-paper">
                      {file.name}
                    </span>
                    <span className="rounded-full bg-ink/[0.04] px-1.5 py-0.5 font-mono text-[7.5px] tracking-wider text-paper/60 uppercase">
                      {file.type}
                    </span>
                  </div>
                ))}
              </div>
              <CtaLink
                href="/study-materials"
                variant="primary"
                size="md"
                className="w-full sm:w-auto"
              >
                View materials
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </CtaLink>
            </article>
          </RevealItem>

          <RevealItem className="lg:col-span-4">
            <article className={cn(cardBase, "bg-paper")}>
              <CardTop icon={BarChart3} index="04" />
              <h3 className="mt-5 font-display text-[19px] font-semibold tracking-tight text-ink">
                Performance Analytics
              </h3>
              <p className="mt-2 text-[13px] leading-relaxed text-paper/60">
                Accuracy, speed and subject strength — measured, not guessed.
              </p>
              <div className="mt-5 rounded-xl border border-ink/[0.07] bg-sand/60 p-3">
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-[8px] tracking-[0.16em] text-paper/60 uppercase">Score trend</span>
                  <span className="text-[9px] font-medium text-teal-600">+12%</span>
                </div>
                <svg viewBox="0 0 160 56" className="mt-2 h-14 w-full" aria-hidden="true">
                  <path d="M0 46 20 40 40 43 60 31 80 34 100 20 120 24 140 12 160 8V56H0Z" fill="rgba(15,169,140,0.12)" />
                  <path d="M0 46 20 40 40 43 60 31 80 34 100 20 120 24 140 12 160 8" fill="none" stroke="#0fa98c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx="160" cy="8" r="3" fill="#0fa98c" />
                </svg>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <div className="rounded-lg border border-ink/[0.07] px-2.5 py-2">
                  <p className="font-mono text-[7.5px] tracking-[0.14em] text-paper/60 uppercase">Avg. time</p>
                  <p className="mt-0.5 text-[12px] font-semibold text-ink">52s / Q</p>
                </div>
                <div className="rounded-lg border border-ink/[0.07] px-2.5 py-2">
                  <p className="font-mono text-[7.5px] tracking-[0.14em] text-paper/60 uppercase">Attempts</p>
                  <p className="mt-0.5 text-[12px] font-semibold text-ink">8 mocks</p>
                </div>
              </div>
            </article>
          </RevealItem>

          <RevealItem className="lg:col-span-4">
            <article className={cn(cardBase, "bg-paper")}>
              <CardTop icon={CalendarCheck} index="05" />
              <h3 className="mt-5 font-display text-[19px] font-semibold tracking-tight text-ink">
                Daily Study Planning
              </h3>
              <p className="mt-2 text-[13px] leading-relaxed text-paper/60">
                A realistic plan that fits around shifts, college and clinical postings.
              </p>
              <div className="mt-5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[8px] tracking-[0.16em] text-paper/60 uppercase">This week</span>
                  <span className="text-[9px] text-paper/60">5 / 7 done</span>
                </div>
                <div className="mt-2 flex gap-1.5">
                  {[

                    "M",

                    "T",

                    "W",

                    "T",

                    "F",

                    "S",

                    "S",

                  ].map((day, i) => (
                    <div key={i} className="flex-1 text-center">
                      <span
                        className={cn(
                          "grid h-8 w-full place-items-center rounded-lg border text-[9px] font-medium",
                          i < 5 ? "border-teal/20 bg-teal-soft text-teal-deep" : "border-dashed border-ink/15 text-mutedink/60",
                        )}
                      >
                        {i < 5 ? <Check className="size-3" aria-hidden="true" /> : ""}
                      </span>
                      <span className="mt-1 block font-mono text-[7.5px] text-paper/60">
                        {day}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="mt-3 flex items-center justify-between text-[9px] text-paper/50">
                  <svg viewBox="0 0 24 24" fill="none" className="size-3.5">
                    <path d="M6.5 18V6l11 12V6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span className="font-semibold text-paper">78%</span>
                </div>
              </div>
            </article>
          </RevealItem>
        </RevealGroup>
      </div>

      <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-2xl bg-royal px-6 py-6 text-paper sm:flex-row sm:items-center">
        <div>
          <p className="font-display text-[18px] font-semibold">
            Ready to see where you stand?
          </p>
          <p className="mt-1 text-[12px] text-paper/60">
            Open the app and start with a short practice set.
          </p>
        </div>
        <CtaLink
          href="/download"
          variant="light"
          size="md"
          className="inline-flex items-center gap-1.5 text-[12px] font-medium text-ink transition-colors hover:text-royal"
        >
          Download App
          <svg
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="size-3.5"
            viewBox="0 0 24 24"
          >
            <path d="M8 12l4-4 4 4-4 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </CtaLink>
      </div>
    </section>
  );
}