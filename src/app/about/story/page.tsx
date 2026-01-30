import Link from "next/link";

export default function StoryPage() {
  const leadership = [
    {
      name: "Sarah Chen",
      role: "Chief Executive Officer",
      description: "15+ years leading renewable energy companies. Previously VP at SunPower, driving residential solar adoption across North America.",
    },
    {
      name: "Michael Rodriguez",
      role: "Chief Technology Officer",
      description: "Former Tesla Energy engineer with deep expertise in energy systems integration and building-integrated photovoltaics.",
    },
    {
      name: "James Thompson",
      role: "VP of Engineering",
      description: "20+ years in roofing and construction technology. Led product development at major building materials manufacturers.",
    },
    {
      name: "Emily Foster",
      role: "VP of Sales",
      description: "Built national sales teams for residential energy products. Expert in contractor partnerships and channel development.",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="gradient-hero text-white py-24 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Our Story</h1>
          <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto">
            Building the future of residential energy, one roof at a time
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="bg-muted-bg border border-border rounded-2xl p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center">
              Our Mission
            </h2>
            <p className="text-xl text-center text-muted leading-relaxed">
              Making clean energy accessible through integrated solar roofing that makes economic sense.
            </p>
          </div>
        </div>
      </section>

      {/* Company Background Narrative */}
      <section className="py-20 px-4 bg-muted-bg">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
            The Beginning
          </h2>

          <div className="space-y-8 text-lg text-foreground leading-relaxed">
            <div className="bg-white p-8 rounded-xl border border-border">
              <h3 className="text-2xl font-semibold mb-4 text-gradient">
                Recognizing the Gap
              </h3>
              <p className="mb-4">
                In 2019, our founding team came together with a shared frustration. Solar panels were becoming more affordable, but the installation process remained fragmented, expensive, and inefficient. Homeowners faced a complex maze of contractors, permits, and compatibility issues. Worse yet, traditional solar installations often required roof replacements years before the panels reached their end of life.
              </p>
              <p>
                We saw an opportunity to reimagine the entire approach. What if solar could be integrated directly into the roofing system from day one? What if we could eliminate the compatibility issues, reduce installation costs, and create a product that builders and homeowners actually wanted?
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl border border-border">
              <h3 className="text-2xl font-semibold mb-4 text-gradient">
                The Problem We're Solving
              </h3>
              <p className="mb-4">
                The traditional solar industry has been stuck in a rack-mounted paradigm for decades. This approach creates several critical challenges:
              </p>
              <ul className="list-disc list-inside space-y-2 text-muted ml-4">
                <li>High installation costs due to multiple contractor coordination</li>
                <li>Roof warranty complications and potential void risks</li>
                <li>Aesthetic concerns limiting adoption in premium markets</li>
                <li>Timing mismatches between roof replacement and solar installation</li>
                <li>Limited builder adoption due to complexity and liability</li>
              </ul>
              <p className="mt-4">
                These barriers have kept solar penetration below 5% in most residential markets, despite overwhelming economic and environmental benefits.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl border border-border">
              <h3 className="text-2xl font-semibold mb-4 text-gradient">
                Our Vision
              </h3>
              <p className="mb-4">
                We envision a future where every new roof generates clean energy by default. Where builders integrate solar roofing into their standard offerings because it reduces costs and increases home value. Where homeowners benefit from lower energy bills and increased resilience without compromising on aesthetics or reliability.
              </p>
              <p className="mb-4">
                The Quad+ system represents a fundamental shift: from solar as an add-on to solar as an integrated building component. By combining premium roofing materials with cutting-edge photovoltaic technology, we've created a product that serves both the roofing and energy needs of modern homes.
              </p>
              <p>
                This isn't just about selling solar panels. It's about transforming the residential construction industry and accelerating the clean energy transition through practical, economically compelling solutions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Team Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
            Leadership Team
          </h2>
          <p className="text-xl text-muted text-center mb-12 max-w-3xl mx-auto">
            Bringing together expertise from solar energy, roofing, construction, and technology
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {leadership.map((leader, index) => (
              <div
                key={index}
                className="bg-white border border-border rounded-xl p-8 hover:shadow-lg transition-shadow"
              >
                <div className="w-24 h-24 bg-gradient-hero rounded-full mb-6 flex items-center justify-center text-white text-3xl font-bold">
                  {leader.name.split(" ").map(n => n[0]).join("")}
                </div>
                <h3 className="text-2xl font-bold mb-2">{leader.name}</h3>
                <p className="text-primary font-semibold mb-4">{leader.role}</p>
                <p className="text-muted leading-relaxed">{leader.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-hero text-white">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Join Us in Building the Future
          </h2>
          <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
            Whether you're a homeowner, builder, or partner, we'd love to hear from you and explore how we can work together.
          </p>
          <Link
            href="/about/contact"
            className="inline-block bg-white text-primary px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-colors"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  );
}
