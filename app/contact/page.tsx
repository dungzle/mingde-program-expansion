import Link from "next/link";

import CTAButton from "@/components/CTAButton";

export default function ContactPage() {
  return (
    <main className="bg-brand-light">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-brand-dark to-brand-dark/90 text-brand-light">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 pt-20 pb-16">
          <h1 className="text-4xl md:text-5xl font-semibold mb-4">
            Application Process & Next Steps
          </h1>
          <p className="text-lg text-brand-light/90 max-w-2xl">
            Follow our enrollment pathway to join Canada's premier China
            exchange program. We'll guide you at every step.
          </p>
        </div>
      </section>

      {/* Key Dates Banner */}
      <section className="bg-brand-gold/10 border-b border-brand-gold/20">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            <div className="text-center">
              <p className="text-xs uppercase tracking-wide text-brand-dark font-semibold mb-1">
                Info Session 1
              </p>
              <p className="text-lg font-semibold text-brand-dark">
                Dec 13, 2026
              </p>
            </div>
            <div className="text-center border-t md:border-t-0 border-brand-gold/20 pt-4 md:pt-0">
              <p className="text-xs uppercase tracking-wide text-brand-dark font-semibold mb-1">
                Info Session 2
              </p>
              <p className="text-lg font-semibold text-brand-dark">
                Jan 10, 2027
              </p>
            </div>
            <div className="text-center border-t md:border-t-0 border-brand-gold/20 pt-4 md:pt-0">
              <p className="text-xs uppercase tracking-wide text-brand-dark font-semibold mb-1">
                Payment Deadline
              </p>
              <p className="text-lg font-semibold text-brand-dark">
                Jan 3, 2027
              </p>
            </div>
            <div className="text-center border-t md:border-t-0 border-brand-gold/20 pt-4 md:pt-0">
              <p className="text-xs uppercase tracking-wide text-brand-dark font-semibold mb-1">
                Departure
              </p>
              <p className="text-lg font-semibold text-brand-dark">
                March 2027
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Four-Step Timeline */}
      <section className="max-w-6xl mx-auto px-5 sm:px-6 py-16">
        <h2 className="text-2xl md:text-3xl font-semibold mb-12 text-center">
          Enrollment in 4 Steps
        </h2>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Step 1 */}
          <div className="relative">
            <div className="bg-white rounded-2xl border-2 border-brand-gold p-6 h-full flex flex-col">
              <div className="bg-brand-gold w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg mb-4">
                1
              </div>
              <h3 className="text-lg font-semibold text-brand-dark mb-2">
                Review Package
              </h3>
              <p className="text-sm text-brand-muted flex-grow">
                Invited students and parents evaluate the preliminary program
                details and itinerary.
              </p>
              <div className="text-xs text-brand-muted font-medium mt-4 pt-4 border-t border-brand-border">
                Before Dec 13
              </div>
            </div>
          </div>

          {/* Step 2 */}
          <div className="relative">
            <div className="bg-white rounded-2xl border-2 border-brand-gold p-6 h-full flex flex-col">
              <div className="bg-brand-gold w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg mb-4">
                2
              </div>
              <h3 className="text-lg font-semibold text-brand-dark mb-2">
                Info Sessions
              </h3>
              <p className="text-sm text-brand-muted flex-grow">
                Meet the team and learn more details. 1st session Dec 13, 2nd
                session Jan 10. Additional dates TBD.
              </p>
              <div className="text-xs text-brand-muted font-medium mt-4 pt-4 border-t border-brand-border">
                Dec 13 & Jan 10
              </div>
            </div>
          </div>

          {/* Step 3 */}
          <div className="relative">
            <div className="bg-white rounded-2xl border-2 border-brand-gold p-6 h-full flex flex-col">
              <div className="bg-brand-gold w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg mb-4">
                3
              </div>
              <h3 className="text-lg font-semibold text-brand-dark mb-2">
                Commit & Pay
              </h3>
              <p className="text-sm text-brand-muted flex-grow">
                Finalize optional activity selections and complete full trip
                payment.
              </p>
              <div className="text-xs text-brand-muted font-medium mt-4 pt-4 border-t border-brand-border">
                By Jan 3, 2027
              </div>
            </div>
          </div>

          {/* Step 4 */}
          <div className="relative">
            <div className="bg-white rounded-2xl border-2 border-brand-gold p-6 h-full flex flex-col">
              <div className="bg-brand-gold w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg mb-4">
                4
              </div>
              <h3 className="text-lg font-semibold text-brand-dark mb-2">
                Get Ready
              </h3>
              <p className="text-sm text-brand-muted flex-grow">
                Set up digital tools (WeChat, Alipay, eSIM), verify passport (6+
                months validity), and attend pre-trip briefings.
              </p>
              <div className="text-xs text-brand-muted font-medium mt-4 pt-4 border-t border-brand-border">
                Before March 2027
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="bg-gradient-to-r from-brand-dark to-brand-dark/90 text-brand-light">
        <div className="max-w-4xl mx-auto px-5 sm:px-6 py-16 text-center">
          <h2 className="text-3xl md:text-4xl font-semibold mb-4">
            Ready to Join?
          </h2>
          <p className="text-lg text-brand-light/90 mb-8 max-w-2xl mx-auto">
            Complete the application form to express your interest in the
            program. No commitment required—we'll guide you through the next
            steps.
          </p>

          <CTAButton
            href="https://docs.google.com/forms/d/e/1FAIpQLSfyBckVQIcStbu0Ht1eFYRfBMN_YNp2nr6pUsf4aJLPgcsVbQ/viewform"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-lg bg-brand-gold px-10 py-4 text-white font-semibold hover:opacity-90 transition text-lg"
          >
            Start Application Form
            <svg
              className="w-5 h-5 ml-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
              />
            </svg>
          </CTAButton>
        </div>
      </section>

      {/* Contact Section */}
      <section className="max-w-6xl mx-auto px-5 sm:px-6 py-16">
        <h2 className="text-2xl md:text-3xl font-semibold mb-8 text-center">
          Get in Touch
        </h2>

        <div className="grid gap-8 md:grid-cols-3">
          {/* Email */}
          <div className="bg-white rounded-2xl border border-brand-border p-8 text-center hover:shadow-md transition">
            <div className="bg-brand-gold/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg
                className="w-8 h-8 text-brand-gold"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-brand-dark mb-2">
              Email
            </h3>
            <a
              href="mailto:mingdeinternationalprogram@gmail.com"
              className="text-brand-blue hover:underline text-sm"
            >
              mingdeinternationalprogram@gmail.com
            </a>
            <p className="text-xs text-brand-muted mt-3">
              Response within 2–3 business days
            </p>
          </div>

          {/* Location */}
          <div className="bg-white rounded-2xl border border-brand-border p-8 text-center hover:shadow-md transition">
            <div className="bg-brand-gold/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg
                className="w-8 h-8 text-brand-gold"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-brand-dark mb-2">
              Location
            </h3>
            <p className="text-sm text-brand-muted">Victoria / Langford, BC</p>
            <p className="text-xs text-brand-muted mt-3">
              Serving students across Canada
            </p>
          </div>

          {/* Social */}
          <div className="bg-white rounded-2xl border border-brand-border p-8 text-center hover:shadow-md transition">
            <div className="bg-brand-gold/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg
                className="w-8 h-8 text-brand-gold"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.266.069 1.646.069 4.85 0 3.204-.012 3.584-.07 4.85-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM5.838 12a6.162 6.162 0 1 1 12.324 0 6.162 6.162 0 0 1-12.324 0zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm4.965-10.322a1.44 1.44 0 1 1 2.881.001 1.44 1.44 0 0 1-2.881-.001z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-brand-dark mb-2">
              Follow Us
            </h3>
            <a
              href="https://instagram.com/mingdeinternational"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-blue hover:underline text-sm"
            >
              @mingdeinternational
            </a>
            <p className="text-xs text-brand-muted mt-3">
              Behind-the-scenes & student updates
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-brand-goldLight">
        <div className="max-w-5xl mx-auto px-5 sm:px-6 py-14 text-center">
          <h2 className="text-2xl md:text-3xl font-semibold mb-4 text-brand-dark">
            Have Questions?
          </h2>

          <p className="text-brand-muted mb-8 max-w-2xl mx-auto">
            Check our FAQs for answers about academics, travel, housing, daily
            life, and more.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/faqs"
              className="inline-flex items-center justify-center rounded-lg bg-brand-gold
                         px-8 py-3 text-white font-medium hover:opacity-90 transition"
            >
              Explore FAQs
            </Link>

            <Link
              href="/program/overview"
              className="inline-flex items-center justify-center rounded-lg border-2 border-brand-dark
                         px-8 py-3 text-brand-dark font-medium hover:bg-white transition"
            >
              Learn About Program
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
