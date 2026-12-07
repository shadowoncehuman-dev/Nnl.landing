import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check, Clock3, Layers3, LockKeyhole, PlayCircle } from "lucide-react";

import { courses, courseCategories } from "@/lib/site";
import { CourseArt } from "@/components/site/course-art";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { CtaLink, ArrowGlyph } from "@/components/site/cta";

export const metadata: Metadata = {
  title: "Nursing Courses",
  description:
    "Structured nursing courses covering fundamentals, medical-surgical nursing, community health, anatomy, pharmacology and nursing management — organised for study and revision.",
  alternates: { canonical: "/courses" },
};

const included = [
  "Lectures with organised notes",
  "A recommended study sequence",
  "Revision tables and summaries",
  "Practice questions per subject",
];

export default function CoursesPage() {
  return (
    <>
      <section className="relative overflow-hidden pt-[116px] pb-14 sm:pt-[132px] sm:pb-16">
        <div aria-hidden="true" className="absolute inset-0 bg-grid-sand opacity-60" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 size-[440px] rounded-full bg-[radial-gradient(circle,rgba(15,169,140,0.16),transparent_65%)]"
        />
        <div className="container-page relative">
          <Reveal>
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[11px] text-mutedink">
              <Link href="/" className="hover:text-ink">Home</Link>
              <span aria-hidden="true">/</span>
              <span className="text-ink">Courses</span>
            </nav>
          </Reveal>

          <div className="mt-8 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <div>
              <Reveal>
                <p className="font-mono text-[10px] tracking-[0.2em] text-mutedink uppercase">
                  02 — Course catalogue
                </p>
              </Reveal>
              <Reveal delay={0.06}>
                <h1 className="mt-4 max-w-[17ch] text-[clamp(2.4rem,6vw,3.8rem)] leading-[1.02] font-semibold tracking-[-0.04em] text-ink">
                  Learn from structured nursing courses.
                </h1>
              </Reveal>
              <Reveal delay={0.12}>
                <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-mutedink">
                  Each course is sequenced, not scattered: lectures first, then notes,
                  then questions. Start at the beginning and always know the next step.
                </p>
              </Reveal>
              <Reveal delay={0.18}>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <CtaLink href="/download" size="md">
                    Get the app
                    <ArrowGlyph />
                  </CtaLink>
                  <CtaLink href="/contact" variant="outline" size="md">
                    Ask about access
                  </CtaLink>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.1}>
              <div className="rounded-2xl border border-ink/10 bg-paper p-5">
                <p className="font-mono text-[9px] tracking-[0.18em] text-mutedink uppercase">
                  Every course includes
                </p>
                <ul className="mt-3.5 grid gap-2.5">
                  {included.map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-[12.5px] text-ink/80">
                      <span className="grid size-4 place-items-center rounded-full bg-teal-soft">
                        <Check className="size-2.5 text-teal-deep" aria-hidden="true" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="pb-20 sm:pb-24">
        <div className="container-page">
          <Reveal>
            <div className="flex flex-wrap items-center gap-2 border-y border-ink/10 py-3.5">
              <span className="mr-2 font-mono text-[9px] tracking-[0.18em] text-mutedink uppercase">
                Filter
              </span>
              {courseCategories.map((category, index) => (
                <span
                  key={category}
                  className={
                    index === 0
                      ? "rounded-full bg-ink px-3 py-1.5 text-[11px] font-medium text-sand"
                      : "rounded-full border border-ink/12 px-3 py-1.5 text-[11px] text-mutedink"
                  }
                >
                  {category}
                </span>
              ))}
              <span className="ml-auto text-[10.5px] text-mutedink">
                {courses.length} courses
              </span>
            </div>
          </Reveal>

          <RevealGroup className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {courses.map((course) => (
              <RevealItem key={course.slug} id={course.slug}>
                <article className="group flex h-full scroll-mt-28 flex-col overflow-hidden rounded-[20px] border border-ink/10 bg-paper transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-ink/20 hover:shadow-lift">
                  <div className="relative">
                    <CourseArt motif={course.motif} className="h-44" compact />
                    <span className="absolute top-3 left-3 rounded-full bg-paper/90 px-2.5 py-1 font-mono text-[8.5px] tracking-[0.14em] text-ink uppercase backdrop-blur">
                      {course.category}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[8.5px] tracking-[0.16em] text-mutedink/70 uppercase">
                        {course.level}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[10px] text-mutedink">
                        <Clock3 className="size-3" aria-hidden="true" />
                        {course.hours}h
                      </span>
                    </div>
                    <h2 className="mt-2 font-display text-[19px] leading-snug font-semibold tracking-tight text-ink">
                      {course.title}
                    </h2>
                    <p className="mt-2 text-[12.5px] leading-relaxed text-mutedink">
                      {course.description}
                    </p>

                    <dl className="mt-4 grid grid-cols-2 gap-2 border-t border-ink/[0.07] pt-3.5 text-[10.5px]">
                      <div>
                        <dt className="text-mutedink/70">Lessons</dt>
                        <dd className="mt-0.5 inline-flex items-center gap-1 font-medium text-ink">
                          <Layers3 className="size-3" aria-hidden="true" />
                          {course.lessons}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-mutedink/70">Access</dt>
                        <dd className="mt-0.5 inline-flex items-center gap-1 font-medium text-ink">
                          <LockKeyhole className="size-3" aria-hidden="true" />
                          {course.access}
                        </dd>
                      </div>
                    </dl>

                    <div className="mt-4 flex items-center justify-between border-t border-ink/[0.07] pt-3.5">
                      <span className="text-[10px] text-mutedink">
                        By the NNL academic team
                      </span>
                      <Link
                        href={`/download`}
                        className="inline-flex items-center gap-1 text-[11.5px] font-medium text-ink transition-colors hover:text-royal"
                      >
                        <PlayCircle className="size-3.5" aria-hidden="true" />
                        Explore
                      </Link>
                    </div>
                  </div>
                </article>
              </RevealItem>
            ))}
          </RevealGroup>

          <Reveal delay={0.1}>
            <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl bg-ink px-6 py-6 text-paper sm:flex-row sm:items-center">
              <div>
                <p className="font-display text-[18px] font-semibold">
                  More subjects are being added.
                </p>
                <p className="mt-1 text-[12px] text-paper/55">
                  Tell us which subject you need next and we will prioritise it.
                </p>
              </div>
              <CtaLink href="/contact" variant="light" size="md">
                Request a subject
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </CtaLink>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
