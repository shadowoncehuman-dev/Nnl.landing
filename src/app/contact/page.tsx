import type { Metadata } from "next";
import Link from "next/link";
import { Clock3, Mail, MessageSquare, Smartphone } from "lucide-react";

import { faqs } from "@/lib/site";
import { Reveal } from "@/components/motion/reveal";
import { ContactForm } from "@/components/forms/contact-form";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const metadata: Metadata = {
  title: "Contact Nursing Alga Next",
  description:
    "Contact the Nursing Alga Next team about courses, the test series, the Android app or student support. Send a message and we will reply by email.",
  alternates: { canonical: "/contact" },
};

const channels = [
  {
    icon: Mail,
    title: "Email support",
    description: "Use the form and choose the closest topic. Replies go to your email.",
  },
  {
    icon: Smartphone,
    title: "App help",
    description: "Include your phone model and Android version for install issues.",
  },
  {
    icon: Clock3,
    title: "Response time",
    description: "We aim to reply within two working days.",
  },
];

export default function ContactPage() {
  return (
    <>
      <section className="relative overflow-hidden pt-[116px] pb-16 sm:pt-[132px] sm:pb-20">
        <div aria-hidden="true" className="absolute inset-0 bg-grid-sand opacity-60" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 size-[420px] rounded-full bg-[radial-gradient(circle,rgba(15,169,140,0.15),transparent_65%)]"
        />
        <div className="container-page relative">
          <Reveal>
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[11px] text-mutedink">
              <Link href="/" className="hover:text-ink">Home</Link>
              <span aria-hidden="true">/</span>
              <span className="text-ink">Contact</span>
            </nav>
          </Reveal>

          <div className="mt-8 grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
            <div>
              <Reveal>
                <p className="font-mono text-[10px] tracking-[0.2em] text-mutedink uppercase">
                  06 — Contact
                </p>
              </Reveal>
              <Reveal delay={0.06}>
                <h1 className="mt-4 max-w-[13ch] text-[clamp(2.3rem,6vw,3.5rem)] leading-[1.02] font-semibold tracking-[-0.04em] text-ink">
                  Let&apos;s get you unstuck.
                </h1>
              </Reveal>
              <Reveal delay={0.12}>
                <p className="mt-5 max-w-md text-[14.5px] leading-relaxed text-mutedink">
                  Questions about a course, your test series access, or installing the
                  Android app? Send a message with enough detail and we will help in one
                  reply.
                </p>
              </Reveal>

              <Reveal delay={0.18}>
                <div className="mt-8 space-y-3">
                  {channels.map(({ icon: Icon, title, description }) => (
                    <div
                      key={title}
                      className="flex items-start gap-3 rounded-xl border border-ink/10 bg-paper/60 p-4"
                    >
                      <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-ink/[0.05] text-ink">
                        <Icon className="size-4" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-[12.5px] font-medium text-ink">{title}</p>
                        <p className="mt-0.5 text-[11.5px] leading-relaxed text-mutedink">
                          {description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </Reveal>

              <Reveal delay={0.24}>
                <div className="mt-6 rounded-xl border border-ink/10 bg-ink p-4 text-paper">
                  <div className="flex items-center gap-2">
                    <MessageSquare className="size-4 text-teal" aria-hidden="true" />
                    <p className="text-[12px] font-medium">Before you write</p>
                  </div>
                  <p className="mt-1.5 text-[11px] leading-relaxed text-paper/55">
                    Most answers about courses, test series and the app are already in
                    the FAQ. It may save you a wait.
                  </p>
                  <Link
                    href="#faq"
                    className="mt-2.5 inline-block text-[11px] font-medium text-teal hover:text-teal-soft"
                  >
                    Read the FAQ
                  </Link>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.08}>
              <div className="rounded-[22px] border border-ink/10 bg-paper p-6 shadow-[0_30px_70px_-40px_rgba(10,22,40,0.3)] sm:p-8">
                <h2 className="font-display text-[20px] font-semibold tracking-tight text-ink">
                  Send a message
                </h2>
                <p className="mt-1 text-[12px] text-mutedink">
                  All fields except the topic are required.
                </p>
                <div className="mt-6">
                  <ContactForm />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="faq" className="scroll-mt-24 border-t border-ink/[0.07] bg-paper py-16 sm:py-20">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
            <Reveal>
              <h2 className="max-w-[14ch] font-display text-[26px] leading-tight font-semibold tracking-tight text-ink sm:text-[30px]">
                Common questions.
              </h2>
              <p className="mt-3 max-w-xs text-[12.5px] leading-relaxed text-mutedink">
                Quick answers about the platform, access and the Android app.
              </p>
            </Reveal>
            <Reveal delay={0.06}>
              <Accordion type="single" collapsible className="border-t border-ink/10">
                {faqs.map((faq, index) => (
                  <AccordionItem
                    key={faq.q}
                    value={`contact-faq-${index}`}
                    className="border-b border-ink/10"
                  >
                    <AccordionTrigger className="gap-6 py-4 text-left font-display text-[14.5px] font-medium tracking-tight text-ink hover:no-underline sm:text-[15.5px]">
                      {faq.q}
                    </AccordionTrigger>
                    <AccordionContent className="pb-4 text-[12.5px] leading-relaxed text-mutedink">
                      {faq.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
