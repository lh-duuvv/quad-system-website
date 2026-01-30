"use client";

import Link from "next/link";
import { useState } from "react";

const navItems = [
  {
    label: "For Homeowners",
    href: "/homeowners",
    children: [
      { label: "How It Works", href: "/homeowners/how-it-works" },
      { label: "Products & Pricing", href: "/homeowners/products" },
      { label: "Energy Savings Calculator", href: "/homeowners/calculator" },
      { label: "Get a Quote", href: "/homeowners/quote" },
    ],
  },
  {
    label: "For Contractors",
    href: "/contractors",
    children: [
      { label: "Partner Portal Overview", href: "/contractors/portal" },
      { label: "Business Benefits", href: "/contractors/benefits" },
      { label: "Training & Support", href: "/contractors/training" },
      { label: "Become a Partner", href: "/contractors/partner" },
    ],
  },
  {
    label: "For Builders",
    href: "/builders",
    children: [
      { label: "New Construction Solutions", href: "/builders/solutions" },
      { label: "Volume Pricing", href: "/builders/pricing" },
      { label: "Contact Sales", href: "/builders/contact" },
    ],
  },
  {
    label: "Technology",
    href: "/technology",
    children: [
      { label: "Quad+ System", href: "/technology/quad-plus" },
      { label: "Quad App", href: "/technology/quad-app" },
      { label: "Engineering & Testing", href: "/technology/engineering" },
    ],
  },
  {
    label: "About",
    href: "/about",
    children: [
      { label: "Our Story", href: "/about/story" },
      { label: "Why Solar Roofing", href: "/about/why-solar" },
      { label: "Contact", href: "/about/contact" },
    ],
  },
  {
    label: "Resources",
    href: "/resources",
    children: [
      { label: "Blog", href: "/resources/blog" },
      { label: "Case Studies", href: "/resources/case-studies" },
      { label: "FAQ", href: "/resources/faq" },
    ],
  },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-border">
      {/* Utility bar */}
      <div className="bg-secondary text-white text-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-8">
          <div className="flex gap-4">
            <a href="tel:1-800-QUAD" className="hover:text-primary-light transition">1-800-QUAD</a>
            <Link href="/about/contact" className="hover:text-primary-light transition">Support</Link>
          </div>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-primary-light transition">Login</Link>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="text-2xl font-bold text-primary">
            Quad<span className="text-accent">+</span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <div
                key={item.label}
                className="relative group"
                onMouseEnter={() => setOpenDropdown(item.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <Link
                  href={item.href}
                  className="px-3 py-2 text-sm font-medium text-foreground hover:text-primary transition rounded-md"
                >
                  {item.label}
                </Link>
                {item.children && openDropdown === item.label && (
                  <div className="absolute top-full left-0 w-56 bg-white shadow-lg rounded-lg border border-border py-2 z-50">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block px-4 py-2 text-sm text-foreground hover:bg-muted-bg hover:text-primary transition"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/homeowners/quote"
              className="bg-primary text-white px-5 py-2 rounded-lg text-sm font-semibold hover:bg-primary-dark transition"
            >
              Get a Quote
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-border py-4 space-y-2">
            {navItems.map((item) => (
              <div key={item.label}>
                <button
                  className="w-full text-left px-3 py-2 text-sm font-medium text-foreground hover:text-primary"
                  onClick={() => setOpenDropdown(openDropdown === item.label ? null : item.label)}
                >
                  {item.label}
                </button>
                {openDropdown === item.label && item.children && (
                  <div className="pl-6 space-y-1">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block px-3 py-1.5 text-sm text-muted hover:text-primary"
                        onClick={() => setMobileOpen(false)}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <Link
              href="/homeowners/quote"
              className="block mx-3 text-center bg-primary text-white px-5 py-2 rounded-lg text-sm font-semibold hover:bg-primary-dark transition"
              onClick={() => setMobileOpen(false)}
            >
              Get a Quote
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}
