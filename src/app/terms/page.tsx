import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service | Yellow Card Security",
};

export default function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold mb-6">Terms of Service</h1>
      <div className="prose space-y-4 text-muted">
        <p>
          Yellow Card Security provides consulting, assessment tools, and
          documentation services for informational and advisory purposes. Our
          services are not a substitute for a formal CMMC assessment conducted
          by a Certified Third-Party Assessment Organization (C3PAO).
        </p>
        <p>
          All advice, scores, and recommendations provided by Yellow Card
          Security are based on information you provide and may not reflect your
          complete compliance posture. Yellow Card Security makes no guarantees
          regarding the outcome of any third-party assessment.
        </p>
        <p>
          By engaging Yellow Card Security, you agree that we are not liable for
          decisions made based on our deliverables, including but not limited to
          contract awards, assessment outcomes, or regulatory compliance.
        </p>
        <p className="text-sm">Last updated: March 2026</p>
      </div>
    </div>
  );
}
