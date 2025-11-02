export const LoadingSkeleton = () => {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {[...Array(12)].map((_, index) => (
        <div key={index} className="overflow-hidden rounded-lg border border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900">
          <div className="aspect-[3/4] animate-pulse bg-gray-200 dark:bg-gray-800" />
          <div className="space-y-3 p-4">
            <div className="h-6 animate-pulse rounded bg-gray-200 dark:bg-gray-800" />
            <div className="h-4 w-3/4 animate-pulse rounded bg-gray-200 dark:bg-gray-800" />
            <div className="flex gap-2">
              <div className="h-6 w-16 animate-pulse rounded bg-gray-200 dark:bg-gray-800" />
              <div className="h-6 w-16 animate-pulse rounded bg-gray-200 dark:bg-gray-800" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
