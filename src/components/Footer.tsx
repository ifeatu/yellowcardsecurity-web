import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-primary text-white/70 mt-auto">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-accent rounded-sm flex items-center justify-center">
                <span className="text-primary font-bold text-sm">YC</span>
              </div>
              <span className="font-bold text-white text-lg">Yellow Card Security</span>
            </div>
            <p className="text-sm leading-relaxed max-w-sm">
              Helping defense contractors achieve CMMC Level 2 compliance with
              expert consulting, practical guidance, and audit-ready documentation.
            </p>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold mb-3 text-sm uppercase tracking-wider">
              Services
            </h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/services#gap-assessment" className="hover:text-white transition-colors">Gap Assessment</Link></li>
              <li><Link href="/services#remediation" className="hover:text-white transition-colors">Remediation Support</Link></li>
              <li><Link href="/services#documentation" className="hover:text-white transition-colors">Policy Documentation</Link></li>
              <li><Link href="/services#training" className="hover:text-white transition-colors">Staff Training</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-white font-semibold mb-3 text-sm uppercase tracking-wider">
              Company
            </h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="hover:text-white transition-colors">About</Link></li>
              <li><Link href="/resources" className="hover:text-white transition-colors">Resources</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
              <li><Link href="/assess" className="hover:text-accent transition-colors font-medium text-accent">Free Assessment</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <p>© {new Date().getFullYear()} Yellow Card Security. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
