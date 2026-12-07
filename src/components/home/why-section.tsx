import { ArrowRight, ArrowUpRight } from "lucide-react";

import { whyNnl, stats } from "@/lib/site";
import { SectionHeading } from "@/components/site/section-heading";
import { CtaLink, ArrowGlyph } from "@/components/site/cta";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";

export function WhySection() {
  return (
    <section className="border-t border-ink/[0.07] bg-paper py-20 sm:py-24 lg:py-28">
      <div className="container-page">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              index="04"
              eyebrow="Why NNL"
              title={
                <>
                  Everything you need
                  <br className="hidden sm:block" /> to move forward.
                </>
              }
              description="Not more content for the sake of it. A smaller set of deliberate tools, arranged around how nursing exams are actually prepared for."
            />

            <Reveal delay={0.12}>
              <div className="mt-8 overflow-hidden rounded-2xl bg-ink p-6 text-paper">
                <div className="flex items-center justify-between">
                  <p className="font-mono text-[9px] tracking-[0.18em] text-paper/45 uppercase">
                    The NNL method
                  </p>
                  <span className="font-mono text-[9px] text-teal">01 → 03</span>
                </div>
                <div className="mt-5 flex items-center gap-2">
                  {["Learn", "Practice", "Review"].map((step, index) => (
                    <div key={step} className="flex items-center gap-2">
                      <div className="rounded-lg border border-paper/10 bg-paper/[0.04] px-3 py-2">
                        <p className="font-mono text-[7.5px] text-paper/35">0{index + 1}</p>
                        <p className="mt-0.5 font-display text-[12.5px] font-medium">{step}</p>
                      </div>
                      {index < 2 && (
                        <ArrowRight className="size-3.5 shrink-0 text-paper/25" aria-hidden="true" />
                      )}
                    </div>
                  ))}
                </div>
                <p className="mt-5 border-t border-paper/10 pt-4 text-[11.5px] leading-relaxed text-paper/50">
                  Understanding first, then timed practice, then targeted revision.
                  One loop, repeated until it holds.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="mt-6 grid grid-cols-3 gap-3">
                {stats.map((stat) => (
                  <div key={stat.label} className="rounded-xl border border-ink/10 px-3 py-3">
                    <p className="font-display text-[22px] leading-none font-semibold text-ink">
                      {stat.value}
                    </p>
                    <p className="mt-1.5 text-[9.5px] leading-tight text-mutedink">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <div>
            <RevealGroup className="border-t border-ink/10">
              {whyNnl.map((item, index) => (
                <RevealItem key={item.title}>
                  <div className="group relative flex gap-5 border-b border-ink/10 py-6 transition-colors sm:gap-8">
                    <span className="mt-1 font-mono text-[10px] tracking-[0.16em] text-mutedink/60">
                      0{index + 1}
                    </span>
                    <div className="flex-1">
                      <h3 className="font-display text-[19px] leading-snug font-semibold tracking-tight text-ink transition-transform duration-300 group-hover:translate-x-1 sm:text-[21px]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 max-w-lg text-[13px] leading-relaxed text-mutedink">
                        {item.description}
                      </p>
                    </div>
                    <ArrowUpRight className="mt-1 size-4 shrink-0 text-ink/15 transition-colors group-hover:text-teal" aria-hidden="true" />
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 left-0 h-px w-0 bg-teal transition-all duration-500 group-hover:w-full"
                    />
                  </div>
                </RevealItem>
              ))}
            </RevealGroup>

            <Reveal delay={0.1}>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <CtaLink href="/courses" size="md">
                  Start with a course
                  <ArrowGlyph />
                </CtaLink>
                <CtaLink href="/about" variant="outline" size="md">
                  About NNL
                </CtaLink>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
