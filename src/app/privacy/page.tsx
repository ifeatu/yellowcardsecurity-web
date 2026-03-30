import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Yellow Card Security",
};

export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold mb-6">Privacy Policy</h1>
      <div className="prose space-y-4 text-muted">
        <p>
          Yellow Card Security collects only the information necessary to
          provide our services. This includes contact information you submit via
          our contact form (name, email, company, message) and assessment
          responses submitted through our readiness assessment tool.
        </p>
        <p>
          We do not sell, rent, or share your information with third parties
          except as required to deliver our services (e.g., email delivery via
          Resend) or as required by law.
        </p>
        <p>
          Assessment data is stored securely and associated with your email
          address. You may request deletion of your data at any time by
          contacting us at{" "}
          <a href="mailto:hello@yellowcardsecurity.com" className="text-accent hover:underline">
            hello@yellowcardsecurity.com
          </a>.
        </p>
        <p>
          Our website does not use advertising trackers or third-party analytics
          services that sell user data.
        </p>
        <p className="text-sm">Last updated: March 2026</p>
      </div>
    </div>
  );
}
