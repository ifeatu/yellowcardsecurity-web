import type { Metadata } from "next";
import Link from "next/link";
import { Shield, FileCheck, Users, ArrowRight, CheckCircle, Star } from "lucide-react";

export const metadata: Metadata = {
  title: "Yellow Card Security | CMMC Compliance for Defense Contractors",
  description:
    "Yellow Card Security helps defense contractors achieve CMMC Level 2 compliance. Expert gap assessments, remediation support, and audit-ready documentation.",
  openGraph: {
    title: "Yellow Card Security | CMMC Compliance for Defense Contractors",
    description: "Expert CMMC consulting for defense contractors.",
    url: "https://yellowcardsecurity.com",
  },
};

const services = [
  {
    icon: Shield,
    title: "Gap Assessment",
    description:
      "Identify exactly where your organization stands against all 110 CMMC Level 2 practices. Get a prioritized remediation roadmap.",
  },
  {
    icon: FileCheck,
    title: "Policy & Documentation",
    description:
      "We write the System Security Plan (SSP), policies, and procedures assessors need to see — done right the first time.",
  },
  {
    icon: Users,
    title: "Hands-On Remediation",
    description:
      "Technical controls don't implement themselves. Our team works alongside yours to close gaps in access control, monitoring, and more.",
  },
];

const reasons = [
  "110 CMMC Level 2 practices covered end-to-end",
  "Fixed-price engagements — no surprise invoices",
  "Practitioners who've been through real assessments",
  "Plain-English guidance, not compliance theater",
  "Free readiness scorecard to start",
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-primary text-white">
        <div className="max-w-6xl mx-auto px-4 py-20 md:py-28">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-accent/20 border border-accent/30 text-accent px-3 py-1 rounded-full text-sm font-medium mb-6">
              <Star className="w-3.5 h-3.5" />
              CMMC Level 2 Specialists
            </div>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
              Win and keep defense contracts.{" "}
              <span className="text-accent">CMMC compliance</span> done right.
            </h1>
            <p className="text-lg text-white/80 mb-8 leading-relaxed">
              Yellow Card Security helps small and mid-size defense contractors
              navigate CMMC Level 2 certification — from initial gap assessment
              through a successful C3PAO audit. We&apos;ve been on both sides of the
              table.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/assess"
                className="inline-flex items-center justify-center gap-2 bg-accent text-primary font-bold px-6 py-4 rounded-lg hover:bg-yellow-500 transition-colors text-base"
              >
                Take the free readiness assessment
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 border border-white/30 text-white font-semibold px-6 py-4 rounded-lg hover:bg-white/10 transition-colors text-base"
              >
                Talk to a consultant
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust bar */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 py-6 flex flex-wrap justify-center md:justify-between items-center gap-4 text-sm text-muted">
          <span className="font-medium">Trusted by defense contractors in aerospace, IT services, and manufacturing</span>
          <div className="flex items-center gap-6 text-xs uppercase tracking-wider font-semibold text-muted/60">
            <span>NIST SP 800-171</span>
            <span>·</span>
            <span>CMMC Level 2</span>
            <span>·</span>
            <span>CUI Handling</span>
            <span>·</span>
            <span>C3PAO Audit Prep</span>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-bg">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-3">Everything you need to get certified</h2>
            <p className="text-muted max-w-xl mx-auto">
              We scope each engagement to where you actually are — not where a
              checkbox says you should be.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services.map((service) => (
              <div
                key={service.title}
                className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow"
              >
                <div className="w-10 h-10 bg-accent/15 rounded-lg flex items-center justify-center mb-4">
                  <service.icon className="w-5 h-5 text-accent" />
                </div>
                <h3 className="font-bold text-lg mb-2">{service.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-primary font-semibold hover:text-accent transition-colors"
            >
              View all services <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Yellow Card */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-4">Why Yellow Card Security?</h2>
              <p className="text-muted mb-6 leading-relaxed">
                Most CMMC consultants hand you a 200-page checklist and wish you
                luck. We work differently — embedded with your team until the
                controls are real, tested, and documented the way assessors
                actually review them.
              </p>
              <ul className="space-y-3">
                {reasons.map((reason) => (
                  <li key={reason} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
                    <span className="text-sm">{reason}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-primary rounded-2xl p-8 text-white">
              <h3 className="text-xl font-bold mb-2">Not sure where you stand?</h3>
              <p className="text-white/70 mb-6 text-sm leading-relaxed">
                Take our free 10-minute CMMC Readiness Assessment. You&apos;ll get a
                domain-by-domain score and see exactly which gaps put your
                contract at risk.
              </p>
              <Link
                href="/assess"
                className="inline-flex items-center gap-2 bg-accent text-primary font-bold px-5 py-3 rounded-lg hover:bg-yellow-500 transition-colors text-sm"
              >
                Start free assessment <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-accent">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-primary mb-3">
            Ready to get compliant?
          </h2>
          <p className="text-primary/70 mb-8 max-w-xl mx-auto">
            Schedule a free 30-minute discovery call. We&apos;ll tell you exactly
            what CMMC Level 2 requires for your environment — no fluff.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-primary text-white font-bold px-8 py-4 rounded-lg hover:bg-primary/90 transition-colors"
          >
            Book a free discovery call <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
