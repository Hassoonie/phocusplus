export function TrustBar() {
  const items = [
    "99%+ Verified Purity",
    "Same-Day Processing",
    "Third-Party Tested",
    "Free COA Included",
    "Temperature-Controlled Shipping",
    "30-Day Guarantee",
  ];

  return (
    <section className="border-y border-border-default">
      <div className="overflow-hidden">
        <div className="animate-marquee flex items-center py-4">
          {[...items, ...items].map((label, i) => (
            <span key={i} className="flex items-center mx-6 shrink-0">
              <span className="w-1 h-1 rounded-full bg-accent-primary mr-4" />
              <span className="text-[13px] font-medium text-text-secondary whitespace-nowrap tracking-wide">
                {label}
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
