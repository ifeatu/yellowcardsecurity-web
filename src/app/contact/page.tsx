import type { Metadata } from "next";
import { ContactForm } from "./ContactForm";
import { Mail, Clock, Shield } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact | Yellow Card Security",
  description:
    "Get in touch with Yellow Card Security for CMMC consulting, gap assessments, or a free 30-minute discovery call.",
  openGraph: {
    title: "Contact | Yellow Card Security",
    description: "Contact Yellow Card Security for CMMC consulting.",
    url: "https://yellowcardsecurity.com/contact",
  },
};

export default function ContactPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-primary text-white py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">Get in Touch</h1>
          <p className="text-white/70 text-lg max-w-xl">
            Tell us where you are in the CMMC process and we&apos;ll respond within
            one business day.
          </p>
        </div>
      </section>

      {/* Contact section */}
      <section className="py-16 bg-bg">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Left info */}
            <div>
              <h2 className="text-xl font-bold mb-6">What to expect</h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-accent/15 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Response within 1 business day</h3>
                    <p className="text-muted text-sm">
                      We review every inquiry and respond promptly. No sales sequences,
                      no drip emails — just a real reply.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-accent/15 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Shield className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Free 30-min discovery call</h3>
                    <p className="text-muted text-sm">
                      We&apos;ll discuss your CMMC requirements, contract timeline, and scope
                      — and tell you honestly what it will take to get certified.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-accent/15 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Direct email</h3>
                    <p className="text-muted text-sm">
                      Prefer email? Reach us directly at{" "}
                      <a
                        href="mailto:hello@yellowcardsecurity.com"
                        className="text-accent hover:underline"
                      >
                        hello@yellowcardsecurity.com
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right form */}
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
