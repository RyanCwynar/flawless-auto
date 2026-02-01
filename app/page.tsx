"use client";

import { useState } from "react";

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      {/* Demo Banner */}
      <div className="fixed top-0 left-0 right-0 bg-amber-500 text-white text-center py-2 px-4 text-sm font-medium z-[1001]">
        ✨ This is a free redesign mockup created by Byldr —{" "}
        <a href="https://ryancwynar.github.io" className="underline">
          Learn More
        </a>
      </div>

      {/* Navigation */}
      <nav className="fixed top-9 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <span className="text-xl font-bold text-slate-900">
                <span className="text-red-600">Flawless</span> Auto
              </span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#services" className="text-slate-600 hover:text-red-600 transition">
                Services
              </a>
              <a href="#about" className="text-slate-600 hover:text-red-600 transition">
                About
              </a>
              <a href="#reviews" className="text-slate-600 hover:text-red-600 transition">
                Reviews
              </a>
              <a href="#contact" className="text-slate-600 hover:text-red-600 transition">
                Contact
              </a>
            </div>
            <a
              href="tel:+15612790779"
              className="hidden md:inline-flex bg-red-600 text-white px-5 py-2.5 rounded-lg font-semibold hover:bg-red-700 transition"
            >
              (561) 279-0779
            </a>
            <button
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-4 py-3 space-y-2">
              <a href="#services" className="block py-2 text-slate-600">Services</a>
              <a href="#about" className="block py-2 text-slate-600">About</a>
              <a href="#reviews" className="block py-2 text-slate-600">Reviews</a>
              <a href="#contact" className="block py-2 text-slate-600">Contact</a>
              <a
                href="tel:+15612790779"
                className="block bg-red-600 text-white text-center py-3 rounded-lg font-semibold mt-3"
              >
                Call (561) 279-0779
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative pt-36 pb-20 md:pt-44 md:pb-28 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-40"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center bg-red-600/20 text-red-400 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <span className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></span>
              Family Owned Since 1998
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Expert Auto Repair<br />
              <span className="text-red-500">You Can Trust</span>
            </h1>
            <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
              ASE-certified mechanics delivering honest, reliable automotive service in Delray Beach for over 25 years.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+15612790779"
                className="bg-red-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-red-700 transition shadow-lg shadow-red-600/30"
              >
                📞 Call Now: (561) 279-0779
              </a>
              <a
                href="#services"
                className="border-2 border-white/30 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white/10 transition"
              >
                View Services
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-8 bg-slate-50 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="flex flex-col items-center">
              <div className="text-3xl mb-2">🏆</div>
              <div className="font-semibold text-slate-900">ASE Certified</div>
              <div className="text-sm text-slate-500">Master Technicians</div>
            </div>
            <div className="flex flex-col items-center">
              <div className="text-3xl mb-2">⭐</div>
              <div className="font-semibold text-slate-900">25+ Years</div>
              <div className="text-sm text-slate-500">Serving Delray Beach</div>
            </div>
            <div className="flex flex-col items-center">
              <div className="text-3xl mb-2">👨‍👩‍👧</div>
              <div className="font-semibold text-slate-900">Family Owned</div>
              <div className="text-sm text-slate-500">Local Business</div>
            </div>
            <div className="flex flex-col items-center">
              <div className="text-3xl mb-2">✅</div>
              <div className="font-semibold text-slate-900">Fair Pricing</div>
              <div className="text-sm text-slate-500">Honest Estimates</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Complete Auto Services
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              From routine maintenance to major repairs, our certified technicians handle it all with expertise and care.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: "🔧", title: "Engine Repair", desc: "Complete engine diagnostics and repair services" },
              { icon: "❄️", title: "A/C Service", desc: "Keep cool with our A/C repair and recharge" },
              { icon: "⚙️", title: "Transmission", desc: "Full transmission rebuilds and repairs" },
              { icon: "🛞", title: "Tires & Brakes", desc: "New tires, alignments, and brake service" },
              { icon: "🛢️", title: "Oil Change", desc: "Quick lube service with quality oils" },
              { icon: "🚗", title: "Complete Auto", desc: "Bumper to bumper auto care" },
              { icon: "🔩", title: "Custom Work", desc: "Specialty repairs and modifications" },
              { icon: "🚛", title: "Diesel Service", desc: "Diesel engine repair specialists" },
            ].map((service, i) => (
              <div
                key={i}
                className="bg-white border border-slate-200 rounded-xl p-6 hover:shadow-lg hover:border-red-200 transition group"
              >
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2 group-hover:text-red-600 transition">
                  {service.title}
                </h3>
                <p className="text-slate-600 text-sm">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Delray Beach's Trusted<br />
                <span className="text-red-500">Neighborhood Mechanic</span>
              </h2>
              <p className="text-slate-300 text-lg mb-6">
                At Flawless Automotive Repair, we're a family-owned, ASE-certified shop with old-fashioned values — like honesty and integrity. Since 1998, we've been treating our customers like family.
              </p>
              <p className="text-slate-300 mb-8">
                Whether your vehicle needs routine maintenance or emergency repair, you can trust our team of experts. We cater to our customers and you can count on us whenever your car or truck needs help.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="bg-slate-800 rounded-lg p-4 text-center">
                  <div className="text-3xl font-bold text-red-500">25+</div>
                  <div className="text-slate-400 text-sm">Years Experience</div>
                </div>
                <div className="bg-slate-800 rounded-lg p-4 text-center">
                  <div className="text-3xl font-bold text-red-500">5000+</div>
                  <div className="text-slate-400 text-sm">Happy Customers</div>
                </div>
                <div className="bg-slate-800 rounded-lg p-4 text-center">
                  <div className="text-3xl font-bold text-red-500">ASE</div>
                  <div className="text-slate-400 text-sm">Certified Shop</div>
                </div>
              </div>
            </div>
            <div className="bg-slate-800 rounded-2xl p-8">
              <div className="text-6xl mb-4">🔧</div>
              <h3 className="text-2xl font-bold mb-4">Why Choose Us?</h3>
              <ul className="space-y-3">
                {[
                  "ASE-certified master technicians",
                  "Honest, upfront pricing — no surprises",
                  "Family-owned for over 25 years",
                  "All makes and models welcome",
                  "Latest diagnostic equipment",
                  "Warranty on all repairs",
                ].map((item, i) => (
                  <li key={i} className="flex items-center">
                    <span className="text-green-400 mr-3">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              What Our Customers Say
            </h2>
            <div className="flex justify-center items-center gap-1 mb-2">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-yellow-400 text-2xl">★</span>
              ))}
            </div>
            <p className="text-slate-600">Trusted by thousands in Delray Beach</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Maria G.",
                text: "Finally found an honest mechanic! They fixed my car at a fair price and didn't try to upsell me on things I didn't need. Will definitely be back.",
              },
              {
                name: "Robert T.",
                text: "Been going here for 10 years. The team is professional, knowledgeable, and always treats me fairly. Highly recommend for any auto repair needs.",
              },
              {
                name: "Jennifer M.",
                text: "Fast, reliable service. They got my A/C fixed same day when I was dying in the Florida heat. Great family-owned shop!",
              },
            ].map((review, i) => (
              <div key={i} className="bg-white rounded-xl p-6 shadow-sm">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <span key={j} className="text-yellow-400">★</span>
                  ))}
                </div>
                <p className="text-slate-600 mb-4">"{review.text}"</p>
                <div className="font-semibold text-slate-900">{review.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-red-600 to-red-700 rounded-3xl p-8 md:p-12 text-white text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Get Your Car Fixed?
            </h2>
            <p className="text-xl text-red-100 mb-8 max-w-2xl mx-auto">
              Call us today or stop by our shop in Delray Beach. We'll get you back on the road quickly!
            </p>
            <div className="flex flex-col md:flex-row gap-4 justify-center items-center mb-10">
              <a
                href="tel:+15612790779"
                className="bg-white text-red-600 px-8 py-4 rounded-lg text-xl font-bold hover:bg-red-50 transition shadow-lg"
              >
                📞 (561) 279-0779
              </a>
              <a
                href="https://maps.google.com/?q=1+Linton+Blvd+Bay+20+Delray+Beach+FL"
                target="_blank"
                rel="noopener noreferrer"
                className="border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white/10 transition"
              >
                📍 Get Directions
              </a>
            </div>
            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-red-200 text-sm uppercase tracking-wide mb-1">Address</div>
                <div className="font-semibold">1 Linton Blvd, Bay 20<br />Delray Beach, FL 33444</div>
              </div>
              <div>
                <div className="text-red-200 text-sm uppercase tracking-wide mb-1">Hours</div>
                <div className="font-semibold">Mon-Fri: 8am - 5pm<br />Sat: 8am - 12pm</div>
              </div>
              <div>
                <div className="text-red-200 text-sm uppercase tracking-wide mb-1">Phone</div>
                <div className="font-semibold">(561) 279-0779</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <span className="text-xl font-bold">
                <span className="text-red-500">Flawless</span> Automotive Repair
              </span>
              <p className="text-slate-400 text-sm mt-1">Family Owned Since 1998</p>
            </div>
            <div className="text-slate-400 text-sm">
              © 2026 Flawless Automotive Repair. All rights reserved.
            </div>
          </div>
        </div>
      </footer>

      {/* Tracking Pixel */}
      <script
        dangerouslySetInnerHTML={{
          __html: `
            (function() {
              const params = new URLSearchParams(window.location.search);
              const ref = params.get('ref');
              if (ref) {
                const img = new Image();
                img.src = 'https://convex-actions.byldr.co/track?ref=' + encodeURIComponent(ref) + '&url=' + encodeURIComponent(window.location.href);
              }
            })();
          `,
        }}
      />
    </div>
  );
}
