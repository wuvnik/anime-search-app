import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppDispatch } from '../hooks/useAppDispatch';
import { useAppSelector } from '../hooks/useAppSelector';
import { fetchAnimeDetail, clearDetailError } from '../store/animeSlice';
import { ErrorMessage } from '../components/common/ErrorMessage';

const DetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { selectedAnime, isLoadingDetail, detailError } = useAppSelector(
    (state) => state.anime
  );

  useEffect(() => {
    if (id) {
      // Clear any previous error before fetching new anime details
      dispatch(clearDetailError());
      dispatch(fetchAnimeDetail(Number(id)));
    }
  }, [id, dispatch]);

  const handleBack = () => {
    navigate('/');
  };

  if (isLoadingDetail) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6 h-10 w-32 animate-pulse rounded bg-gray-200 dark:bg-gray-800" />
        <div className="grid gap-8 md:grid-cols-3">
          <div className="md:col-span-1">
            <div className="aspect-[3/4] animate-pulse rounded-lg bg-gray-200 dark:bg-gray-800" />
          </div>
          <div className="space-y-4 md:col-span-2">
            <div className="h-12 animate-pulse rounded bg-gray-200 dark:bg-gray-800" />
            <div className="h-6 w-3/4 animate-pulse rounded bg-gray-200 dark:bg-gray-800" />
            <div className="h-6 w-1/2 animate-pulse rounded bg-gray-200 dark:bg-gray-800" />
            <div className="h-40 animate-pulse rounded bg-gray-200 dark:bg-gray-800" />
          </div>
        </div>
      </div>
    );
  }

  if (detailError) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <button
          onClick={handleBack}
          className="mb-6 inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-300 dark:hover:bg-gray-800"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Search
        </button>
        <ErrorMessage title="Failed to Load Anime" message={detailError} />
      </div>
    );
  }

  if (!selectedAnime) {
    return null;
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <button
        onClick={handleBack}
        className="mb-6 inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-300 dark:hover:bg-gray-800"
      >
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Back to Search
      </button>

      <div className="grid gap-8 md:grid-cols-3">
        {/* Image Section */}
        <div className="md:col-span-1">
          <div className="overflow-hidden rounded-lg shadow-lg">
            <img
              src={selectedAnime.images.jpg.large_image_url || selectedAnime.images.jpg.image_url}
              alt={selectedAnime.title}
              fetchPriority="high"
              decoding="async"
              className="w-full"
            />
          </div>

          {/* Stats Card */}
          <div className="mt-4 rounded-lg border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
            <h2 className="mb-3 text-lg font-semibold text-gray-900 dark:text-white">
              Statistics
            </h2>
            <div className="mb-3 border-t border-gray-200 dark:border-gray-800" />

            {selectedAnime.score && (
              <div className="mb-2 flex items-center gap-2">
                <span className="text-warning-500">⭐</span>
                <p className="text-sm text-gray-700 dark:text-gray-300">
                  <strong>Score:</strong> {selectedAnime.score} ({selectedAnime.scored_by?.toLocaleString()} users)
                </p>
              </div>
            )}

            {selectedAnime.rank && (
              <p className="mb-2 text-sm text-gray-700 dark:text-gray-300">
                <strong>Rank:</strong> #{selectedAnime.rank}
              </p>
            )}

            {selectedAnime.popularity && (
              <p className="mb-2 text-sm text-gray-700 dark:text-gray-300">
                <strong>Popularity:</strong> #{selectedAnime.popularity}
              </p>
            )}

            {selectedAnime.members && (
              <p className="mb-2 text-sm text-gray-700 dark:text-gray-300">
                <strong>Members:</strong> {selectedAnime.members.toLocaleString()}
              </p>
            )}
          </div>
        </div>

        {/* Details Section */}
        <div className="md:col-span-2">
          <h1 className="mb-2 text-3xl font-bold text-gray-900 dark:text-white md:text-4xl">
            {selectedAnime.title}
          </h1>

          {selectedAnime.title_english && selectedAnime.title_english !== selectedAnime.title && (
            <h2 className="mb-2 text-xl text-gray-600 dark:text-gray-400">
              {selectedAnime.title_english}
            </h2>
          )}

          {selectedAnime.title_japanese && (
            <p className="mb-4 text-lg text-gray-600 dark:text-gray-400">
              {selectedAnime.title_japanese}
            </p>
          )}

          <div className="my-4 flex flex-wrap gap-2">
            {selectedAnime.type && (
              <span className="inline-flex items-center rounded-md bg-brand-500 px-3 py-1 text-sm font-medium text-white">
                {selectedAnime.type}
              </span>
            )}
            {selectedAnime.status && (
              <span className="inline-flex items-center rounded-md bg-purple-500 px-3 py-1 text-sm font-medium text-white">
                {selectedAnime.status}
              </span>
            )}
            {selectedAnime.rating && (
              <span className="inline-flex items-center rounded-md border border-gray-300 bg-white px-3 py-1 text-sm font-medium text-gray-700 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300">
                {selectedAnime.rating}
              </span>
            )}
          </div>

          <div className="mb-4 rounded-lg border border-gray-200 bg-gray-50 p-4 dark:border-gray-800 dark:bg-gray-900">
            <div className="grid gap-3 sm:grid-cols-2">
              {selectedAnime.episodes && (
                <div className="flex items-center gap-2">
                  <svg className="h-5 w-5 text-gray-600 dark:text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" />
                  </svg>
                  <p className="text-sm text-gray-700 dark:text-gray-300">
                    <strong>Episodes:</strong> {selectedAnime.episodes}
                  </p>
                </div>
              )}

              {selectedAnime.aired?.string && (
                <div className="flex items-center gap-2">
                  <svg className="h-5 w-5 text-gray-600 dark:text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <p className="text-sm text-gray-700 dark:text-gray-300">
                    <strong>Aired:</strong> {selectedAnime.aired.string}
                  </p>
                </div>
              )}

              {selectedAnime.duration && (
                <div>
                  <p className="text-sm text-gray-700 dark:text-gray-300">
                    <strong>Duration:</strong> {selectedAnime.duration}
                  </p>
                </div>
              )}

              {selectedAnime.source && (
                <div>
                  <p className="text-sm text-gray-700 dark:text-gray-300">
                    <strong>Source:</strong> {selectedAnime.source}
                  </p>
                </div>
              )}
            </div>
          </div>

          {selectedAnime.synopsis && (
            <div className="mb-4 rounded-lg border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
              <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-white">
                Synopsis
              </h2>
              <p className="text-gray-700 dark:text-gray-300">
                {selectedAnime.synopsis}
              </p>
            </div>
          )}

          {selectedAnime.background && (
            <div className="mb-4 rounded-lg border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
              <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-white">
                Background
              </h2>
              <p className="text-gray-700 dark:text-gray-300">
                {selectedAnime.background}
              </p>
            </div>
          )}

          {selectedAnime.genres && selectedAnime.genres.length > 0 && (
            <div className="mb-4">
              <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-white">
                Genres
              </h2>
              <div className="flex flex-wrap gap-2">
                {selectedAnime.genres.map((genre) => (
                  <span
                    key={genre.mal_id}
                    className="inline-flex items-center rounded-md border border-brand-200 bg-brand-50 px-3 py-1 text-sm font-medium text-brand-700 dark:border-brand-800 dark:bg-brand-500/10 dark:text-brand-400"
                  >
                    {genre.name}
                  </span>
                ))}
              </div>
            </div>
          )}

          {selectedAnime.themes && selectedAnime.themes.length > 0 && (
            <div className="mb-4">
              <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-white">
                Themes
              </h2>
              <div className="flex flex-wrap gap-2">
                {selectedAnime.themes.map((theme) => (
                  <span
                    key={theme.mal_id}
                    className="inline-flex items-center rounded-md border border-purple-200 bg-purple-50 px-3 py-1 text-sm font-medium text-purple-700 dark:border-purple-800 dark:bg-purple-500/10 dark:text-purple-400"
                  >
                    {theme.name}
                  </span>
                ))}
              </div>
            </div>
          )}

          {selectedAnime.studios && selectedAnime.studios.length > 0 && (
            <div className="mb-4">
              <h2 className="mb-3 text-xl font-semibold text-gray-900 dark:text-white">
                Studios
              </h2>
              <div className="flex flex-wrap gap-2">
                {selectedAnime.studios.map((studio) => (
                  <span
                    key={studio.mal_id}
                    className="inline-flex items-center rounded-md bg-gray-200 px-3 py-1 text-sm font-medium text-gray-800 dark:bg-gray-700 dark:text-gray-200"
                  >
                    {studio.name}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DetailPage;
