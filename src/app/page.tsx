import type { Metadata } from "next";

import { Hero } from "@/components/home/hero";
import { Features } from "@/components/home/features";
import { CoursesSection } from "@/components/home/courses-section";
import { TestSeriesSection } from "@/components/home/test-series-section";
import { AppSection } from "@/components/home/app-section";
import { WhySection } from "@/components/home/why-section";
import { TestimonialsSection } from "@/components/home/testimonials-section";
import { FaqSection } from "@/components/home/faq-section";
import { CtaSection } from "@/components/home/cta-section";

export const metadata: Metadata = {
  title: "Nursing Alga Next — Nursing Courses, Test Series & Exam Prep",
  description:
    "Learn smarter with structured nursing courses, NORCET and Nursing Officer mock test series, study materials and performance analytics from Nursing Alga Next.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Hero />
      <Features />
      <CoursesSection />
      <TestSeriesSection />
      <AppSection />
      <WhySection />
      <TestimonialsSection />
      <FaqSection />
      <CtaSection />
    </>
  );
}
