"use client";

import { useState, FormEvent } from "react";

export default function BuildersContactPage() {
  const [formData, setFormData] = useState({
    company: "",
    name: "",
    email: "",
    phone: "",
    projectType: "",
    estimatedUnits: "",
    timeline: "",
    message: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      setIsSubmitted(true);
      setIsSubmitting(false);

      // Reset form after 5 seconds
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({
          company: "",
          name: "",
          email: "",
          phone: "",
          projectType: "",
          estimatedUnits: "",
          timeline: "",
          message: "",
        });
      }, 5000);
    }, 1000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="gradient-hero py-24 px-6 text-white">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-center">
            Contact Our Sales Team
          </h1>
          <p className="text-xl md:text-2xl text-center max-w-3xl mx-auto text-gray-200">
            Let's discuss how Quad can help power your next development
          </p>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          {isSubmitted ? (
            // Success Message
            <div className="bg-success/10 border-2 border-success rounded-xl p-12 text-center">
              <div className="w-20 h-20 bg-success rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="text-3xl font-bold mb-4 text-success">Thank You for Your Interest!</h2>
              <p className="text-xl text-muted mb-2">
                Your message has been received by our Builder Relations team.
              </p>
              <p className="text-lg text-muted">
                We'll review your information and contact you within 1-2 business days to discuss your project needs.
              </p>
            </div>
          ) : (
            // Contact Form
            <div className="bg-white border border-border rounded-xl p-8 md:p-12 shadow-lg">
              <div className="mb-8">
                <h2 className="text-3xl font-bold mb-4">Get Started Today</h2>
                <p className="text-muted text-lg">
                  Fill out the form below and our Builder Relations team will reach out to discuss volume pricing, development programs, and how we can support your projects.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Company Name */}
                <div>
                  <label htmlFor="company" className="block text-sm font-semibold mb-2">
                    Company Name *
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    required
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder="Your Company"
                  />
                </div>

                {/* Name */}
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold mb-2">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder="John Smith"
                  />
                </div>

                {/* Email and Phone Row */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="john@company.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="(555) 123-4567"
                    />
                  </div>
                </div>

                {/* Project Type */}
                <div>
                  <label htmlFor="projectType" className="block text-sm font-semibold mb-2">
                    Project Type *
                  </label>
                  <select
                    id="projectType"
                    name="projectType"
                    required
                    value={formData.projectType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-white"
                  >
                    <option value="">Select a project type</option>
                    <option value="single-family">Single Family Homes</option>
                    <option value="townhomes">Townhomes</option>
                    <option value="multi-family">Multi-Family</option>
                    <option value="mixed-use">Mixed-Use Development</option>
                    <option value="master-planned">Master-Planned Community</option>
                    <option value="custom">Custom Homes</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                {/* Estimated Units and Timeline Row */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="estimatedUnits" className="block text-sm font-semibold mb-2">
                      Estimated Units *
                    </label>
                    <select
                      id="estimatedUnits"
                      name="estimatedUnits"
                      required
                      value={formData.estimatedUnits}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-white"
                    >
                      <option value="">Select range</option>
                      <option value="1-9">1-9 homes</option>
                      <option value="10-25">10-25 homes</option>
                      <option value="26-50">26-50 homes</option>
                      <option value="51-100">51-100 homes</option>
                      <option value="100+">100+ homes</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="timeline" className="block text-sm font-semibold mb-2">
                      Project Timeline *
                    </label>
                    <select
                      id="timeline"
                      name="timeline"
                      required
                      value={formData.timeline}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-white"
                    >
                      <option value="">Select timeline</option>
                      <option value="immediate">Immediate (0-3 months)</option>
                      <option value="short-term">Short-term (3-6 months)</option>
                      <option value="mid-term">Mid-term (6-12 months)</option>
                      <option value="long-term">Long-term (12+ months)</option>
                      <option value="planning">Planning Phase</option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-sm font-semibold mb-2">
                    Additional Information
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                    placeholder="Tell us more about your project, specific requirements, or any questions you have..."
                  />
                </div>

                {/* Submit Button */}
                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-primary hover:bg-primary-dark text-white font-bold px-8 py-4 rounded-lg transition-colors text-lg disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center justify-center gap-2">
                        <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        Submitting...
                      </span>
                    ) : (
                      "Submit Request"
                    )}
                  </button>
                </div>

                <p className="text-sm text-muted text-center">
                  By submitting this form, you agree to be contacted by our Builder Relations team regarding your inquiry.
                </p>
              </form>
            </div>
          )}

          {/* Contact Info */}
          <div className="mt-16 grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <h3 className="font-bold mb-2">Phone</h3>
              <p className="text-muted">(555) QUAD-BUILD</p>
              <p className="text-sm text-muted">Mon-Fri, 8am-6pm EST</p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="font-bold mb-2">Email</h3>
              <p className="text-muted">builders@quadsolar.com</p>
              <p className="text-sm text-muted">24-48 hour response</p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="font-bold mb-2">Schedule</h3>
              <p className="text-muted">Book a Meeting</p>
              <p className="text-sm text-muted">Choose a time that works</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-6 bg-muted-bg">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4">
            Frequently Asked <span className="text-gradient">Questions</span>
          </h2>
          <p className="text-xl text-muted text-center mb-12">
            Quick answers to common builder inquiries
          </p>

          <div className="space-y-6">
            <div className="bg-white p-6 rounded-lg border border-border">
              <h3 className="text-xl font-bold mb-2">What is the minimum project size?</h3>
              <p className="text-muted">
                We work with projects of all sizes, from single custom homes to large master-planned communities. Our volume pricing starts at 10 homes per year, but we're happy to discuss smaller projects as well.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg border border-border">
              <h3 className="text-xl font-bold mb-2">How long does installation take?</h3>
              <p className="text-muted">
                Typical installation takes 2-3 days per home when coordinated with your construction schedule. We work to align with your timeline and can schedule multiple crews for larger developments.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg border border-border">
              <h3 className="text-xl font-bold mb-2">What warranty do you provide?</h3>
              <p className="text-muted">
                All installations include a 25-year product warranty and 10-year workmanship warranty. Extended warranty options are available for higher volume tiers.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg border border-border">
              <h3 className="text-xl font-bold mb-2">Can you work across multiple states?</h3>
              <p className="text-muted">
                Yes, we have installation networks across most states and can support multi-market builders with consistent quality and service standards.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
