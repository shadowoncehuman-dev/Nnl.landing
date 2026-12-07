import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

import { CtaLink, ArrowGlyph } from "@/components/site/cta";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden pt-[140px] pb-24">
      <div aria-hidden="true" className="absolute inset-0 bg-grid-sand opacity-60" />
      <div className="container-page relative">
        <div className="mx-auto max-w-xl text-center">
          <span className="mx-auto grid size-14 place-items-center rounded-2xl border border-ink/10 bg-paper text-ink">
            <Compass className="size-6" aria-hidden="true" />
          </span>
          <p className="mt-7 font-mono text-[10px] tracking-[0.24em] text-mutedink uppercase">
            404 — Page not found
          </p>
          <h1 className="mt-4 text-[clamp(2rem,5vw,3rem)] leading-[1.05] font-semibold tracking-[-0.04em] text-ink">
            This page isn&apos;t in the syllabus.
          </h1>
          <p className="mx-auto mt-4 max-w-md text-[13.5px] leading-relaxed text-mutedink">
            The link may be outdated or mistyped. Head back to the homepage, or jump
            straight into the courses and test series.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <CtaLink href="/" size="md">
              <ArrowLeft className="size-4" aria-hidden="true" />
              Back home
            </CtaLink>
            <CtaLink href="/courses" variant="outline" size="md">
              Browse courses
              <ArrowGlyph />
            </CtaLink>
          </div>
          <div className="mt-10 flex flex-wrap justify-center gap-x-5 gap-y-2 text-[11px] text-mutedink">
            {[
              { href: "/test-series", label: "Test Series" },
              { href: "/study-materials", label: "Study Materials" },
              { href: "/download", label: "Download App" },
              { href: "/contact", label: "Contact" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-ink"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
