import CTAButton from "@/components/CTAButton";

export default function FAQsPage() {
  return (
    <main className="bg-brand-light">
      {/* Intro */}
      <section className="max-w-6xl mx-auto px-6 pt-20 pb-14">
        <h1 className="text-3xl md:text-4xl font-semibold text-brand-dark">
          Frequently Asked <span className="text-brand-gold">Questions</span>
        </h1>

        <div className="mt-4 w-16 h-1 bg-brand-gold rounded-full" />

        <p className="mt-6 text-base md:text-lg text-brand-muted max-w-3xl">
          This section addresses common questions from parents and students
          about academics, supervision, travel, and daily life during the Mingde
          exchange program.
        </p>
      </section>

      {/* FAQ sections */}
      <section className="max-w-6xl mx-auto px-6 pb-24 space-y-12">
        <div className="space-y-4">
          <details className="rounded-xl border border-brand-border bg-white p-5 shadow-sm">
            <summary className="cursor-pointer font-medium text-brand-dark">
              Passport & Entry Rules
            </summary>
            <p className="mt-3 text-sm text-brand-muted">
              Students must hold a valid passport with at least 6 months of
              remaining validity from the return date. Families must verify
              entry rules, visa-free eligibility requirements, and current
              travel advisories prior to departure.
            </p>
          </details>

          <details className="rounded-xl border border-brand-border bg-white p-5 shadow-sm">
            <summary className="cursor-pointer font-medium text-brand-dark">
              Apps, Connectivity & Restricted Digital Services
            </summary>
            <p className="mt-3 text-sm text-brand-muted">
              China restricts access to many Western applications, including
              Instagram, TikTok, Snapchat, Netflix, Facebook, WhatsApp, Spotify,
              and Google services.
            </p>
          </details>

          <details className="rounded-xl border border-brand-border bg-white p-5 shadow-sm">
            <summary className="cursor-pointer font-medium text-brand-dark">
              Payments & Messaging
            </summary>
            <p className="mt-3 text-sm text-brand-muted">
              Download and verify WeChat and Alipay before departure.
            </p>
          </details>

          <details className="rounded-xl border border-brand-border bg-white p-5 shadow-sm">
            <summary className="cursor-pointer font-medium text-brand-dark">
              Navigation & Communication
            </summary>
            <p className="mt-3 text-sm text-brand-muted">
              Use iMessage, Apple Maps, or AMap Global.
            </p>
          </details>

          <details className="rounded-xl border border-brand-border bg-white p-5 shadow-sm">
            <summary className="cursor-pointer font-medium text-brand-dark">
              Preparation
            </summary>
            <p className="mt-3 text-sm text-brand-muted">
              Download offline media in advance; consider purchasing a travel
              eSIM or VPN.
            </p>
          </details>

          <details className="rounded-xl border border-brand-border bg-white p-5 shadow-sm">
            <summary className="cursor-pointer font-medium text-brand-dark">
              Drinking Water
            </summary>
            <p className="mt-3 text-sm text-brand-muted">
              Do not consume tap water under any circumstances. Consume strictly
              bottled or boiled water.
            </p>
          </details>

          <details className="rounded-xl border border-brand-border bg-white p-5 shadow-sm">
            <summary className="cursor-pointer font-medium text-brand-dark">
              Restrooms & Hygiene Standards
            </summary>
            <p className="mt-3 text-sm text-brand-muted">
              Western sit toilets are standard in modern shopping centers,
              airports, and high-speed trains. Squat toilets remain common in
              public parks, stations, older facilities, and some school
              restrooms. Always carry tissue packs and hand sanitizer, as soap
              and paper products are not universally stocked.
            </p>
          </details>

          <details className="rounded-xl border border-brand-border bg-white p-5 shadow-sm">
            <summary className="cursor-pointer font-medium text-brand-dark">
              Dining Culture
            </summary>
            <p className="mt-3 text-sm text-brand-muted">
              Meals are traditionally served family-style with shared central
              dishes.
            </p>
          </details>

          <details className="rounded-xl border border-brand-border bg-white p-5 shadow-sm">
            <summary className="cursor-pointer font-medium text-brand-dark">
              Safety & Security
            </summary>
            <p className="mt-3 text-sm text-brand-muted">
              Violent crime and opportunist theft in urban Chinese centers are
              exceptionally low relative to major North American cities.
            </p>
          </details>

          <details className="rounded-xl border border-brand-border bg-white p-5 shadow-sm">
            <summary className="cursor-pointer font-medium text-brand-dark">
              Medical Care & Prescriptions
            </summary>
            <p className="mt-3 text-sm text-brand-muted">
              Chaperones carry standard first-aid supplies and travel insurance
              documentation. Major cities feature international clinics with
              English-speaking staff. All prescription medications must remain
              in original pharmacy-labeled packaging accompanied by a formal
              doctor&apos;s note.
            </p>
          </details>

          <details className="rounded-xl border border-brand-border bg-white p-5 shadow-sm">
            <summary className="cursor-pointer font-medium text-brand-dark">
              Homestay Screening & Cultural Etiquette
            </summary>
            <p className="mt-3 text-sm text-brand-muted">
              Host families undergo vetting by Mingde High School. Students
              should expect local living norms, such as removing shoes at the
              entrance, compact living quarters, adjusted meal schedules, and
              evening bathing habits.
            </p>
          </details>

          <details className="rounded-xl border border-brand-border bg-white p-5 shadow-sm">
            <summary className="cursor-pointer font-medium text-brand-dark">
              Legal Regulations & Zero Tolerance
            </summary>
            <p className="mt-3 text-sm text-brand-muted">
              China enforces strict zero-tolerance drug laws, including
              cannabis, vapes, and all THC products. Bringing these items into
              the country carries severe legal penalties. Passports must be
              carried at all times.
            </p>
          </details>

          <details className="rounded-xl border border-brand-border bg-white p-5 shadow-sm">
            <summary className="cursor-pointer font-medium text-brand-dark">
              Notice of Preliminary Status
            </summary>
            <p className="mt-3 text-sm text-brand-muted">
              All program details, financial structures, timelines, itineraries,
              and rates remain preliminary and subject to final operational
              confirmation.
            </p>
          </details>
        </div>
      </section>

      <section className="bg-brand-dark py-16 text-center text-brand-light">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-2xl md:text-3xl font-semibold mb-5">
            Ready to Start Your Journey?
          </h2>

          <p className="text-sm md:text-base text-brand-muted-light max-w-xl mx-auto mb-8">
            Whether you are a student looking for the adventure of a lifetime or
            a parent seeking a safe, high-impact educational experience, the
            Canada-Mingde Exchange is your gateway to a wider world.
          </p>

          <CTAButton
            href="https://docs.google.com/forms/d/e/1FAIpQLSfyBckVQIcStbu0Ht1eFYRfBMN_YNp2nr6pUsf4aJLPgcsVbQ/viewform"
            target="_blank"
            rel="noopener noreferrer"
            className="px-10 py-4 text-lg"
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
    </main>
  );
}
