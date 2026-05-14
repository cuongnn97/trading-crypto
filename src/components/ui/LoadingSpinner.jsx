export function LoadingSpinner({ size = 'md' }) {
  const sizes = { sm: 'w-4 h-4', md: 'w-8 h-8', lg: 'w-12 h-12' };
  return (
    <div className={`${sizes[size]} border-2 border-border border-t-accent rounded-full animate-spin`} />
  );
}

export function ChartSkeleton() {
  return (
    <div className="w-full h-full bg-surface animate-pulse rounded-lg flex items-center justify-center">
      <LoadingSpinner size="lg" />
    </div>
  );
}
