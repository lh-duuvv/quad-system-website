import Link from "next/link";

export default function BuildersSolutionsPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="gradient-hero py-24 px-6 text-white">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-center">
            Solar-Ready Homes from Day One
          </h1>
          <p className="text-xl md:text-2xl text-center max-w-3xl mx-auto text-gray-200">
            Partner with Quad to deliver energy-efficient, future-ready homes that buyers love
          </p>
        </div>
      </section>

      {/* Benefits for Builders */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4">
            Why <span className="text-gradient">Builders Choose Quad</span>
          </h2>
          <p className="text-xl text-muted text-center mb-16 max-w-3xl mx-auto">
            Stand out in competitive markets with solar-integrated homes
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Benefit 1 */}
            <div className="bg-muted-bg p-8 rounded-lg border border-border hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-3">Differentiate Your Developments</h3>
              <p className="text-muted">
                Stand apart from competitors with solar-ready homes that appeal to environmentally conscious buyers and offer long-term energy savings.
              </p>
            </div>

            {/* Benefit 2 */}
            <div className="bg-muted-bg p-8 rounded-lg border border-border hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-3">Meet Energy Standards</h3>
              <p className="text-muted">
                Exceed green building requirements and energy codes with integrated solar roofing systems designed for efficiency and compliance.
              </p>
            </div>

            {/* Benefit 3 */}
            <div className="bg-muted-bg p-8 rounded-lg border border-border hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-3">Increase Home Values</h3>
              <p className="text-muted">
                Boost property values and marketability with premium solar roofing that provides immediate energy benefits and attractive ROI for homeowners.
              </p>
            </div>

            {/* Benefit 4 */}
            <div className="bg-muted-bg p-8 rounded-lg border border-border hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-3">Streamlined Installation</h3>
              <p className="text-muted">
                Our coordinated installation process integrates seamlessly with your construction timeline, minimizing delays and ensuring quality results.
              </p>
            </div>

            {/* Benefit 5 */}
            <div className="bg-muted-bg p-8 rounded-lg border border-border hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-3">Volume Pricing</h3>
              <p className="text-muted">
                Take advantage of competitive bulk pricing that improves your margins while delivering premium value to homebuyers.
              </p>
            </div>

            {/* Benefit 6 */}
            <div className="bg-muted-bg p-8 rounded-lg border border-border hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-3">Dedicated Support</h3>
              <p className="text-muted">
                Work with a dedicated builder relations team that understands construction schedules and provides responsive, professional support.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Integration Process */}
      <section className="py-20 px-6 bg-muted-bg">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4">
            Our <span className="text-gradient">Integration Process</span>
          </h2>
          <p className="text-xl text-muted text-center mb-16 max-w-3xl mx-auto">
            A proven four-step approach to solar-ready home construction
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Step 1 */}
            <div className="relative bg-white p-8 rounded-lg border-2 border-primary shadow-md">
              <div className="absolute -top-6 -left-6 w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center text-2xl font-bold shadow-lg">
                1
              </div>
              <h3 className="text-xl font-bold mb-3 mt-2">Design Consultation</h3>
              <p className="text-muted">
                Our team works with your architects to integrate solar roofing into your home designs, ensuring optimal placement and efficiency.
              </p>
            </div>

            {/* Step 2 */}
            <div className="relative bg-white p-8 rounded-lg border-2 border-primary shadow-md">
              <div className="absolute -top-6 -left-6 w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center text-2xl font-bold shadow-lg">
                2
              </div>
              <h3 className="text-xl font-bold mb-3 mt-2">Pre-Wiring</h3>
              <p className="text-muted">
                We coordinate with your electrical contractors to ensure proper pre-wiring during construction, saving time and reducing installation costs.
              </p>
            </div>

            {/* Step 3 */}
            <div className="relative bg-white p-8 rounded-lg border-2 border-primary shadow-md">
              <div className="absolute -top-6 -left-6 w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center text-2xl font-bold shadow-lg">
                3
              </div>
              <h3 className="text-xl font-bold mb-3 mt-2">Installation Coordination</h3>
              <p className="text-muted">
                Our certified installers work within your construction timeline to complete solar roofing installation efficiently and professionally.
              </p>
            </div>

            {/* Step 4 */}
            <div className="relative bg-white p-8 rounded-lg border-2 border-primary shadow-md">
              <div className="absolute -top-6 -left-6 w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center text-2xl font-bold shadow-lg">
                4
              </div>
              <h3 className="text-xl font-bold mb-3 mt-2">Homeowner Education</h3>
              <p className="text-muted">
                We provide comprehensive training and documentation to homeowners, ensuring they understand and can maximize their solar system benefits.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-secondary text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Build Solar-Ready Homes?
          </h2>
          <p className="text-xl mb-8 text-gray-300">
            Contact our Builder Relations team to discuss volume pricing, development programs, and how Quad can help differentiate your next project.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/builders/contact"
              className="bg-accent hover:bg-accent/90 text-white font-semibold px-8 py-4 rounded-lg transition-colors text-lg"
            >
              Contact Sales Team
            </Link>
            <Link
              href="/builders/pricing"
              className="bg-white hover:bg-gray-100 text-secondary font-semibold px-8 py-4 rounded-lg transition-colors text-lg"
            >
              View Pricing Options
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
