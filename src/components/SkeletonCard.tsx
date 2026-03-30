export function SkeletonCard() {
  return (
    <div
      className="flex flex-col bg-white overflow-hidden rounded-lg border border-transparent animate-pulse"
      aria-hidden="true"
    >
      {/* Image skeleton */}
      <div className="bg-gray-200 aspect-square w-full" />

      {/* Content skeleton */}
      <div className="py-4 px-2 flex flex-col gap-2">
        {/* Category badge */}
        <div className="h-4 w-20 bg-gray-200 rounded" />
        
        {/* Name */}
        <div className="space-y-1.5 mt-1">
          <div className="h-5 bg-gray-200 rounded w-full" />
          <div className="h-5 bg-gray-200 rounded w-3/4" />
        </div>
        
        {/* Price */}
        <div className="h-6 w-24 bg-gray-200 rounded mt-2" />
      </div>
    </div>
  );
}
