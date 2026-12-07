import type { Metadata } from "next";
import Link from "next/link";
import {
  BarChart3,
  CheckCircle2,
  History,
  ListChecks,
  ScanLine,
} from "lucide-react";

import { testSeries } from "@/lib/site";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { CtaLink, ArrowGlyph } from "@/components/site/cta";
import { MockTest } from "@/components/site/mock-test";

export const metadata: Metadata = {
  title: "Nursing Test Series",
  description:
    "NORCET, Nursing Officer, PGIMER and SGPGI mock test series with practice questions, detailed explanations, accuracy analysis and attempt history.",
  alternates: { canonical: "/test-series" },
};

const features = [
  {
    icon: ListChecks,
    title: "Exam-pattern mock tests",
    description:
      "Full-length and sectional sets timed to match the pacing of the computer-based nursing recruitment tests.",
  },
  {
    icon: ScanLine,
    title: "Accuracy analysis",
    description:
      "Subject-wise accuracy, time per question and unattempted counts, so weak areas are visible immediately.",
  },
  {
    icon: CheckCircle2,
    title: "Detailed explanations",
    description:
      "Every answer includes a rationale that explains the correct option and why the distractors are wrong.",
  },
  {
    icon: History,
    title: "Attempt history",
    description:
      "Revisit previous attempts, compare scores over time and re-attempt saved question sets.",
  },
];

