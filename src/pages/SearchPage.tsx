import { useEffect, useState, useRef } from 'react';
import { useAppDispatch } from '../hooks/useAppDispatch';
import { useAppSelector } from '../hooks/useAppSelector';
import { useDebounce } from '../hooks/useDebounce';
import { fetchAnimeSearch, setSearchQuery } from '../store/animeSlice';
import { AnimeCard } from '../components/AnimeCard';
import { LoadingSkeleton } from '../components/common/LoadingSkeleton';
import { ErrorMessage } from '../components/common/ErrorMessage';
import { EmptyState } from '../components/common/EmptyState';

export const SearchPage = () => {
  const dispatch = useAppDispatch();
  const {
    searchResults,
    searchQuery,
    currentPage,
    totalPages,
    isSearching,
    searchError,
  } = useAppSelector((state) => state.anime);

  const [localQuery, setLocalQuery] = useState(searchQuery);
  const debouncedQuery = useDebounce(localQuery, 250);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Auto-focus search input on mount
  useEffect(() => {
    searchInputRef.current?.focus();
  }, []);

  // Effect for debounced search
  useEffect(() => {
    if (debouncedQuery.trim()) {
      dispatch(setSearchQuery(debouncedQuery));
      dispatch(fetchAnimeSearch({ query: debouncedQuery, page: 1 }));
    }
  }, [debouncedQuery, dispatch]);

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setLocalQuery(event.target.value);
  };

  const handlePageChange = (_event: React.ChangeEvent<unknown>, page: number) => {
    if (searchQuery.trim()) {
      dispatch(fetchAnimeSearch({ query: searchQuery, page }));
      // Scroll to top when page changes
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const showResults = searchResults.length > 0;
  const showEmpty = !isSearching && !searchError && searchQuery && searchResults.length === 0;
  const showInitial = !isSearching && !searchError && !searchQuery;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="mb-6 bg-gradient-to-r from-brand-500 to-brand-400 bg-clip-text text-4xl font-bold text-transparent">
          Anime Search
        </h1>

        <div className="relative rounded-lg border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
            <svg
              className="h-5 w-5 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
          <input
            ref={searchInputRef}
            type="text"
            placeholder="Search for anime..."
            value={localQuery}
            onChange={handleSearchChange}
            className="w-full rounded-lg border-0 bg-transparent py-3 pl-12 pr-4 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-500 dark:text-white dark:placeholder-gray-500"
          />
        </div>
      </div>

      {isSearching && <LoadingSkeleton />}

      {searchError && (
        <ErrorMessage
          title="Search Error"
          message={searchError}
        />
      )}

      {showInitial && <EmptyState type="initial" />}

      {showEmpty && <EmptyState type="no-results" searchQuery={searchQuery} />}

      {showResults && !isSearching && (
        <>
          <div className="mb-4">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Found results for "{searchQuery}" - Page {currentPage} of {totalPages}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {searchResults.map((anime) => (
              <AnimeCard key={anime.mal_id} anime={anime} />
            ))}
          </div>

          {totalPages > 1 && (
            <div className="mt-10 flex justify-center">
              <nav className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white p-2 shadow-sm dark:border-gray-700 dark:bg-gray-800">
                {/* First Button */}
                <button
                  onClick={() => handlePageChange({} as React.ChangeEvent<unknown>, 1)}
                  disabled={currentPage === 1}
                  className="flex items-center gap-1.5 rounded-lg border border-transparent px-3 py-2 text-sm font-medium text-gray-700 transition-all hover:border-gray-200 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-transparent disabled:hover:bg-transparent dark:text-gray-300 dark:hover:border-gray-600 dark:hover:bg-gray-700 dark:disabled:hover:border-transparent dark:disabled:hover:bg-transparent"
                  title="First page"
                >
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
                  </svg>
                  <span className="hidden sm:inline">First</span>
                </button>

                {/* Previous Button */}
                <button
                  onClick={() => handlePageChange({} as React.ChangeEvent<unknown>, currentPage - 1)}
                  disabled={currentPage === 1}
                  className="flex items-center gap-1.5 rounded-lg border border-transparent px-3 py-2 text-sm font-medium text-gray-700 transition-all hover:border-gray-200 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-transparent disabled:hover:bg-transparent dark:text-gray-300 dark:hover:border-gray-600 dark:hover:bg-gray-700 dark:disabled:hover:border-transparent dark:disabled:hover:bg-transparent"
                  title="Previous page"
                >
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                  <span className="hidden sm:inline">Prev</span>
                </button>

                {/* Page Indicator - Highlighted */}
                <div className="mx-1 flex items-center gap-2 rounded-lg border-2 border-brand-500 bg-gradient-to-r from-brand-500 to-brand-600 px-4 py-2 shadow-md dark:border-brand-400 dark:from-brand-600 dark:to-brand-700">
                  <span className="text-base font-bold text-white">
                    {currentPage}
                  </span>
                  <span className="text-sm font-medium text-brand-100">
                    / {totalPages}
                  </span>
                </div>

                {/* Next Button */}
                <button
                  onClick={() => handlePageChange({} as React.ChangeEvent<unknown>, currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="flex items-center gap-1.5 rounded-lg border border-transparent px-3 py-2 text-sm font-medium text-gray-700 transition-all hover:border-gray-200 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-transparent disabled:hover:bg-transparent dark:text-gray-300 dark:hover:border-gray-600 dark:hover:bg-gray-700 dark:disabled:hover:border-transparent dark:disabled:hover:bg-transparent"
                  title="Next page"
                >
                  <span className="hidden sm:inline">Next</span>
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>

                {/* Last Button */}
                <button
                  onClick={() => handlePageChange({} as React.ChangeEvent<unknown>, totalPages)}
                  disabled={currentPage === totalPages}
                  className="flex items-center gap-1.5 rounded-lg border border-transparent px-3 py-2 text-sm font-medium text-gray-700 transition-all hover:border-gray-200 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-transparent disabled:hover:bg-transparent dark:text-gray-300 dark:hover:border-gray-600 dark:hover:bg-gray-700 dark:disabled:hover:border-transparent dark:disabled:hover:bg-transparent"
                  title="Last page"
                >
                  <span className="hidden sm:inline">Last</span>
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5l7 7-7 7" />
                  </svg>
                </button>
              </nav>
            </div>
          )}
        </>
      )}
    </div>
  );
};
