import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-brand-light">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid gap-12 md:grid-cols-5">
          {/* Brand Column */}
          <div className="md:col-span-2">
            <h3 className="text-white font-semibold mb-3 text-sm">
              Mingde International Program
            </h3>

            <div className="w-10 h-1 bg-brand-gold rounded-full mb-4" />

            <p className="text-xs text-brand-muted leading-relaxed mb-6">
              A school-based international exchange program connecting students
              in Canada and China through structured academics and supervised
              cultural experiences.
            </p>

            <div className="space-y-2 text-xs mb-4">
              <p className="text-brand-light font-medium">Victoria, BC</p>

              <a
                href="mailto:mingdeinternationalprogram@gmail.com"
                className="text-brand-light hover:text-brand-gold transition inline-block text-xs"
              >
                mingdeinternationalprogram@gmail.com
              </a>
            </div>

            <div className="flex gap-4">
              <a
                href="https://instagram.com/mingdeinternational"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-light hover:text-brand-gold transition"
                aria-label="Instagram"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.266.069 1.646.069 4.85 0 3.204-.012 3.584-.07 4.85-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM5.838 12a6.162 6.162 0 1 1 12.324 0 6.162 6.162 0 0 1-12.324 0zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm4.965-10.322a1.44 1.44 0 1 1 2.881.001 1.44 1.44 0 0 1-2.881-.001z" />
                </svg>
              </a>
            </div>
          </div>

          {/* About */}
          <nav aria-label="About Mingde" className="md:col-span-1">
            <h4 className="text-white font-semibold mb-4 text-sm">About</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link
                  href="/about"
                  className="text-brand-light hover:text-brand-gold transition"
                >
                  Program & Background
                </Link>
              </li>
            </ul>
          </nav>

          {/* Program */}
          <nav aria-label="Program information" className="md:col-span-1">
            <h4 className="text-white font-semibold mb-4 text-sm">Program</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link
                  href="/program/overview"
                  className="text-brand-light hover:text-brand-gold transition"
                >
                  Overview
                </Link>
              </li>
              <li>
                <Link
                  href="/program/budget-summary"
                  className="text-brand-light hover:text-brand-gold transition"
                >
                  Sponsorship & Budget
                </Link>
              </li>
              <li>
                <Link
                  href="/program/itinerary"
                  className="text-brand-light hover:text-brand-gold transition"
                >
                  Itinerary & Transit
                </Link>
              </li>
              <li>
                <Link
                  href="/program/student-life"
                  className="text-brand-light hover:text-brand-gold transition"
                >
                  Student Life
                </Link>
              </li>
            </ul>
          </nav>

          {/* More & CTA */}
          <nav
            aria-label="Additional resources"
            className="md:col-span-1 flex flex-col"
          >
            <h4 className="text-white font-semibold mb-4 text-sm">Resources</h4>
            <ul className="space-y-2 text-xs mb-6">
              <li>
                <Link
                  href="/program/faqs"
                  className="text-brand-light hover:text-brand-gold transition"
                >
                  FAQs
                </Link>
              </li>
            </ul>

            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-lg bg-brand-gold px-4 py-2.5 text-xs font-medium text-white hover:opacity-90 transition mt-auto"
            >
              Contact & Next Steps
            </Link>
          </nav>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-brand-border/20">
        <div className="max-w-7xl mx-auto px-6 py-6 text-xs text-brand-muted flex flex-col gap-2 sm:flex-row sm:justify-between sm:items-center">
          <p>© 2026 Mingde School. All rights reserved.</p>
          <p>For informational purposes only.</p>
        </div>
      </div>
    </footer>
  );
}
