import Link from 'next/link';

export default function ContractorBenefitsPage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="gradient-hero text-white py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Business Benefits
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto">
            Discover how partnering with Quad can transform your roofing business and unlock new revenue streams
          </p>
        </div>
      </section>

      {/* Revenue Opportunity Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              The <span className="text-gradient">Revenue Opportunity</span>
            </h2>
            <p className="text-xl text-muted max-w-3xl mx-auto">
              Solar roofing represents one of the fastest-growing segments in construction. Here's what it means for your business:
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="text-center p-8 bg-gradient-to-br from-primary/5 to-primary-light/5 rounded-xl">
              <div className="text-5xl font-bold text-gradient mb-2">3-5x</div>
              <div className="text-sm font-semibold text-muted uppercase tracking-wide mb-2">Project Value Increase</div>
              <p className="text-muted">
                Turn a $15,000 roof replacement into a $50,000+ solar roofing project
              </p>
            </div>

            <div className="text-center p-8 bg-gradient-to-br from-primary/5 to-primary-light/5 rounded-xl">
              <div className="text-5xl font-bold text-gradient mb-2">40%+</div>
              <div className="text-sm font-semibold text-muted uppercase tracking-wide mb-2">Higher Margins</div>
              <p className="text-muted">
                Solar roofing commands premium pricing with attractive profit margins
              </p>
            </div>

            <div className="text-center p-8 bg-gradient-to-br from-primary/5 to-primary-light/5 rounded-xl">
              <div className="text-5xl font-bold text-gradient mb-2">$2M+</div>
              <div className="text-sm font-semibold text-muted uppercase tracking-wide mb-2">Annual Revenue Potential</div>
              <p className="text-muted">
                Top Quad partners are adding $2M+ in annual revenue from solar roofing
              </p>
            </div>
          </div>

          <div className="bg-muted-bg p-8 rounded-xl">
            <h3 className="text-2xl font-bold mb-4">Real Numbers from Our Partners</h3>
            <div className="grid md:grid-cols-2 gap-6 text-muted">
              <div className="flex items-start gap-3">
                <svg className="w-6 h-6 text-success mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>Average project value increased from $18,000 to $48,000</span>
              </div>
              <div className="flex items-start gap-3">
                <svg className="w-6 h-6 text-success mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>25% of roofing leads convert to solar roofing projects</span>
              </div>
              <div className="flex items-start gap-3">
                <svg className="w-6 h-6 text-success mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>Partners report 60% higher customer satisfaction scores</span>
              </div>
              <div className="flex items-start gap-3">
                <svg className="w-6 h-6 text-success mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>Referral rates increased by 45% with solar offerings</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Now Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-white to-muted-bg">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
            Why <span className="text-gradient">Now</span> is the Perfect Time
          </h2>

          <div className="grid lg:grid-cols-2 gap-12">
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold">Rising Demand</h3>
              </div>
              <p className="text-muted mb-4">
                Solar adoption is accelerating nationwide, driven by:
              </p>
              <ul className="space-y-3 text-muted">
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">•</span>
                  <span>30% federal tax credit through 2032</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">•</span>
                  <span>Rising electricity costs nationwide</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">•</span>
                  <span>Growing environmental awareness among homeowners</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">•</span>
                  <span>State and local incentive programs expanding</span>
                </li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold">Limited Competition</h3>
              </div>
              <p className="text-muted mb-4">
                Be an early mover in your market:
              </p>
              <ul className="space-y-3 text-muted">
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">•</span>
                  <span>Most contractors haven't adopted solar roofing yet</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">•</span>
                  <span>Traditional solar installers lack roofing expertise</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">•</span>
                  <span>First movers capture premium market share</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">•</span>
                  <span>Build reputation as an innovative market leader</span>
                </li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold">Natural Positioning</h3>
              </div>
              <p className="text-muted mb-4">
                Roofing contractors are perfectly positioned:
              </p>
              <ul className="space-y-3 text-muted">
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">•</span>
                  <span>You're already on the roof - natural conversation starter</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">•</span>
                  <span>Customers trust you with their most valuable asset</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">•</span>
                  <span>Roof replacement timing aligns perfectly with solar</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">•</span>
                  <span>Structural expertise gives you credibility over solar-only installers</span>
                </li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold">Training Included</h3>
              </div>
              <p className="text-muted mb-4">
                We make it easy to get started:
              </p>
              <ul className="space-y-3 text-muted">
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">•</span>
                  <span>Comprehensive installation certification program</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">•</span>
                  <span>Sales training and proven pitch materials</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">•</span>
                  <span>Ongoing technical support from Quad engineers</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary font-bold">•</span>
                  <span>Marketing resources and co-branded materials</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Support & Training Overview */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
            Comprehensive <span className="text-gradient">Support & Training</span>
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Installation Certification</h3>
              <p className="text-muted">
                2-day hands-on training at our facility with full certification upon completion
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Technical Hotline</h3>
              <p className="text-muted">
                Direct access to Quad engineers during installation and project planning
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Marketing Support</h3>
              <p className="text-muted">
                Co-branded materials, digital assets, and lead generation assistance
              </p>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link
              href="/contractors/training"
              className="inline-block bg-primary hover:bg-primary-dark text-white font-semibold px-8 py-4 rounded-lg text-lg transition-colors"
            >
              Learn More About Training
            </Link>
          </div>
        </div>
      </section>

      {/* Contractor Testimonials */}
      <section className="py-20 px-4 bg-muted-bg">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
            What Our <span className="text-gradient">Partners</span> Say
          </h2>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-md">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-accent" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-muted mb-6 italic">
                "Adding Quad solar roofing to our services was the best business decision we've made in 15 years. We've increased our average project value by over 250% and customers love the integrated approach."
              </p>
              <div className="border-t border-border pt-4">
                <div className="font-bold">Mike Richardson</div>
                <div className="text-sm text-muted">Richardson Roofing, Texas</div>
                <div className="text-sm text-primary mt-1">Gold Partner since 2024</div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-accent" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-muted mb-6 italic">
                "The support from Quad has been exceptional. Their portal makes quoting so easy, and the technical team is always there when we need them. We're closing solar projects we never could have landed before."
              </p>
              <div className="border-t border-border pt-4">
                <div className="font-bold">Sarah Chen</div>
                <div className="text-sm text-muted">Elite Roofing Solutions, California</div>
                <div className="text-sm text-primary mt-1">Platinum Partner since 2023</div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-accent" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-muted mb-6 italic">
                "We were hesitant at first, but the training program gave us confidence. Now solar roofing is 40% of our revenue and growing. Our competitors are still just doing traditional roofs."
              </p>
              <div className="border-t border-border pt-4">
                <div className="font-bold">Tom Anderson</div>
                <div className="text-sm text-muted">Anderson & Sons Roofing, Colorado</div>
                <div className="text-sm text-primary mt-1">Gold Partner since 2024</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-4 bg-secondary text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Grow Your Business?
          </h2>
          <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
            Join hundreds of successful contractors who are transforming their businesses with Quad solar roofing.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contractors/partner"
              className="bg-accent hover:bg-accent/90 text-white font-semibold px-8 py-4 rounded-lg text-lg transition-colors"
            >
              Become a Partner
            </Link>
            <Link
              href="/contractors/portal"
              className="bg-white/10 hover:bg-white/20 text-white font-semibold px-8 py-4 rounded-lg text-lg transition-colors border border-white/20"
            >
              Explore the Portal
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
