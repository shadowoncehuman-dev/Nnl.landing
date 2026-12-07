import type { Metadata } from "next";

import { Hero } from "@/components/home/hero";
import { Footer } from "@/components/site/footer";

export const metadata: Metadata = {
  title: "Nursing Alga Next — Download Android App",
  description: "Download the Nursing Alga Next Android app for nursing courses, test series and study materials.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Hero />
      <Footer />
    </>
  );
}
