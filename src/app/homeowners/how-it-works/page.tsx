import Link from "next/link";

export const metadata = {
  title: "How It Works - Quad Solar Roofing",
  description:
    "Learn how Quad's integrated solar roofing system works. From free assessment to start saving, we make solar simple.",
};

export default function HowItWorksPage() {
  const steps = [
    {
      number: "01",
      title: "Free Assessment",
      description:
        "Our experts evaluate your roof's condition, energy needs, and solar potential. We'll analyze your current energy bills and provide a detailed proposal showing your projected savings and system specifications.",
    },
    {
      number: "02",
      title: "Custom Design",
      description:
        "We create a tailored solar roof design optimized for your home's architecture and energy goals. Our engineers ensure maximum energy production while maintaining aesthetic appeal that complements your home.",
    },
    {
      number: "03",
      title: "Professional Installation",
      description:
        "Our certified installers replace your roof with Quad's integrated solar roofing system. We handle all permits, inspections, and utility interconnection. Most installations complete in 3-5 days with minimal disruption.",
    },
    {
      number: "04",
      title: "Start Saving",
      description:
        "Once your system is activated, you'll immediately start generating clean energy and reducing your electricity bills. Monitor your production in real-time and enjoy decades of savings with our 25-year warranty.",
    },
  ];

  const comparisons = [
    {
      feature: "Installation",
      quad: "Single integrated system installed as your roof",
      traditional: "Separate roof + solar panel installation",
    },
    {
      feature: "Aesthetics",
      quad: "Sleek, uniform appearance built into roofing",
      traditional: "Bulky panels mounted on top of roof",
    },
    {
      feature: "Durability",
      quad: "Fewer penetration points, better weather seal",
      traditional: "Multiple roof penetrations, potential leak points",
    },
    {
      feature: "Cost",
      quad: "Same cost as roof + traditional solar",
      traditional: "Roof cost + solar panel system cost",
    },
    {
      feature: "Warranty",
      quad: "Single 25-year comprehensive warranty",
      traditional: "Separate warranties for roof and solar",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="gradient-hero py-20 px-4 text-white">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="mb-6 text-4xl font-bold md:text-5xl lg:text-6xl">
            How Quad Solar Roofing Works
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-gray-200 md:text-xl">
            From your first consultation to decades of energy savings, we make
            going solar simple and seamless.
          </p>
        </div>
      </section>

      {/* 4-Step Process */}
      <section className="bg-white py-16 px-4">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl">
              Your Journey to Solar
            </h2>
            <p className="text-lg text-gray-600">
              Four simple steps from consultation to energy independence
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {steps.map((step, index) => (
              <div
                key={index}
                className="group relative rounded-xl border border-border bg-white p-8 shadow-sm transition-all hover:shadow-lg"
              >
                <div className="mb-4 inline-block rounded-full bg-primary/10 px-4 py-2">
                  <span className="text-2xl font-bold text-primary">
                    {step.number}
                  </span>
                </div>
                <h3 className="mb-3 text-2xl font-semibold text-gray-900">
                  {step.title}
                </h3>
                <p className="leading-relaxed text-gray-600">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What Makes Quad Different */}
      <section className="bg-muted-bg py-16 px-4">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl">
              What Makes Quad Different
            </h2>
            <p className="text-lg text-gray-600">
              Why integrated solar roofing beats traditional bolt-on panels
            </p>
          </div>

          <div className="overflow-hidden rounded-xl bg-white shadow-md">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-primary text-white">
                    <th className="px-6 py-4 text-left text-sm font-semibold">
                      Feature
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold">
                      Quad Integrated Solar
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold">
                      Traditional Bolt-On
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {comparisons.map((comparison, index) => (
                    <tr
                      key={index}
                      className={`border-t border-border ${
                        index % 2 === 0 ? "bg-gray-50" : "bg-white"
                      }`}
                    >
                      <td className="px-6 py-4 font-semibold text-gray-900">
                        {comparison.feature}
                      </td>
                      <td className="px-6 py-4 text-gray-700">
                        {comparison.quad}
                      </td>
                      <td className="px-6 py-4 text-gray-600">
                        {comparison.traditional}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <div className="rounded-lg bg-white p-6 shadow-sm">
              <div className="mb-3 text-3xl font-bold text-primary">
                50%
              </div>
              <h3 className="mb-2 text-lg font-semibold text-gray-900">
                Fewer Leak Points
              </h3>
              <p className="text-sm text-gray-600">
                Integrated design means fewer roof penetrations and better
                weather protection
              </p>
            </div>
            <div className="rounded-lg bg-white p-6 shadow-sm">
              <div className="mb-3 text-3xl font-bold text-primary">
                25 Years
              </div>
              <h3 className="mb-2 text-lg font-semibold text-gray-900">
                Comprehensive Warranty
              </h3>
              <p className="text-sm text-gray-600">
                Single warranty covers both roofing and solar components for
                complete peace of mind
              </p>
            </div>
            <div className="rounded-lg bg-white p-6 shadow-sm">
              <div className="mb-3 text-3xl font-bold text-primary">
                $0
              </div>
              <h3 className="mb-2 text-lg font-semibold text-gray-900">
                Extra Cost vs Traditional
              </h3>
              <p className="text-sm text-gray-600">
                Same total investment as replacing your roof and adding
                traditional solar panels
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="gradient-primary py-16 px-4 text-white">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">
            Ready to Get Started?
          </h2>
          <p className="mb-8 text-lg text-gray-100">
            Get your free assessment and discover how much you can save with
            Quad solar roofing.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/homeowners/quote"
              className="rounded-full bg-white px-8 py-3 font-semibold text-primary transition-all hover:bg-gray-100 hover:shadow-lg"
            >
              Get Your Free Quote
            </Link>
            <Link
              href="/homeowners/calculator"
              className="rounded-full border-2 border-white px-8 py-3 font-semibold text-white transition-all hover:bg-white/10"
            >
              Calculate Your Savings
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
