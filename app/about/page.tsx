import Image from "next/image";
import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="bg-brand-light">
      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-6 pt-20 pb-16">
        <h1 className="text-4xl md:text-5xl font-semibold text-brand-dark leading-tight">
          About the{" "}
          <span className="text-brand-gold">Program & Background</span>
        </h1>

        <div className="mt-6 w-16 h-1 bg-brand-gold rounded-full" />

        <p className="mt-8 text-lg text-brand-muted max-w-3xl leading-relaxed">
          An accessible, privately organized exchange for Canadian youth built
          on nearly two decades of international partnership, mutual respect,
          and educational excellence.
        </p>
      </section>

      {/* Key Statistics */}
      <section className="bg-brand-dark text-white py-8 mb-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12">
            <div>
              <div className="text-4xl font-semibold text-brand-goldSoft mb-2">
                1903
              </div>
              <p className="text-sm text-brand-muted-light leading-relaxed">
                Year Mingde High School was established
              </p>
            </div>
            <div>
              <div className="text-4xl font-semibold text-brand-goldSoft mb-2">
                20+
              </div>
              <p className="text-sm text-brand-muted-light leading-relaxed">
                Years of Canadian international partnerships
              </p>
            </div>
            <div>
              <div className="text-4xl font-semibold text-brand-goldSoft mb-2">
                100+
              </div>
              <p className="text-sm text-brand-muted-light leading-relaxed">
                Years of educational excellence
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The Story Behind the Initiative */}
      <section className="max-w-6xl mx-auto px-6 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-semibold text-brand-dark mb-6">
              The Story Behind the Initiative
            </h2>

            <p className="text-brand-muted text-lg leading-relaxed mb-6">
              Established by a Langford-based founder, this program builds upon
              Mingde High School's long-standing international relationships and
              Canada's visa-free travel arrangement with China. The goal is to
              create an accessible, privately organized exchange for Canadian
              youth.
            </p>

            <div className="border-l-4 border-brand-gold bg-brand-goldLight/40 pl-6 py-4">
              <h3 className="font-semibold text-brand-dark mb-2 text-lg">
                Privately Organized Exchange
              </h3>
              <p className="text-brand-muted">
                Independently coordinated through the founder and international
                partners with Mingde High School's support, rather than
                functioning as a conventional school-organized field trip.
              </p>
            </div>
          </div>

          <div className="relative h-96 rounded-lg overflow-hidden shadow-sm">
            <div className="absolute inset-0 bg-gradient-to-br from-brand-gold/10 to-transparent z-10" />
            <Image
              src="/mingde-campus.jpg"
              alt="Mingde School Campus in Changsha"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* International Partnership & Sponsorship */}
      <section className="max-w-6xl mx-auto px-6 pb-20">
        <h2 className="text-3xl font-semibold text-brand-dark mb-12">
          International Partnership & Sponsorship
        </h2>

        <div className="space-y-6">
          {/* Host School & Local Partner */}
          <div className="bg-white rounded-lg border border-brand-border shadow-sm overflow-hidden">
            <div className="grid lg:grid-cols-4 gap-6 p-8">
              <div className="lg:col-span-2">
                <h3 className="font-semibold text-xl text-brand-dark mb-4">
                  Host School & Local Partner
                </h3>
                <p className="text-brand-muted text-base leading-relaxed mb-4">
                  <strong className="text-brand-dark">
                    Mingde High School in Changsha
                  </strong>
                  , established in 1903 and with over a century of educational
                  excellence, serves as the host school and local partner
                  throughout the Changsha exchange.
                </p>
              </div>
              <div className="lg:col-span-2 w-full relative h-48 lg:h-56 rounded-lg overflow-hidden">
                <Image
                  src="/mingde-campus.jpeg"
                  alt="Mingde School Campus"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* Canadian Partnerships */}
          <div className="bg-white rounded-lg border border-brand-border shadow-sm p-8">
            <h3 className="font-semibold text-xl text-brand-dark mb-4">
              Nearly 20 Years of Canadian Partnerships
            </h3>
            <p className="text-brand-muted text-base leading-relaxed mb-6">
              For almost two decades, Mingde has organized educational trips for
              Chinese students to study and experience Canada. These established
              partnerships include:
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="pl-4 border-l-2 border-brand-gold">
                <h4 className="font-semibold text-brand-dark mb-1">
                  Sooke School District 62
                </h4>
                <p className="text-sm text-brand-muted">
                  British Columbia, Canada
                </p>
              </div>
              <div className="pl-4 border-l-2 border-brand-gold">
                <h4 className="font-semibold text-brand-dark mb-1">
                  The Collegiate, University of Winnipeg
                </h4>
                <p className="text-sm text-brand-muted">Manitoba, Canada</p>
              </div>
            </div>
          </div>

          {/* International Department Support */}
          <div className="bg-white rounded-lg border border-brand-border shadow-sm p-8">
            <h3 className="font-semibold text-xl text-brand-dark mb-4">
              International Department Support
            </h3>
            <p className="text-brand-muted text-base leading-relaxed">
              The program is supported by Mingde's International Department
              educators, representatives, and volunteers who provide expertise
              in academic programming, cultural activities, and comprehensive
              student support throughout the exchange experience.
            </p>
          </div>

          {/* Sister-City Connection */}
          <div className="bg-white rounded-lg border border-brand-border shadow-sm p-8">
            <h3 className="font-semibold text-xl text-brand-dark mb-4">
              Historic Sister-City Connection
            </h3>
            <p className="text-brand-muted text-base leading-relaxed">
              The program builds on the historic relationship between Victoria,
              British Columbia and Changsha, China. This Friendship City
              connection was formed on April 26, 2010, and formalized in 2011.
              This deep institutional connection provides a strong foundation
              for meaningful educational exchange between the two communities.
            </p>
          </div>
        </div>
      </section>

      {/* Educational Philosophy & Vision */}
      <section className="max-w-6xl mx-auto px-6 pb-20">
        <h2 className="text-3xl font-semibold text-brand-dark mb-8">
          Educational Philosophy & Vision
        </h2>

        <p className="text-brand-muted text-lg leading-relaxed mb-10">
          The program emphasizes structure, mutual respect, discipline, personal
          responsibility, and the development of a global perspective beyond the
          classroom. It is designed for students interested in leadership,
          entrepreneurship, international relations, business, education, and
          global affairs.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              title: "Structure & Clear Expectations",
              desc: "Organized frameworks that support student success and academic achievement",
            },
            {
              title: "Mutual Respect & Courtesy",
              desc: "Foundation of all interactions and relationships within the program",
            },
            {
              title: "Personal Responsibility & Growth",
              desc: "Empowering students to own their development and learning outcomes",
            },
            {
              title: "Global Perspective Development",
              desc: "Understanding interconnected world issues and cross-cultural dynamics",
            },
            {
              title: "Leadership & Entrepreneurship",
              desc: "Building confidence, initiative, and professional skills for the future",
            },
            {
              title: "International Relations Experience",
              desc: "Direct exposure to cross-cultural exchange and diplomacy",
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="bg-white rounded-lg border border-brand-border shadow-sm p-6"
            >
              <h3 className="font-semibold text-brand-dark mb-3">
                {item.title}
              </h3>
              <p className="text-sm text-brand-muted leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-brand-dark text-white py-16">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-semibold mb-6">
            Explore the Exchange Program
          </h2>

          <p className="text-lg text-brand-muted-light mb-10 max-w-2xl mx-auto leading-relaxed">
            Learn more about program structure, academic integration, student
            support, and how this exchange can expand your perspective of the
            world.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/program/overview"
              className="inline-flex items-center justify-center rounded-lg bg-brand-gold px-8 py-3 text-white font-semibold hover:opacity-90 transition"
            >
              View the Program
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-lg border border-white px-8 py-3 text-white font-semibold hover:bg-white hover:text-brand-dark transition"
            >
              Contact Us & Next Steps
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
