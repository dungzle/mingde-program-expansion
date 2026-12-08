import Link from "next/link";

export default function StudentLifePage() {
  return (
    <main className="bg-brand-light">
      {/* Intro */}
      <section className="max-w-6xl mx-auto px-6 pt-20 pb-12">
        <h1 className="text-3xl md:text-4xl font-semibold text-brand-dark">
          Student Life, Safety & Supervision
        </h1>

        {/* gold accent line */}
        <div className="mt-4 w-16 h-1 bg-brand-gold rounded-full" />

        <p className="mt-6 text-base md:text-lg text-brand-muted max-w-2xl">
          Daily routines, attentive supervision, and consistent communication
          help students feel safe, supported, and ready to learn while studying
          at Mingde School.
        </p>
      </section>

      {/* Key Information Section */}
      <section className="max-w-6xl mx-auto px-6 pb-20">
        {/* A. Accommodation & Chaperone Structure */}
        <div className="mb-16">
          <h3 className="text-xl font-semibold text-brand-dark mb-8">
            Accommodation & Chaperone Structure
          </h3>

          {/* Accommodation Options Grid */}
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            {/* Changsha */}
            <div className="border border-brand-border rounded-xl p-6">
              <h4 className="font-semibold text-brand-dark text-lg px-4">
                Changsha
              </h4>
              <div className="bg-brand-light rounded-lg p-4">
                <p className="text-brand-dark">
                  Fully sponsored homestay lodging managed through Mingde High
                  School.
                </p>
              </div>
            </div>

            {/* Shanghai */}
            <div className="border border-brand-border rounded-xl p-6">
              <h4 className="font-semibold text-brand-dark text-lg px-4">
                Shanghai
              </h4>
              <div className="bg-brand-light rounded-lg p-4 pb-0">
                <p className="text-brand-dark pb-0">
                  Twin-share hotel accommodation (standard 2-bed room layout).
                </p>
              </div>
            </div>
          </div>

          {/* Supervision Model */}
          <div className="border border-brand-border rounded-xl p-6">
            <h4 className="font-semibold text-brand-dark text-lg px-4">
              Supervision Model
            </h4>
            <p className="text-brand-dark p-4 pb-2">
              Professional chaperones funded by Mingde oversee all transit and
              scheduled program elements, operating alongside Mingde
              International Department teachers and bilingual staff.
            </p>
          </div>
        </div>

        {/* B. Daily Life & Peer Engagement */}
        <div>
          <h3 className="text-xl font-semibold text-brand-dark mb-8">
            Daily Life & Peer Engagement
          </h3>

          <div className="space-y-6">
            {/* Homestay & Integration */}
            <div className="border border-brand-border rounded-xl p-6">
              <h4 className="font-semibold text-brand-dark text-lg px-4">
                Homestay & Integration
              </h4>
              <p className="text-brand-dark p-4 pb-2">
                Shared daily routines with Changsha families, direct
                peer-pairing with Mingde High School students, joint educational
                workshops, athletic matches, and structured cultural exchanges.
              </p>
            </div>

            {/* Group Management */}
            <div className="border border-brand-border rounded-xl p-6">
              <h4 className="font-semibold text-brand-dark text-lg px-4">
                Group Management
              </h4>
              <p className="text-brand-dark p-4 pb-2">
                Balanced itinerary combining educational activities, group
                sightseeing, and supervised free movement.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Reassurance & CTA */}
      <section className="bg-brand-goldLight">
        <div className="max-w-5xl mx-auto px-6 py-16 text-center">
          <h2 className="text-2xl font-semibold mb-4">
            Clear Communication and Ongoing Support
          </h2>

          <p className="text-brand-muted mb-8 max-w-xl mx-auto">
            Families receive regular updates and have access to responsive
            support throughout the student’s experience at Mingde.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-lg bg-brand-gold px-8 py-3 text-white font-medium hover:opacity-90 transition"
            >
              Contact & Next Steps
            </Link>

            <Link
              href="/program/overview"
              className="text-brand-blue font-medium hover:underline"
            >
              Explore the Program
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
