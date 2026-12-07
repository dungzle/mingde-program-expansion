import Link from "next/link";

export default function BudgetSummaryPage() {
  return (
    <main className="bg-brand-light">
      <section className="max-w-6xl mx-auto px-6 pt-16">
        <h1 className="text-3xl md:text-4xl font-semibold text-brand-dark">
          Sponsorship & Budget Summary
        </h1>

        <div className="mt-4 w-16 h-1 bg-brand-gold rounded-full" />

        <p className="mt-6 text-lg text-brand-muted">
          Transparent pricing and sponsorship opportunities for the
          Canada–Mingde Student Exchange Program.
        </p>
      </section>

      {/* Budget Overview */}
      <section className="max-w-6xl mx-auto px-6 my-12 md:my-16">
        <h2 className="text-2xl font-semibold mb-6">
          Detailed Expense Breakdown
        </h2>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {/* Hotel */}
          <div className="bg-white rounded-xl shadow-sm border border-brand-border p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-brand-gold/10 rounded-lg flex items-center justify-center">
                <span className="text-2xl">🏨</span>
              </div>
              <h3 className="font-semibold text-brand-dark text-lg">Hotel</h3>
            </div>
            <p className="text-brand-muted text-sm mb-4">
              Double occupancy shared 2-bed rooms for 2 students.
            </p>
            <p className="text-xl font-bold text-brand-gold">~$100/night</p>
          </div>

          {/* Day 5 Dinner */}
          <div className="bg-white rounded-xl shadow-sm border border-brand-border p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-brand-gold/10 rounded-lg flex items-center justify-center">
                <span className="text-2xl">🍜</span>
              </div>
              <h3 className="font-semibold text-brand-dark text-lg">
                Day 5 Immersive Dinner
              </h3>
            </div>
            <p className="text-brand-muted text-sm mb-4">
              Immersive dinner at Xuyan - Say Dunhuang.
            </p>
            <p className="text-xl font-bold text-brand-gold">$107 CAD</p>
          </div>

          {/* Day 7 Morning */}
          <div className="bg-white rounded-xl shadow-sm border border-brand-border p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-brand-gold/10 rounded-lg flex items-center justify-center">
                <span className="text-2xl">🏛️</span>
              </div>
              <h3 className="font-semibold text-brand-dark text-lg">
                Shanghai Museum East
              </h3>
            </div>
            <p className="text-brand-muted text-sm mb-4">
              Permanent general admission with valid passport.
            </p>
            <p className="text-xl font-bold text-brand-gold">FREE</p>
          </div>

          {/* Day 7 Afternoon */}
          <div className="bg-white rounded-xl shadow-sm border border-brand-border p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-brand-gold/10 rounded-lg flex items-center justify-center">
                <span className="text-2xl">🔬</span>
              </div>
              <h3 className="font-semibold text-brand-dark text-lg">
                Shanghai Science & Tech Museum
              </h3>
            </div>
            <p className="text-brand-muted text-sm mb-4">
              No. 3 Warehouse admission.
            </p>
            <p className="text-xl font-bold text-brand-gold">$40 CAD</p>
          </div>

          {/* Day 10 Dinner */}
          <div className="bg-white rounded-xl shadow-sm border border-brand-border p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-brand-gold/10 rounded-lg flex items-center justify-center">
                <span className="text-2xl">🦀</span>
              </div>
              <h3 className="font-semibold text-brand-dark text-lg">
                Li Bai Xie Specialty Crab Dinner
              </h3>
            </div>
            <p className="text-brand-muted text-sm mb-4">
              Specialty crab restaurant dinner.
            </p>
            <p className="text-xl font-bold text-brand-gold">$21–$36 CAD</p>
          </div>
        </div>
      </section>

      {/* Total Cost */}
      <section className="max-w-6xl mx-auto px-6 my-12 md:my-16 lg:my-20">
        <div className="bg-brand-gold/10 rounded-2xl border-2 border-brand-gold p-8 md:p-12">
          <h2 className="text-2xl font-semibold mb-4 text-brand-dark">
            Final Estimated Trip Price
          </h2>
          <p className="text-brand-muted mb-6">
            All-inclusive pricing covering accommodations, activities, meals,
            and program costs
          </p>
          <p className="text-5xl md:text-6xl font-bold text-brand-gold mb-4">
            $2,500 CAD
          </p>
          <p className="text-sm text-brand-muted mb-6">
            *Excludes personal spending such as souvenirs, gifts, and additional
            discretionary expenses
          </p>
          <div className="bg-white rounded-lg p-4 mt-6">
            <h3 className="font-semibold text-brand-dark mb-3">
              Personal Expenses (Recommended)
            </h3>
            <p className="text-lg font-bold text-brand-gold">$350–$400 CAD</p>
            <p className="text-sm text-brand-muted mt-2">
              Minimum recommended budget for souvenirs, gifts, and personal
              spending
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-brand-goldLight mt-12">
        <div className="max-w-5xl mx-auto px-6 py-16 text-center">
          <h2 className="text-2xl font-semibold mb-4">
            Interested in Sponsoring or Applying?
          </h2>

          <p className="text-brand-muted mb-8 mx-auto max-w-xl">
            Learn more about how you can support this life-changing educational
            experience.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-lg bg-brand-gold px-8 py-3 text-white font-medium hover:opacity-90 transition"
            >
              Get in Touch
            </Link>
            <Link
              href="/program/itinerary"
              className="inline-flex items-center justify-center rounded-lg border-2 border-brand-dark
                         px-8 py-3 text-brand-dark font-medium hover:bg-white transition"
            >
              View Itinerary & Transit
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
