import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";

const footerLinks = {
  products: {
    title: "Products",
    links: [
      { label: "All Products", href: "/products" },
      { label: "Peptides", href: "/products?category=peptide" },
      { label: "Blends", href: "/products?category=blend" },
      { label: "Lab Supplies", href: "/products?category=accessory" },
    ],
  },
  company: {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Lab Results", href: "/lab-results" },
      { label: "Quality", href: "/quality" },
      { label: "Contact", href: "/contact" },
    ],
  },
  support: {
    title: "Support",
    links: [
      { label: "FAQ", href: "/faq" },
      { label: "Shipping", href: "/shipping" },
      { label: "Returns", href: "/refunds" },
      { label: "Track Order", href: "/account/orders" },
    ],
  },
  legal: {
    title: "Legal",
    links: [
      { label: "Terms of Service", href: "/terms" },
      { label: "Privacy Policy", href: "/privacy" },
    ],
  },
};

export function Footer() {
  return (
    <footer className="bg-bg-secondary border-t border-border-default">
      {/* Newsletter Section */}
      <div className="border-b border-border-default">
        <Container>
          <div className="py-12 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-lg font-bold text-text-primary">
                Stay Updated
              </h3>
              <p className="text-sm text-text-secondary mt-1">
                Get the latest on new products, COA releases, and exclusive
                offers.
              </p>
            </div>
            <form className="flex w-full max-w-md">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 rounded-l-pill bg-bg-surface border border-border-default px-5 py-2.5 text-sm text-text-primary placeholder:text-text-tertiary focus:border-brand-teal focus:outline-none"
                required
              />
              <button
                type="submit"
                className="rounded-r-pill brand-gradient-bg px-6 py-2.5 text-sm font-semibold text-white hover:opacity-90 transition-opacity"
              >
                Subscribe
              </button>
            </form>
          </div>
        </Container>
      </div>

      {/* Links Grid */}
      <Container>
        <div className="py-12 grid grid-cols-2 md:grid-cols-5 gap-8">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 mb-4">
              <Image
                src="/images/logo/phocus-logo.svg"
                alt="Phocus"
                width={28}
                height={28}
              />
              <span className="text-base font-bold tracking-tight text-text-primary">
                PHOCUS
              </span>
            </Link>
            <p className="text-xs text-text-tertiary leading-relaxed">
              {siteConfig.description}
            </p>
          </div>

          {/* Link Columns */}
          {Object.values(footerLinks).map((section) => (
            <div key={section.title}>
              <h4 className="text-xs font-bold uppercase tracking-wider text-text-secondary mb-4">
                {section.title}
              </h4>
              <ul className="space-y-2.5">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-text-tertiary hover:text-brand-teal transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>

      {/* Bottom Bar */}
      <div className="border-t border-border-default">
        <Container>
          <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-text-tertiary">
              &copy; {new Date().getFullYear()} {siteConfig.name}. All rights
              reserved.
            </p>
            <p className="text-[10px] text-text-tertiary/60 max-w-xl text-center sm:text-right leading-relaxed">
              All products sold on this website are intended for laboratory
              research and identification purposes only. These products are not
              intended for human consumption, dosing, or injection.
            </p>
          </div>
        </Container>
      </div>
    </footer>
  );
}
