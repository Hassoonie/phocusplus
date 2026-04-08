"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ShoppingCart, User, Menu, X } from "lucide-react";
import { siteConfig } from "@/config/site";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Top bar — static, quiet */}
      <div className="bg-bg-dark">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 flex items-center justify-center py-2">
          <p className="text-[11px] text-white/50 tracking-wide">
            New here? Take <span className="text-white/80 font-semibold">10% off</span> your first order with code{" "}
            <span className="font-mono text-white/80 font-semibold">PHOCUS10</span>
          </p>
        </div>
      </div>

      <header className="sticky top-0 z-50 glass">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 shrink-0">
              <Image
                src="/images/logo/phocus-logo.svg"
                alt="Phocus"
                width={32}
                height={32}
                priority
              />
              <span className="text-[15px] font-semibold tracking-tight text-text-primary">
                PHOCUS
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-8">
              {siteConfig.nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-[13px] font-medium text-text-secondary hover:text-text-primary transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-1">
              <Link
                href="/account"
                className="hidden sm:flex w-9 h-9 items-center justify-center rounded-full text-text-secondary hover:text-text-primary transition-colors"
                aria-label="Account"
              >
                <User size={18} />
              </Link>
              <Link
                href="/cart"
                className="flex w-9 h-9 items-center justify-center rounded-full text-text-secondary hover:text-text-primary transition-colors"
                aria-label="Cart"
              >
                <ShoppingCart size={18} />
              </Link>
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden flex w-9 h-9 items-center justify-center rounded-full text-text-secondary"
                aria-label="Menu"
              >
                {mobileOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>
        </div>

        {mobileOpen && (
          <div className="lg:hidden border-t border-border-default bg-bg-primary">
            <div className="mx-auto max-w-7xl px-6 py-4 space-y-1">
              {siteConfig.nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block py-3 text-sm font-medium text-text-primary hover:text-accent-primary transition-colors"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/account"
                onClick={() => setMobileOpen(false)}
                className="block pt-3 mt-2 border-t border-border-default text-sm font-medium text-text-primary"
              >
                My Account
              </Link>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
