import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  ExternalLink,
  Info,
  QrCode,
  ShieldCheck,
  Smartphone,
} from "lucide-react";

import { appConfig } from "@/lib/site";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { PhoneMockup } from "@/components/site/phone-mockup";
import { WaitlistForm } from "@/components/forms/waitlist-form";
import { CtaLink } from "@/components/site/cta";

export const metadata: Metadata = {
  title: "Download the Android App",
  description:
    "Download the Nursing Alga Next Android app for courses, mock tests, study materials and progress tracking. Direct APK download with install guidance.",
  alternates: { canonical: "/download" },
};

const installSteps = [
  {
    title: "Download the APK",
    description:
      "Use the download button on this page. The file saves to your phone's Downloads folder.",
  },
  {
    title: "Allow install from this source",
    description:
      "Android will ask for permission the first time. Open Settings and enable 'Install unknown apps' for your browser or file manager.",
  },
  {
    title: "Open and sign in",
    description:
      "Open the downloaded file, confirm the install, then launch NNL and sign in to sync your progress.",
  },
];

const requirements = [
  "Android 8.0 (Oreo) or newer",
  "Around 100 MB of free storage recommended",
  "An internet connection for lectures and tests",
];

export default function DownloadPage() {
  const hasApk = Boolean(appConfig.apkUrl);

  return (
    <>
      <section className="relative overflow-hidden bg-ink pt-[112px] pb-16 text-paper sm:pt-[128px] sm:pb-20">
        <div aria-hidden="true" className="absolute inset-0 bg-grid-ink opacity-40" />
        <div
          aria-hidden="true"
          className="absolute -top-20 -right-24 size-[480px] rounded-full bg-teal/15 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="absolute bottom-0 -left-24 size-[420px] rounded-full bg-royal/20 blur-[120px]"
        />

        <div className="container-page relative">
          <Reveal>
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[11px] text-paper/45">
              <Link href="/" className="hover:text-paper">Home</Link>
              <span aria-hidden="true">/</span>
              <span className="text-paper/80">Download</span>
            </nav>
          </Reveal>

          <div className="mt-8 grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <Reveal>
                <div className="inline-flex items-center gap-2 rounded-full border border-paper/15 px-3 py-1.5">
                  <Smartphone className="size-3.5 text-teal" aria-hidden="true" />
                  <span className="font-mono text-[9px] tracking-[0.18em] text-paper/60 uppercase">
                    Android application
                  </span>
                </div>
              </Reveal>

              <Reveal delay={0.06}>
                <h1 className="mt-6 max-w-[15ch] text-[clamp(2.3rem,6vw,3.6rem)] leading-[1.02] font-semibold tracking-[-0.04em]">
                  Download Nursing Alga Next.
                </h1>
              </Reveal>

              <Reveal delay={0.12}>
                <p className="mt-5 max-w-md text-[14.5px] leading-relaxed text-paper/60">
                  Courses, mock tests, study materials and your progress — all in the
                  NNL Android app. {appConfig.minAndroid}.
                </p>
              </Reveal>

              <Reveal delay={0.18}>
                <div className="mt-8 rounded-2xl border border-paper/12 bg-paper/[0.04] p-5 backdrop-blur-sm sm:p-6">
                  {hasApk ? (
                    <>
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                        <a
                          href={appConfig.apkUrl!}
                          download
                          rel="noopener noreferrer"
                          className="inline-flex h-[54px] items-center justify-center gap-2 rounded-full bg-teal px-6 text-[14px] font-medium text-white transition-colors hover:bg-teal-deep"
                        >
                          <Download className="size-4" aria-hidden="true" />
                          Download Android App
                        </a>
                        {appConfig.playStoreUrl && (
                          <a
                            href={appConfig.playStoreUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex h-[54px] items-center justify-center gap-2 rounded-full border border-paper/25 px-6 text-[13.5px] font-medium text-paper transition-colors hover:bg-paper/10"
                          >
                            <ExternalLink className="size-4" aria-hidden="true" />
                            Google Play
                          </a>
                        )}
                      </div>

                      <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-paper/10 pt-4 text-[11px] sm:grid-cols-3">
                        <div>
                          <dt className="text-paper/40">Platform</dt>
                          <dd className="mt-0.5 font-medium text-paper/85">Android APK</dd>
                        </div>
                        {appConfig.version && (
                          <div>
                            <dt className="text-paper/40">Version</dt>
                            <dd className="mt-0.5 font-medium text-paper/85">
                              {appConfig.version}
                            </dd>
                          </div>
                        )}
                        {appConfig.size && (
                          <div>
                            <dt className="text-paper/40">File size</dt>
                            <dd className="mt-0.5 font-medium text-paper/85">
                              {appConfig.size}
                            </dd>
                          </div>
                        )}
                      </dl>

                      <p className="mt-4 flex items-start gap-1.5 text-[10.5px] leading-relaxed text-paper/45">
                        <ShieldCheck className="mt-0.5 size-3.5 shrink-0 text-teal/70" aria-hidden="true" />
                        Downloaded directly from the official NNL distribution link.
                      </p>
                    </>
                  ) : (
                    <>
                      <div className="flex items-start gap-3">
                        <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-amber-400/15 text-amber-300">
                          <AlertTriangle className="size-4" aria-hidden="true" />
                        </span>
                        <div>
                          <p className="font-display text-[15.5px] font-semibold">
                            The current build is being finalised.
                          </p>
                          <p className="mt-1 text-[11.5px] leading-relaxed text-paper/55">
                            We only publish a download link once the APK has been
                            verified. Leave your email and we will send the link the
                            moment it is live — no fake buttons in the meantime.
                          </p>
                        </div>
                      </div>

                      <div className="mt-5">
                        <WaitlistForm source="download-page" tone="dark" />
                      </div>

                      <p className="mt-3 flex items-center gap-1.5 text-[10px] text-paper/40">
                        <Info className="size-3" aria-hidden="true" />
                        No Google Play listing is shown because none is published yet.
                      </p>
                    </>
                  )}
                </div>
              </Reveal>

              <Reveal delay={0.24}>
                <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[10.5px] text-paper/40">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="size-3.5 text-teal/70" aria-hidden="true" />
                    {appConfig.minAndroid}
                  </span>
                  <span>No ads inside the app</span>
                  <span>Progress syncs to your account</span>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.12}>
              <div className="relative flex justify-center lg:justify-end">
                <div
                  aria-hidden="true"
                  className="absolute top-1/2 left-1/2 size-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-paper/10"
                />
                <PhoneMockup className="rotate-[-2deg]" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
            <div>
              <Reveal>
                <h2 className="font-display text-[24px] font-semibold tracking-tight text-ink">
                  How to install the APK
                </h2>
              </Reveal>
              <RevealGroup className="mt-6 border-t border-ink/10">
                {installSteps.map((step, index) => (
                  <RevealItem key={step.title}>
                    <div className="flex gap-4 border-b border-ink/10 py-5">
                      <span className="grid size-8 shrink-0 place-items-center rounded-full border border-ink/12 bg-paper font-mono text-[10px] text-ink">
                        0{index + 1}
                      </span>
                      <div>
                        <h3 className="font-display text-[15.5px] font-semibold text-ink">
                          {step.title}
                        </h3>
                        <p className="mt-1 max-w-lg text-[12.5px] leading-relaxed text-mutedink">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </RevealItem>
                ))}
              </RevealGroup>
            </div>

            <div className="space-y-4">
              <Reveal delay={0.06}>
                <div className="rounded-2xl border border-ink/10 bg-paper p-5">
                  <h3 className="font-display text-[15px] font-semibold text-ink">
                    Requirements
                  </h3>
                  <ul className="mt-3 space-y-2">
                    {requirements.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-[12px] text-mutedink">
                        <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-teal" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              <Reveal delay={0.12}>
                <div className="rounded-2xl border border-ink/10 bg-paper p-5">
                  <div className="flex items-center gap-2">
                    <QrCode className="size-4 text-mutedink" aria-hidden="true" />
                    <h3 className="font-display text-[15px] font-semibold text-ink">
                      Scan to download
                    </h3>
                  </div>
                  {hasApk ? (
                    <div className="mt-4 flex items-center gap-4">
                      <span className="grid size-24 place-items-center rounded-xl border border-ink/10 bg-sand">
                        <QrCode className="size-12 text-ink/70" aria-hidden="true" />
                      </span>
                      <p className="text-[11.5px] leading-relaxed text-mutedink">
                        Point your camera at the QR code to open the verified download
                        link on your phone.
                      </p>
                    </div>
                  ) : (
                    <p className="mt-2 text-[11.5px] leading-relaxed text-mutedink">
                      A QR code is generated only when a verified download URL is
                      configured, so it always resolves to a real file.
                    </p>
                  )}
                </div>
              </Reveal>

              <Reveal delay={0.18}>
                <div className="rounded-2xl bg-ink p-5 text-paper">
                  <h3 className="font-display text-[15px] font-semibold">
                    Having trouble installing?
                  </h3>
                  <p className="mt-1.5 text-[11.5px] leading-relaxed text-paper/55">
                    Send us a message with your phone model and Android version, and
                    describe what happens when you open the file.
                  </p>
                  <CtaLink href="/contact" variant="light" size="sm" className="mt-4">
                    Contact support
                  </CtaLink>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
