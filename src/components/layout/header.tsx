"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ShoppingCart, User, Menu, X, ChevronRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/container";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-bg-secondary border-b border-border-subtle overflow-hidden">
        <div className="animate-marquee flex whitespace-nowrap py-2">
          {Array.from({ length: 8 }).map((_, i) => (
            <span
              key={i}
              className="mx-8 text-xs font-medium tracking-wide text-text-secondary"
            >
              New Customer?
              <span className="mx-1 text-brand-teal font-bold">10% off</span>
              with code
              <span className="mx-1 font-mono text-brand-teal font-bold">PHOCUS10</span>
              <span className="mx-3 text-brand-teal">|</span>
              99%+ Verified Purity
              <span className="mx-3 text-brand-teal">|</span>
              Same-Day Processing
              <span className="mx-3 text-brand-teal">|</span>
              Free COA With Every Order
            </span>
          ))}
        </div>
      </div>

      {/* Main Header */}
      <header className="sticky top-0 z-50 glass">
        <Container>
          <div className="flex items-center justify-between h-16 lg:h-18">
            {/* Logo */}
            <Link
              href="/"
              className="flex items-center gap-3 shrink-0 group"
            >
              <Image
                src="/images/logo/phocus-logo.svg"
                alt="Phocus"
                width={36}
                height={36}
                className="transition-transform duration-300 group-hover:scale-105"
                priority
              />
              <span className="text-lg font-bold tracking-tight text-text-primary">
                PHOCUS
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {siteConfig.nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="px-4 py-2 text-sm font-medium text-text-secondary hover:text-brand-teal transition-colors duration-200 rounded-lg hover:bg-bg-surface/50"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-2">
              <Link
                href="/account"
                className="hidden sm:flex items-center justify-center w-10 h-10 rounded-full text-text-secondary hover:text-brand-teal hover:bg-bg-surface/50 transition-colors"
                aria-label="Account"
              >
                <User size={20} />
              </Link>

              <Link
                href="/cart"
                className="relative flex items-center justify-center w-10 h-10 rounded-full text-text-secondary hover:text-brand-teal hover:bg-bg-surface/50 transition-colors"
                aria-label="Cart"
              >
                <ShoppingCart size={20} />
                {/* Cart count badge — will be dynamic */}
              </Link>

              {/* Mobile menu toggle */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden flex items-center justify-center w-10 h-10 rounded-full text-text-secondary hover:text-brand-teal hover:bg-bg-surface/50 transition-colors"
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
              >
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </Container>

        {/* Mobile Navigation */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-border-default bg-bg-secondary/95 backdrop-blur-xl">
            <Container>
              <nav className="py-4 space-y-1">
                {siteConfig.nav.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between px-4 py-3 text-sm font-medium text-text-primary hover:text-brand-teal hover:bg-bg-surface rounded-lg transition-colors"
                  >
                    {item.label}
                    <ChevronRight size={16} className="text-text-tertiary" />
                  </Link>
                ))}
                <div className="pt-2 border-t border-border-default mt-2">
                  <Link
                    href="/account"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-text-primary hover:text-brand-teal hover:bg-bg-surface rounded-lg transition-colors"
                  >
                    <User size={18} />
                    My Account
                  </Link>
                </div>
              </nav>
            </Container>
          </div>
        )}
      </header>
    </>
  );
}
