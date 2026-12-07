import Link from "next/link";
import { ArrowUpRight, Check, ShieldCheck } from "lucide-react";

import { appConfig } from "@/lib/site";
import { Reveal } from "@/components/motion/reveal";
import { AppDownloadButton } from "@/components/site/app-download-button";
import { PhoneParallax } from "@/components/site/phone-parallax";

const appFeatures = [
  "Structured courses with notes",
  "Mock tests with rationales",
  "Daily plan and progress",
  "Study materials on the go",
];

export function AppSection() {
  return (
    <section className="relative py-20 sm:py-24 lg:py-28">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-[28px] bg-ink px-5 py-12 text-paper sm:px-10 sm:py-14 lg:px-14 lg:py-16">
          <div aria-hidden="true" className="absolute inset-0 bg-grid-ink opacity-35" />
          <div
            aria-hidden="true"
            className="absolute -top-24 -right-24 size-[420px] rounded-full bg-teal/15 blur-[110px]"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-32 -left-20 size-[380px] rounded-full bg-royal/20 blur-[110px]"
          />

          <div className="relative grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
            <div>
              <Reveal>
                <div className="inline-flex items-center gap-2 rounded-full border border-paper/15 px-3 py-1.5">
                  <span className="size-1.5 rounded-full bg-teal" />
                  <span className="font-mono text-[9px] tracking-[0.18em] text-paper/60 uppercase">
                    Android application
                  </span>
                </div>
              </Reveal>

              <Reveal delay={0.06}>
                <h2 className="mt-6 max-w-[15ch] text-[2.1rem] leading-[1.02] font-semibold sm:text-[2.7rem] lg:text-[3rem]">
                  Your Nursing Classroom.
                  <span className="block text-teal-soft/80">In Your Pocket.</span>
                </h2>
              </Reveal>

              <Reveal delay={0.12}>
                <p className="mt-5 max-w-md text-[14px] leading-relaxed text-paper/55">
                  Take your learning experience wherever you go. Access courses,
                  practice tests, study materials and your learning progress through
                  the Nursing Alga Next app.
                </p>
              </Reveal>

              <Reveal delay={0.18}>
                <ul className="mt-7 grid gap-2.5 sm:grid-cols-2">
                  {appFeatures.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-2 text-[12px] text-paper/70"
                    >
                      <span className="grid size-4 place-items-center rounded-full bg-teal/15">
                        <Check className="size-2.5 text-teal" aria-hidden="true" />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </Reveal>

              <Reveal delay={0.24}>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <AppDownloadButton showMeta />
                  <Link
                    href="/download"
                    className="inline-flex items-center gap-1.5 px-1 text-[12px] font-medium text-paper/60 transition-colors hover:text-paper"
                  >
                    App details &amp; install help
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </Reveal>

              <Reveal delay={0.3}>
                <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-paper/10 pt-4 text-[10px] text-paper/40">
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="size-3.5 text-teal/70" aria-hidden="true" />
                    Verified download only
                  </span>
                  <span>{appConfig.minAndroid}</span>
                  {appConfig.version && <span>Version {appConfig.version}</span>}
                  {appConfig.size && <span>{appConfig.size}</span>}
                </div>
              </Reveal>
            </div>

            <PhoneParallax />
          </div>
        </div>
      </div>
    </section>
  );
}
