interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className = "" }: SkeletonProps) {
  return (
    <div
      className={`animate-shimmer rounded-card bg-bg-elevated ${className}`}
      aria-hidden
    />
  );
}
