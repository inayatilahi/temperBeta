interface SkeletonProps {
  className?: string;
}

/** Quiet editorial skeleton block matching Study Almanac card geometry. */
export function Skeleton({ className = "h-6 w-full" }: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={`skeleton-pulse border border-[#2d2a25]/60 ${className}`}
    />
  );
}
