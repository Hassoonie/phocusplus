"use client";

import { motion } from "framer-motion";

export function Newsletter() {
  return (
    <section className="py-24 lg:py-32 border-t border-border-default">
      <div className="mx-auto max-w-xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="font-display text-3xl lg:text-4xl tracking-tight">
            Stay informed.
          </h2>
          <p className="mt-3 text-sm text-text-tertiary">
            New products, COA releases, and exclusive offers. No noise.
          </p>

          <form className="mt-8 flex gap-2 max-w-sm mx-auto">
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 rounded-pill bg-bg-primary border border-border-default px-5 py-3 text-sm text-text-primary placeholder:text-text-tertiary focus:border-accent-primary focus:outline-none transition-colors"
              required
            />
            <button
              type="submit"
              className="rounded-pill brand-gradient-bg px-6 py-3 text-sm font-semibold text-white hover:opacity-90 transition-opacity shrink-0"
            >
              Subscribe
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
