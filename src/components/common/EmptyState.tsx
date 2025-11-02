interface EmptyStateProps {
  type: 'no-results' | 'initial';
  searchQuery?: string;
}

export const EmptyState = ({ type, searchQuery }: EmptyStateProps) => {
  if (type === 'initial') {
    return (
      <div className="flex min-h-[400px] flex-col items-center justify-center text-center">
        <svg
          className="mb-4 h-20 w-20 text-brand-500"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z"
          />
        </svg>
        <h2 className="mb-2 text-2xl font-semibold text-gray-900 dark:text-white">
          Discover Amazing Anime
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          Start typing in the search bar to find your favorite anime
        </p>
      </div>
    );
  }

  return (
    <div className="flex min-h-[400px] flex-col items-center justify-center text-center">
      <div className="rounded-lg bg-gray-50 p-8 dark:bg-gray-900">
        <svg
          className="mb-4 h-20 w-20 text-gray-400 dark:text-gray-600"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M13 13l6 6"
          />
        </svg>
        <h2 className="mb-2 text-2xl font-semibold text-gray-900 dark:text-white">
          No Results Found
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          {searchQuery
            ? `No anime found for "${searchQuery}". Try a different search term.`
            : 'No anime found. Try a different search term.'}
        </p>
      </div>
    </div>
  );
};
