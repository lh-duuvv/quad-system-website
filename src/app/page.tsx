import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="gradient-hero relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                The Solar Roof That Pays for Itself
              </h1>
              <p className="text-xl lg:text-2xl mb-8 text-teal-50">
                Replace your aging roof and start saving on energy bills from day one.
                The Quad Solar Roof System combines premium roofing with integrated solar
                at a price that makes sense.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <Link
                  href="/homeowners/quote"
                  className="bg-white text-[var(--primary)] px-8 py-4 rounded-lg font-semibold text-lg hover:bg-teal-50 transition-colors text-center shadow-lg"
                >
                  Get Your Free Roof Assessment
                </Link>
                <Link
                  href="/homeowners/calculator"
                  className="bg-[var(--accent)] text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-amber-500 transition-colors text-center shadow-lg"
                >
                  See How Much You Can Save
                </Link>
              </div>
            </div>

            {/* Visual Comparison */}
            <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 shadow-2xl">
              <h3 className="text-2xl font-bold text-[var(--secondary)] mb-6 text-center">
                Visual Comparison
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="bg-gray-200 rounded-lg p-6 mb-3 h-40 flex items-center justify-center border-2 border-gray-300">
                    <div className="text-gray-600">
                      <div className="font-semibold mb-2">Traditional Roof</div>
                      <div className="text-sm">Bulky panels</div>
                      <div className="text-sm">Visible gaps</div>
                      <div className="text-sm">High profile</div>
                    </div>
                  </div>
                  <p className="font-medium text-gray-700">Before: Traditional</p>
                </div>
                <div className="text-center">
                  <div className="bg-gradient-to-br from-teal-600 to-teal-800 rounded-lg p-6 mb-3 h-40 flex items-center justify-center border-2 border-teal-700 shadow-lg">
                    <div className="text-white">
                      <div className="font-semibold mb-2">Quad Solar Roof</div>
                      <div className="text-sm">Sleek design</div>
                      <div className="text-sm">Seamless</div>
                      <div className="text-sm">Low profile</div>
                    </div>
                  </div>
                  <p className="font-medium text-[var(--primary)]">After: Quad System</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-[var(--secondary)] mb-4">
              The Cost Equation Has Changed
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              For decades, solar meant expensive add-ons to your existing roof.
              Not anymore.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Traditional Approach */}
            <div className="bg-gray-50 rounded-2xl p-8 border-2 border-gray-200 relative">
              <div className="absolute -top-4 left-8 bg-gray-600 text-white px-4 py-2 rounded-full font-bold">
                THEN: Traditional
              </div>
              <div className="mt-6">
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between items-center pb-3 border-b border-gray-300">
                    <span className="text-lg">New Roof</span>
                    <span className="text-2xl font-bold text-gray-700">$15,000</span>
                  </div>
                  <div className="flex justify-between items-center pb-3 border-b border-gray-300">
                    <span className="text-lg">Bolt-on Solar</span>
                    <span className="text-2xl font-bold text-gray-700">$16,000</span>
                  </div>
                  <div className="flex justify-between items-center pt-3 border-t-2 border-gray-400">
                    <span className="text-xl font-bold">Total Cost</span>
                    <span className="text-3xl font-bold text-red-600">$31,000+</span>
                  </div>
                </div>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-start">
                    <span className="mr-2">×</span>
                    <span>Two separate installations</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">×</span>
                    <span>Higher total cost</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">×</span>
                    <span>Bulky appearance</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">×</span>
                    <span>Potential roof penetrations</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Quad Approach */}
            <div className="bg-gradient-to-br from-teal-50 to-teal-100 rounded-2xl p-8 border-2 border-[var(--primary)] relative shadow-xl">
              <div className="absolute -top-4 left-8 bg-[var(--primary)] text-white px-4 py-2 rounded-full font-bold">
                NOW: Quad Solar Roof
              </div>
              <div className="mt-6">
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between items-center pb-3 border-b border-teal-300">
                    <span className="text-lg">Quad Solar Roof</span>
                    <span className="text-2xl font-bold text-[var(--primary)]">$17,000</span>
                  </div>
                  <div className="flex justify-between items-center pb-3 border-b border-teal-300">
                    <span className="text-lg">Installation</span>
                    <span className="text-2xl font-bold text-[var(--primary)]">Included</span>
                  </div>
                  <div className="flex justify-between items-center pt-3 border-t-2 border-teal-600">
                    <span className="text-xl font-bold">Total Cost</span>
                    <span className="text-3xl font-bold text-[var(--success)]">$17,000</span>
                  </div>
                </div>
                <ul className="space-y-2 text-[var(--secondary)]">
                  <li className="flex items-start">
                    <span className="mr-2 text-[var(--success)]">✓</span>
                    <span>Single installation</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2 text-[var(--success)]">✓</span>
                    <span>45% lower total cost</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2 text-[var(--success)]">✓</span>
                    <span>Immediate energy savings</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2 text-[var(--success)]">✓</span>
                    <span>Lower total cost of ownership</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2 text-[var(--success)]">✓</span>
                    <span>Sleek, integrated design</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Banner */}
      <section className="bg-[var(--secondary)] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 text-center text-white">
            <div className="border-r-0 md:border-r border-teal-500 last:border-r-0">
              <div className="text-4xl lg:text-5xl font-bold text-[var(--primary-light)] mb-2">
                5 Million
              </div>
              <div className="text-lg lg:text-xl">
                Roofs replaced annually in the US
              </div>
            </div>
            <div className="border-r-0 md:border-r border-teal-500 last:border-r-0">
              <div className="text-4xl lg:text-5xl font-bold text-[var(--primary-light)] mb-2">
                10%+
              </div>
              <div className="text-lg lg:text-xl">
                Should be generating clean energy
              </div>
            </div>
            <div>
              <div className="text-4xl lg:text-5xl font-bold text-[var(--primary-light)] mb-2">
                8 Years
              </div>
              <div className="text-lg lg:text-xl">
                Payback period with Quad+ system
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Three-Column Benefits */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-[var(--secondary)] mb-4">
              Why Quad Solar Roofing?
            </h2>
            <p className="text-xl text-gray-600">
              Three reasons homeowners and contractors choose Quad
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Better Economics */}
            <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-[var(--primary)] rounded-lg flex items-center justify-center mb-6">
                <div className="text-white text-2xl font-bold">$</div>
              </div>
              <h3 className="text-2xl font-bold text-[var(--secondary)] mb-4">
                Better Economics
              </h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="text-[var(--primary)] mr-2 mt-1">•</span>
                  <span>45% less than traditional roof + bolt-on solar</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[var(--primary)] mr-2 mt-1">•</span>
                  <span>One installation means lower labor costs</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[var(--primary)] mr-2 mt-1">•</span>
                  <span>Immediate energy savings offset costs</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[var(--primary)] mr-2 mt-1">•</span>
                  <span>8-year payback period with Quad+ system</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[var(--primary)] mr-2 mt-1">•</span>
                  <span>Increases home value significantly</span>
                </li>
              </ul>
            </div>

            {/* Better Aesthetics */}
            <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-[var(--accent)] rounded-lg flex items-center justify-center mb-6">
                <div className="text-white text-2xl font-bold">★</div>
              </div>
              <h3 className="text-2xl font-bold text-[var(--secondary)] mb-4">
                Better Aesthetics
              </h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="text-[var(--accent)] mr-2 mt-1">•</span>
                  <span>Sleek, low-profile design looks like a premium roof</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[var(--accent)] mr-2 mt-1">•</span>
                  <span>No bulky panels or visible mounting hardware</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[var(--accent)] mr-2 mt-1">•</span>
                  <span>Seamless integration across entire roof surface</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[var(--accent)] mr-2 mt-1">•</span>
                  <span>Multiple color options to match home style</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[var(--accent)] mr-2 mt-1">•</span>
                  <span>HOA-friendly design in most communities</span>
                </li>
              </ul>
            </div>

            {/* Better Performance */}
            <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-[var(--success)] rounded-lg flex items-center justify-center mb-6">
                <div className="text-white text-2xl font-bold">⚡</div>
              </div>
              <h3 className="text-2xl font-bold text-[var(--secondary)] mb-4">
                Better Performance
              </h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="text-[var(--success)] mr-2 mt-1">•</span>
                  <span>22%+ efficiency solar cells for maximum output</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[var(--success)] mr-2 mt-1">•</span>
                  <span>Better thermal management than bolt-on panels</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[var(--success)] mr-2 mt-1">•</span>
                  <span>30-year warranty on solar components</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[var(--success)] mr-2 mt-1">•</span>
                  <span>Weather-resistant construction for durability</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[var(--success)] mr-2 mt-1">•</span>
                  <span>Optional battery integration for energy independence</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Homeowner Journey / Pricing Comparison */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-[var(--secondary)] mb-4">
              Three Options for Your New Roof
            </h2>
            <p className="text-xl text-gray-600">
              Compare your options and see the clear winner
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Option 1: Roof Only */}
            <div className="bg-white rounded-xl p-8 border-2 border-gray-200 hover:border-gray-300 transition-colors">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-[var(--secondary)] mb-2">
                  Option 1: Roof Only
                </h3>
                <p className="text-gray-600">Traditional asphalt shingles</p>
              </div>
              <div className="text-center mb-6">
                <div className="text-4xl font-bold text-gray-700 mb-2">$15,000</div>
                <div className="text-gray-600">or ~$70/month financed</div>
              </div>
              <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                <div className="text-center">
                  <div className="text-sm text-gray-600 mb-1">Monthly Energy Savings</div>
                  <div className="text-3xl font-bold text-gray-700">$0</div>
                </div>
              </div>
              <ul className="space-y-3 mb-6 text-gray-700">
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>New roof protection</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>No energy generation</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Rising utility bills continue</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>No environmental benefit</span>
                </li>
              </ul>
              <div className="text-center font-bold text-gray-700">
                Net Monthly Cost: <span className="text-red-600">+$70</span>
              </div>
            </div>

            {/* Option 2: Quad Solar Roof (RECOMMENDED) */}
            <div className="bg-gradient-to-br from-teal-50 to-teal-100 rounded-xl p-8 border-4 border-[var(--primary)] relative shadow-2xl transform scale-105">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-[var(--accent)] text-white px-6 py-2 rounded-full font-bold text-sm shadow-lg flex items-center">
                <span className="mr-2">★</span>
                RECOMMENDED
                <span className="ml-2">★</span>
              </div>
              <div className="text-center mb-6 mt-2">
                <h3 className="text-2xl font-bold text-[var(--secondary)] mb-2">
                  Option 2: Quad Solar Roof
                </h3>
                <p className="text-[var(--primary)] font-semibold">The smart choice</p>
              </div>
              <div className="text-center mb-6">
                <div className="text-4xl font-bold text-[var(--primary)] mb-2">$17,000</div>
                <div className="text-gray-700">or ~$90/month financed</div>
              </div>
              <div className="mb-6 p-4 bg-white rounded-lg border-2 border-[var(--primary)]">
                <div className="text-center">
                  <div className="text-sm text-gray-600 mb-1">Monthly Energy Savings</div>
                  <div className="text-3xl font-bold text-[var(--success)]">-$110</div>
                </div>
              </div>
              <ul className="space-y-3 mb-6 text-[var(--secondary)]">
                <li className="flex items-start">
                  <span className="text-[var(--success)] mr-2">✓</span>
                  <span className="font-medium">Premium roof + solar in one</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[var(--success)] mr-2">✓</span>
                  <span className="font-medium">Generate clean energy daily</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[var(--success)] mr-2">✓</span>
                  <span className="font-medium">Sleek, modern appearance</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[var(--success)] mr-2">✓</span>
                  <span className="font-medium">8-year payback period</span>
                </li>
              </ul>
              <div className="text-center font-bold text-[var(--secondary)] text-lg">
                Net Monthly Cost: <span className="text-[var(--success)] text-2xl">-$20</span>
              </div>
              <div className="mt-4 text-center text-sm text-[var(--primary)] font-semibold">
                Your roof PAYS YOU from month one!
              </div>
            </div>

            {/* Option 3: Traditional Roof + Bolt-on */}
            <div className="bg-white rounded-xl p-8 border-2 border-gray-200 hover:border-gray-300 transition-colors">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-[var(--secondary)] mb-2">
                  Option 3: Traditional + Bolt-on
                </h3>
                <p className="text-gray-600">Separate roof & solar systems</p>
              </div>
              <div className="text-center mb-6">
                <div className="text-4xl font-bold text-gray-700 mb-2">$31,000+</div>
                <div className="text-gray-600">or ~$150/month+ financed</div>
              </div>
              <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                <div className="text-center">
                  <div className="text-sm text-gray-600 mb-1">Monthly Energy Savings</div>
                  <div className="text-3xl font-bold text-[var(--success)]">-$110</div>
                </div>
              </div>
              <ul className="space-y-3 mb-6 text-gray-700">
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Two separate installations</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Similar energy generation</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Bulky, dated appearance</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Potential roof penetrations</span>
                </li>
              </ul>
              <div className="text-center font-bold text-gray-700">
                Net Monthly Cost: <span className="text-red-600">+$40</span>
              </div>
            </div>
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/homeowners/calculator"
              className="inline-block bg-[var(--primary)] text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-[var(--primary-dark)] transition-colors shadow-lg"
            >
              Calculate Your Exact Savings
            </Link>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-[var(--secondary)] mb-4">
              What People Are Saying
            </h2>
            <p className="text-xl text-gray-600">
              Real feedback from homeowners and contractors
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Homeowner Testimonial 1 */}
            <div className="bg-white rounded-xl p-8 shadow-lg">
              <div className="text-[var(--accent)] text-3xl mb-4">"</div>
              <p className="text-gray-700 mb-6 italic">
                We needed a new roof anyway, and Quad made the decision easy. Our electric
                bill went from $180/month to basically nothing. The roof looks amazing too -
                none of our neighbors even realized it was solar until we told them!
              </p>
              <div className="border-t pt-4">
                <div className="font-bold text-[var(--secondary)]">Sarah & Mike T.</div>
                <div className="text-sm text-gray-600">Portland, OR Homeowners</div>
              </div>
            </div>

            {/* Homeowner Testimonial 2 */}
            <div className="bg-white rounded-xl p-8 shadow-lg">
              <div className="text-[var(--accent)] text-3xl mb-4">"</div>
              <p className="text-gray-700 mb-6 italic">
                I was skeptical at first - solar roofs sounded expensive. But when I ran
                the numbers, Quad was actually cheaper than replacing my roof AND adding
                panels separately. Eight months in and we're already seeing the savings.
              </p>
              <div className="border-t pt-4">
                <div className="font-bold text-[var(--secondary)]">James Chen</div>
                <div className="text-sm text-gray-600">San Diego, CA Homeowner</div>
              </div>
            </div>

            {/* Contractor Testimonial */}
            <div className="bg-white rounded-xl p-8 shadow-lg">
              <div className="text-[var(--accent)] text-3xl mb-4">"</div>
              <p className="text-gray-700 mb-6 italic">
                As a roofing contractor for 20 years, Quad is a game-changer. Installation
                is straightforward, my crew learned it quickly, and homeowners love the
                results. It's opened up a whole new revenue stream for my business.
              </p>
              <div className="border-t pt-4">
                <div className="font-bold text-[var(--secondary)]">Tom Rodriguez</div>
                <div className="text-sm text-gray-600">Licensed Roofing Contractor</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technology Preview */}
      <section className="py-20 bg-[var(--secondary)]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              Powered by Quad+ Technology
            </h2>
            <p className="text-xl text-teal-100 mb-8 max-w-3xl mx-auto">
              Our integrated solar roof system combines premium roofing materials with
              high-efficiency solar cells, smart inverters, and optional battery storage.
              The result? A beautiful roof that generates clean energy for decades.
            </p>
            <div className="grid md:grid-cols-3 gap-6 mb-10">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                <div className="text-3xl font-bold text-[var(--primary-light)] mb-2">22%+</div>
                <div className="text-teal-100">Cell Efficiency</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                <div className="text-3xl font-bold text-[var(--primary-light)] mb-2">30 Years</div>
                <div className="text-teal-100">Solar Warranty</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                <div className="text-3xl font-bold text-[var(--primary-light)] mb-2">100%</div>
                <div className="text-teal-100">Energy Independence*</div>
              </div>
            </div>
            <Link
              href="/technology/quad-plus"
              className="inline-block bg-[var(--primary-light)] text-[var(--secondary)] px-8 py-4 rounded-lg font-semibold text-lg hover:bg-teal-400 transition-colors shadow-lg"
            >
              Learn About Quad+ Technology
            </Link>
            <p className="text-sm text-teal-200 mt-4">*With optional battery storage system</p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-br from-teal-600 to-teal-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Ready to Generate Your Own Clean Energy?
          </h2>
          <p className="text-xl lg:text-2xl mb-10 text-teal-50">
            Join thousands of homeowners who are saving money and helping the planet
            with a Quad Solar Roof. Get your free assessment today.
          </p>
          <Link
            href="/homeowners/quote"
            className="inline-block bg-white text-[var(--primary)] px-10 py-5 rounded-lg font-bold text-xl hover:bg-teal-50 transition-colors shadow-2xl"
          >
            Schedule Your Free Assessment
          </Link>
          <p className="text-sm text-teal-100 mt-6">
            No obligation. Get a custom quote in minutes.
          </p>
        </div>
      </section>
    </main>
  );
}
