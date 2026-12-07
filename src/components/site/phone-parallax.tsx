"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { BookOpen, CheckCircle2 } from "lucide-react";

import { PhoneMockup } from "@/components/site/phone-mockup";

export function PhoneParallax() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [34, reduce ? 0 : -34]);

  return (
    <div ref={ref} className="relative flex justify-center lg:justify-end">
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 size-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-paper/10"
      />
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 size-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-paper/[0.06]"
      />

      <motion.div style={{ y }} className="relative">
        <PhoneMockup className="rotate-[-3deg]" />
      </motion.div>

      <div className="absolute top-12 -left-2 hidden rounded-xl border border-paper/15 bg-ink-soft/90 px-3 py-2 text-paper shadow-lg backdrop-blur sm:block lg:-left-6">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="size-3.5 text-teal" aria-hidden="true" />
          <p className="text-[10px] font-medium">Android 8.0+</p>
        </div>
      </div>

      <div className="absolute -right-1 bottom-24 hidden rounded-xl border border-paper/15 bg-ink-soft/90 px-3 py-2 text-paper shadow-lg backdrop-blur sm:block lg:-right-4">
        <div className="flex items-center gap-2">
          <BookOpen className="size-3.5 text-teal" aria-hidden="true" />
          <p className="text-[10px] font-medium">Courses · Tests · Notes</p>
        </div>
      </div>
    </div>
  );
}
