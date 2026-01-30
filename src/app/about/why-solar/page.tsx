import Link from "next/link";

export default function WhySolarPage() {
  const marketFactors = [
    {
      title: "Rising Energy Costs",
      description: "Electricity prices have increased 30% over the past decade, outpacing inflation. Residential rates continue trending upward as utilities face infrastructure modernization costs.",
      stat: "30%",
      statLabel: "Price increase (2014-2024)",
    },
    {
      title: "Grid Challenges",
      description: "Aging infrastructure, extreme weather events, and capacity constraints are creating reliability concerns. Distributed generation reduces stress on transmission systems.",
      stat: "15M+",
      statLabel: "Households affected by outages annually",
    },
    {
      title: "AI & Data Center Demand",
      description: "The explosion of AI and data centers is driving unprecedented electricity demand growth. Residential solar frees up grid capacity for these critical loads.",
      stat: "2.5x",
      statLabel: "Projected demand growth by 2030",
    },
    {
      title: "Transmission Costs",
      description: "Up to 10% of electricity is lost in transmission. On-site generation eliminates these losses and reduces the need for costly infrastructure upgrades.",
      stat: "10%",
      statLabel: "Average transmission loss",
    },
  ];

  const environmentalImpacts = [
    {
      title: "Carbon Reduction",
      description: "A typical residential solar system offsets 3-4 tons of CO2 annually—equivalent to planting 100 trees or taking a car off the road.",
      icon: "🌍",
    },
    {
      title: "Clean Energy Goals",
      description: "Residential solar is critical to meeting state and federal carbon reduction targets. California aims for 50% renewable energy by 2030.",
      icon: "🎯",
    },
    {
      title: "Grid Decarbonization",
      description: "Distributed solar generation reduces reliance on peaker plants—the most carbon-intensive sources of electricity during high-demand periods.",
      icon: "⚡",
    },
    {
      title: "Sustainable Construction",
      description: "Building-integrated solar reduces material waste and embodied carbon compared to separate roofing and solar installations.",
      icon: "🏗️",
    },
  ];

  const economicBenefits = [
    {
      title: "Lower Total Cost of Ownership",
      description: "Integrated solar roofing reduces installation costs by 20-30% compared to separate roof + solar projects. Single warranty, single installation, single point of contact.",
      highlight: "20-30% cost savings",
    },
    {
      title: "Energy Independence",
      description: "Lock in energy costs for 25+ years. Protect against utility rate increases and reduce monthly operating expenses from day one.",
      highlight: "25+ year protection",
    },
    {
      title: "Home Value Increase",
      description: "Studies show solar increases home values by 4-6% on average. In competitive markets, solar is becoming a must-have amenity for buyers.",
      highlight: "4-6% value increase",
    },
    {
      title: "Grid Stability Benefits",
      description: "Distributed solar reduces peak demand, improves grid resilience, and can provide backup power when paired with storage systems.",
      highlight: "Enhanced resilience",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="gradient-hero text-white py-24 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Why Solar Roofing</h1>
          <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto">
            The convergence of economic, environmental, and energy security imperatives makes solar roofing an essential investment for modern homes
          </p>
        </div>
      </section>

      {/* Market Context Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
            Market Context
          </h2>
          <p className="text-xl text-muted text-center mb-12 max-w-3xl mx-auto">
            Multiple converging trends are driving unprecedented demand for distributed solar generation
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {marketFactors.map((factor, index) => (
              <div
                key={index}
                className="bg-white border border-border rounded-xl p-8 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-2xl font-bold text-gradient flex-1">
                    {factor.title}
                  </h3>
                  <div className="text-right ml-4">
                    <div className="text-3xl font-bold text-primary">
                      {factor.stat}
                    </div>
                    <div className="text-sm text-muted">
                      {factor.statLabel}
                    </div>
                  </div>
                </div>
                <p className="text-muted leading-relaxed">
                  {factor.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-muted-bg border border-border rounded-xl p-8">
            <h3 className="text-2xl font-semibold mb-4">
              Distributed Generation Advantage
            </h3>
            <p className="text-lg text-muted leading-relaxed">
              The shift toward distributed generation represents a fundamental transformation in how we think about electricity. Rather than relying on massive centralized power plants and extensive transmission infrastructure, residential solar enables homes to generate clean energy where it's consumed. This reduces grid stress, improves reliability, eliminates transmission losses, and creates a more resilient energy system capable of handling growing demand from electrification and AI infrastructure.
            </p>
          </div>
        </div>
      </section>

      {/* Environmental Impact Section */}
      <section className="py-20 px-4 bg-muted-bg">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
            Environmental Impact
          </h2>
          <p className="text-xl text-muted text-center mb-12 max-w-3xl mx-auto">
            Residential solar is essential to achieving carbon reduction goals and transitioning to clean energy
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {environmentalImpacts.map((impact, index) => (
              <div
                key={index}
                className="bg-white border border-border rounded-xl p-6 text-center hover:shadow-lg transition-shadow"
              >
                <div className="text-5xl mb-4">{impact.icon}</div>
                <h3 className="text-xl font-bold mb-3">{impact.title}</h3>
                <p className="text-muted text-sm leading-relaxed">
                  {impact.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-gradient-hero text-white rounded-xl p-8 md:p-12 text-center">
            <h3 className="text-3xl font-bold mb-4">
              The Clean Energy Transition Needs Residential Solar
            </h3>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
              With buildings accounting for 40% of U.S. energy consumption, residential solar roofing is one of the most impactful ways to reduce carbon emissions. Every solar roof installed brings us closer to a sustainable energy future.
            </p>
          </div>
        </div>
      </section>

      {/* Economic Case Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
            The Economic Case
          </h2>
          <p className="text-xl text-muted text-center mb-12 max-w-3xl mx-auto">
            Solar roofing delivers compelling financial benefits beyond environmental impact
          </p>

          <div className="space-y-6">
            {economicBenefits.map((benefit, index) => (
              <div
                key={index}
                className="bg-white border border-border rounded-xl p-8 hover:shadow-lg transition-shadow"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold mb-3 text-gradient">
                      {benefit.title}
                    </h3>
                    <p className="text-muted leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                  <div className="md:ml-8 flex-shrink-0">
                    <div className="bg-gradient-hero text-white px-6 py-3 rounded-lg text-center">
                      <div className="font-bold text-lg">
                        {benefit.highlight}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-success/10 border border-success rounded-xl p-8">
            <h3 className="text-2xl font-semibold mb-4 text-success">
              Total Cost of Ownership (TCO) Advantage
            </h3>
            <p className="text-lg text-foreground leading-relaxed mb-4">
              When evaluating solar roofing, it's essential to consider the total cost of ownership over the life of the system:
            </p>
            <ul className="list-disc list-inside space-y-2 text-foreground ml-4">
              <li><strong>Lower upfront costs:</strong> Integrated installation reduces labor and material expenses</li>
              <li><strong>Single warranty:</strong> One provider, one warranty, no finger-pointing between roofers and solar installers</li>
              <li><strong>Reduced maintenance:</strong> Fewer penetrations and integrated design minimize leak risks and service calls</li>
              <li><strong>Energy savings:</strong> Immediate reduction in utility bills that compounds over 25+ years</li>
              <li><strong>Incentives and tax credits:</strong> Federal ITC and state/local rebates can reduce costs by 30-50%</li>
            </ul>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-hero text-white">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Learn More About Quad+?
          </h2>
          <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
            Discover how our integrated solar roofing system delivers superior economics, aesthetics, and performance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/technology/quad-plus"
              className="inline-block bg-white text-primary px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-colors"
            >
              Explore Quad+ System
            </Link>
            <Link
              href="/about/contact"
              className="inline-block bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white/10 transition-colors"
            >
              Contact Sales
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
