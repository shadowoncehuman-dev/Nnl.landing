import { ArrowUpRight, Smartphone } from "lucide-react";

import { CtaLink, ArrowGlyph } from "@/components/site/cta";
import { Magnetic } from "@/components/motion/magnetic";
import { Reveal } from "@/components/motion/reveal";

export function CtaSection() {
  return (
    <section className="relative bg-paper pb-20 sm:pb-24 lg:pb-28">
      <div className="container-page">
        <Reveal>
          <div className="relative overflow-hidden rounded-[28px] bg-royal px-6 py-12 text-paper sm:px-10 sm:py-14 lg:px-14 lg:py-16">
            <div aria-hidden="true" className="absolute inset-0 bg-grid-ink opacity-30" />
            <div
              aria-hidden="true"
              className="absolute -top-24 -right-16 size-[380px] rounded-full bg-teal/25 blur-[100px]"
            />
            <svg
              viewBox="0 0 400 120"
              aria-hidden="true"
              className="absolute right-0 bottom-6 hidden w-[380px] text-paper/20 lg:block"
              fill="none"
            >
              <path
                d="M0 80h70l14-40 18 78 20-108 18 90 14-40h60l12-26 16 52 18-70 14 34h156"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            </svg>

            <div className="relative max-w-2xl">
              <p className="font-mono text-[9.5px] tracking-[0.2em] text-paper/55 uppercase">
                Start here · NNL
              </p>
              <h2 className="mt-5 text-[2.1rem] leading-[1.02] font-semibold tracking-[-0.04em] sm:text-[2.8rem] lg:text-[3.2rem]">
                Your next achievement
                <br className="hidden sm:block" /> starts with one session.
              </h2>
              <p className="mt-5 max-w-md text-[14px] leading-relaxed text-paper/65">
                Browse the courses, try a mock question, then bring the full
                experience with you on Android.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Magnetic>
                  <CtaLink href="/courses" variant="light" size="lg" className="w-full sm:w-auto">
                    Explore Courses
                    <ArrowGlyph />
                  </CtaLink>
                </Magnetic>
                <CtaLink
                  href="/download"
                  size="lg"
                  className="w-full border border-paper/25 bg-transparent text-paper shadow-none hover:bg-paper/10 sm:w-auto"
                >
                  <Smartphone className="size-4" aria-hidden="true" />
                  Download App
                </CtaLink>
              </div>
              <p className="mt-5 flex items-center gap-1.5 text-[10.5px] text-paper/45">
                No account needed to browse.
                <ArrowUpRight className="size-3" aria-hidden="true" />
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
