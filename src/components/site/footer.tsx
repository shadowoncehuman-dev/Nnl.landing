import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { site, footerLinks } from "@/lib/site";
import { Logo } from "@/components/site/logo";
import { CtaLink } from "@/components/site/cta";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-ink text-paper">
      <div aria-hidden="true" className="absolute inset-0 bg-grid-ink opacity-40" />
      <div
        aria-hidden="true"
        className="absolute -top-40 right-0 size-[520px] rounded-full bg-teal/10 blur-[120px]"
      />

      <div className="container-page relative">
        <div className="grid gap-12 border-b border-paper/10 py-14 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:gap-10 lg:py-16">
          <div className="max-w-sm">
            <Logo tone="light" />
            <p className="mt-6 text-[13.5px] leading-relaxed text-paper/55">
              A structured nursing learning platform for courses, mock tests,
              study materials and exam-focused preparation.
            </p>
            <p className="mt-6 font-display text-xl font-medium tracking-tight text-paper/90">
              Learn. Practice. <span className="text-teal">Progress.</span>
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <span className="rounded-full border border-paper/15 px-3 py-1 font-mono text-[9.5px] tracking-[0.16em] text-paper/55 uppercase">
                Android app
              </span>
              <span className="rounded-full border border-paper/15 px-3 py-1 font-mono text-[9.5px] tracking-[0.16em] text-paper/55 uppercase">
                NORCET focused
              </span>
            </div>
          </div>

          <FooterColumn title="Platform" links={footerLinks.platform} />
          <FooterColumn title="Company" links={footerLinks.company} />
          <div>
            <h3 className="font-mono text-[10px] tracking-[0.22em] text-paper/40 uppercase">
              Support
            </h3>
            <ul className="mt-4 space-y-3 text-[13.5px]">
              {footerLinks.legal.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-paper/60 transition-colors hover:text-paper"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1 text-paper/60 transition-colors hover:text-paper"
                >
                  Contact support
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-5 py-7 text-[11.5px] text-paper/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span className="font-mono text-[9.5px] tracking-[0.16em] uppercase">
              {site.shortName} · Nursing education
            </span>
            <Link
              href="/sitemap.xml"
              className="transition-colors hover:text-paper/80"
            >
              Sitemap
            </Link>
            <a
              href="#top"
              className="inline-flex items-center gap-1 transition-colors hover:text-paper/80"
            >
              Back to top
              <ArrowUpRight className="size-3" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      <div className="pb-24 lg:pb-0" aria-hidden="true" />
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: readonly { href: string; label: string }[];
}) {
  return (
    <div>
      <h3 className="font-mono text-[10px] tracking-[0.22em] text-paper/40 uppercase">
        {title}
      </h3>
      <ul className="mt-4 space-y-3 text-[13.5px]">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="text-paper/60 transition-colors hover:text-paper"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
