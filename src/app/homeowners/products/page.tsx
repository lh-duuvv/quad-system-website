import Link from "next/link";

export const metadata = {
  title: "Products & Pricing - Quad Solar Roofing",
  description:
    "Explore Quad+ System specifications, transparent pricing, financing options, and available add-ons for your solar roof.",
};

export default function ProductsPage() {
  const specs = [
    { label: "Power Output", value: "350-400W per tile" },
    { label: "Efficiency", value: "22.3%" },
    { label: "Temperature Coefficient", value: "-0.29%/°C" },
    { label: "Wind Rating", value: "Up to 130 mph" },
    { label: "Fire Rating", value: "Class A" },
    { label: "Hail Rating", value: "Class 4" },
  ];

  const warranty = [
    { type: "Product Warranty", term: "25 years" },
    { type: "Performance Warranty", term: "25 years (90% output)" },
    { type: "Weatherproofing", term: "25 years" },
    { type: "Workmanship", term: "10 years" },
  ];

  const certifications = [
    "UL 1703 (Solar Modules)",
    "UL 2703 (Mounting Systems)",
    "IEC 61215 (Crystalline Silicon)",
    "IEC 61730 (Module Safety)",
    "ISO 9001:2015 (Quality Management)",
  ];

  const costBreakdown = [
    {
      category: "Solar Tiles",
      description: "Quad+ integrated solar roofing tiles",
      percentage: "35-40%",
    },
    {
      category: "Non-PV Roofing Materials",
      description: "Edge tiles, underlayment, flashing, ventilation",
      percentage: "15-20%",
    },
    {
      category: "Balance of System",
      description: "Inverter, wiring, racking, monitoring",
      percentage: "20-25%",
    },
    {
      category: "Roofing Labor",
      description: "Professional installation and tear-off",
      percentage: "15-20%",
    },
    {
      category: "Electrical Labor",
      description: "System wiring and utility interconnection",
      percentage: "10-15%",
    },
  ];

  const financingOptions = [
    {
      name: "Cash Purchase",
      description: "Lowest total cost with immediate ownership",
      benefits: [
        "Maximum lifetime savings",
        "All incentives and rebates",
        "No interest payments",
      ],
    },
    {
      name: "Solar Loan",
      description: "0-2.99% APR, 10-25 year terms",
      benefits: [
        "No money down options",
        "Fixed monthly payments",
        "Own your system from day one",
      ],
    },
    {
      name: "Home Equity",
      description: "HELOC or home equity loan",
      benefits: [
        "Potentially tax-deductible interest",
        "Flexible repayment terms",
        "Lower rates than personal loans",
      ],
    },
  ];

  const addOns = [
    {
      name: "Battery Storage",
      price: "$8,000 - $15,000",
      description:
        "Store excess energy for use at night or during outages. Available in 10-20 kWh capacities with 10-year warranty.",
      features: [
        "Backup power during outages",
        "Time-of-use optimization",
        "Increase energy independence",
      ],
    },
    {
      name: "Advanced Monitoring",
      price: "$500 - $1,200",
      description:
        "Real-time production tracking, consumption analysis, and performance alerts via mobile app and web portal.",
      features: [
        "Tile-level monitoring",
        "Historical data analysis",
        "Automated alerts",
      ],
    },
    {
      name: "Extended Warranty",
      price: "$1,500 - $3,000",
      description:
        "Extend your workmanship warranty from 10 to 25 years for complete peace of mind throughout the system lifetime.",
      features: [
        "Full 25-year coverage",
        "Priority service",
        "Transferable to new homeowners",
      ],
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="gradient-hero py-20 px-4 text-white">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="mb-6 text-4xl font-bold md:text-5xl lg:text-6xl">
            Products & Pricing
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-gray-200 md:text-xl">
            Premium solar roofing with transparent pricing. No hidden fees, no
            surprises.
          </p>
        </div>
      </section>

      {/* Quad+ System Overview */}
      <section className="bg-white py-16 px-4">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl">
              The Quad+ System
            </h2>
            <p className="text-lg text-gray-600">
              Engineered for performance, built to last
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            {/* Specifications */}
            <div className="rounded-xl border border-border bg-white p-8 shadow-sm">
              <h3 className="mb-6 text-2xl font-semibold text-gray-900">
                Technical Specifications
              </h3>
              <div className="space-y-4">
                {specs.map((spec, index) => (
                  <div
                    key={index}
                    className="flex justify-between border-b border-border pb-3"
                  >
                    <span className="font-medium text-gray-700">
                      {spec.label}
                    </span>
                    <span className="font-semibold text-gray-900">
                      {spec.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Warranty */}
            <div className="rounded-xl border border-border bg-white p-8 shadow-sm">
              <h3 className="mb-6 text-2xl font-semibold text-gray-900">
                Comprehensive Warranty
              </h3>
              <div className="space-y-4">
                {warranty.map((item, index) => (
                  <div
                    key={index}
                    className="flex justify-between border-b border-border pb-3"
                  >
                    <span className="font-medium text-gray-700">
                      {item.type}
                    </span>
                    <span className="font-semibold text-primary">
                      {item.term}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Materials & Certifications */}
          <div className="mt-8 rounded-xl bg-muted-bg p-8">
            <h3 className="mb-4 text-xl font-semibold text-gray-900">
              Materials & Certifications
            </h3>
            <div className="mb-4">
              <p className="mb-2 font-medium text-gray-700">Materials:</p>
              <p className="text-gray-600">
                Monocrystalline silicon cells, tempered glass front sheet,
                reinforced polymer backing, aluminum frame, EPDM weatherproof
                gaskets
              </p>
            </div>
            <div>
              <p className="mb-2 font-medium text-gray-700">Certifications:</p>
              <div className="flex flex-wrap gap-2">
                {certifications.map((cert, index) => (
                  <span
                    key={index}
                    className="rounded-full bg-white px-3 py-1 text-sm font-medium text-gray-700"
                  >
                    {cert}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Transparency */}
      <section className="bg-muted-bg py-16 px-4">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl">
              Transparent Pricing
            </h2>
            <p className="text-lg text-gray-600">
              Understand exactly where your investment goes
            </p>
          </div>

          <div className="mb-8 rounded-xl bg-white p-8 shadow-sm">
            <div className="mb-6">
              <h3 className="mb-2 text-2xl font-semibold text-gray-900">
                Average System Cost: $35,000 - $55,000
              </h3>
              <p className="text-gray-600">
                For a typical 2,000 sq ft home with 8-10 kW system
              </p>
            </div>

            <div className="space-y-4">
              {costBreakdown.map((item, index) => (
                <div
                  key={index}
                  className="rounded-lg border border-border bg-gray-50 p-4"
                >
                  <div className="mb-2 flex items-center justify-between">
                    <h4 className="text-lg font-semibold text-gray-900">
                      {item.category}
                    </h4>
                    <span className="text-lg font-bold text-primary">
                      {item.percentage}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl bg-primary p-8 text-white">
            <h3 className="mb-4 text-2xl font-semibold">
              Federal Tax Credit (30%)
            </h3>
            <p className="mb-4 text-lg">
              The federal Investment Tax Credit (ITC) covers 30% of your total
              system cost through 2032.
            </p>
            <div className="rounded-lg bg-white/10 p-4">
              <p className="text-lg">
                <strong>Example:</strong> $45,000 system cost - $13,500 tax
                credit ={" "}
                <span className="text-2xl font-bold text-accent">
                  $31,500 net cost
                </span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Financing Options */}
      <section className="bg-white py-16 px-4">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl">
              Flexible Financing Options
            </h2>
            <p className="text-lg text-gray-600">
              Choose the payment plan that works for your budget
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {financingOptions.map((option, index) => (
              <div
                key={index}
                className="rounded-xl border border-border bg-white p-6 shadow-sm transition-all hover:shadow-md"
              >
                <h3 className="mb-2 text-xl font-semibold text-gray-900">
                  {option.name}
                </h3>
                <p className="mb-4 text-sm text-gray-600">
                  {option.description}
                </p>
                <ul className="space-y-2">
                  {option.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-start text-sm">
                      <svg
                        className="mr-2 mt-0.5 h-4 w-4 flex-shrink-0 text-success"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      <span className="text-gray-700">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Add-ons */}
      <section className="bg-muted-bg py-16 px-4">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl">
              Available Add-ons
            </h2>
            <p className="text-lg text-gray-600">
              Enhance your system with these optional upgrades
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {addOns.map((addon, index) => (
              <div
                key={index}
                className="rounded-xl border border-border bg-white p-6 shadow-sm"
              >
                <div className="mb-4">
                  <h3 className="mb-2 text-xl font-semibold text-gray-900">
                    {addon.name}
                  </h3>
                  <div className="text-2xl font-bold text-primary">
                    {addon.price}
                  </div>
                </div>
                <p className="mb-4 text-sm text-gray-600">
                  {addon.description}
                </p>
                <ul className="space-y-2">
                  {addon.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start text-sm">
                      <svg
                        className="mr-2 mt-0.5 h-4 w-4 flex-shrink-0 text-primary"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="gradient-primary py-16 px-4 text-white">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">
            Ready to See Your Custom Pricing?
          </h2>
          <p className="mb-8 text-lg text-gray-100">
            Use our calculator to estimate your costs and savings, or get a
            detailed quote from our team.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/homeowners/calculator"
              className="rounded-full bg-white px-8 py-3 font-semibold text-primary transition-all hover:bg-gray-100 hover:shadow-lg"
            >
              Calculate Your Savings
            </Link>
            <Link
              href="/homeowners/quote"
              className="rounded-full border-2 border-white px-8 py-3 font-semibold text-white transition-all hover:bg-white/10"
            >
              Get Your Free Quote
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
