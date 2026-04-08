import { Tag } from "lucide-react";

const tiers = [
  { qty: "3+", pct: "10%" },
  { qty: "5+", pct: "15%" },
  { qty: "10+", pct: "20%" },
  { qty: "20+", pct: "25%" },
  { qty: "30+", pct: "30%" },
];

export function VolumeBanner() {
  return (
    <div className="rounded-lg border border-border-default bg-bg-secondary p-4">
      <div className="flex items-center gap-2 mb-3">
        <Tag size={14} className="text-accent-primary" />
        <span className="text-xs font-semibold text-text-primary">Bulk pricing — save up to 30%</span>
      </div>
      <div className="flex flex-wrap gap-2">
        {tiers.map((t) => (
          <span
            key={t.qty}
            className="text-[11px] text-text-secondary bg-bg-primary border border-border-default rounded-full px-3 py-1"
          >
            <span className="font-semibold text-text-primary">{t.qty}</span>{" "}
            <span className="text-success font-semibold">{t.pct} off</span>
          </span>
        ))}
      </div>
    </div>
  );
}
