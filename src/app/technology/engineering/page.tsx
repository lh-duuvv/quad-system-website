import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Engineering & Testing | Technology | Quad",
  description:
    "Learn about Quad's rigorous engineering standards, testing protocols, and quality assurance processes that ensure every solar roof system performs at the highest level.",
};

export default function EngineeringPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="gradient-hero py-24 px-6 text-white">
        <div className="mx-auto max-w-7xl">
          <h1 className="mb-6 text-5xl font-bold lg:text-6xl">
            Engineering & Testing
          </h1>
          <p className="max-w-2xl text-xl text-gray-200">
            Every Quad+ tile is engineered to the highest standards and
            rigorously tested to ensure decades of reliable performance in any
            climate.
          </p>
        </div>
      </section>

      {/* Quality Standards */}
      <section className="bg-white py-20 px-6">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-4 text-4xl font-bold text-foreground">
            Quality Standards
          </h2>
          <p className="mb-12 max-w-3xl text-lg text-muted">
            Our manufacturing and quality processes ensure that every Quad+
            system meets the stringent requirements expected by homeowners,
            contractors, and building inspectors.
          </p>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-lg border border-border bg-muted-bg p-6">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-white">
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
              </div>
              <h3 className="mb-3 text-xl font-semibold text-foreground">
                Intertek Certified
              </h3>
              <p className="text-muted">
                Third-party testing and certification by Intertek, a globally
                recognized leader in quality assurance and safety testing for
                building products.
              </p>
            </div>

            <div className="rounded-lg border border-border bg-muted-bg p-6">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-white">
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
                  />
                </svg>
              </div>
              <h3 className="mb-3 text-xl font-semibold text-foreground">
                Advanced Material Science
              </h3>
              <p className="text-muted">
                Tempered glass and powder-coated metal construction developed
                through extensive material research and environmental simulation
                testing.
              </p>
            </div>

            <div className="rounded-lg border border-border bg-muted-bg p-6">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-white">
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9"
                  />
                </svg>
              </div>
              <h3 className="mb-3 text-xl font-semibold text-foreground">
                US-Based Assembly & Testing
              </h3>
              <p className="text-muted">
                100% of final assembly and quality testing performed in the
                United States, ensuring consistent quality control and rapid
                supply chain response.
              </p>
            </div>

            <div className="rounded-lg border border-border bg-muted-bg p-6">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-white">
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
                  />
                </svg>
              </div>
              <h3 className="mb-3 text-xl font-semibold text-foreground">
                ISO 9001 Processes
              </h3>
              <p className="text-muted">
                Manufacturing processes adhere to international quality
                management standards, with documented procedures and continuous
                improvement protocols.
              </p>
            </div>

            <div className="rounded-lg border border-border bg-muted-bg p-6">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-white">
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <h3 className="mb-3 text-xl font-semibold text-foreground">
                NEC Compliance
              </h3>
              <p className="text-muted">
                Full compliance with National Electrical Code 2017 and 2020
                requirements, including module-level rapid shutdown for
                firefighter safety.
              </p>
            </div>

            <div className="rounded-lg border border-border bg-muted-bg p-6">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-white">
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="mb-3 text-xl font-semibold text-foreground">
                Accelerated Life Testing
              </h3>
              <p className="text-muted">
                Components undergo accelerated aging simulations equivalent to
                30+ years of real-world exposure, validating long-term
                durability claims.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testing Protocols */}
      <section className="bg-muted-bg py-20 px-6">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-4 text-4xl font-bold text-foreground">
            Testing Protocols
          </h2>
          <p className="mb-12 max-w-3xl text-lg text-muted">
            Every Quad+ tile undergoes a comprehensive battery of tests before
            leaving our facility. Here are the key tests our products must pass.
          </p>

          <div className="space-y-8">
            {/* Weather Testing */}
            <div className="rounded-xl border border-border bg-white p-8">
              <h3 className="mb-6 text-2xl font-bold text-primary">
                Environmental & Weather Testing
              </h3>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                <div>
                  <h4 className="mb-2 font-semibold text-foreground">
                    Hail Impact
                  </h4>
                  <p className="mb-2 text-muted">
                    Class 4 rated - withstands 2-inch diameter steel ball
                    impacts dropped from 20 feet
                  </p>
                  <div className="text-sm font-semibold text-success">
                    Exceeds UL 2218
                  </div>
                </div>
                <div>
                  <h4 className="mb-2 font-semibold text-foreground">
                    Wind Uplift
                  </h4>
                  <p className="mb-2 text-muted">
                    Tested to 110 mph wind speeds with no displacement or
                    structural compromise
                  </p>
                  <div className="text-sm font-semibold text-success">
                    Exceeds ASTM D3161
                  </div>
                </div>
                <div>
                  <h4 className="mb-2 font-semibold text-foreground">
                    Thermal Cycling
                  </h4>
                  <p className="mb-2 text-muted">
                    Rapid temperature shifts from -40&deg;F to 185&deg;F with no
                    cracking, delamination, or output loss
                  </p>
                  <div className="text-sm font-semibold text-success">
                    Exceeds IEC 61215
                  </div>
                </div>
                <div>
                  <h4 className="mb-2 font-semibold text-foreground">
                    Water Intrusion
                  </h4>
                  <p className="mb-2 text-muted">
                    Pressure-driven rain testing at extreme angles and volumes
                    with zero leakage
                  </p>
                  <div className="text-sm font-semibold text-success">
                    Exceeds ASTM E331
                  </div>
                </div>
              </div>
            </div>

            {/* Electrical Testing */}
            <div className="rounded-xl border border-border bg-white p-8">
              <h3 className="mb-6 text-2xl font-bold text-primary">
                Electrical & Safety Testing
              </h3>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                <div>
                  <h4 className="mb-2 font-semibold text-foreground">
                    Fire Safety
                  </h4>
                  <p className="mb-2 text-muted">
                    Class A fire rating - the highest level of fire resistance
                    for roofing materials
                  </p>
                  <div className="text-sm font-semibold text-success">
                    UL 790 Class A
                  </div>
                </div>
                <div>
                  <h4 className="mb-2 font-semibold text-foreground">
                    Electrical Isolation
                  </h4>
                  <p className="mb-2 text-muted">
                    Module-level isolation tested under fault conditions to
                    ensure safe failure modes
                  </p>
                  <div className="text-sm font-semibold text-success">
                    UL 1703 / UL 7103
                  </div>
                </div>
                <div>
                  <h4 className="mb-2 font-semibold text-foreground">
                    Rapid Shutdown
                  </h4>
                  <p className="mb-2 text-muted">
                    Verified module-level rapid shutdown within 30 seconds of
                    system deactivation
                  </p>
                  <div className="text-sm font-semibold text-success">
                    NEC 2020 Compliant
                  </div>
                </div>
              </div>
            </div>

            {/* Durability Testing */}
            <div className="rounded-xl border border-border bg-white p-8">
              <h3 className="mb-6 text-2xl font-bold text-primary">
                Long-term Durability Testing
              </h3>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                <div>
                  <h4 className="mb-2 font-semibold text-foreground">
                    UV Exposure
                  </h4>
                  <p className="mb-2 text-muted">
                    Accelerated UV aging equivalent to 30+ years shows less than
                    5% output degradation
                  </p>
                  <div className="text-sm font-semibold text-success">
                    Exceeds IEC 61730
                  </div>
                </div>
                <div>
                  <h4 className="mb-2 font-semibold text-foreground">
                    Humidity Freeze
                  </h4>
                  <p className="mb-2 text-muted">
                    200 cycles of humidity-freeze testing with no seal failures
                    or performance loss
                  </p>
                  <div className="text-sm font-semibold text-success">
                    Exceeds IEC 61215
                  </div>
                </div>
                <div>
                  <h4 className="mb-2 font-semibold text-foreground">
                    Salt Mist Corrosion
                  </h4>
                  <p className="mb-2 text-muted">
                    Extended salt spray exposure validates suitability for
                    coastal installations
                  </p>
                  <div className="text-sm font-semibold text-success">
                    IEC 61701 Compliant
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Performance Data */}
      <section className="bg-white py-20 px-6">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-4 text-4xl font-bold text-foreground">
            Real-World Performance
          </h2>
          <p className="mb-12 max-w-3xl text-lg text-muted">
            Data from installations across the country validates the
            performance claims of the Quad+ system.
          </p>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-border p-6 text-center">
              <div className="mb-2 text-4xl font-bold text-primary">99.7%</div>
              <h3 className="mb-1 font-semibold text-foreground">System Uptime</h3>
              <p className="text-sm text-muted">
                Average across all installed systems
              </p>
            </div>
            <div className="rounded-xl border border-border p-6 text-center">
              <div className="mb-2 text-4xl font-bold text-primary">103%</div>
              <h3 className="mb-1 font-semibold text-foreground">
                Production vs. Forecast
              </h3>
              <p className="text-sm text-muted">
                Average systems exceed modeled output
              </p>
            </div>
            <div className="rounded-xl border border-border p-6 text-center">
              <div className="mb-2 text-4xl font-bold text-primary">0.3%</div>
              <h3 className="mb-1 font-semibold text-foreground">
                Annual Degradation
              </h3>
              <p className="text-sm text-muted">
                Well below the 0.5% industry standard
              </p>
            </div>
            <div className="rounded-xl border border-border p-6 text-center">
              <div className="mb-2 text-4xl font-bold text-primary">98%</div>
              <h3 className="mb-1 font-semibold text-foreground">
                Customer Satisfaction
              </h3>
              <p className="text-sm text-muted">
                Based on post-installation surveys
              </p>
            </div>
          </div>

          <div className="mt-12 rounded-xl bg-muted-bg p-8">
            <h3 className="mb-6 text-2xl font-bold text-foreground">
              Performance by Climate Zone
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-primary text-white">
                    <th className="border border-border p-4 text-left font-semibold">
                      Climate Zone
                    </th>
                    <th className="border border-border p-4 text-left font-semibold">
                      Avg. Annual Production
                    </th>
                    <th className="border border-border p-4 text-left font-semibold">
                      Avg. Annual Savings
                    </th>
                    <th className="border border-border p-4 text-left font-semibold">
                      Payback Period
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="bg-white hover:bg-gray-50">
                    <td className="border border-border p-4 font-medium text-foreground">
                      Southwest (AZ, NM, NV)
                    </td>
                    <td className="border border-border p-4 text-muted">
                      12,500+ kWh
                    </td>
                    <td className="border border-border p-4 text-success font-semibold">
                      $1,800+
                    </td>
                    <td className="border border-border p-4 text-muted">
                      6-7 years
                    </td>
                  </tr>
                  <tr className="bg-gray-50 hover:bg-gray-100">
                    <td className="border border-border p-4 font-medium text-foreground">
                      Southeast (FL, TX, GA)
                    </td>
                    <td className="border border-border p-4 text-muted">
                      11,000+ kWh
                    </td>
                    <td className="border border-border p-4 text-success font-semibold">
                      $1,500+
                    </td>
                    <td className="border border-border p-4 text-muted">
                      7-8 years
                    </td>
                  </tr>
                  <tr className="bg-white hover:bg-gray-50">
                    <td className="border border-border p-4 font-medium text-foreground">
                      Pacific (CA, OR, WA)
                    </td>
                    <td className="border border-border p-4 text-muted">
                      10,500+ kWh
                    </td>
                    <td className="border border-border p-4 text-success font-semibold">
                      $1,600+
                    </td>
                    <td className="border border-border p-4 text-muted">
                      7-8 years
                    </td>
                  </tr>
                  <tr className="bg-gray-50 hover:bg-gray-100">
                    <td className="border border-border p-4 font-medium text-foreground">
                      Northeast (NY, MA, NJ)
                    </td>
                    <td className="border border-border p-4 text-muted">
                      8,500+ kWh
                    </td>
                    <td className="border border-border p-4 text-success font-semibold">
                      $1,200+
                    </td>
                    <td className="border border-border p-4 text-muted">
                      8-10 years
                    </td>
                  </tr>
                  <tr className="bg-white hover:bg-gray-50">
                    <td className="border border-border p-4 font-medium text-foreground">
                      Midwest (IL, OH, MI)
                    </td>
                    <td className="border border-border p-4 text-muted">
                      8,000+ kWh
                    </td>
                    <td className="border border-border p-4 text-success font-semibold">
                      $1,100+
                    </td>
                    <td className="border border-border p-4 text-muted">
                      9-11 years
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-sm text-muted">
              * Values based on a typical 8 kW system. Actual results vary by
              specific location, roof orientation, shading, and energy usage.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-br from-primary to-primary-light py-20 px-6 text-white">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="mb-6 text-4xl font-bold">
            Built to Perform. Tested to Last.
          </h2>
          <p className="mb-8 text-xl text-gray-100">
            See how Quad+ engineering translates to real savings and
            performance for your home.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Link
              href="/homeowners/quote"
              className="inline-flex items-center justify-center rounded-lg bg-white px-8 py-4 text-lg font-semibold text-primary transition-all hover:bg-gray-100 hover:shadow-lg"
            >
              Get Your Free Quote
            </Link>
            <Link
              href="/technology/quad-plus"
              className="inline-flex items-center justify-center rounded-lg border-2 border-white bg-transparent px-8 py-4 text-lg font-semibold text-white transition-all hover:bg-white hover:text-primary"
            >
              Explore Quad+ System
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
