import type { Metadata } from "next";

import { LegalPage } from "@/components/site/legal-page";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "The terms that apply when you use the Nursing Alga Next website, courses, test series and study materials.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      updated="December 2026"
      intro="These terms govern your use of the Nursing Alga Next website and learning platform. By using the site or the app, you agree to them. Please read them before you start."
      sections={[
        {
          heading: "About Nursing Alga Next",
          body: (
            <>
              <p>
                Nursing Alga Next (NNL) is an independent nursing education platform. We
                provide courses, practice tests and study materials. We are not an exam
                authority, and we do not guarantee selection, ranking or any specific
                examination outcome.
              </p>
            </>
          ),
        },
        {
          heading: "Using the platform",
          body: (
            <>
              <p>
                You may use NNL for your own personal study. You agree not to share
                account access, copy or redistribute course content, attempt to
                circumvent access controls, or use the platform in a way that disrupts
                other learners.
              </p>
            </>
          ),
        },
        {
          heading: "Content and accuracy",
          body: (
            <>
              <p>
                Educational content is prepared with care, but medical and exam
                information changes. NNL materials are for study support and are not a
                substitute for current clinical guidelines, official syllabi or
                professional judgement. Always verify against authoritative sources.
              </p>
            </>
          ),
        },
        {
          heading: "Exam names and affiliation",
          body: (
            <>
              <p>
                Exam names such as NORCET, PGIMER and SGPGI are used only to describe the
                style of preparation. NNL is not affiliated with, endorsed by, or acting
                on behalf of any examination authority or institution.
              </p>
            </>
          ),
        },
        {
          heading: "Accounts and access",
          body: (
            <>
              <p>
                Accounts are created inside the Android application. You are responsible
                for keeping your login details secure. If you believe your account has
                been compromised, contact support immediately.
              </p>
            </>
          ),
        },
        {
          heading: "Changes and availability",
          body: (
            <>
              <p>
                We may update, add or remove content and features as the platform
                develops. We aim to keep the service available but cannot guarantee
                uninterrupted access, particularly during maintenance or updates.
              </p>
            </>
          ),
        },
        {
          heading: "Contact",
          body: (
            <>
              <p>
                For questions about these terms, use the contact form on this website and
                select the topic that best matches your question.
              </p>
            </>
          ),
        },
      ]}
    />
  );
}
