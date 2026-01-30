"use client";

import { useState } from "react";

export default function QuotePage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    roofCondition: "",
    monthlyBill: "",
    contactMethod: "email",
    timeline: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production, this would submit to an API
    console.log("Form submitted:", formData);
    setSubmitted(true);
  };

  const nextSteps = [
    {
      step: 1,
      title: "Confirmation Call",
      description:
        "Within 24 hours, a Quad specialist will contact you to confirm your details and schedule your assessment.",
      timeframe: "Within 24 hours",
    },
    {
      step: 2,
      title: "Virtual or On-Site Assessment",
      description:
        "We'll evaluate your roof using satellite imagery and utility data, or schedule an in-person visit if needed.",
      timeframe: "2-5 business days",
    },
    {
      step: 3,
      title: "Custom Proposal",
      description:
        "Receive a detailed proposal with system design, pricing, financing options, and projected savings.",
      timeframe: "Within 1 week",
    },
    {
      step: 4,
      title: "Review & Consultation",
      description:
        "Meet with your specialist to review the proposal, ask questions, and explore customization options.",
      timeframe: "At your convenience",
    },
    {
      step: 5,
      title: "Installation Scheduling",
      description:
        "Once you're ready, we'll handle all permits and schedule your professional installation.",
      timeframe: "2-8 weeks from approval",
    },
  ];

  if (submitted) {
    return (
      <div className="min-h-screen">
        {/* Hero Section */}
        <section className="gradient-hero py-20 px-4 text-white">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="mb-6 text-4xl font-bold md:text-5xl lg:text-6xl">
              Thank You!
            </h1>
            <p className="mx-auto max-w-2xl text-lg text-gray-200 md:text-xl">
              Your quote request has been received.
            </p>
          </div>
        </section>

        {/* Thank You Message */}
        <section className="bg-white py-16 px-4">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-8 inline-flex h-24 w-24 items-center justify-center rounded-full bg-success/10">
              <svg
                className="h-12 w-12 text-success"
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
            </div>
            <h2 className="mb-4 text-3xl font-bold text-gray-900">
              We've Received Your Request
            </h2>
            <p className="mb-8 text-lg text-gray-600">
              A Quad solar specialist will reach out to you within 24 hours via
              your preferred contact method to begin your solar journey.
            </p>
            <div className="rounded-lg bg-muted-bg p-6">
              <h3 className="mb-4 text-xl font-semibold text-gray-900">
                Your Information
              </h3>
              <div className="space-y-2 text-left">
                <p className="text-gray-700">
                  <strong>Name:</strong> {formData.name}
                </p>
                <p className="text-gray-700">
                  <strong>Email:</strong> {formData.email}
                </p>
                <p className="text-gray-700">
                  <strong>Phone:</strong> {formData.phone}
                </p>
                <p className="text-gray-700">
                  <strong>Address:</strong> {formData.address}
                </p>
                <p className="text-gray-700">
                  <strong>Preferred Contact:</strong> {formData.contactMethod}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* What Happens Next */}
        <section className="bg-muted-bg py-16 px-4">
          <div className="mx-auto max-w-6xl">
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl">
                What Happens Next
              </h2>
              <p className="text-lg text-gray-600">
                Here's what to expect in the coming days and weeks
              </p>
            </div>

            <div className="space-y-6">
              {nextSteps.map((item) => (
                <div
                  key={item.step}
                  className="flex gap-6 rounded-xl bg-white p-6 shadow-sm"
                >
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-primary text-xl font-bold text-white">
                    {item.step}
                  </div>
                  <div className="flex-1">
                    <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-xl font-semibold text-gray-900">
                        {item.title}
                      </h3>
                      <span className="rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                        {item.timeframe}
                      </span>
                    </div>
                    <p className="text-gray-600">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="gradient-hero py-20 px-4 text-white">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="mb-6 text-4xl font-bold md:text-5xl lg:text-6xl">
            Get Your Free Quote
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-gray-200 md:text-xl">
            Start your journey to energy independence. No obligation, no
            pressure, just expert guidance.
          </p>
        </div>
      </section>

      {/* Form Section */}
      <section className="bg-white py-16 px-4">
        <div className="mx-auto max-w-4xl">
          <div className="rounded-xl border border-border bg-white p-8 shadow-lg">
            <h2 className="mb-6 text-2xl font-bold text-gray-900">
              Tell Us About Your Project
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-semibold text-gray-700"
                >
                  Full Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="John Smith"
                  className="w-full rounded-lg border border-border px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  required
                />
              </div>

              {/* Email & Phone */}
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-semibold text-gray-700"
                  >
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="john@example.com"
                    className="w-full rounded-lg border border-border px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="mb-2 block text-sm font-semibold text-gray-700"
                  >
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="(555) 123-4567"
                    className="w-full rounded-lg border border-border px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                    required
                  />
                </div>
              </div>

              {/* Address */}
              <div>
                <label
                  htmlFor="address"
                  className="mb-2 block text-sm font-semibold text-gray-700"
                >
                  Property Address *
                </label>
                <input
                  type="text"
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  placeholder="123 Solar Street, City, State ZIP"
                  className="w-full rounded-lg border border-border px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  required
                />
              </div>

              {/* Roof Condition & Monthly Bill */}
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label
                    htmlFor="roofCondition"
                    className="mb-2 block text-sm font-semibold text-gray-700"
                  >
                    Roof Age/Condition *
                  </label>
                  <select
                    id="roofCondition"
                    name="roofCondition"
                    value={formData.roofCondition}
                    onChange={handleInputChange}
                    className="w-full rounded-lg border border-border px-4 py-3 text-gray-900 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                    required
                  >
                    <option value="">Select condition</option>
                    <option value="new">New (0-5 years)</option>
                    <option value="good">Good (6-10 years)</option>
                    <option value="fair">Fair (11-15 years)</option>
                    <option value="aging">Aging (16-20 years)</option>
                    <option value="old">Needs replacement (20+ years)</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="monthlyBill"
                    className="mb-2 block text-sm font-semibold text-gray-700"
                  >
                    Avg. Monthly Energy Bill ($) *
                  </label>
                  <input
                    type="number"
                    id="monthlyBill"
                    name="monthlyBill"
                    value={formData.monthlyBill}
                    onChange={handleInputChange}
                    placeholder="150"
                    min="0"
                    step="0.01"
                    className="w-full rounded-lg border border-border px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                    required
                  />
                </div>
              </div>

              {/* Preferred Contact Method */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Preferred Contact Method *
                </label>
                <div className="flex flex-wrap gap-4">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="contactMethod"
                      value="email"
                      checked={formData.contactMethod === "email"}
                      onChange={handleInputChange}
                      className="mr-2 h-4 w-4 border-gray-300 text-primary focus:ring-2 focus:ring-primary"
                    />
                    <span className="text-gray-700">Email</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="contactMethod"
                      value="phone"
                      checked={formData.contactMethod === "phone"}
                      onChange={handleInputChange}
                      className="mr-2 h-4 w-4 border-gray-300 text-primary focus:ring-2 focus:ring-primary"
                    />
                    <span className="text-gray-700">Phone</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="contactMethod"
                      value="text"
                      checked={formData.contactMethod === "text"}
                      onChange={handleInputChange}
                      className="mr-2 h-4 w-4 border-gray-300 text-primary focus:ring-2 focus:ring-primary"
                    />
                    <span className="text-gray-700">Text Message</span>
                  </label>
                </div>
              </div>

              {/* Project Timeline */}
              <div>
                <label
                  htmlFor="timeline"
                  className="mb-2 block text-sm font-semibold text-gray-700"
                >
                  Project Timeline *
                </label>
                <select
                  id="timeline"
                  name="timeline"
                  value={formData.timeline}
                  onChange={handleInputChange}
                  className="w-full rounded-lg border border-border px-4 py-3 text-gray-900 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  required
                >
                  <option value="">Select timeline</option>
                  <option value="immediate">
                    Immediate (within 1 month)
                  </option>
                  <option value="soon">Soon (1-3 months)</option>
                  <option value="planning">Planning (3-6 months)</option>
                  <option value="exploring">
                    Just exploring (6+ months)
                  </option>
                </select>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full rounded-full bg-primary px-8 py-4 text-lg font-semibold text-white transition-all hover:bg-primary-dark hover:shadow-lg"
              >
                Submit Quote Request
              </button>

              <p className="text-center text-sm text-gray-600">
                By submitting this form, you agree to be contacted by Quad
                regarding your solar project. We respect your privacy and will
                never share your information.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* What Happens Next */}
      <section className="bg-muted-bg py-16 px-4">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl">
              What Happens Next
            </h2>
            <p className="text-lg text-gray-600">
              Here's what to expect after you submit your quote request
            </p>
          </div>

          <div className="space-y-6">
            {nextSteps.map((item) => (
              <div
                key={item.step}
                className="flex gap-6 rounded-xl bg-white p-6 shadow-sm"
              >
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-primary text-xl font-bold text-white">
                  {item.step}
                </div>
                <div className="flex-1">
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-xl font-semibold text-gray-900">
                      {item.title}
                    </h3>
                    <span className="rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                      {item.timeframe}
                    </span>
                  </div>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-xl bg-primary p-8 text-white">
            <h3 className="mb-4 text-2xl font-semibold">
              Questions Before You Submit?
            </h3>
            <p className="mb-4 text-lg text-gray-100">
              Feel free to reach out to our team directly. We're here to help!
            </p>
            <div className="flex flex-wrap gap-6">
              <div>
                <div className="mb-1 text-sm text-gray-200">Phone</div>
                <a
                  href="tel:1-800-QUAD-SOLAR"
                  className="text-lg font-semibold hover:text-gray-200"
                >
                  1-800-QUAD-SOLAR
                </a>
              </div>
              <div>
                <div className="mb-1 text-sm text-gray-200">Email</div>
                <a
                  href="mailto:info@quadsolar.com"
                  className="text-lg font-semibold hover:text-gray-200"
                >
                  info@quadsolar.com
                </a>
              </div>
              <div>
                <div className="mb-1 text-sm text-gray-200">Hours</div>
                <div className="text-lg font-semibold">
                  Mon-Fri: 8am-8pm EST
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
