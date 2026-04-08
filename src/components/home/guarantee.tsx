"use client";

import { motion } from "framer-motion";

const promises = [
  { stat: "99%+", label: "Verified purity on every batch" },
  { stat: "30-day", label: "No-questions-asked return policy" },
  { stat: "Same day", label: "Orders processed & shipped" },
  { stat: "Cold-chain", label: "Temperature-controlled delivery" },
];

export function Guarantee() {
  return (
    <section className="border-y border-border-default bg-bg-secondary py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4">
          {promises.map((p, i) => (
            <motion.div
              key={p.stat}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="text-center"
            >
              <p className="font-display text-3xl lg:text-4xl tracking-tight text-text-primary">
                {p.stat}
              </p>
              <p className="mt-2 text-xs text-text-tertiary leading-relaxed max-w-[160px] mx-auto">
                {p.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
