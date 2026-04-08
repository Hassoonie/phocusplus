"use client";

import { motion } from "framer-motion";

const quotes = [
  {
    text: "The purity levels are consistently above what we've seen from other suppliers. Having COAs available before purchase is something we now require.",
    name: "Dr. R. Chen",
    role: "Research Director",
  },
  {
    text: "We switched all our peptide sourcing to Phocus after the first order. The quality and speed haven't dropped once.",
    name: "M. Thompson",
    role: "Lab Manager",
  },
  {
    text: "I can verify batch numbers independently before placing an order. That level of transparency is why I keep coming back.",
    name: "K. Patel",
    role: "Research Associate",
  },
];

export function Testimonials() {
  return (
    <section className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-xs tracking-[0.2em] uppercase text-text-tertiary mb-16"
        >
          What researchers are saying
        </motion.p>

        <div className="grid md:grid-cols-3 gap-12 md:gap-8">
          {quotes.map((q, i) => (
            <motion.blockquote
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="text-center"
            >
              <p className="text-[15px] text-text-secondary leading-[1.75] italic">
                &ldquo;{q.text}&rdquo;
              </p>
              <footer className="mt-6">
                <p className="text-sm font-semibold text-text-primary">{q.name}</p>
                <p className="text-xs text-text-tertiary mt-0.5">{q.role}</p>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
