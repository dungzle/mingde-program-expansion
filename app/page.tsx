import Head from "next/head";
import Link from "next/link";

import CTAButton from "@/components/CTAButton";
import HeroSlider from "@/components/HeroSlider";

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Mingde School — International Program",
    url: "https://your-domain.com",
    logo: "https://your-domain.com/logo.png",
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: "+1-604-555-0123",
        contactType: "customer service",
        areaServed: "CA",
      },
    ],
  };

  return (
    <>
      <Head>
        <title>Mingde School — Student Exchange Program (Canada ↔ China)</title>
        <meta
          name="description"
          content="Mingde School's short-term student exchange connects Canadian students with Mingde School in China. Structured academics, supervised cultural activities, and careful family communication."
        />
        <meta name="viewport" content="width=device-width,initial-scale=1" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </Head>

      {/* Skip link */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:bg-white focus:text-brand-dark focus:px-3 focus:py-2 rounded"
      >
        Skip to content
      </a>

      {/* Hero */}
      <header aria-label="Site hero">
        <HeroSlider />
      </header>

      <main id="main" className="bg-brand-light">
        {/* Title Block */}
        <section className="text-center pt-14 pb-8 px-6">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight text-brand-dark">
            Non-Profit International Cultural & Educational Exchange
          </h1>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold leading-tight text-brand-dark mt-4">
            Changsha & Shanghai, China | March 2027
          </h2>
          <h2 className="text-xl md:text-2xl font-semibold text-brand-gold mt-4">
            An extraordinary opportunity. A broader perspective. A world of
            possibilities.
          </h2>
        </section>

        {/* Intro + Video */}
        <section className="max-w-7xl mx-auto px-6 pt-4 pb-12 md:py-12 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-base md:text-lg text-brand-muted leading-relaxed">
              This program invites a select group of Canadian students to
              experience China’s rich cultural heritage, dynamic educational
              environment, and modern global cities through a curated 11-day
              journey across Changsha and Shanghai.
            </p>

            <p className="mt-6 text-base md:text-lg text-brand-muted leading-relaxed">
              Through immersive host-family stays and a dynamic schedule of
              campus and city adventures, participants gain a profound
              understanding of China’s 3,000-year history while building the
              global leadership skills needed for the future.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <CTAButton href="/program/overview">
                Explore the Program
              </CTAButton>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-lg border border-brand-blue px-5 py-3 text-sm font-medium text-brand-blue hover:bg-brand-blue hover:text-white transition"
              >
                Contact & Next Steps
              </Link>
            </div>
          </div>

          {/* Video */}
          <div>
            <div className="aspect-video w-full overflow-hidden rounded-xl shadow-sm bg-black">
              <iframe
                className="h-full w-full"
                src="https://www.youtube.com/embed/bGCqyerdHuU?si=QyNH6w6Xas6_manu&rel=0"
                title="Mingde International Program overview"
                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                loading="lazy"
              />
            </div>

            <p className="mt-3 text-xs text-brand-muted">
              Official Mingde School video — captions available on YouTube.
            </p>
          </div>
        </section>

        {/* Key Navigation */}
        <section className="bg-brand-goldLight py-14">
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="text-xl md:text-2xl font-semibold text-center mb-4">
              Start Here: Key Program Information
            </h2>

            <p className="text-center text-sm text-brand-muted max-w-2xl mx-auto mb-10">
              These pages explain how the program works, what students
              experience each day, and what to expect for costs and travel.
            </p>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  title: "Program Overview",
                  href: "/program/overview",
                  desc: "Changsha and Shanghai daily activities, and cultural experiences.",
                },
                {
                  title: "Student Life",
                  href: "/program/student-life",
                  desc: "Accommodation and supervision.",
                },
                {
                  title: "Itinerary",
                  href: "/program/itinerary",
                  desc: "Detailed day-by-day schedule with times, locations, and logistics.",
                },
                {
                  title: "Budget & Sponsorship",
                  href: "/program/budget-summary",
                  desc: "Program costs, what's included.",
                },
              ].map((card) => (
                <Link
                  key={card.href}
                  href={card.href}
                  className="bg-white rounded-xl border border-brand-border p-6 shadow-sm hover:shadow-md transition"
                >
                  <h3 className="font-semibold text-sm text-brand-dark mb-2">
                    {card.title}
                  </h3>
                  <p className="text-xs text-brand-muted leading-relaxed">
                    {card.desc}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Support Structure */}
        <section className="max-w-6xl mx-auto px-6 py-14">
          <h2 className="text-xl md:text-2xl font-semibold text-center mb-6">
            Educational Philosophy & Vision
          </h2>

          <p className="text-center text-sm text-brand-muted max-w-2xl mx-auto mb-10">
            The initiative emphasizes structure, mutual respect, discipline,
            personal responsibility, and developing a global perspective beyond
            the classroom. It is tailored for students interested in leadership,
            entrepreneurship, international relations, business, education, and
            global affairs.
          </p>

          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
            {[
              {
                title: "Cultural Experience",
                caption:
                  "Explore iconic sightseeing destinations and experience daily life in China like a local through authentic cultural immersion.",
              },
              {
                title: "Classroom Participation",
                caption:
                  "Students join selected classes without grading or high-stakes academic pressure.",
              },
              {
                title: "Daily Support",
                caption:
                  "Staff supervision and student buddies help students navigate each day.",
              },
              {
                title: "Safe Accommodation",
                caption:
                  "Students stay with carefully selected host families who provide a safe and welcoming home environment.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-xl p-6 shadow-sm border border-brand-border"
              >
                <div className="font-medium text-sm text-brand-dark">
                  {item.title}
                </div>
                <div className="text-xs text-brand-muted mt-2 leading-relaxed">
                  {item.caption}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Final CTA */}
        <section className="bg-brand-dark py-16 text-center text-brand-light">
          <div className="max-w-4xl mx-auto px-6">
            <h2 className="text-2xl md:text-3xl font-semibold mb-5">
              Ready to Start Your Journey?
            </h2>

            <p className="text-sm md:text-base text-brand-muted-light max-w-xl mx-auto mb-8">
              Whether you are a student looking for the adventure of a lifetime
              or a parent seeking a safe, high-impact educational experience,
              the Canada-Mingde Exchange is your gateway to a wider world.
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
    </>
  );
}
