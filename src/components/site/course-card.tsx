import Link from "next/link";
import { ArrowUpRight, Clock3, Layers3, LockKeyhole, PlayCircle } from "lucide-react";

import { cn } from "@/lib/utils";
import type { Course } from "@/lib/site";
import { CourseArt } from "@/components/site/course-art";

export function CourseCard({
  course,
  featured = false,
}: {
  course: Course;
  featured?: boolean;
}) {
  const href = `/courses#${course.slug}`;

  if (featured) {
    return (
      <article className="group grid overflow-hidden rounded-[22px] border border-ink/10 bg-paper shadow-[0_1px_0_rgba(255,255,255,0.8)_inset] transition-[box-shadow,border-color] duration-300 hover:border-ink/20 hover:shadow-lift sm:grid-cols-[1.08fr_0.92fr]">
        <div className="flex flex-col p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-ink px-2.5 py-1 font-mono text-[9px] tracking-[0.14em] text-sand uppercase">
              Featured
            </span>
            <span className="rounded-full border border-ink/10 px-2.5 py-1 font-mono text-[9px] tracking-[0.14em] text-mutedink uppercase">
              {course.category}
            </span>
            <span className="font-mono text-[9px] tracking-[0.14em] text-mutedink/70 uppercase">
              {course.level}
            </span>
          </div>

          <h3 className="mt-5 font-display text-[26px] leading-tight font-semibold tracking-tight text-ink sm:text-[30px]">
            <Link href={href} className="transition-colors group-hover:text-royal">
              {course.title}
            </Link>
          </h3>
          <p className="mt-3 max-w-md text-[13.5px] leading-relaxed text-mutedink">
            {course.description}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] text-mutedink">
            <span className="inline-flex items-center gap-1.5">
              <Layers3 className="size-3.5" aria-hidden="true" />
              {course.lessons} lessons
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock3 className="size-3.5" aria-hidden="true" />
              {course.hours} hours
            </span>
            <span className="inline-flex items-center gap-1.5">
              <LockKeyhole className="size-3.5" aria-hidden="true" />
              {course.access}
            </span>
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-ink/[0.07] pt-4">
            <p className="text-[10.5px] text-mutedink">
              Curated by the <span className="font-medium text-ink">NNL academic team</span>
            </p>
            <Link
              href={href}
              className="inline-flex items-center gap-1.5 text-[12px] font-medium text-ink transition-colors hover:text-royal"
            >
              Explore course
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <CourseArt
          motif={course.motif}
          label={`${course.category} · NNL`}
          className="order-first min-h-[210px] sm:order-last sm:min-h-full"
        />
      </article>
    );
  }

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[20px] border border-ink/10 bg-paper transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-ink/20 hover:shadow-lift">
      <div className="relative">
        <CourseArt motif={course.motif} className="h-40" compact />
        <span className="absolute top-3 left-3 rounded-full bg-paper/90 px-2.5 py-1 font-mono text-[8.5px] tracking-[0.14em] text-ink uppercase backdrop-blur">
          {course.category}
        </span>
        <span className="absolute right-3 bottom-3 grid size-9 place-items-center rounded-full bg-paper/15 text-paper backdrop-blur transition-colors group-hover:bg-teal group-hover:text-white">
          <PlayCircle className="size-4" aria-hidden="true" />
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[8.5px] tracking-[0.16em] text-mutedink/70 uppercase">
            {course.level}
          </span>
          <span className="text-[10px] text-mutedink">{course.hours}h</span>
        </div>
        <h3 className="mt-2 font-display text-[17.5px] leading-snug font-semibold tracking-tight text-ink">
          <Link href={href} className="transition-colors group-hover:text-royal">
            {course.title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-[12.5px] leading-relaxed text-mutedink">
          {course.description}
        </p>
        <div className="mt-4 flex items-center justify-between border-t border-ink/[0.07] pt-3.5">
          <span className={cn("text-[10px]", "text-mutedink")}>{course.lessons} lessons</span>
          <Link
            href={href}
            className="inline-flex items-center gap-1 text-[11.5px] font-medium text-ink transition-colors hover:text-royal"
          >
            Explore
            <ArrowUpRight className="size-3" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
