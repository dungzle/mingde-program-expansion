import Link from "next/link";

export default function TravelTimelinePage() {
  return (
    <main className="bg-brand-light">
      {/* Intro */}
      <section className="max-w-6xl mx-auto px-6 pt-20 pb-14">
        <h1 className="text-3xl md:text-4xl font-semibold text-brand-dark">
          11-Day Itinerary & Transit Overview
        </h1>

        <div className="mt-4 w-16 h-1 bg-brand-gold rounded-full" />

        <p className="mt-6 text-base md:text-lg text-brand-muted">
          Your complete 11-day International Cultural & Educational Exchange
          experience. While specific times may be adjusted, every day has been
          carefully planned to maximize your learning and cultural immersion.
        </p>
      </section>

      {/* Transit Overview */}
      <section className="max-w-6xl mx-auto px-6 pb-16">
        <h2 className="text-xl md:text-2xl font-semibold mb-6">
          Transit Infrastructure
        </h2>

        <div className="space-y-4">
          {/* Outbound */}
          <div className="bg-white rounded-lg p-6 border-l-4 border-brand-gold">
            <div className="flex items-start gap-4">
              <div className="text-2xl font-bold text-brand-gold w-20">
                Day 1
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-brand-dark mb-2">Outbound</h3>
                <p className="text-sm text-brand-dark">
                  Victoria → Vancouver (ferry, 1h 40m) → Changsha (flight with
                  connection, ~20h)
                </p>
              </div>
            </div>
          </div>

          {/* Intercity */}
          <div className="bg-white rounded-lg p-6 border-l-4 border-brand-gold">
            <div className="flex items-start gap-4">
              <div className="text-2xl font-bold text-brand-gold w-20">
                Day 5
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-brand-dark mb-2">
                  Intercity
                </h3>
                <p className="text-sm text-brand-dark">
                  Changsha → Shanghai (high-speed train, 4.5–7h)
                </p>
              </div>
            </div>
          </div>

          {/* Return */}
          <div className="bg-white rounded-lg p-6 border-l-4 border-brand-gold">
            <div className="flex items-start gap-4">
              <div className="text-2xl font-bold text-brand-gold w-20">
                Day 11
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-brand-dark mb-2">Return</h3>
                <p className="text-sm text-brand-dark">
                  Shanghai → Vancouver (flight, 10h 30m) → Victoria (ferry, 1h
                  40m)
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 11-Day Itinerary */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <h2 className="text-xl md:text-2xl font-semibold mb-6">
          11-Day Comprehensive Schedule
        </h2>

        <div className="space-y-6">
          {/* Day 1 */}
          <div className="rounded-lg border border-brand-border bg-white overflow-hidden shadow-sm">
            <div className="bg-brand-goldLight px-6 py-4">
              <h3 className="text-lg font-semibold text-brand-dark">
                Day 1 | Travel Day — As the Journey Begins
              </h3>
            </div>
            <div className="px-6 py-4 text-brand-muted space-y-2">
              <p>• Ferry transfer from Victoria to Vancouver (1 hr 40 mins)</p>
              <p>
                • Flight to China with onward transit to Changsha (~20 hrs total
                duration)
              </p>
              <p>• Greet host families upon arrival in Changsha</p>
              <p className="font-medium text-brand-dark mt-4">Accommodation:</p>
              <p>Mingde High School Sponsored Host Family (Changsha)</p>
            </div>
          </div>

          {/* Day 2 */}
          <div className="rounded-lg border border-brand-border bg-white overflow-hidden shadow-sm">
            <div className="bg-brand-goldLight px-6 py-4">
              <h3 className="text-lg font-semibold text-brand-dark">
                Day 2 | Mingde School and Changsha
              </h3>
            </div>
            <div className="px-6 py-4 text-brand-muted space-y-2">
              <p>
                • Morning orientation, welcoming ceremony, and formal
                flag-raising at Mingde High School
              </p>
              <p>
                • Participate in a Tai Chi demonstration and an international
                arts exchange class
              </p>
              <p>• Group visit to Wuyi Square</p>
              <p className="font-medium text-brand-dark mt-4">Accommodation:</p>
              <p>Mingde High School Sponsored Host Family (Changsha)</p>
            </div>
          </div>

          {/* Day 3 */}
          <div className="rounded-lg border border-brand-border bg-white overflow-hidden shadow-sm">
            <div className="bg-brand-goldLight px-6 py-4">
              <h3 className="text-lg font-semibold text-brand-dark">
                Day 3 | Culture & Sport
              </h3>
            </div>
            <div className="px-6 py-4 text-brand-muted space-y-2">
              <p>
                • Guided exploration of the Hunan Museum (Provincial Museum)
              </p>
              <p>
                • Friendly athletic competition against Mingde High School
                students
              </p>
              <p>• Closing remarks and farewell ceremony at the school</p>
              <p className="font-medium text-brand-dark mt-4">Accommodation:</p>
              <p>Mingde High School Sponsored Host Family (Changsha)</p>
            </div>
          </div>

          {/* Day 4 */}
          <div className="rounded-lg border border-brand-border bg-white overflow-hidden shadow-sm">
            <div className="bg-brand-goldLight px-6 py-4">
              <h3 className="text-lg font-semibold text-brand-dark">
                Day 4 | Full Day with Host Family
              </h3>
            </div>
            <div className="px-6 py-4 text-brand-muted space-y-2">
              <p>
                • Full day dedicated to cultural immersion and daily life with
                the host family in Changsha
              </p>
              <p className="font-medium text-brand-dark mt-4">Accommodation:</p>
              <p>Mingde High School Sponsored Host Family (Changsha)</p>
            </div>
          </div>

          {/* Day 5 */}
          <div className="rounded-lg border border-brand-border bg-white overflow-hidden shadow-sm">
            <div className="bg-brand-goldLight px-6 py-4">
              <h3 className="text-lg font-semibold text-brand-dark">
                Day 5 | Transit to Shanghai & Immersive Dining
              </h3>
            </div>
            <div className="px-6 py-4 text-brand-muted space-y-2">
              <p>
                • High-speed train transfer from Changsha to Shanghai (4.5–7
                hrs)
              </p>
              <p>
                • Evening immersive dinner experience at Xuyan - Say Dunhuang
                (~$107 CAD)
              </p>
              <p className="font-medium text-brand-dark mt-4">Accommodation:</p>
              <p>Shanghai Hotel (TBD — Shared room)</p>
            </div>
          </div>

          {/* Day 6 */}
          <div className="rounded-lg border border-brand-border bg-white overflow-hidden shadow-sm">
            <div className="bg-brand-goldLight px-6 py-4">
              <h3 className="text-lg font-semibold text-brand-dark">
                Day 6 | Temples, Gardens, and Lanterns
              </h3>
            </div>
            <div className="px-6 py-4 text-brand-muted space-y-2">
              <p>
                • Morning: Exploration of the Jade Buddha Temple (Jing'an/Putuo)
              </p>
              <p>
                • Afternoon: Visit Yu Garden and shop through Yuyuan Old Street
              </p>
              <p>
                • Evening: Display of evening lantern lights and group dinner in
                the area
              </p>
              <p className="font-medium text-brand-dark mt-4">Accommodation:</p>
              <p>Shanghai Hotel (TBD — Shared room)</p>
            </div>
          </div>

          {/* Day 7 */}
          <div className="rounded-lg border border-brand-border bg-white overflow-hidden shadow-sm">
            <div className="bg-brand-goldLight px-6 py-4">
              <h3 className="text-lg font-semibold text-brand-dark">
                Day 7 | Museums, Modern Dining & Skyline
              </h3>
            </div>
            <div className="px-6 py-4 text-brand-muted space-y-2">
              <p>
                • Morning: Visit Shanghai Museum East (general admission $0 CAD
                with passport)
              </p>
              <p>
                • Afternoon: Tour the Shanghai Science and Technology Museum;
                lunch/dinner at No. 3 Warehouse (~$40 CAD)
              </p>
              <p>
                • Evening: Access the observation deck at the Oriental Pearl
                Tower for views of the Lujiazui skyline
              </p>
              <p className="font-medium text-brand-dark mt-4">Accommodation:</p>
              <p>Shanghai Hotel (TBD — Shared room)</p>
            </div>
          </div>

          {/* Day 8 */}
          <div className="rounded-lg border border-brand-border bg-white overflow-hidden shadow-sm">
            <div className="bg-brand-goldLight px-6 py-4">
              <h3 className="text-lg font-semibold text-brand-dark">
                Day 8 | East Nanjing Road & Culinary Highlights
              </h3>
            </div>
            <div className="px-6 py-4 text-brand-muted space-y-2">
              <p>• Morning: Cultural visit to Jing'an Temple</p>
              <p>
                • Afternoon: Supervised free time along East Nanjing Pedestrian
                Street
              </p>
              <p>
                • Dinner: Authentic local dining at Jia Jia Tang Bao (famous for
                traditional soup dumplings)
              </p>
              <p className="font-medium text-brand-dark mt-4">Accommodation:</p>
              <p>Shanghai Hotel (TBD — Shared room)</p>
            </div>
          </div>

          {/* Day 9 */}
          <div className="rounded-lg border border-brand-border bg-white overflow-hidden shadow-sm">
            <div className="bg-brand-goldLight px-6 py-4">
              <h3 className="text-lg font-semibold text-brand-dark">
                Day 9 | Historic Villages & Creative Districts
              </h3>
            </div>
            <div className="px-6 py-4 text-brand-muted space-y-2">
              <p>
                • Morning & Early Afternoon: Visit Qibao Old Village, featuring
                free time and a traditional wooden boat ride along the canal
              </p>
              <p>
                • Afternoon: Tour the M50 Art District; transfer to the Former
                French Concession and walk through Fuxing Park
              </p>
              <p>• Evening: Group free time followed by dinner</p>
              <p className="font-medium text-brand-dark mt-4">Accommodation:</p>
              <p>Shanghai Hotel (TBD — Shared room)</p>
            </div>
          </div>

          {/* Day 10 */}
          <div className="rounded-lg border border-brand-border bg-white overflow-hidden shadow-sm">
            <div className="bg-brand-goldLight px-6 py-4">
              <h3 className="text-lg font-semibold text-brand-dark">
                Day 10 | The Bund & Huangpu River Cruise
              </h3>
            </div>
            <div className="px-6 py-4 text-brand-muted space-y-2">
              <p>
                • Morning: Visit the Starbucks Reserve Roastery and West Nanjing
                Road featuring The Louis
              </p>
              <p>
                • Late Afternoon / Early Evening: Guided exploration and free
                time at The Bund
              </p>
              <p>
                • Evening: Specialty dinner at Li Bai Xie crab restaurant
                ($21–$36 CAD) followed by a night cruise along the Huangpu River
              </p>
              <p className="font-medium text-brand-dark mt-4">Accommodation:</p>
              <p>Shanghai Hotel (TBD — Shared room)</p>
            </div>
          </div>

          {/* Day 11 */}
          <div className="rounded-lg border border-brand-border bg-white overflow-hidden shadow-sm">
            <div className="bg-brand-goldLight px-6 py-4">
              <h3 className="text-lg font-semibold text-brand-dark">
                Day 11 | Return Transit to Canada
              </h3>
            </div>
            <div className="px-6 py-4 text-brand-muted space-y-2">
              <p>• Flight from Shanghai to Vancouver (10 hrs 30 mins)</p>
              <p>
                • BC Ferries connection back to Vancouver Island (1 hr 40 mins)
              </p>
              <p>• Parent/guardian arrival pick-up at Swartz Bay terminal</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-brand-goldLight">
        <div className="max-w-5xl mx-auto px-6 py-16 text-center">
          <h2 className="text-2xl font-semibold mb-4">
            Questions About Travel or Accommodation?
          </h2>

          <p className="text-brand-muted mb-8 max-w-xl mx-auto">
            We understand that travel and host family arrangements are important
            considerations for families. Please reach out if you would like
            further clarification.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/program/faqs"
              className="inline-flex items-center justify-center rounded-lg bg-brand-gold px-8 py-3 text-white font-medium hover:opacity-90 transition"
            >
              View FAQs
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-lg border-2 border-brand-dark
                         px-8 py-3 text-brand-dark font-medium hover:bg-white transition"
            >
              Contact Us & Next Steps
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
