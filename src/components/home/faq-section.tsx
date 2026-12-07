import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";

import { faqs } from "@/lib/site";
import { SectionHeading } from "@/components/site/section-heading";
import { Reveal } from "@/components/motion/reveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function FaqSection() {
  return (
    <section id="faq" className="border-t border-ink/[0.07] bg-paper py-20 sm:py-24 lg:py-28">
      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <SectionHeading
              index="06"
              eyebrow="Questions"
              title={
                <>
                  Answers before
                  <br className="hidden sm:block" /> you begin.
                </>
              }
              description="The practical details about courses, test series and the Android app."
            />

            <Reveal delay={0.14}>
              <div className="mt-8 rounded-2xl border border-ink/10 bg-sand/60 p-5">
                <span className="grid size-9 place-items-center rounded-xl bg-paper text-ink">
                  <MessageCircle className="size-4" aria-hidden="true" />
                </span>
                <p className="mt-4 font-display text-[16px] font-semibold text-ink">
                  Still have a question?
                </p>
                <p className="mt-1 text-[12px] leading-relaxed text-mutedink">
                  Send it through the contact form and choose the closest topic so it
                  reaches the right person.
                </p>
                <Link
                  href="/contact"
                  className="mt-4 inline-flex items-center gap-1.5 text-[12px] font-medium text-ink transition-colors hover:text-royal"
                >
                  Contact support
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.06}>
            <Accordion
              type="single"
              collapsible
              defaultValue="faq-0"
              className="border-t border-ink/10"
            >
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={faq.q}
                  value={`faq-${index}`}
                  className="border-b border-ink/10"
                >
                  <AccordionTrigger className="gap-6 py-5 text-left font-display text-[15px] font-medium tracking-tight text-ink hover:no-underline data-[state=open]:text-ink sm:text-[16.5px]">
                    <span className="flex items-baseline gap-3">
                      <span className="font-mono text-[9px] font-normal tracking-[0.14em] text-mutedink/60">
                        0{index + 1}
                      </span>
                      {faq.q}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="pb-5 text-[13px] leading-relaxed text-mutedink">
                    <p className="pl-7">{faq.a}</p>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
