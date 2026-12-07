import type { Metadata } from "next";

import { Hero } from "@/components/home/hero";
import { Features } from "@/components/home/features";
import { Footer } from "@/components/site/footer";

export const metadata: Metadata = {
  title: "Nursing Agla Live — Download Android App",
  description:
    "Nursing Agla Live — Download the Android app for nursing courses, test series and study materials.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Hero />
      <Features />
      <Footer />
    </>
  );
}
