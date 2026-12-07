import type { Metadata } from "next";

import { LegalPage } from "@/components/site/legal-page";

export const metadata: Metadata = {
  title: "Refund Policy",
  description:
    "How refunds are handled for paid Nursing Alga Next courses or test series, and how to request one.",
  alternates: { canonical: "/refund" },
};

export default function RefundPage() {
  return (
    <LegalPage
      title="Refund Policy"
      updated="December 2026"
      intro="This policy explains how refunds are handled for any paid Nursing Alga Next product. Free content and the website itself are not subject to payment, so no refund applies to them."
      sections={[
        {
          heading: "Before you purchase",
          body: (
            <>
              <p>
                Please review the course or test series description carefully before
                paying. If you are unsure whether a product suits your preparation, use
                the contact form to ask first — we would rather answer a question than
                process a refund.
              </p>
            </>
          ),
        },
        {
          heading: "Eligibility for a refund",
          body: (
            <>
              <p>
                If a paid product does not match its published description, or you were
                charged in error, contact us within seven days of purchase with your
                order details. We will review the request and, where the issue is
                confirmed, issue a refund to the original payment method.
              </p>
            </>
          ),
        },
        {
          heading: "Non-refundable situations",
          body: (
            <>
              <p>
                Refunds are generally not available where a substantial portion of a
                course or test series has already been accessed, or where the request
                relates to an exam outcome rather than the product itself. This does not
                limit any rights you have under applicable consumer law.
              </p>
            </>
          ),
        },
        {
          heading: "How to request a refund",
          body: (
            <>
              <p>
                Use the contact form on this website, choose the support topic, and
                include the email used for the purchase, the product name and the reason
                for the request. We aim to respond within two working days.
              </p>
            </>
          ),
        },
        {
          heading: "Processing time",
          body: (
            <>
              <p>
                Approved refunds are initiated to the original payment method. The time
                for the amount to appear depends on your bank or payment provider and is
                typically five to seven working days.
              </p>
            </>
          ),
        },
      ]}
    />
  );
}
