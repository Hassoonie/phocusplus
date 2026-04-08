import Link from "next/link";
import Image from "next/image";

const links = [
  { title: "Products", items: [
    { label: "All Products", href: "/products" },
    { label: "Peptides", href: "/products?category=peptide" },
    { label: "Blends", href: "/products?category=blend" },
    { label: "Lab Supplies", href: "/products?category=accessory" },
  ]},
  { title: "Company", items: [
    { label: "About", href: "/about" },
    { label: "Lab Results", href: "/lab-results" },
    { label: "Contact", href: "/contact" },
  ]},
  { title: "Support", items: [
    { label: "FAQ", href: "/faq" },
    { label: "Shipping", href: "/shipping" },
    { label: "Returns", href: "/refunds" },
    { label: "Track Order", href: "/account/orders" },
  ]},
  { title: "Legal", items: [
    { label: "Terms", href: "/terms" },
    { label: "Privacy", href: "/privacy" },
  ]},
];

export function Footer() {
  return (
    <footer className="bg-bg-dark">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Main grid */}
        <div className="py-16 grid grid-cols-2 md:grid-cols-6 gap-8">
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Image src="/images/logo/phocus-logo.svg" alt="Phocus" width={24} height={24} />
              <span className="text-sm font-semibold text-white tracking-tight">PHOCUS</span>
            </Link>
            <p className="text-xs text-white/30 leading-relaxed max-w-[200px]">
              Premium research peptides. Every batch tested, every result published.
            </p>
          </div>

          {links.map((group) => (
            <div key={group.title}>
              <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-white/30 mb-4">{group.title}</p>
              <ul className="space-y-2.5">
                {group.items.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-[13px] text-white/40 hover:text-white/80 transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="border-t border-white/5 py-6 flex flex-col sm:flex-row justify-between gap-4">
          <p className="text-[11px] text-white/20">&copy; {new Date().getFullYear()} Phocus. All rights reserved.</p>
          <p className="text-[10px] text-white/15 max-w-md sm:text-right leading-relaxed">
            All products are intended for laboratory research and identification purposes only.
            Not for human consumption.
          </p>
        </div>
      </div>
    </footer>
  );
}
