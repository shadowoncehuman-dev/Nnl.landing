import type { Metadata } from "next";
import Link from "next/link";
import { Download, Smartphone } from "lucide-react";
import { cn } from "@/lib/utils";

import { ctaClasses, type CtaVariant, type CtaSize } from "@/components/site/cta";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Download the Android App",
  description: "Download the Nursing Agla Live Android app for courses, mock tests, study materials and progress tracking. Direct APK download with install guidance.",
  alternates: { canonical: "/download" },
};

export default function DownloadPage() {
  return (
    <section className="relative overflow-hidden bg-ink pt-[88px] pb-12 sm:pt-[100px] sm:pb-16">
      <div aria-hidden="true" className="absolute inset-0 bg-grid-sand opacity-60" />
      <div
        aria-hidden="true"
        className="absolute -top-20 -right-24 size-[360px] rounded-full bg-teal/15 blur-[100px]"
      />
      <div className="container-page relative">
        <div className="grid items-center gap-6 lg:grid-cols-[1fr_0.6fr] lg:gap-8">
          <div>
            <h1 className="mt-0 text-[clamp(2rem,5vw,3.2rem)] leading-[1.05] font-semibold tracking-[-0.04em] text-ink">
              Download Nursing Agla Live.
            </h1>
            <p className="mt-3 max-w-sm text-[14px] leading-relaxed text-mutedink">
              The Android app includes courses, mock tests, study materials and progress
              tracking. Android 8.0 and above is recommended.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="/api/download-apk"
                className={ctaClasses("primary", "lg", "w-full sm:w-auto")}
                download
                rel="noopener noreferrer"
              >
                <Download className="size-4" aria-hidden="true" /> Download Android App
              </a>
              <Link
                href="/contact"
                className={cn(
                  "mt-2 sm:mt-0 text-[12px] font-medium text-paper/60 transition-colors hover:text-teal",
                )}
              >
                Contact support
              </Link>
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
