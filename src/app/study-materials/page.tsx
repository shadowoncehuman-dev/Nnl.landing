import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, BookMarked, Download, FileText, Search } from "lucide-react";

import { studyMaterialGroups } from "@/lib/site";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { CtaLink, ArrowGlyph } from "@/components/site/cta";

export const metadata: Metadata = {
  title: "Nursing Study Materials",
  description:
    "Organised nursing study materials — subject notes, quick revision tables, mnemonics and practice resources for NORCET and nursing officer preparation.",
  alternates: { canonical: "/study-materials" },
};

const sampleFiles = [
  { name: "Fluid & electrolyte balance", group: "Subject notes", pages: "6 pages" },
  { name: "Drug comparison tables", group: "Quick revision", pages: "4 pages" },
  { name: "Normal lab values", group: "Quick revision", pages: "2 pages" },
  { name: "Wound care procedure steps", group: "Subject notes", pages: "5 pages" },
  { name: "Community health programmes", group: "Subject notes", pages: "8 pages" },
  { name: "Mnemonics for pharmacology", group: "Quick revision", pages: "3 pages" },
];

export default function StudyMaterialsPage() {
  return (
    <>
      <section className="relative overflow-hidden pt-[116px] pb-14 sm:pt-[132px] sm:pb-16">
        <div aria-hidden="true" className="absolute inset-0 bg-grid-sand opacity-60" />
        <div className="container-page relative">
          <Reveal>
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[11px] text-mutedink">
              <Link href="/" className="hover:text-ink">Home</Link>
              <span aria-hidden="true">/</span>
              <span className="text-ink">Study Materials</span>
            </nav>
          </Reveal>

          <div className="mt-8 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <div>
              <Reveal>
                <p className="font-mono text-[10px] tracking-[0.2em] text-mutedink uppercase">
                  04 — Resources
                </p>
              </Reveal>
              <Reveal delay={0.06}>
                <h1 className="mt-4 max-w-[18ch] text-[clamp(2.4rem,6vw,3.8rem)] leading-[1.02] font-semibold tracking-[-0.04em] text-ink">
                  Revision material that respects your time.
                </h1>
              </Reveal>
              <Reveal delay={0.12}>
                <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-mutedink">
                  Condensed notes, comparison tables and mnemonics for the facts that
                  are easiest to forget under exam pressure — all organised by subject.
                </p>
              </Reveal>
              <Reveal delay={0.18}>
                <div className="mt-7">
                  <CtaLink href="/download" size="md">
                    Open in the app
                    <ArrowGlyph />
                  </CtaLink>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.1}>
              <div className="flex items-center gap-2.5 rounded-full border border-ink/12 bg-paper px-4 py-3">
                <Search className="size-4 text-mutedink" aria-hidden="true" />
                <span className="text-[12.5px] text-mutedink/70">
                  Search notes, tables and topics…
                </span>
                <span className="ml-auto rounded-md border border-ink/10 px-1.5 py-0.5 font-mono text-[9px] text-mutedink/60">
                  In app
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="pb-20 sm:pb-24">
        <div className="container-page">
          <div className="grid gap-4 lg:grid-cols-3">
            {studyMaterialGroups.map((group, index) => (
              <RevealItem key={group.title}>
                <article className="group flex h-full flex-col rounded-[20px] border border-ink/10 bg-paper p-6 transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-ink/20 hover:shadow-lift">
                  <div className="flex items-center justify-between">
                    <span className="grid size-10 place-items-center rounded-xl bg-ink/[0.05] text-ink">
                      <BookMarked className="size-[18px]" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[9px] tracking-[0.16em] text-mutedink/60">
                      0{index + 1}
                    </span>
                  </div>
                  <h2 className="mt-5 font-display text-[19px] font-semibold tracking-tight text-ink">
                    {group.title}
                  </h2>
                  <p className="mt-2 text-[12.5px] leading-relaxed text-mutedink">
                    {group.description}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-ink/10 px-2.5 py-1 text-[10px] text-mutedink"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              </RevealItem>
            ))}
          </div>

          <div className="mt-14">
            <Reveal>
              <div className="flex items-end justify-between gap-4 border-b border-ink/10 pb-3">
                <h2 className="font-display text-[18px] font-semibold tracking-tight text-ink">
                  Sample resource list
                </h2>
                <span className="font-mono text-[9px] tracking-[0.16em] text-mutedink uppercase">
                  Illustrative
                </span>
              </div>
            </Reveal>

            <RevealGroup className="divide-y divide-ink/[0.07]">
              {sampleFiles.map((file) => (
                <RevealItem key={file.name}>
                  <div className="group flex items-center gap-3 py-3.5">
                    <span className="grid size-8 shrink-0 place-items-center rounded-lg border border-ink/10 bg-paper text-mutedink">
                      <FileText className="size-3.5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[12.5px] font-medium text-ink">
                        {file.name}
                      </p>
                      <p className="text-[10px] text-mutedink">{file.group}</p>
                    </div>
                    <span className="hidden text-[10px] text-mutedink sm:block">
                      {file.pages}
                    </span>
                    <Link
                      href="/download"
                      className="inline-flex items-center gap-1 rounded-full border border-ink/12 px-2.5 py-1 text-[10.5px] font-medium text-ink transition-colors group-hover:border-teal/40 group-hover:bg-teal-soft/50"
                    >
                      <Download className="size-3" aria-hidden="true" />
                      Get
                    </Link>
                  </div>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>

          <Reveal delay={0.1}>
            <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-dashed border-ink/15 px-6 py-5 sm:flex-row sm:items-center">
              <div>
                <p className="font-display text-[16px] font-semibold text-ink">
                  Materials are included with the app.
                </p>
                <p className="mt-1 text-[12px] text-mutedink">
                  No separate purchases — open a subject and start revising.
                </p>
              </div>
              <Link
                href="/download"
                className="inline-flex items-center gap-1.5 text-[12px] font-medium text-ink transition-colors hover:text-royal"
              >
                Download the app
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
