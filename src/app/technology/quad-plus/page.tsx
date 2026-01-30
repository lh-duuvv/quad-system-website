import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Quad+ Solar Roof System | Technology | Quad",
  description:
    "Engineered for performance and built to last. Discover the technical specifications, features, and benefits of the Quad+ integrated solar roofing system.",
};

export default function QuadPlusPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="gradient-hero py-24 px-6 text-white">
        <div className="mx-auto max-w-7xl">
          <h1 className="mb-6 text-5xl font-bold lg:text-6xl">
            Engineered for Performance, Built to Last
          </h1>
          <p className="max-w-2xl text-xl text-gray-200">
            The Quad+ solar roofing system combines advanced engineering with
            premium materials to deliver unmatched durability, performance, and
            aesthetics.
          </p>
        </div>
      </section>

      {/* Technical Specifications */}
      <section className="bg-white py-20 px-6">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-12 text-4xl font-bold text-foreground">
            Technical Specifications
          </h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {/* Glass & Metal Construction */}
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
                Glass & Metal Construction
              </h3>
              <p className="text-muted">
                Premium tempered glass bonded to powder-coated metal backing for
                superior strength and weather resistance.
              </p>
            </div>

            {/* Metal Roof Lifespan */}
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
                Metal Roof Lifespan
              </h3>
              <p className="text-muted">
                50+ year expected lifespan exceeds traditional asphalt shingles
                by decades, providing long-term value and protection.
              </p>
            </div>

            {/* Intertek Certified */}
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
                Third-party tested and certified to meet stringent quality,
                safety, and performance standards.
              </p>
            </div>

            {/* Watertight Guarantee */}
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
                    d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                  />
                </svg>
              </div>
              <h3 className="mb-3 text-xl font-semibold text-foreground">
                Watertight Guarantee
              </h3>
              <p className="text-muted">
                Engineered sealing system provides complete weather protection
                with industry-leading warranty coverage.
              </p>
            </div>

            {/* Integrated Power Electronics */}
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
                Integrated Power Electronics
              </h3>
              <p className="text-muted">
                Module-level power optimization and monitoring built directly
                into each solar roof tile for maximum efficiency.
              </p>
            </div>

            {/* US-Based Assembly */}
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
                US-Based Assembly
              </h3>
              <p className="text-muted">
                Assembled in the United States with rigorous quality control at
                every step of the manufacturing process.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Highlights */}
      <section className="bg-muted-bg py-20 px-6">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-12 text-4xl font-bold text-foreground">
            Feature Highlights
          </h2>

          {/* Weather Resistance */}
          <div className="mb-12 rounded-lg border border-border bg-white p-8">
            <h3 className="mb-6 text-2xl font-bold text-primary">
              Weather Resistance
            </h3>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              <div>
                <h4 className="mb-2 font-semibold text-foreground">
                  Extreme Temperature Performance
                </h4>
                <p className="text-muted">
                  Operates in temperatures from -40°F to 185°F without
                  degradation
                </p>
              </div>
              <div>
                <h4 className="mb-2 font-semibold text-foreground">
                  High Wind Rating
                </h4>
                <p className="text-muted">
                  Tested and certified for wind speeds up to 110 mph
                </p>
              </div>
              <div>
                <h4 className="mb-2 font-semibold text-foreground">
                  Impact Resistance
                </h4>
                <p className="text-muted">
                  Class 4 hail rating - highest impact resistance available
                </p>
              </div>
              <div>
                <h4 className="mb-2 font-semibold text-foreground">
                  UV Protection
                </h4>
                <p className="text-muted">
                  UV-resistant coatings prevent fading and degradation over time
                </p>
              </div>
            </div>
          </div>

          {/* Safety */}
          <div className="mb-12 rounded-lg border border-border bg-white p-8">
            <h3 className="mb-6 text-2xl font-bold text-primary">Safety</h3>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <div>
                <h4 className="mb-2 font-semibold text-foreground">
                  Module-Level Isolation
                </h4>
                <p className="text-muted">
                  Individual tile control minimizes electrical hazards during
                  installation and maintenance
                </p>
              </div>
              <div>
                <h4 className="mb-2 font-semibold text-foreground">
                  Rapid Shutdown Compliance
                </h4>
                <p className="text-muted">
                  Meets NEC 2017 and 2020 rapid shutdown requirements for first
                  responder safety
                </p>
              </div>
              <div>
                <h4 className="mb-2 font-semibold text-foreground">
                  Fire Safety Rating
                </h4>
                <p className="text-muted">
                  Class A fire rating provides maximum fire resistance and
                  protection
                </p>
              </div>
            </div>
          </div>

          {/* Aesthetic Integration */}
          <div className="rounded-lg border border-border bg-white p-8">
            <h3 className="mb-6 text-2xl font-bold text-primary">
              Aesthetic Integration
            </h3>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <div>
                <h4 className="mb-2 font-semibold text-foreground">
                  Uniform Appearance
                </h4>
                <p className="text-muted">
                  Seamless design creates a clean, modern look that enhances
                  curb appeal
                </p>
              </div>
              <div>
                <h4 className="mb-2 font-semibold text-foreground">
                  Multiple Color Options
                </h4>
                <p className="text-muted">
                  Available in various colors to complement any architectural
                  style
                </p>
              </div>
              <div>
                <h4 className="mb-2 font-semibold text-foreground">
                  No Visible Hardware
                </h4>
                <p className="text-muted">
                  All mounting and electrical components hidden beneath the
                  tiles
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="bg-white py-20 px-6">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-8 text-4xl font-bold text-foreground">
            How Quad+ Compares
          </h2>
          <p className="mb-12 max-w-3xl text-lg text-muted">
            See how the Quad+ solar roofing system stacks up against traditional
            roofing and conventional solar panel installations.
          </p>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-border bg-white">
              <thead>
                <tr className="bg-primary text-white">
                  <th className="border border-border p-4 text-left font-semibold">
                    Feature
                  </th>
                  <th className="border border-border p-4 text-left font-semibold">
                    Quad+ Solar Roof
                  </th>
                  <th className="border border-border p-4 text-left font-semibold">
                    Traditional Comp Shingle
                  </th>
                  <th className="border border-border p-4 text-left font-semibold">
                    Bolt-on Solar Panels
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="hover:bg-muted-bg">
                  <td className="border border-border p-4 font-medium text-foreground">
                    Lifespan
                  </td>
                  <td className="border border-border p-4 text-success font-semibold">
                    50+ years
                  </td>
                  <td className="border border-border p-4 text-muted">
                    15-20 years
                  </td>
                  <td className="border border-border p-4 text-muted">
                    25-30 years (panels only)
                  </td>
                </tr>
                <tr className="hover:bg-muted-bg">
                  <td className="border border-border p-4 font-medium text-foreground">
                    Weather Resistance
                  </td>
                  <td className="border border-border p-4 text-success font-semibold">
                    Class 4 hail, 110 mph wind
                  </td>
                  <td className="border border-border p-4 text-muted">
                    Class 3 hail, 90 mph wind
                  </td>
                  <td className="border border-border p-4 text-muted">
                    Varies by mounting system
                  </td>
                </tr>
                <tr className="hover:bg-muted-bg">
                  <td className="border border-border p-4 font-medium text-foreground">
                    Aesthetics
                  </td>
                  <td className="border border-border p-4 text-success font-semibold">
                    Seamless, integrated design
                  </td>
                  <td className="border border-border p-4 text-muted">
                    Traditional roof appearance
                  </td>
                  <td className="border border-border p-4 text-muted">
                    Bulky panels on top of roof
                  </td>
                </tr>
                <tr className="hover:bg-muted-bg">
                  <td className="border border-border p-4 font-medium text-foreground">
                    Energy Production
                  </td>
                  <td className="border border-border p-4 text-success font-semibold">
                    High-efficiency solar integrated
                  </td>
                  <td className="border border-border p-4 text-muted">
                    No energy production
                  </td>
                  <td className="border border-border p-4 text-success font-semibold">
                    High-efficiency panels
                  </td>
                </tr>
                <tr className="hover:bg-muted-bg">
                  <td className="border border-border p-4 font-medium text-foreground">
                    Cost vs Roof + Solar
                  </td>
                  <td className="border border-border p-4 text-success font-semibold">
                    Competitive with combined cost
                  </td>
                  <td className="border border-border p-4 text-muted">
                    Roof only (no solar)
                  </td>
                  <td className="border border-border p-4 text-muted">
                    Roof + solar separate costs
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-br from-primary to-primary-light py-20 px-6 text-white">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="mb-6 text-4xl font-bold">
            Ready to Experience the Quad+ Difference?
          </h2>
          <p className="mb-8 text-xl text-gray-100">
            Get a custom quote for your home and discover how much you can save
            with the most advanced solar roofing system available.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Link
              href="/get-quote"
              className="inline-flex items-center justify-center rounded-lg bg-white px-8 py-4 text-lg font-semibold text-primary transition-all hover:bg-gray-100 hover:shadow-lg"
            >
              Get Your Free Quote
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-lg border-2 border-white bg-transparent px-8 py-4 text-lg font-semibold text-white transition-all hover:bg-white hover:text-primary"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
