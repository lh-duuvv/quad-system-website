"use client";

import { useState } from "react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    inquiryType: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const contactOptions = [
    {
      title: "General Inquiries",
      description: "Questions about Quad solar roofing systems and our company",
      email: "info@quadsolar.com",
      icon: "💬",
    },
    {
      title: "Sales",
      description: "Pricing, quotes, and product information for homeowners and builders",
      email: "sales@quadsolar.com",
      icon: "🤝",
    },
    {
      title: "Support",
      description: "Technical support for existing installations and warranty issues",
      email: "support@quadsolar.com",
      icon: "🛠️",
    },
    {
      title: "Partnerships",
      description: "Builder partnerships, contractor programs, and distribution opportunities",
      email: "partners@quadsolar.com",
      icon: "🏢",
    },
    {
      title: "Media",
      description: "Press inquiries, media kits, and interview requests",
      email: "media@quadsolar.com",
      icon: "📰",
    },
  ];

  const socialLinks = [
    { name: "LinkedIn", url: "#", icon: "💼" },
    { name: "Twitter", url: "#", icon: "🐦" },
    { name: "Facebook", url: "#", icon: "👥" },
    { name: "Instagram", url: "#", icon: "📸" },
    { name: "YouTube", url: "#", icon: "📺" },
  ];

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");

    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus("success");
      setFormData({
        name: "",
        email: "",
        inquiryType: "",
        message: "",
      });

      // Reset success message after 5 seconds
      setTimeout(() => setSubmitStatus("idle"), 5000);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="gradient-hero text-white py-24 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Get in Touch</h1>
          <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto">
            We're here to answer your questions and help you discover how Quad solar roofing can work for you
          </p>
        </div>
      </section>

      {/* Contact Options Cards */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
            How Can We Help?
          </h2>
          <p className="text-xl text-muted text-center mb-12 max-w-3xl mx-auto">
            Choose the department that best matches your inquiry
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {contactOptions.map((option, index) => (
              <div
                key={index}
                className="bg-white border border-border rounded-xl p-6 hover:shadow-lg transition-shadow"
              >
                <div className="text-4xl mb-4">{option.icon}</div>
                <h3 className="text-xl font-bold mb-2">{option.title}</h3>
                <p className="text-muted text-sm mb-4 leading-relaxed">
                  {option.description}
                </p>
                <a
                  href={`mailto:${option.email}`}
                  className="text-primary hover:text-primary-dark font-semibold text-sm"
                >
                  {option.email}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-20 px-4 bg-muted-bg">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
            Send Us a Message
          </h2>
          <p className="text-xl text-muted text-center mb-12">
            Fill out the form below and we'll get back to you within 24 hours
          </p>

          <div className="bg-white border border-border rounded-xl p-8 md:p-12">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Field */}
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-semibold text-foreground mb-2"
                >
                  Full Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="John Doe"
                />
              </div>

              {/* Email Field */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-semibold text-foreground mb-2"
                >
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="john@example.com"
                />
              </div>

              {/* Inquiry Type Dropdown */}
              <div>
                <label
                  htmlFor="inquiryType"
                  className="block text-sm font-semibold text-foreground mb-2"
                >
                  Inquiry Type *
                </label>
                <select
                  id="inquiryType"
                  name="inquiryType"
                  value={formData.inquiryType}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent bg-white"
                >
                  <option value="">Select an option...</option>
                  <option value="general">General Inquiry</option>
                  <option value="sales">Sales & Pricing</option>
                  <option value="support">Technical Support</option>
                  <option value="partnership">Partnership Opportunity</option>
                  <option value="media">Media & Press</option>
                  <option value="other">Other</option>
                </select>
              </div>

              {/* Message Textarea */}
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-semibold text-foreground mb-2"
                >
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                  placeholder="Tell us about your project or question..."
                />
              </div>

              {/* Submit Button */}
              <div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-hero text-white px-8 py-4 rounded-full font-semibold text-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                </button>
              </div>

              {/* Success Message */}
              {submitStatus === "success" && (
                <div className="bg-success/10 border border-success text-success px-6 py-4 rounded-lg text-center">
                  Thank you for your message! We'll get back to you within 24 hours.
                </div>
              )}

              {/* Error Message */}
              {submitStatus === "error" && (
                <div className="bg-red-50 border border-red-300 text-red-600 px-6 py-4 rounded-lg text-center">
                  Something went wrong. Please try again or email us directly.
                </div>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* Office Location Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Our Headquarters
              </h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-lg mb-2">Address</h3>
                  <p className="text-muted">
                    123 Solar Drive<br />
                    San Francisco, CA 94102<br />
                    United States
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Phone</h3>
                  <p className="text-muted">
                    <a href="tel:+15555551234" className="hover:text-primary">
                      +1 (555) 555-1234
                    </a>
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Business Hours</h3>
                  <p className="text-muted">
                    Monday - Friday: 8:00 AM - 6:00 PM PST<br />
                    Saturday - Sunday: Closed
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-muted-bg border border-border rounded-xl p-8 h-80 flex items-center justify-center">
              <div className="text-center text-muted">
                <div className="text-5xl mb-4">📍</div>
                <p className="text-lg">Map integration placeholder</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Media Links Section */}
      <section className="py-20 px-4 bg-muted-bg">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Connect With Us
          </h2>
          <p className="text-xl text-muted mb-12">
            Follow us on social media for updates, news, and insights
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            {socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.url}
                className="flex items-center gap-3 bg-white border border-border px-6 py-3 rounded-full hover:shadow-lg transition-shadow"
              >
                <span className="text-2xl">{social.icon}</span>
                <span className="font-semibold">{social.name}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-4 bg-gradient-hero text-white">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
            Explore our products and see how Quad solar roofing can transform your home or project.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/technology/quad-plus"
              className="inline-block bg-white text-primary px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-colors"
            >
              Explore Products
            </a>
            <a
              href="/about/story"
              className="inline-block bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white/10 transition-colors"
            >
              Learn Our Story
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
