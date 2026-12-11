interface SkeletonProps {
  className?: string;
}

/** Quiet editorial glass skeleton matching Liquid Glass card geometry. */
export function Skeleton({ className = "h-6 w-full" }: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={`skeleton-pulse rounded-2xl border border-white/10 ${className}`}
    />
  );
}
