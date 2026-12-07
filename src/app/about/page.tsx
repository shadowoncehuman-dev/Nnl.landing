import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Compass, GraduationCap, Target, Users } from "lucide-react";

import { whyNnl } from "@/lib/site";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { CtaLink, ArrowGlyph } from "@/components/site/cta";

export const metadata: Metadata = {
  title: "About Nursing Alga Next",
  description:
    "Why Nursing Alga Next exists: a calmer, more structured way to prepare for nursing exams, built around courses, practice and honest progress tracking.",
  alternates: { canonical: "/about" },
};

const principles = [
  {
    icon: Target,
    title: "Exam-first, not content-first",
    description:
      "Everything is arranged around what a nursing recruitment paper actually asks — not around adding more videos.",
  },
  {
    icon: Compass,
    title: "Clarity over volume",
    description:
      "A smaller, better-sequenced set of resources beats an endless library nobody finishes.",
  },
  {
    icon: GraduationCap,
    title: "Teaching, not just testing",
    description:
      "Explanations exist to build reasoning you can reuse on an unfamiliar question.",
  },
  {
    icon: Users,
    title: "Built with nurses, for nurses",
    description:
      "Content is shaped by clinical practice and the realities of shift work and college schedules.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden pt-[116px] pb-16 sm:pt-[132px] sm:pb-20">
        <div aria-hidden="true" className="absolute inset-0 bg-grid-sand opacity-60" />
        <div className="container-page relative">
          <Reveal>
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[11px] text-mutedink">
              <Link href="/" className="hover:text-ink">Home</Link>
              <span aria-hidden="true">/</span>
              <span className="text-ink">About</span>
            </nav>
          </Reveal>

          <div className="mt-8 grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <div>
              <Reveal>
                <p className="font-mono text-[10px] tracking-[0.2em] text-mutedink uppercase">
                  05 — About NNL
                </p>
              </Reveal>
              <Reveal delay={0.06}>
                <h1 className="mt-4 max-w-[18ch] text-[clamp(2.4rem,6vw,3.9rem)] leading-[1.02] font-semibold tracking-[-0.04em] text-ink">
                  A calmer way to prepare for nursing exams.
                </h1>
              </Reveal>
              <Reveal delay={0.12}>
                <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-mutedink">
                  Nursing Alga Next brings courses, test practice, revision material and
                  progress tracking into one deliberate system. The goal is not more
                  content — it is fewer distractions between you and the exam.
                </p>
              </Reveal>
            </div>

            <Reveal delay={0.1}>
              <div className="rounded-2xl border border-ink/10 bg-paper p-6">
                <p className="font-mono text-[9px] tracking-[0.18em] text-mutedink uppercase">
                  What NNL is
                </p>
                <p className="mt-3 font-display text-[17px] leading-snug font-medium text-ink">
                  An independent nursing education platform for students and working
                  nurses preparing for recruitment and competitive exams.
                </p>
                <p className="mt-3 border-t border-ink/10 pt-3 text-[11px] leading-relaxed text-mutedink">
                  We are not an exam authority and do not claim affiliation with any
                  board or institute.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-y border-ink/[0.07] bg-paper py-20 sm:py-24">
        <div className="container-page">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <Reveal>
                <h2 className="font-display text-[26px] leading-tight font-semibold tracking-tight text-ink sm:text-[32px]">
                  Four principles,
                  <br /> held consistently.
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-4 max-w-sm text-[13px] leading-relaxed text-mutedink">
                  These decisions shape every course, test and screen we build.
                </p>
              </Reveal>
            </div>

            <RevealGroup className="grid gap-4 sm:grid-cols-2">
              {principles.map(({ icon: Icon, title, description }) => (
                <RevealItem key={title}>
                  <div className="h-full rounded-2xl border border-ink/10 p-5">
                    <span className="grid size-9 place-items-center rounded-xl bg-teal-soft text-teal-deep">
                      <Icon className="size-4" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 font-display text-[15.5px] font-semibold text-ink">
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
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="container-page">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div>
              <Reveal>
                <p className="font-mono text-[10px] tracking-[0.2em] text-mutedink uppercase">
                  The approach
                </p>
              </Reveal>
              <Reveal delay={0.06}>
                <h2 className="mt-4 max-w-[14ch] text-[clamp(1.9rem,4vw,2.8rem)] leading-[1.06] font-semibold tracking-[-0.035em] text-ink">
                  Learn, practise, review — then repeat.
                </h2>
              </Reveal>
              <Reveal delay={0.12}>
                <p className="mt-4 max-w-sm text-[13px] leading-relaxed text-mutedink">
                  A single loop, applied to every subject. Understanding comes first,
                  then timed practice exposes the gaps, then revision closes them.
                </p>
              </Reveal>
              <Reveal delay={0.18}>
                <div className="mt-7 flex flex-wrap gap-3">
                  <CtaLink href="/courses" size="md">
                    Browse courses
                    <ArrowGlyph />
                  </CtaLink>
                  <CtaLink href="/contact" variant="outline" size="md">
                    Talk to us
                  </CtaLink>
                </div>
              </Reveal>
            </div>

            <RevealGroup className="border-t border-ink/10">
              {whyNnl.slice(0, 4).map((item, index) => (
                <RevealItem key={item.title}>
                  <div className="group flex gap-5 border-b border-ink/10 py-5">
                    <span className="mt-1 font-mono text-[10px] text-mutedink/60">
                      0{index + 1}
                    </span>
                    <div>
                      <h3 className="font-display text-[17px] font-semibold tracking-tight text-ink">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-[12.5px] leading-relaxed text-mutedink">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>

          <Reveal delay={0.1}>
            <div className="mt-14 flex flex-col items-start justify-between gap-4 rounded-2xl bg-ink px-6 py-6 text-paper sm:flex-row sm:items-center">
              <div>
                <p className="font-display text-[18px] font-semibold">
                  Have a question about the platform?
                </p>
                <p className="mt-1 text-[12px] text-paper/55">
                  We answer every message through the contact form.
                </p>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 text-[12px] font-medium text-teal transition-colors hover:text-teal-soft"
              >
                Contact NNL
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
