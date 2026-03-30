import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FileText, ExternalLink } from "lucide-react";

export const metadata: Metadata = {
  title: "CMMC Resources | Yellow Card Security",
  description:
    "Free CMMC Level 2 resources for defense contractors: guides, checklists, and links to official NIST and CMMC documentation.",
  openGraph: {
    title: "CMMC Resources | Yellow Card Security",
    description: "Free CMMC Level 2 resources for defense contractors.",
    url: "https://yellowcardsecurity.com/resources",
  },
};

const guides = [
  {
    title: "CMMC Level 2 Overview: What Defense Contractors Need to Know",
    description:
      "A plain-English breakdown of CMMC Level 2 — what it covers, who needs it, and what the certification process looks like from start to finish.",
    tag: "Guide",
    href: "#",
  },
  {
    title: "The 14 CMMC Domains Explained",
    description:
      "Walk through each of the 14 practice domains — from Access Control to System & Information Integrity — with examples of what assessors look for.",
    tag: "Guide",
    href: "#",
  },
  {
    title: "CUI: What It Is and Why It Matters",
    description:
      "Controlled Unclassified Information (CUI) is at the heart of CMMC. Learn how to identify, mark, and handle CUI in your contracts.",
    tag: "Guide",
    href: "#",
  },
  {
    title: "SSP Writing Checklist",
    description:
      "A checklist of the sections your System Security Plan must cover to satisfy CMMC assessors. Includes common documentation mistakes to avoid.",
    tag: "Checklist",
    href: "#",
  },
  {
    title: "CMMC vs. DFARS 252.204-7012: What Changed",
    description:
      "Many contractors are already familiar with DFARS 252.204-7012 and NIST SP 800-171. Here's how CMMC 2.0 differs and what you need to update.",
    tag: "Guide",
    href: "#",
  },
  {
    title: "Preparing for a C3PAO Assessment: 90 Days Out",
    description:
      "A week-by-week timeline for the 90 days leading up to your C3PAO assessment — what to do, what to test, and what documentation to have ready.",
    tag: "Checklist",
    href: "#",
  },
];

const externalLinks = [
  {
    title: "CMMC Model Documentation (DoD)",
    description: "Official CMMC 2.0 model documentation from the Department of Defense.",
    href: "https://dodcio.defense.gov/CMMC/",
  },
  {
    title: "NIST SP 800-171 Rev 3",
    description: "The security requirements standard that CMMC Level 2 maps directly to.",
    href: "https://csrc.nist.gov/publications/detail/sp/800-171/rev-3/final",
  },
  {
    title: "CMMC Accreditation Body (Cyber AB)",
    description: "Find C3PAOs, RPOs, and certified assessors through the official marketplace.",
    href: "https://cyberab.org/",
  },
  {
    title: "CMMC Scoping Guidance",
    description: "DoD guidance on scoping your CMMC assessment — what systems are in scope.",
    href: "https://dodcio.defense.gov/CMMC/Resources/",
  },
];

export default function ResourcesPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-primary text-white py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">CMMC Resources</h1>
          <p className="text-white/70 text-lg max-w-2xl">
            Guides, checklists, and reference links to help defense contractors
            understand and prepare for CMMC Level 2 certification.
          </p>
        </div>
      </section>

      {/* Articles */}
      <section className="py-16 bg-bg">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-xl font-bold mb-8">Guides & Checklists</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {guides.map((guide) => (
              <div
                key={guide.title}
                className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div className="flex items-start gap-3">
                    <FileText className="w-4 h-4 text-accent flex-shrink-0 mt-1" />
                    <span className="text-xs font-semibold uppercase tracking-wider text-muted bg-bg px-2 py-1 rounded">
                      {guide.tag}
                    </span>
                  </div>
                </div>
                <h3 className="font-bold mb-2 leading-snug">{guide.title}</h3>
                <p className="text-muted text-sm leading-relaxed mb-4">{guide.description}</p>
                <Link
                  href={guide.href}
                  className="inline-flex items-center gap-1.5 text-sm text-accent font-semibold hover:underline"
                >
                  Read guide <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* External links */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-xl font-bold mb-8">Official References</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {externalLinks.map((link) => (
              <a
                key={link.title}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-bg rounded-lg border border-gray-200 p-5 hover:shadow-md transition-shadow flex items-start gap-4"
              >
                <ExternalLink className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-sm mb-1">{link.title}</h3>
                  <p className="text-muted text-xs leading-relaxed">{link.description}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Assessment CTA */}
      <section className="py-16 bg-accent">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-primary mb-3">
            Ready to put this into practice?
          </h2>
          <p className="text-primary/70 mb-8">
            Take the free 10-minute assessment and see where you stand right now.
          </p>
          <Link
            href="/assess"
            className="inline-flex items-center gap-2 bg-primary text-white font-bold px-8 py-4 rounded-lg hover:bg-primary/90 transition-colors"
          >
            Start free assessment <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
