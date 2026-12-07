import Link from "next/link";
import { ArrowDownRight, Check, Smartphone } from "lucide-react";

import { CtaLink, ArrowGlyph } from "@/components/site/cta";
import { Magnetic } from "@/components/motion/magnetic";
import { Reveal } from "@/components/motion/reveal";
import { HeroConsole } from "@/components/site/hero-console";
import { exams } from "@/lib/site";

const promises = ["Structured courses", "Exam-focused tests", "Progress tracking"];

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-[104px] pb-16 sm:pt-[122px] lg:pb-24">
      <div aria-hidden="true" className="absolute inset-0 bg-grid-sand opacity-60" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -right-40 size-[560px] rounded-full bg-[radial-gradient(circle,rgba(15,169,140,0.18),transparent_65%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 -left-32 size-[420px] rounded-full bg-[radial-gradient(circle,rgba(36,86,217,0.10),transparent_65%)]"
      />

      <div className="container-page relative">
        <div className="grid items-center gap-16 lg:grid-cols-[1.04fr_1fr] lg:gap-10">
          <div className="relative">
            <Reveal>
              <div className="inline-flex items-center gap-2.5 rounded-full border border-ink/10 bg-paper/70 py-1.5 pr-3.5 pl-2 backdrop-blur">
                <span className="relative flex size-5 items-center justify-center rounded-full bg-teal-soft">
                  <span className="size-1.5 rounded-full bg-teal" />
                  <span className="absolute inset-0 animate-ping rounded-full border border-teal/40" />
                </span>
                <span className="font-mono text-[9.5px] tracking-[0.18em] text-ink/70 uppercase">
                  Nursing education, rebuilt
                </span>
                <span className="h-3 w-px bg-ink/10" />
                <span className="text-[11px] font-medium text-ink">NNL</span>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <h1 className="mt-7 text-[clamp(2.55rem,7.4vw,4.15rem)] leading-[0.98] font-semibold tracking-[-0.045em] text-ink">
                <span className="block">Your Nursing Journey.</span>
                <span className="mt-1 block">
                  Your{" "}
                  <span className="relative inline-block">
                    Next
                    <svg
                      viewBox="0 0 120 14"
                      aria-hidden="true"
                      className="absolute -bottom-1 left-0 h-3 w-full text-teal"
                      preserveAspectRatio="none"
                    >
                      <path
                        d="M2 10c22-7 58-9 116-5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </span>
                <span className="mt-1 block">
                  Achievement<span className="text-teal">.</span>
                </span>
              </h1>
            </Reveal>

            <Reveal delay={0.16}>
              <p className="mt-7 max-w-[30rem] text-[15.5px] leading-relaxed text-mutedink sm:text-[17px]">
                Learn smarter, practice better, and prepare confidently for your
                nursing career with Nursing Alga Next.
              </p>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Magnetic>
                  <CtaLink href="/courses" size="lg" className="w-full sm:w-auto">
                    Explore Courses
                    <ArrowGlyph />
                  </CtaLink>
                </Magnetic>
                <Magnetic strength={5}>
                  <CtaLink
                    href="/download"
                    variant="outline"
                    size="lg"
                    className="w-full sm:w-auto"
                  >
                    <Smartphone className="size-4" aria-hidden="true" />
                    Download App
                  </CtaLink>
                </Magnetic>
              </div>
            </Reveal>

            <Reveal delay={0.32}>
              <div className="mt-9 flex flex-col gap-4 border-t border-ink/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="font-mono text-[10px] tracking-[0.22em] text-mutedink uppercase">
                  Learn<span className="text-teal">.</span> Practice
                  <span className="text-teal">.</span> Progress
                  <span className="text-teal">.</span> Succeed
                  <span className="text-teal">.</span>
                </p>
                <ul className="flex flex-wrap gap-x-4 gap-y-1.5">
                  {promises.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-1.5 text-[11.5px] text-mutedink"
                    >
                      <Check className="size-3.5 text-teal" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.18} className="relative lg:pl-4">
            <HeroConsole />
          </Reveal>
        </div>

        <div className="mt-20 border-t border-ink/10 pt-6 lg:mt-24">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex items-center gap-2 font-mono text-[9.5px] tracking-[0.2em] text-mutedink uppercase">
              <ArrowDownRight className="size-3.5 text-teal" aria-hidden="true" />
              Exam-focused coverage
            </p>
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
              {exams.map((exam) => (
                <li key={exam.name} className="group">
                  <span className="font-display text-[13px] font-medium text-ink/70 transition-colors group-hover:text-ink">
                    {exam.name}
                  </span>
                </li>
              ))}
            </ul>
            <Link
              href="/test-series"
              className="text-[11px] font-medium text-mutedink underline decoration-ink/20 underline-offset-4 transition-colors hover:text-ink"
            >
              See test series
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
