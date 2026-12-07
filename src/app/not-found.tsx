import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="pt-[88px] pb-20 sm:pt-[100px] sm:pb-16">
      <div className="container-page relative">
        <div className="mx-auto max-w-xl text-center">
          <span className="mx-auto grid size-14 place-items-center rounded-2xl border border-ink/10 bg-paper text-ink">
            <ArrowLeft className="size-6" aria-hidden="true" />
          </span>
          <p className="mt-7 font-mono text-[10px] tracking-[0.24em] text-mutedink uppercase">
            404 — Page not found
          </p>
          <h1 className="mt-4 text-[clamp(2rem,5vw,3rem)] leading-[1.05] font-semibold tracking-[-0.04em] text-ink">
            This page isn&apos;t in the syllabus.
          </h1>
          <p className="mx-auto mt-4 max-w-md text-[13.5px] leading-relaxed text-mutedink">
            The link may be outdated or mistyped. Head back to the homepage.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row justify-center gap-2">
            <Link href="/" className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2.5 text-[13px] font-medium text-sand transition-colors hover:bg-royal">
              <ArrowLeft className="size-3.5" aria-hidden="true" /> Back home
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
