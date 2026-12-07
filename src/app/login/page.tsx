import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, KeyRound, ShieldCheck, Smartphone } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { CtaLink, ArrowGlyph } from "@/components/site/cta";
import { WaitlistForm } from "@/components/forms/waitlist-form";

export const metadata: Metadata = {
  title: "Student Access",
  description:
    "Student access to Nursing Alga Next happens inside the Android app. See how to sign in, or join the launch list if you do not have the app yet.",
  alternates: { canonical: "/login" },
  robots: { index: false, follow: true },
};

export default function LoginPage() {
  return (
    <section className="relative overflow-hidden pt-[116px] pb-20 sm:pt-[132px] sm:pb-24">
      <div aria-hidden="true" className="absolute inset-0 bg-grid-sand opacity-60" />
      <div className="container-page relative">
        <div className="mx-auto max-w-2xl">
          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-paper/70 px-3 py-1.5">
              <KeyRound className="size-3.5 text-teal-deep" aria-hidden="true" />
              <span className="font-mono text-[9px] tracking-[0.18em] text-mutedink uppercase">
                Student access
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <h1 className="mt-6 text-[clamp(2.2rem,5.5vw,3.2rem)] leading-[1.03] font-semibold tracking-[-0.04em] text-ink">
              Sign in happens inside the app.
            </h1>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="mt-4 max-w-xl text-[14.5px] leading-relaxed text-mutedink">
              Nursing Alga Next accounts are created and used in the Android
              application, where your courses, test attempts and progress are stored.
              This website does not collect passwords.
            </p>
          </Reveal>

          <Reveal delay={0.18}>
            <div className="mt-8 rounded-[22px] border border-ink/10 bg-paper p-6 sm:p-8">
              <h2 className="font-display text-[18px] font-semibold text-ink">
                Already have the app?
              </h2>
              <p className="mt-1.5 text-[12.5px] leading-relaxed text-mutedink">
                Open Nursing Alga Next on your Android phone and sign in from the
                profile tab. Your progress is tied to the account you created there.
              </p>

              <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                <CtaLink href="/download" size="md">
                  <Smartphone className="size-4" aria-hidden="true" />
                  Get the Android app
                  <ArrowGlyph />
                </CtaLink>
                <CtaLink href="/contact" variant="outline" size="md">
                  Need access help?
                </CtaLink>
              </div>

              <div className="mt-6 border-t border-ink/10 pt-5">
                <h2 className="font-display text-[18px] font-semibold text-ink">
                  Waiting for the next build?
                </h2>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-mutedink">
                  Leave your email and we will send the verified download link as soon
                  as it is published.
                </p>
                <div className="mt-4">
                  <WaitlistForm source="login-page" />
                </div>
              </div>

              <p className="mt-6 flex items-start gap-1.5 border-t border-ink/10 pt-4 text-[10.5px] leading-relaxed text-mutedink">
                <ShieldCheck className="mt-0.5 size-3.5 shrink-0 text-teal" aria-hidden="true" />
                We never ask for your password by email, and this site has no password
                field. See the{" "}
                <Link href="/privacy" className="underline underline-offset-2 hover:text-ink">
                  privacy policy
                </Link>{" "}
                for details.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.24}>
            <p className="mt-6 text-center text-[11px] text-mutedink">
              New to NNL?{" "}
              <Link
                href="/courses"
                className="inline-flex items-center gap-0.5 font-medium text-ink underline underline-offset-4 hover:text-royal"
              >
                Browse the courses first
                <ArrowUpRight className="size-3" aria-hidden="true" />
              </Link>
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
