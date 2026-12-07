"use client";

import { useReducedMotion } from "framer-motion";
import { Download, Smartphone } from "lucide-react";
import { cn } from "@/lib/utils";
import { CtaLink, ArrowGlyph } from "@/components/site/cta";
import { site } from "@/lib/site";

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="relative overflow-hidden pt-[88px] pb-12 sm:pt-[100px] sm:pb-16">
      <div aria-hidden="true" className="absolute inset-0 bg-grid-sand opacity-60" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -right-40 size-[400px] rounded-full bg-[radial-gradient(circle,rgba(15,169,140,0.15),transparent_65%)]"
      />
      <div className="container-page relative">
        <div className="grid items-center gap-6 lg:grid-cols-[1fr_0.6fr] lg:gap-8">
          <div>
            <h1 className="mt-0 text-[clamp(2rem,5vw,3.2rem)] leading-[1.05] font-semibold tracking-[-0.04em] text-ink">
              Your Nursing Journey.
            </h1>
            <p className="mt-3 max-w-sm text-[14px] leading-relaxed text-mutedink">
              Learn smarter, practice better, and prepare confidently for your nursing
              career with Nursing Agla Live.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <CtaLink href="/download" variant="primary" size="lg" className="w-full sm:w-auto">
                Download Android App
                <ArrowGlyph />
              </CtaLink>
            </div>
          </div>

          <div className="relative lg:pr-8">
            <Download className="size-8 -rotate-6 text-teal" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}
