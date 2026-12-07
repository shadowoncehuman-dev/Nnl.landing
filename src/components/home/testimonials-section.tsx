import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { SectionHeading } from "@/components/site/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { TestimonialSlider } from "@/components/site/testimonial-slider";

export function TestimonialsSection() {
  return (
    <section className="border-y border-ink/[0.07] bg-sand-deep py-20 sm:py-24 lg:py-28">
      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-16">
          <div>
            <SectionHeading
              index="05"
              eyebrow="Student experience"
              title={
                <>
                  Built around
                  <br className="hidden sm:block" /> real study days.
                </>
              }
              description="The stories below are sample content shown for design purposes. Verified student testimonials will replace them before launch."
            />
            <Reveal delay={0.14}>
              <div className="mt-7 rounded-xl border border-amber-500/20 bg-amber-50/60 p-4">
                <p className="text-[11px] leading-relaxed text-amber-800">
                  <span className="font-semibold">Note for launch:</span> no student
                  names, photos or results are fabricated here. Add only verified
                  testimonials in this component.
                </p>
              </div>
              <Link
                href="/about"
                className="mt-6 inline-flex items-center gap-1.5 text-[12px] font-medium text-ink transition-colors hover:text-royal"
              >
                Read about our approach
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>

          <Reveal delay={0.08}>
            <TestimonialSlider />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
