export default function CaseStudiesPage() {
  const caseStudies = [
    {
      customerName: "The Morrison Family",
      location: "Denver, Colorado",
      type: "Residential",
      challenge:
        "High energy bills during winter months and desire to reduce carbon footprint while maintaining home aesthetics.",
      solution:
        "Installed a 8.5kW Quad Solar roofing system integrated seamlessly with existing architecture, including battery storage for peak demand management.",
      savingsPercent: 92,
      kWhProduced: "12,400 kWh annually",
      image: "residential",
    },
    {
      customerName: "Sunset Ridge Development",
      location: "Austin, Texas",
      type: "New Construction",
      challenge:
        "Developer needed energy-efficient solution for 24-home subdivision that met modern building codes and buyer expectations for sustainability.",
      solution:
        "Partnered with Quad Solar to install solar roofing on all new homes, providing turnkey solar-ready properties with financing options for buyers.",
      savingsPercent: 88,
      kWhProduced: "285,000 kWh annually (all homes)",
      image: "new-construction",
    },
    {
      customerName: "Pacific Coast Logistics",
      location: "San Diego, California",
      type: "Commercial",
      challenge:
        "Warehouse facility with 45,000 sq ft roof needed to reduce operating costs and meet corporate sustainability goals.",
      solution:
        "Deployed large-scale Quad Solar roofing system with advanced monitoring, resulting in significant energy cost reduction and RECs.",
      savingsPercent: 78,
      kWhProduced: "195,000 kWh annually",
      image: "commercial",
    },
    {
      customerName: "Mountain View Estates",
      location: "Asheville, North Carolina",
      type: "Regional",
      challenge:
        "Mixed sun exposure due to mountainous terrain and concern about system performance in variable weather conditions.",
      solution:
        "Custom-designed Quad Solar system with optimized panel placement and microinverters to maximize energy production despite challenging conditions.",
      savingsPercent: 85,
      kWhProduced: "16,800 kWh annually",
      image: "regional",
    },
  ];

  const categories = ["Residential", "New Construction", "Commercial", "Regional"];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="gradient-hero py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
            Case Studies
          </h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            Real results from real customers. See how Quad Solar roofing systems are
            transforming homes and businesses across the country.
          </p>
        </div>
      </section>

      {/* Category Filters */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 bg-white border-b border-border">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap gap-3 justify-center">
            <button className="px-6 py-2 bg-primary text-white font-semibold rounded-lg hover:bg-primary-dark transition-colors">
              All Projects
            </button>
            {categories.map((category) => (
              <button
                key={category}
                className="px-6 py-2 bg-white text-muted border border-border font-semibold rounded-lg hover:border-primary hover:text-primary transition-colors"
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies Grid */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {caseStudies.map((study, index) => (
              <div
                key={index}
                className="bg-white border border-border rounded-xl overflow-hidden hover:shadow-xl transition-shadow"
              >
                {/* Placeholder Image Area */}
                <div className="h-64 bg-gradient-to-br from-secondary/20 to-primary/30 flex items-center justify-center relative">
                  <svg
                    className="w-24 h-24 text-white/40"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                    />
                  </svg>
                  <div className="absolute top-4 right-4">
                    <span className="px-4 py-2 bg-white/90 backdrop-blur-sm text-primary font-semibold rounded-full text-sm">
                      {study.type}
                    </span>
                  </div>
                </div>

                <div className="p-8">
                  {/* Customer Info */}
                  <div className="mb-6">
                    <h3 className="text-2xl font-bold text-foreground mb-2">
                      {study.customerName}
                    </h3>
                    <p className="text-muted flex items-center gap-2">
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                      </svg>
                      {study.location}
                    </p>
                  </div>

                  {/* Challenge */}
                  <div className="mb-4">
                    <h4 className="text-sm font-bold text-secondary uppercase tracking-wide mb-2">
                      Challenge
                    </h4>
                    <p className="text-muted">{study.challenge}</p>
                  </div>

                  {/* Solution */}
                  <div className="mb-6">
                    <h4 className="text-sm font-bold text-secondary uppercase tracking-wide mb-2">
                      Solution
                    </h4>
                    <p className="text-muted">{study.solution}</p>
                  </div>

                  {/* Results */}
                  <div className="bg-muted-bg rounded-lg p-6">
                    <h4 className="text-sm font-bold text-secondary uppercase tracking-wide mb-4">
                      Results
                    </h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <div className="text-3xl font-bold text-success mb-1">
                          {study.savingsPercent}%
                        </div>
                        <div className="text-sm text-muted">Energy Savings</div>
                      </div>
                      <div>
                        <div className="text-3xl font-bold text-primary mb-1">
                          {study.kWhProduced.split(" ")[0]}
                        </div>
                        <div className="text-sm text-muted">
                          {study.kWhProduced.split(" ").slice(1).join(" ")}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-muted-bg">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Ready to Write Your Success Story?
          </h2>
          <p className="text-lg text-muted mb-8">
            Join hundreds of satisfied customers who have made the switch to Quad Solar
            roofing systems.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/homeowners/get-quote"
              className="px-8 py-4 bg-primary text-white font-semibold rounded-lg hover:bg-primary-dark transition-colors"
            >
              Get Your Free Quote
            </a>
            <a
              href="/contractors/partner"
              className="px-8 py-4 bg-white text-primary border-2 border-primary font-semibold rounded-lg hover:bg-primary hover:text-white transition-colors"
            >
              Become a Partner
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
