export default function BlogPage() {
  const blogPosts = [
    {
      category: "Homeowner Education",
      title: "Understanding Solar ROI: A Complete Guide for Homeowners",
      excerpt: "Learn how to calculate your solar investment return and understand the long-term financial benefits of switching to solar energy.",
      date: "January 15, 2026",
    },
    {
      category: "Industry News",
      title: "2026 Solar Tax Incentives: What You Need to Know",
      excerpt: "Stay informed about the latest federal and state tax credits available for solar installations this year.",
      date: "January 10, 2026",
    },
    {
      category: "Installation Spotlight",
      title: "Residential Installation in Boulder: A Success Story",
      excerpt: "See how one Colorado family reduced their energy bills by 85% with a Quad Solar roofing system.",
      date: "January 5, 2026",
    },
    {
      category: "Energy Tips",
      title: "Maximizing Solar Energy Production in Winter Months",
      excerpt: "Discover practical tips to optimize your solar system's performance during shorter, cloudier winter days.",
      date: "December 28, 2025",
    },
    {
      category: "Technology",
      title: "The Science Behind Quad Solar Roof Integration",
      excerpt: "Explore the innovative technology that makes our solar roofing systems more efficient than traditional panels.",
      date: "December 20, 2025",
    },
    {
      category: "Contractor Stories",
      title: "From Traditional Roofing to Solar: A Contractor's Journey",
      excerpt: "Meet contractors who have successfully expanded their business by partnering with Quad Solar Systems.",
      date: "December 15, 2025",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="gradient-hero py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
            Blog & Insights
          </h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            Stay informed with the latest news, tips, and stories from the solar roofing industry
          </p>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <article
                key={index}
                className="bg-white border border-border rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
              >
                {/* Placeholder Image Area */}
                <div className="h-48 bg-gradient-to-br from-primary/20 to-primary-light/20 flex items-center justify-center">
                  <svg
                    className="w-16 h-16 text-primary/40"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                </div>

                <div className="p-6">
                  {/* Category Tag */}
                  <div className="mb-3">
                    <span
                      className={`inline-block px-3 py-1 text-xs font-semibold rounded-full ${
                        post.category === "Homeowner Education"
                          ? "bg-primary/10 text-primary"
                          : post.category === "Industry News"
                          ? "bg-secondary/10 text-secondary"
                          : post.category === "Installation Spotlight"
                          ? "bg-accent/10 text-accent"
                          : post.category === "Energy Tips"
                          ? "bg-success/10 text-success"
                          : post.category === "Technology"
                          ? "bg-primary-light/10 text-primary-dark"
                          : "bg-muted/10 text-muted"
                      }`}
                    >
                      {post.category}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-foreground mb-3 line-clamp-2">
                    {post.title}
                  </h3>

                  <p className="text-muted mb-4 line-clamp-3">{post.excerpt}</p>

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted">{post.date}</span>
                    <a
                      href="#"
                      className="text-primary font-semibold hover:text-primary-dark transition-colors inline-flex items-center gap-1"
                    >
                      Read More
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-muted-bg">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white border border-border rounded-2xl p-8 sm:p-12 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              <span className="text-gradient">Stay Updated</span>
            </h2>
            <p className="text-lg text-muted mb-8 max-w-2xl mx-auto">
              Subscribe to our newsletter and get the latest solar insights, tips, and
              industry news delivered straight to your inbox.
            </p>

            <form className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-6 py-4 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                required
              />
              <button
                type="submit"
                className="px-8 py-4 bg-primary text-white font-semibold rounded-lg hover:bg-primary-dark transition-colors whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>

            <p className="text-sm text-muted mt-4">
              We respect your privacy. Unsubscribe at any time.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
