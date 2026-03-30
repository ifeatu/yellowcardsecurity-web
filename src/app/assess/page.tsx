import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock, BarChart2, Lock, CheckCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Free CMMC Readiness Assessment | Yellow Card Security",
  description:
    "Get a free CMMC Level 2 readiness score in 10 minutes. See your gap analysis across 14 security domains and know exactly what to fix before your C3PAO assessment.",
  openGraph: {
    title: "Free CMMC Readiness Assessment | Yellow Card Security",
    description: "Free 10-minute CMMC Level 2 readiness scorecard.",
    url: "https://yellowcardsecurity.com/assess",
  },
};

const features = [
  {
    icon: Clock,
    title: "10 minutes",
    description: "41 questions across 14 CMMC domains. No fluff, no vendor pitches.",
  },
  {
    icon: BarChart2,
    title: "Domain scorecard",
    description: "See your readiness score for every domain — find the critical gaps fast.",
  },
  {
    icon: Lock,
    title: "Private",
    description: "Responses are not shared. Your results are linked only to your email.",
  },
];

const domains = [
  "Access Control (AC)",
  "Awareness & Training (AT)",
  "Audit & Accountability (AU)",
  "Configuration Management (CM)",
  "Identification & Authentication (IA)",
  "Incident Response (IR)",
  "Maintenance (MA)",
  "Media Protection (MP)",
  "Personnel Security (PS)",
  "Physical Protection (PE)",
  "Risk Assessment (RA)",
  "Security Assessment (CA)",
  "System & Communications Protection (SC)",
  "System & Information Integrity (SI)",
];

export default function AssessPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-primary text-white py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-accent/20 border border-accent/30 text-accent px-3 py-1 rounded-full text-sm font-medium mb-4">
              Free · No account required
            </div>
            <h1 className="text-4xl font-bold mb-4">CMMC Readiness Scorecard</h1>
            <p className="text-white/70 text-lg mb-8">
              Answer 41 questions about your security practices and get an
              instant readiness score across all 14 CMMC Level 2 domains.
            </p>
            <Link
              href="https://assess.yellowcardsecurity.com"
              className="inline-flex items-center gap-2 bg-accent text-primary font-bold px-6 py-4 rounded-lg hover:bg-yellow-500 transition-colors text-base"
            >
              Start the assessment <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 bg-bg">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-center mb-10">How it works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {features.map((f) => (
              <div key={f.title} className="bg-white rounded-xl border border-gray-200 p-6 text-center">
                <div className="w-10 h-10 bg-accent/15 rounded-lg flex items-center justify-center mb-4 mx-auto">
                  <f.icon className="w-5 h-5 text-accent" />
                </div>
                <h3 className="font-bold mb-2">{f.title}</h3>
                <p className="text-muted text-sm">{f.description}</p>
              </div>
            ))}
          </div>

          {/* Steps */}
          <div className="max-w-2xl mx-auto">
            <h3 className="font-semibold text-center mb-6">What you get</h3>
            <div className="space-y-3">
              {[
                "Overall CMMC readiness score (0–100)",
                "Domain-by-domain breakdown across all 14 domains",
                "Top 3 highest-risk gaps to prioritize",
                "Readiness band: Critical / Early Stage / Progressing / Near Ready / Assessment Ready",
                "Optional: free 30-min review call with a Yellow Card consultant",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle className="w-4 h-4 text-success flex-shrink-0 mt-0.5" />
                  <span className="text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Domains covered */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-center mb-10">All 14 CMMC Domains Covered</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 max-w-4xl mx-auto">
            {domains.map((domain) => (
              <div
                key={domain}
                className="bg-bg rounded-lg border border-gray-200 px-4 py-2.5 text-sm text-muted"
              >
                {domain}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-accent">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-primary mb-3">
            Ready to see where you stand?
          </h2>
          <p className="text-primary/70 mb-8">
            The assessment takes 10 minutes and costs nothing.
          </p>
          <Link
            href="https://assess.yellowcardsecurity.com"
            className="inline-flex items-center gap-2 bg-primary text-white font-bold px-8 py-4 rounded-lg hover:bg-primary/90 transition-colors"
          >
            Start free assessment <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
