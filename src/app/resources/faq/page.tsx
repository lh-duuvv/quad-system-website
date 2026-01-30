"use client";

import { useState } from "react";

type FAQ = {
  question: string;
  answer: string;
};

type FAQCategory = {
  title: string;
  faqs: FAQ[];
};

export default function FAQPage() {
  const [activeTab, setActiveTab] = useState<number>(0);
  const [openQuestions, setOpenQuestions] = useState<{ [key: string]: boolean }>({});

  const faqCategories: FAQCategory[] = [
    {
      title: "Homeowner FAQs",
      faqs: [
        {
          question: "How much does a Quad Solar roofing system cost?",
          answer:
            "The cost varies based on your home's size, roof complexity, and energy needs. Most residential installations range from $25,000 to $45,000 before tax incentives. With federal tax credits and state incentives, your net cost can be significantly lower. Request a free quote for an accurate estimate tailored to your home.",
        },
        {
          question: "What tax incentives are available for solar installations?",
          answer:
            "The federal solar Investment Tax Credit (ITC) currently allows you to deduct 30% of your solar installation costs from your federal taxes. Many states offer additional incentives, rebates, and net metering programs. Our team will help you understand all available incentives in your area.",
        },
        {
          question: "How long does installation take?",
          answer:
            "A typical residential installation takes 1-3 days for the actual roof and solar work. The entire process from contract signing to activation usually takes 6-12 weeks, including permitting, utility approvals, and inspections. We handle all paperwork and coordination to make the process as smooth as possible.",
        },
        {
          question: "Will solar panels work during cloudy days or winter?",
          answer:
            "Yes! Solar panels generate electricity even on cloudy days, though at reduced efficiency. Modern solar technology can capture diffuse sunlight. In winter, panels can actually be more efficient due to cooler temperatures, and snow typically slides off easily. Our systems are designed to maximize production year-round.",
        },
        {
          question: "What kind of warranty do you offer?",
          answer:
            "We offer comprehensive coverage: 25-year product warranty on solar components, 25-year performance warranty guaranteeing at least 80% efficiency, 10-year workmanship warranty on installation, and roof warranty that matches or exceeds your original roof warranty.",
        },
        {
          question: "How much maintenance do solar roofs require?",
          answer:
            "Very little! Quad Solar roofing systems are designed to be virtually maintenance-free. Rain naturally cleans the panels, and the integrated design prevents common issues. We recommend an annual inspection and occasional cleaning in dusty areas. Our monitoring system alerts you to any performance issues automatically.",
        },
      ],
    },
    {
      title: "Contractor FAQs",
      faqs: [
        {
          question: "What training is required to install Quad Solar systems?",
          answer:
            "We provide comprehensive training through our Quad Academy program. This includes online coursework, hands-on installation training, and safety certification. Most contractors complete initial certification in 2-3 days. We also offer ongoing support and advanced training for complex installations.",
        },
        {
          question: "How does the partnership program work?",
          answer:
            "Our partnership program provides certified contractors with exclusive territory rights, marketing support, lead generation assistance, and competitive wholesale pricing. You'll receive dedicated support from our technical team, access to financing programs for your customers, and co-branded marketing materials.",
        },
        {
          question: "What kind of support do you provide during installations?",
          answer:
            "We offer extensive support including pre-installation site assessments, technical consultation during installation, system design assistance, permitting support, and troubleshooting help. Our technical support team is available via phone and video chat during business hours, with emergency support for critical issues.",
        },
        {
          question: "Do I need special licensing to install solar roofing?",
          answer:
            "Requirements vary by state. Generally, you'll need a valid roofing contractor's license and may need an electrical contractor's license or a licensed electrician on your team for electrical connections. Our team will help you understand specific requirements in your area and connect you with resources to obtain necessary certifications.",
        },
        {
          question: "What's the typical profit margin for contractors?",
          answer:
            "Certified Quad Solar contractors typically see 20-35% profit margins on installations, depending on project complexity and regional market conditions. We provide transparent pricing and competitive wholesale rates to ensure healthy margins while keeping systems affordable for homeowners.",
        },
        {
          question: "How do you handle warranty claims and service calls?",
          answer:
            "We have a streamlined warranty claim process. For issues within the first year, installing contractors handle service calls with our support. After year one, we can coordinate service through your company or our regional service network. We provide fair compensation for warranty work and stand behind our products fully.",
        },
      ],
    },
    {
      title: "Technical FAQs",
      faqs: [
        {
          question: "How does Quad Solar roofing differ from traditional solar panels?",
          answer:
            "Quad Solar roofing integrates solar technology directly into roofing materials, creating a seamless, waterproof system. Unlike rack-mounted panels, our system doesn't penetrate the roof multiple times, reduces wind resistance, and provides better aesthetics. The integrated design also improves thermal performance and system longevity.",
        },
        {
          question: "What happens to excess energy my system produces?",
          answer:
            "Excess energy is sent back to the grid through net metering (where available), earning you credits on your utility bill. Alternatively, you can store excess energy in a battery system for use during peak hours or outages. The best solution depends on your local utility policies and energy usage patterns.",
        },
        {
          question: "Can I expand my system later if my energy needs increase?",
          answer:
            "Yes! We design systems with expansion in mind. If you add an electric vehicle, pool, or home addition, we can typically add capacity to your existing system. During initial design, we can also 'pre-wire' for future expansion to make adding panels even easier and more cost-effective later.",
        },
        {
          question: "How do I monitor my system's performance?",
          answer:
            "Every Quad Solar system includes our advanced monitoring platform accessible via web browser or mobile app. You can track real-time production, historical data, energy consumption, and savings. The system sends automatic alerts if performance drops below expected levels, allowing for quick troubleshooting.",
        },
        {
          question: "What happens during a power outage?",
          answer:
            "Standard grid-tied systems automatically shut down during outages for utility worker safety. However, if you add a battery backup system, you can keep essential circuits powered during outages. Battery systems detect outages instantly and seamlessly switch to backup power, keeping your lights on and food fresh.",
        },
        {
          question: "Are Quad Solar systems compatible with all roof types?",
          answer:
            "Our systems work with most common roof types including asphalt shingle, tile, and metal roofs. Compatibility depends on roof pitch (we recommend 2:12 to 12:12), structural integrity, and orientation. During the assessment, we evaluate your specific roof and recommend the best approach, which may include reinforcement or selective placement.",
        },
      ],
    },
  ];

  const toggleQuestion = (categoryIndex: number, questionIndex: number) => {
    const key = `${categoryIndex}-${questionIndex}`;
    setOpenQuestions((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const isQuestionOpen = (categoryIndex: number, questionIndex: number) => {
    const key = `${categoryIndex}-${questionIndex}`;
    return openQuestions[key] || false;
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="gradient-hero py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
            Frequently Asked Questions
          </h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            Find answers to common questions about Quad Solar roofing systems, installation,
            and our partnership program
          </p>
        </div>
      </section>

      {/* Tabs and FAQ Content */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          {/* Tab Navigation */}
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 mb-12 border-b border-border">
            {faqCategories.map((category, index) => (
              <button
                key={index}
                onClick={() => setActiveTab(index)}
                className={`px-6 py-4 font-semibold transition-all ${
                  activeTab === index
                    ? "text-primary border-b-2 border-primary"
                    : "text-muted hover:text-foreground"
                }`}
              >
                {category.title}
              </button>
            ))}
          </div>

          {/* FAQ Accordion */}
          <div className="space-y-4">
            {faqCategories[activeTab].faqs.map((faq, faqIndex) => (
              <div
                key={faqIndex}
                className="bg-white border border-border rounded-lg overflow-hidden"
              >
                <button
                  onClick={() => toggleQuestion(activeTab, faqIndex)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-muted-bg transition-colors"
                >
                  <span className="text-lg font-semibold text-foreground pr-4">
                    {faq.question}
                  </span>
                  <svg
                    className={`w-6 h-6 text-primary flex-shrink-0 transition-transform ${
                      isQuestionOpen(activeTab, faqIndex) ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>

                {isQuestionOpen(activeTab, faqIndex) && (
                  <div className="px-6 py-5 bg-muted-bg border-t border-border">
                    <p className="text-muted leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-muted-bg">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Still Have Questions?
          </h2>
          <p className="text-lg text-muted mb-8">
            Our team is here to help. Reach out to us and we'll get back to you with
            answers tailored to your specific situation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="px-8 py-4 bg-primary text-white font-semibold rounded-lg hover:bg-primary-dark transition-colors inline-flex items-center justify-center gap-2"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
              Contact Us
            </a>
            <a
              href="tel:1-800-QUAD-SOLAR"
              className="px-8 py-4 bg-white text-primary border-2 border-primary font-semibold rounded-lg hover:bg-primary hover:text-white transition-colors inline-flex items-center justify-center gap-2"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>
              Call: 1-800-QUAD-SOLAR
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
