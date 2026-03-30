import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Shield, Award, Target } from "lucide-react";

export const metadata: Metadata = {
  title: "About | Yellow Card Security",
  description:
    "Yellow Card Security was founded by security practitioners who've been on both sides of CMMC assessments — building the controls and auditing them.",
  openGraph: {
    title: "About | Yellow Card Security",
    description: "CMMC consultants with real assessment experience.",
    url: "https://yellowcardsecurity.com/about",
  },
};

const values = [
  {
    icon: Shield,
    title: "Substance over theater",
    description:
      "We care about controls that actually work under adversarial conditions — not documentation that looks good in binders.",
  },
  {
    icon: Target,
    title: "Scope to reality",
    description:
      "Every engagement is scoped to your actual environment, team size, and timeline. No off-the-shelf packages.",
  },
  {
    icon: Award,
    title: "Assessment-ready, not just compliant",
    description:
      "There's a difference between implementing a control and being able to demonstrate it to a C3PAO assessor. We prepare you for both.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-primary text-white py-16">
        <div className="max-w-6xl mx-auto px-4 max-w-3xl">
          <h1 className="text-4xl font-bold mb-4">About Yellow Card Security</h1>
          <p className="text-white/70 text-lg">
            CMMC consultants who&apos;ve been on both sides of the assessment table.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-16 bg-bg">
        <div className="max-w-6xl mx-auto px-4">
          <div className="max-w-3xl">
            <h2 className="text-2xl font-bold mb-4">Why we started</h2>
            <div className="space-y-4 text-muted leading-relaxed">
              <p>
                Yellow Card Security was founded by security practitioners who watched too
                many defense contractors spend six figures on CMMC prep — only to fail
                their C3PAO assessment because their documentation didn&apos;t match their
                actual controls, or their controls existed on paper but not in practice.
              </p>
              <p>
                The name comes from soccer: a yellow card is a warning, a chance to
                correct course before a red card ends the game. For a defense contractor,
                failing a CMMC assessment can mean losing a contract. We want to be the
                warning — the team that catches the problems before the assessors do.
              </p>
              <p>
                We built this practice around one principle: assessors don&apos;t just
                read your SSP. They interview your people, run commands, and look at
                logs. Every engagement we run is designed to hold up under that scrutiny.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl font-bold mb-10 text-center">How we work</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map((value) => (
              <div key={value.title} className="bg-bg rounded-xl border border-gray-200 p-6">
                <div className="w-10 h-10 bg-accent/15 rounded-lg flex items-center justify-center mb-4">
                  <value.icon className="w-5 h-5 text-accent" />
                </div>
                <h3 className="font-bold mb-2">{value.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary text-white py-16">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-3">Work with us</h2>
          <p className="text-white/70 mb-8 max-w-xl mx-auto">
            Start with a free readiness assessment or reach out directly to
            discuss your compliance timeline and contract requirements.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/assess"
              className="inline-flex items-center justify-center gap-2 bg-accent text-primary font-bold px-6 py-3 rounded-lg hover:bg-yellow-500 transition-colors"
            >
              Free assessment <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 border border-white/30 text-white font-semibold px-6 py-3 rounded-lg hover:bg-white/10 transition-colors"
            >
              Contact us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
