import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { courses } from "@/lib/site";
import { SectionHeading } from "@/components/site/section-heading";
import { CourseCard } from "@/components/site/course-card";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";

export function CoursesSection() {
  const [featured, ...rest] = courses;

  return (
    <section className="relative border-y border-ink/[0.07] bg-paper py-20 sm:py-24 lg:py-28">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            index="02"
            eyebrow="Courses"
            title={
              <>
                Learn from structured
                <br className="hidden sm:block" /> nursing courses.
              </>
            }
            description="Subject by subject, in a deliberate order — with notes, lectures and revision built into the flow."
          />
          <Reveal delay={0.1}>
            <Link
              href="/courses"
              className="group inline-flex items-center gap-2 border-b border-ink/20 pb-1 text-[13px] font-medium text-ink transition-colors hover:border-ink"
            >
              View all courses
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </Reveal>
        </div>

        <Reveal delay={0.05} className="mt-12">
          <CourseCard course={featured} featured />
        </Reveal>

        <RevealGroup className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {rest.slice(0, 3).map((course) => (
            <RevealItem key={course.slug}>
              <CourseCard course={course} />
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal delay={0.1}>
          <div className="mt-6 flex flex-col items-start justify-between gap-3 rounded-2xl border border-dashed border-ink/15 px-5 py-4 sm:flex-row sm:items-center">
            <p className="text-[12px] text-mutedink">
              <span className="font-medium text-ink">Also inside:</span> Anatomy &
              Physiology, Community Health, Nursing Management and more.
            </p>
            <Link
              href="/courses"
              className="inline-flex items-center gap-1 text-[12px] font-medium text-ink transition-colors hover:text-royal"
            >
              Browse the full catalogue
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
