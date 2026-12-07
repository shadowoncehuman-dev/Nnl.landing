import type { Metadata } from "next";
import Link from "next/link";
import { Smartphone } from "lucide-react";

export const metadata: Metadata = {
  title: "Student Access",
  description:
    "Student access to Nursing Alga Next happens inside the Android app.",
  alternates: { canonical: "/login" },
};

export default function LoginPage() {
  return (
    <section className="pt-[88px] pb-20 sm:pt-[100px] sm:pb-16">
      <div className="container-page relative">
        <div className="mx-auto max-w-2xl">
          <div className="text-center">
            <Smartphone className="size-8 mx-auto mb-4 text-teal" aria-hidden="true" />
            <h1 className="mt-4 text-[clamp(2rem,5vw,3.2rem)] leading-[1.03] font-semibold tracking-[-0.04em] text-ink">
              Sign in happens inside the app.
            </h1>
            <p className="mt-3 text-[14px] leading-relaxed text-mutedink">
              Nursing Alga Next accounts are created and used in the Android application,
              where your courses, test attempts and progress are stored. This website
              does not collect passwords.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-2 sm:items-center">
              <a
                href="/download"
                className="inline-flex items-center gap-2 rounded-full bg-teal px-5 py-2.5 text-[13px] font-medium text-white transition-colors hover:bg-teal-deep"
              >
                <Smartphone className="size-4" aria-hidden="true" /> Get the Android app
              </a>
              <a
                href="/contact"
                className="inline-flex items-center gap-2 rounded-border border-border-paper/25 bg-transparent text-[13px] font-medium text-paper transition-colors hover:bg-paper/10"
              >
                Need help signing in?
              </a>
            </div>
            <p className="mt-4 text-[11px] text-paper/50">
              New to NNL? <a href="/courses" className="underline underline-offset-4 hover:text-teal">
                Browse courses
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
