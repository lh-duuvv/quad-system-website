import Link from "next/link";

const footerSections = [
  {
    title: "For Homeowners",
    links: [
      { label: "How It Works", href: "/homeowners/how-it-works" },
      { label: "Products & Pricing", href: "/homeowners/products" },
      { label: "Savings Calculator", href: "/homeowners/calculator" },
      { label: "Get a Quote", href: "/homeowners/quote" },
    ],
  },
  {
    title: "For Contractors",
    links: [
      { label: "Partner Portal", href: "/contractors/portal" },
      { label: "Business Benefits", href: "/contractors/benefits" },
      { label: "Training & Support", href: "/contractors/training" },
      { label: "Become a Partner", href: "/contractors/partner" },
    ],
  },
  {
    title: "Technology",
    links: [
      { label: "Quad+ System", href: "/technology/quad-plus" },
      { label: "Quad App", href: "/technology/quad-app" },
      { label: "Engineering & Testing", href: "/technology/engineering" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Our Story", href: "/about/story" },
      { label: "Why Solar Roofing", href: "/about/why-solar" },
      { label: "Blog", href: "/resources/blog" },
      { label: "FAQ", href: "/resources/faq" },
      { label: "Contact", href: "/about/contact" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-secondary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="text-2xl font-bold">
              Quad<span className="text-accent">+</span>
            </Link>
            <p className="mt-3 text-sm text-gray-300">
              Simply enabling the most efficient way to create energy.
            </p>
            <div className="flex gap-3 mt-4">
              {["LinkedIn", "Twitter", "Facebook", "Instagram"].map((s) => (
                <a key={s} href="#" className="text-xs text-gray-400 hover:text-white transition">
                  {s}
                </a>
              ))}
            </div>
          </div>

          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="font-semibold text-sm mb-3">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-gray-300 hover:text-white transition">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-600 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-400">&copy; {new Date().getFullYear()} Quad Energy Systems. All rights reserved.</p>
          <div className="flex gap-6 text-sm text-gray-400">
            <Link href="#" className="hover:text-white transition">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition">Terms of Service</Link>
            <Link href="#" className="hover:text-white transition">Cookie Settings</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
