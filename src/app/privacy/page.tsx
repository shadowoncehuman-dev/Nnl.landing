import type { Metadata } from "next";

import { LegalPage } from "@/components/site/legal-page";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Nursing Alga Next collects, uses and protects the limited personal information you share through this website.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="December 2026"
      intro="This policy explains what information Nursing Alga Next collects through this website, why we collect it, and the choices you have. It covers the website only; the Android app has its own in-app disclosures."
      sections={[
        {
          heading: "Information we collect",
          body: (
            <>
              <p>
                When you submit the contact form we collect your name, email address,
                selected topic and message. When you join the app launch list we collect
                your email address and, optionally, the exam you are preparing for.
              </p>
              <p>
                We do not ask for passwords, payment details or clinical information on
                this website.
              </p>
            </>
          ),
        },
        {
          heading: "How we use it",
          body: (
            <>
              <p>
                Contact details are used to reply to your enquiry. Launch-list emails
                are used to send the verified app download link and occasional launch
                updates. We do not sell personal information.
              </p>
            </>
          ),
        },
        {
          heading: "Legal basis and storage",
          body: (
            <>
              <p>
                We process this information because you asked us to respond to you or
                because you consented to receive launch updates. Messages are stored in
                a managed PostgreSQL database with access limited to the NNL team.
              </p>
            </>
          ),
        },
        {
          heading: "Retention",
          body: (
            <>
              <p>
                Contact messages are retained for as long as needed to resolve the
                enquiry and keep a record of support history. Launch-list emails are
                retained until you ask to be removed.
              </p>
            </>
          ),
        },
        {
          heading: "Cookies and analytics",
          body: (
            <>
              <p>
                This website does not set advertising cookies. Any future analytics will
                be disclosed here before it is enabled.
              </p>
            </>
          ),
        },
        {
          heading: "Your choices",
          body: (
            <>
              <p>
                You can ask us to access, correct or delete the information you have
                shared by using the contact form and selecting the support topic. We may
                need to verify the request before acting on it.
              </p>
            </>
          ),
        },
        {
          heading: "Changes to this policy",
          body: (
            <>
              <p>
                If this policy changes materially, the updated date at the top of this
                page will change and the revised policy will be published here.
              </p>
            </>
          ),
        },
      ]}
    />
  );
}
