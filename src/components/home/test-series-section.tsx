import Link from "next/link";
import { ArrowUpRight, CheckCircle2, History, ListChecks, ScanLine } from "lucide-react";

import { testSeries } from "@/lib/site";
import { SectionHeading } from "@/components/site/section-heading";
import { CtaLink, ArrowGlyph } from "@/components/site/cta";
import { Reveal } from "@/components/motion/reveal";
import { MockTest } from "@/components/site/mock-test";

const capabilities = [
  { icon: ListChecks, label: "Mock tests" },
  { icon: ScanLine, label: "Accuracy analysis" },
  { icon: CheckCircle2, label: "Detailed explanations" },
  { icon: History, label: "Attempt history" },
];

export function TestSeriesSection() {
  return (
    <section
      id="test-series"
      className="relative overflow-hidden bg-ink py-20 text-paper sm:py-24 lg:py-28"
    >
      <div aria-hidden="true" className="absolute inset-0 bg-grid-ink opacity-40" />
      <div
        aria-hidden="true"
        className="absolute -top-32 -left-20 size-[480px] rounded-full bg-royal/20 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="absolute -right-24 bottom-0 size-[420px] rounded-full bg-teal/10 blur-[120px]"
      />

      <div className="container-page relative">
        <div className="grid gap-14 lg:grid-cols-[0.92fr_1.08fr] lg:items-center lg:gap-16">
          <div>
            <SectionHeading
              index="03"
              eyebrow="Test series"
              tone="light"
              title={
                <>
                  Practice like it&apos;s
                  <br className="hidden sm:block" /> the real exam.
                </>
              }
              description="Timed mocks, sectional practice and answer rationales built around the nursing recruitment exams you are actually sitting."
            />

            <div className="mt-9 border-t border-paper/10">
              {testSeries.map((series) => (
                <Link
                  key={series.code}
                  href="/test-series"
                  className="group flex items-center gap-4 border-b border-paper/10 py-3.5 transition-colors hover:border-paper/25"
                >
                  <span className="w-16 shrink-0 font-mono text-[9.5px] tracking-[0.14em] text-teal/80 uppercase">
                    {series.code}
                  </span>
                  <span className="flex-1 text-[13px] font-medium text-paper/75 transition-colors group-hover:text-paper">
                    {series.title}
                  </span>
                  <ArrowUpRight className="size-4 text-paper/25 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-teal" />
                </Link>
              ))}
            </div>

            <div className="mt-7 grid grid-cols-2 gap-3">
              {capabilities.map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2 text-[11.5px] text-paper/60">
                  <Icon className="size-3.5 text-teal" aria-hidden="true" />
                  {label}
                </div>
              ))}
            </div>

            <div className="mt-8">
              <CtaLink href="/test-series" variant="light" size="md">
                Explore Test Series
                <ArrowGlyph />
              </CtaLink>
            </div>
          </div>

          <Reveal delay={0.1}>
            <MockTest />
            <p className="mt-5 text-center text-[10px] leading-relaxed text-paper/35">
              Sample question shown for preview. Nursing Alga Next is an independent
              preparation platform and is not affiliated with any exam authority.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
