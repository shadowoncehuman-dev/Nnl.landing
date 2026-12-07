import type { ReactNode } from "react";
import Link from "next/link";

import { Reveal } from "@/components/motion/reveal";

export function LegalPage({
  title,
  updated,
  intro,
  sections,
}: {
  title: string;
  updated: string;
  intro: string;
  sections: { heading: string; body: ReactNode }[];
}) {
  return (
    <section className="relative pt-[116px] pb-20 sm:pt-[132px] sm:pb-24">
      <div className="container-page">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[11px] text-mutedink">
              <Link href="/" className="hover:text-ink">Home</Link>
              <span aria-hidden="true">/</span>
              <span className="text-ink">{title}</span>
            </nav>
          </Reveal>

          <Reveal delay={0.05}>
            <h1 className="mt-6 text-[clamp(2rem,5vw,2.9rem)] leading-[1.05] font-semibold tracking-[-0.04em] text-ink">
              {title}
            </h1>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-3 font-mono text-[9.5px] tracking-[0.18em] text-mutedink uppercase">
              Last updated {updated}
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <p className="mt-7 border-l-2 border-teal/40 pl-4 text-[13.5px] leading-relaxed text-ink/75">
              {intro}
            </p>
          </Reveal>

          <div className="mt-10 space-y-8">
            {sections.map((section, index) => (
              <Reveal key={section.heading} delay={0.04}>
                <section>
                  <h2 className="flex items-baseline gap-3 font-display text-[17px] font-semibold tracking-tight text-ink">
                    <span className="font-mono text-[9px] font-normal text-mutedink/60">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {section.heading}
                  </h2>
                  <div className="mt-2 space-y-2.5 pl-7 text-[13px] leading-relaxed text-mutedink">
                    {section.body}
                  </div>
                </section>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.06}>
            <div className="mt-12 rounded-2xl border border-ink/10 bg-paper p-5">
              <p className="text-[12px] leading-relaxed text-mutedink">
                Questions about this policy?{" "}
                <Link
                  href="/contact"
                  className="font-medium text-ink underline underline-offset-4 hover:text-royal"
                >
                  Contact the NNL team
                </Link>{" "}
                and choose the topic closest to your question.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
