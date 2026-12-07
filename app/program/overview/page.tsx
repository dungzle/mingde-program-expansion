import Image from "next/image";
import Link from "next/link";

export default function OverviewPage() {
  return (
    <main className="bg-brand-light">
      <section className="max-w-6xl mx-auto px-6 pt-20">
        <h1 className="text-3xl md:text-4xl font-semibold text-brand-dark">
          Program Overview
        </h1>

        <div className="mt-4 w-16 h-1 bg-brand-gold rounded-full" />

        <p className="mt-6 text-lg text-brand-muted">
          A structured academic and cultural exchange hosted by Mingde School in
          Changsha, designed to provide Canadian students with meaningful
          classroom participation and authentic cultural engagement.
        </p>
      </section>

      {/* Changsha Experience */}
      <section className="max-w-6xl mx-auto px-6 my-12 md:my-16 lg:my-20">
        <div className="mb-8">
          <h2 className="text-2xl font-semibold pb-4">
            Changsha — Cultural Exchange & Education{" "}
            <span className="text-brand-gold">(Days 1–4)</span>
          </h2>
          <p className="text-brand-muted">
            Immerse yourself in Changsha's rich cultural heritage and academic
            excellence at one of China's leading demonstration high schools.
            Begin your journey with formal ceremonies, authentic cultural
            experiences, and meaningful connections with local students. You'll
            stay with a Mingde High School Sponsored Host Family, experiencing
            authentic daily life and genuine cultural exchange in a real home
            environment.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {/* Mingde School Experience */}
          <div className="bg-white rounded-xl shadow-sm border border-brand-border overflow-hidden">
            <div className="relative h-56 w-full">
              <Image
                src="/raise-flag-ceremony.png"
                alt="Students attending a formal flag-raising ceremony at Mingde School"
                fill
                className="object-cover"
              />
            </div>

            <div className="p-6">
              <h3 className="font-medium text-brand-dark mb-2">
                Mingde School Activities
              </h3>
              <p className="text-sm text-brand-muted leading-relaxed">
                Formal orientation, welcoming ceremony, flag-raising ceremony,
                Tai Chi demonstration, international arts class, and a friendly
                sports match against Mingde students. Conclude with a farewell
                ceremony celebrating cross-cultural friendships.
              </p>
            </div>
          </div>

          {/* Local Culture & Attractions */}
          <div className="bg-white rounded-xl shadow-sm border border-brand-border overflow-hidden">
            <div className="relative h-56 w-full">
              <Image
                src="/hunan-provincial-museum.jpg"
                alt="Hunan Provincial Museum showcasing Han Dynasty artifacts including Lady Dai's tomb"
                fill
                className="object-cover"
              />
            </div>

            <div className="p-6">
              <h3 className="font-medium text-brand-dark mb-2">
                Cultural Landmarks
              </h3>
              <p className="text-sm text-brand-muted leading-relaxed">
                Explore Wuyi Square's modern urban energy and visit the Hunan
                Museum (Provincial Museum) to discover ancient Han Dynasty
                treasures and artifacts that showcase Changsha's historical
                significance.
              </p>
            </div>
          </div>

          {/* Homestay Experience */}
          <div className="bg-white rounded-xl shadow-sm border border-brand-border overflow-hidden">
            <div className="relative h-56 w-full">
              <Image
                src="/huangxing-road.jpg"
                alt="Wuyi Square and Huangxing Road Walking Street in Changsha at night"
                fill
                className="object-cover"
              />
            </div>

            <div className="p-6">
              <h3 className="font-medium text-brand-dark mb-2">
                Homestay & Local Life
              </h3>
              <p className="text-sm text-brand-muted leading-relaxed">
                Experience authentic daily life in a local Changsha homestay,
                sharing meals, customs, and genuine cultural exchange with your
                host family in a real home environment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Academic Participation */}
      <section className="max-w-6xl mx-auto px-6 my-12 md:my-16 lg:my-20">
        <h2 className="text-2xl font-semibold mb-4">
          Shanghai — Innovation, Culture & Global Perspective{" "}
          <span className="text-brand-gold">(Days 5–11)</span>
        </h2>

        <p className="text-brand-muted mb-6 leading-relaxed">
          Transfer via high-speed rail (4.5–7 hours) to China's most dynamic
          metropolis. Experience cutting-edge innovation, world-class museums,
          traditional culture, and contemporary lifestyle in one of Asia's most
          vibrant cities. You'll stay at a Shanghai Hotel with shared room
          accommodations, allowing you to connect with other participants while
          exploring this incredible destination.
        </p>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <div className="bg-white rounded-xl border border-brand-border shadow-sm overflow-hidden">
            <div className="relative h-56 w-full bg-gradient-to-br from-green-100 to-emerald-100 flex items-center justify-center">
              <div className="text-center">
                <Image
                  src="/Xuyan-SayDunhuang.jpg"
                  alt="Experience an immersive dinner at Xuyan - Say Dunhuang"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
            <div className="p-6">
              <h3 className="font-medium text-brand-dark mb-2">
                Traditional Culture & Art
              </h3>
              <p className="text-sm text-brand-muted leading-relaxed">
                Immersive dinner at Xuyan - Say Dunhuang, evening lantern
                displays, explore M50 Art District, and enjoy a traditional
                wooden boat ride at Qibao Old Village.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-brand-border shadow-sm overflow-hidden">
            <div className="relative h-56 w-full bg-gradient-to-br from-pink-100 to-red-100 flex items-center justify-center">
              <div className="text-center">
                <Image
                  src="/jingan-temple.jpg"
                  alt="Jing'an Temple - spiritual landmark in Shanghai"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
            <div className="p-6">
              <h3 className="font-medium text-brand-dark mb-2">
                Spiritual & Historical Sites
              </h3>
              <p className="text-sm text-brand-muted leading-relaxed">
                Visit Jing'an Temple, Jade Buddha Temple, and Yu Garden to
                experience Shanghai's spiritual landmarks and classical Chinese
                gardens.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-brand-border shadow-sm overflow-hidden">
            <div className="relative h-56 w-full bg-gradient-to-br from-orange-100 to-red-100 flex items-center justify-center">
              <Image
                src="/li-bai-xie.jpg"
                alt="Li Bai Xie specialty crab restaurant - authentic Shanghai cuisine"
                fill
                className="object-cover"
              />
            </div>
            <div className="p-6">
              <h3 className="font-medium text-brand-dark mb-2">
                Culinary Experiences
              </h3>
              <p className="text-sm text-brand-muted leading-relaxed">
                Savor authentic Shanghai cuisine at renowned local restaurants:
                specialty crab at Li Bai Xie and authentic soup dumplings at Jia
                Jia Tang Bao.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-brand-border shadow-sm overflow-hidden">
            <div className="relative h-56 w-full bg-gradient-to-br from-blue-100 to-cyan-100 flex items-center justify-center">
              <Image
                src="/shanghai-tech-museum.png"
                alt="Shanghai Science & Technology Museum showcasing innovation"
                fill
                className="object-cover"
              />
            </div>
            <div className="p-6">
              <h3 className="font-medium text-brand-dark mb-2">
                Museums & Innovation
              </h3>
              <p className="text-sm text-brand-muted leading-relaxed">
                Explore Shanghai Museum East and Shanghai Science & Technology
                Museum, then experience cutting-edge culture at No. 3 Warehouse
                - a futuristic sci-fi themed restaurant.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-brand-border shadow-sm overflow-hidden">
            <div className="relative h-56 w-full bg-gradient-to-br from-purple-100 to-indigo-100 flex items-center justify-center">
              <Image
                src="/west-nanjing-road.jpeg"
                alt="West Nanjing Road with luxury shopping district"
                fill
                className="object-cover"
              />
            </div>
            <div className="p-6">
              <h3 className="font-medium text-brand-dark mb-2">
                Shopping & Modern Shanghai
              </h3>
              <p className="text-sm text-brand-muted leading-relaxed">
                Experience upscale shopping at West Nanjing Road featuring The
                Louis luxury district, relax at the iconic Starbucks Reserve
                Roastery, and enjoy Fuxing Park's peaceful green spaces.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-brand-border shadow-sm overflow-hidden">
            <div className="relative h-56 w-full bg-gradient-to-br from-amber-100 to-yellow-100 flex items-center justify-center">
              <Image
                src="/shanghai-skyline.avif"
                alt="Views of The Bund and Pudong Skyline"
                fill
                className="object-cover"
              />
            </div>
            <div className="p-6">
              <h3 className="font-medium text-brand-dark mb-2">
                Riverside & Iconic Views
              </h3>
              <p className="text-sm text-brand-muted leading-relaxed">
                Ascend the Oriental Pearl Tower observation deck for panoramic
                views, stroll along The Bund's historic waterfront, and enjoy a
                scenic Huangpu River night cruise.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-brand-goldLight mt-12">
        <div className="max-w-5xl mx-auto px-6 py-16 text-center">
          <h2 className="text-2xl font-semibold mb-4">Ready to Learn More?</h2>

          <p className="text-brand-muted mb-8 mx-auto max-w-xl">
            Explore the budget details, itinerary, and answer to common
            questions about the program.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/program/itinerary"
              className="inline-flex items-center justify-center rounded-lg bg-brand-gold px-8 py-3 text-white font-medium hover:opacity-90 transition"
            >
              View Detailed Itinerary
            </Link>

            <Link
              href="/program/budget-summary"
              className="inline-flex items-center justify-center rounded-lg border-2 border-brand-dark
                         px-8 py-3 text-brand-dark font-medium hover:bg-white transition"
            >
              View Sponsorship & Budget
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