export default function TestSeriesPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-ink pt-[116px] pb-16 text-paper sm:pt-[132px] sm:pb-20">
        <div aria-hidden="true" className="absolute inset-0 bg-grid-ink opacity-40" />
        <div
          aria-hidden="true"
          className="absolute -top-24 right-0 size-[480px] rounded-full bg-royal/20 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="absolute bottom-0 -left-20 size-[380px] rounded-full bg-teal/10 blur-[120px]"
        />

        <div className="container-page relative">
          <Reveal>
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[11px] text-paper/45">
              <Link href="/" className="hover:text-paper">Home</Link>
              <span aria-hidden="true">/</span>
              <span className="text-paper/80">Test Series</span>
            </nav>
          </Reveal>

          <div className="mt-8 grid gap-12 lg:grid-cols-[1fr_0.92fr] lg:items-center lg:gap-14">
            <div>
              <Reveal>
                <p className="font-mono text-[10px] tracking-[0.2em] text-teal/80 uppercase">
                  03 — Test series
                </p>
              </Reveal>
              <Reveal delay={0.06}>
                <h1 className="mt-4 max-w-[16ch] text-[clamp(2.4rem,6vw,3.9rem)] leading-[1.02] font-semibold tracking-[-0.04em]">
                  Practice like it&apos;s the real exam.
                </h1>
              </Reveal>
              <Reveal delay={0.12}>
                <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-paper/60">
                  Timed mocks, sectional practice and answer rationales for the nursing
                  recruitment exams you are actually sitting — with reports that show
                  what to fix next.
                </p>
              </Reveal>
              <Reveal delay={0.18}>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <CtaLink href="/download" variant="light" size="md">
                    Explore Test Series
                    <ArrowGlyph />
                  </CtaLink>
                  <CtaLink
                    href="#exams"
                    size="md"
                    className="border border-paper/25 bg-transparent text-paper shadow-none hover:bg-paper/10"
                  >
                    See exam coverage
                  </CtaLink>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.1}>
              <MockTest />
            </Reveal>
          </div>
        </div>
      </section>

      <section id="exams" className="scroll-mt-24 py-20 sm:py-24">
        <div className="container-page">
          <div className="grid gap-4 md:grid-cols-2">
            {testSeries.map((series, index) => (
              <RevealItem key={series.code}>
                <article className="group h-full rounded-[20px] border border-ink/10 bg-paper p-6 transition-[box-shadow,border-color,transform] duration-300 hover:-translate-y-1 hover:border-ink/20 hover:shadow-lift sm:p-7">
                  <div className="flex items-start justify-between">
                    <span className="rounded-full bg-ink px-2.5 py-1 font-mono text-[9px] tracking-[0.14em] text-sand uppercase">
                      {series.code}
                    </span>
                    <span className="font-mono text-[9px] tracking-[0.14em] text-mutedink/60">
                      0{index + 1}
                    </span>
                  </div>
                  <h2 className="mt-5 font-display text-[21px] font-semibold tracking-tight text-ink">
                    {series.title}
                  </h2>
                  <p className="mt-2 text-[13px] leading-relaxed text-mutedink">
                    {series.focus}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {series.format.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-ink/10 px-2.5 py-1 text-[10px] text-mutedink"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 flex items-center justify-between border-t border-ink/[0.07] pt-4">
                    <span className="text-[10px] text-mutedink">In the NNL app</span>
                    <Link
                      href="/download"
                      className="text-[11.5px] font-medium text-ink transition-colors hover:text-royal"
                    >
                      Start practising
                    </Link>
                  </div>
                </article>
              </RevealItem>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-ink/[0.07] bg-paper py-20 sm:py-24">
        <div className="container-page">
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <div>
              <Reveal>
                <p className="font-mono text-[10px] tracking-[0.2em] text-mutedink uppercase">
                  Inside every attempt
                </p>
              </Reveal>
              <Reveal delay={0.06}>
                <h2 className="mt-4 max-w-[16ch] text-[clamp(1.9rem,4vw,2.7rem)] leading-[1.06] font-semibold tracking-[-0.035em] text-ink">
                  A report, not just a score.
                </h2>
              </Reveal>
              <Reveal delay={0.12}>
                <p className="mt-4 max-w-sm text-[13.5px] leading-relaxed text-mutedink">
                  After each test you see where marks were lost, how long each question
                  took, and which subjects need the next revision session.
                </p>
              </Reveal>
              <Reveal delay={0.18}>
                <div className="mt-7 rounded-2xl border border-ink/10 bg-sand/60 p-5">
                  <div className="flex items-center justify-between">
                    <p className="font-mono text-[8.5px] tracking-[0.16em] text-mutedink uppercase">
                      Sample report
                    </p>
                    <span className="rounded-full bg-teal-soft px-2 py-0.5 text-[8.5px] font-medium text-teal-deep">
                      Illustrative
                    </span>
                  </div>
                  <div className="mt-4 space-y-3">
                    {[
                      { label: "Fundamentals", value: 86, tone: "bg-teal" },
                      { label: "Medical-surgical", value: 74, tone: "bg-royal" },
                      { label: "Community health", value: 81, tone: "bg-royal" },
                      { label: "Pharmacology", value: 69, tone: "bg-amber-500" },
                    ].map((row) => (
                      <div key={row.label}>
                        <div className="flex items-baseline justify-between text-[10.5px]">
                          <span className="text-mutedink">{row.label}</span>
                          <span className="font-medium tabular text-ink">{row.value}%</span>
                        </div>
                        <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-ink/[0.07]">
                          <div
                            className={`h-full rounded-full ${row.tone}`}
                            style={{ width: `${row.value}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 grid grid-cols-3 gap-2 border-t border-ink/10 pt-3.5">
                    {[
                      { label: "Attempted", value: "112" },
                      { label: "Correct", value: "87" },
                      { label: "Time", value: "94m" },
                    ].map((cell) => (
                      <div key={cell.label}>
                        <p className="font-mono text-[7.5px] tracking-[0.14em] text-mutedink uppercase">
                          {cell.label}
                        </p>
                        <p className="mt-0.5 text-[13px] font-semibold text-ink">{cell.value}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>

            <RevealGroup className="grid gap-3 sm:grid-cols-2">
              {features.map(({ icon: Icon, title, description }) => (
                <RevealItem key={title}>
                  <div className="h-full rounded-2xl border border-ink/10 p-5 transition-colors hover:border-teal/30 hover:bg-teal-soft/25">
                    <span className="grid size-9 place-items-center rounded-xl bg-ink/[0.05] text-ink">
                      <Icon className="size-4" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 font-display text-[15.5px] font-semibold tracking-tight text-ink">
                      {title}
                    </h3>
                    <p className="mt-1.5 text-[12px] leading-relaxed text-mutedink">
                      {description}
                    </p>
                  </div>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>

          <Reveal delay={0.1}>
            <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-2xl bg-royal px-6 py-6 text-paper sm:flex-row sm:items-center">
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-xl bg-paper/15">
                  <BarChart3 className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-[17px] font-semibold">
                    Ready to see where you stand?
                  </p>
                  <p className="mt-0.5 text-[11.5px] text-paper/65">
                    Open the app and start with a short practice set.
                  </p>
                </div>
              </div>
              <CtaLink href="/download" variant="light" size="md">
                Download App
                <ArrowGlyph />
              </CtaLink>
            </div>
          </Reveal>

          <p className="mt-6 max-w-2xl text-[10.5px] leading-relaxed text-mutedink">
            Nursing Alga Next is an independent preparation platform. Exam names are
            used only to describe the pattern of preparation; NNL is not affiliated
            with, endorsed by, or acting on behalf of any exam authority.
          </p>
        </div>
      </section>
    </>
  );
}
