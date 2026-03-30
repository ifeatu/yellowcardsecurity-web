import type { Metadata } from "next";
import Link from "next/link";
import { Shield, FileCheck, Users, BookOpen, ArrowRight, CheckCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Services | Yellow Card Security",
  description:
    "CMMC Level 2 consulting services: gap assessments, policy documentation, hands-on remediation, and staff training for defense contractors.",
  openGraph: {
    title: "Services | Yellow Card Security",
    description: "CMMC Level 2 consulting services for defense contractors.",
    url: "https://yellowcardsecurity.com/services",
  },
};

const services = [
  {
    id: "gap-assessment",
    icon: Shield,
    title: "Gap Assessment",
    tagline: "Know exactly where you stand",
    description:
      "A rigorous evaluation of your current security posture against all 110 CMMC Level 2 practices mapped to NIST SP 800-171. We interview your team, review documentation, and inspect technical controls to produce a prioritized remediation roadmap.",
    deliverables: [
      "Executive summary with overall readiness score",
      "Practice-by-practice findings across 14 domains",
      "Prioritized remediation roadmap with effort estimates",
      "Risk-ranked gaps that could fail your C3PAO assessment",
      "Preliminary System Security Plan (SSP) outline",
    ],
  },
  {
    id: "remediation",
    icon: Users,
    title: "Remediation Support",
    tagline: "Close the gaps — for real",
    description:
      "We work alongside your IT team to implement the technical controls CMMC requires. This isn't a checklist hand-off. We configure systems, write scripts, and validate that controls actually work under assessment conditions.",
    deliverables: [
      "Access control configuration (AC domain)",
      "Audit logging and monitoring setup (AU domain)",
      "Endpoint hardening and vulnerability management (SI domain)",
      "Multi-factor authentication deployment (IA domain)",
      "Network segmentation and boundary protection (SC domain)",
    ],
  },
  {
    id: "documentation",
    icon: FileCheck,
    title: "Policy & Documentation",
    tagline: "Assessors read everything",
    description:
      "Without a credible System Security Plan and supporting policies, even a secure environment will fail assessment. We write the documentation assessors actually need to see — in plain language, cross-referenced to the standard.",
    deliverables: [
      "Complete System Security Plan (SSP)",
      "CMMC-aligned security policies (20+ policies)",
      "Incident response plan and playbooks",
      "Configuration and change management procedures",
      "User awareness training materials",
    ],
  },
  {
    id: "training",
    icon: BookOpen,
    title: "Staff Training",
    tagline: "People are controls too",
    description:
      "CMMC AT (Awareness and Training) domain requires documented, role-based security training. We build and deliver training programs that satisfy the requirement and actually change behavior — not just click-through compliance.",
    deliverables: [
      "Role-based security awareness curriculum",
      "CUI handling and marking training",
      "Phishing and social engineering awareness",
      "Incident reporting procedures",
      "Training completion records for assessment evidence",
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-primary text-white py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">CMMC Consulting Services</h1>
          <p className="text-white/70 text-lg max-w-2xl">
            End-to-end support from first gap assessment through a successful
            C3PAO audit. Scoped to your environment, not a generic template.
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="py-16 bg-bg">
        <div className="max-w-6xl mx-auto px-4 space-y-12">
          {services.map((service, i) => (
            <div
              key={service.id}
              id={service.id}
              className={`grid grid-cols-1 md:grid-cols-2 gap-8 items-start ${
                i % 2 === 1 ? "md:flex-row-reverse" : ""
              }`}
            >
              <div className={i % 2 === 1 ? "md:order-2" : ""}>
                <div className="w-10 h-10 bg-accent/15 rounded-lg flex items-center justify-center mb-4">
                  <service.icon className="w-5 h-5 text-accent" />
                </div>
                <p className="text-accent text-sm font-semibold uppercase tracking-wider mb-1">
                  {service.tagline}
                </p>
                <h2 className="text-2xl font-bold mb-3">{service.title}</h2>
                <p className="text-muted leading-relaxed">{service.description}</p>
              </div>
              <div className={`bg-white rounded-xl border border-gray-200 p-6 ${i % 2 === 1 ? "md:order-1" : ""}`}>
                <h3 className="font-semibold text-sm uppercase tracking-wider text-muted mb-4">
                  What you get
                </h3>
                <ul className="space-y-3">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <CheckCircle className="w-4 h-4 text-success flex-shrink-0 mt-0.5" />
                      <span className="text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary text-white py-16">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-3">Not sure which service you need?</h2>
          <p className="text-white/70 mb-8 max-w-xl mx-auto">
            Start with the free readiness assessment, or book a discovery call
            and we&apos;ll scope the right engagement for your situation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/assess"
              className="inline-flex items-center justify-center gap-2 bg-accent text-primary font-bold px-6 py-3 rounded-lg hover:bg-yellow-500 transition-colors"
            >
              Free readiness assessment <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 border border-white/30 text-white font-semibold px-6 py-3 rounded-lg hover:bg-white/10 transition-colors"
            >
              Book a discovery call
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
