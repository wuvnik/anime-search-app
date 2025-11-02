import type { Anime } from '../types/anime';
import { useNavigate } from 'react-router-dom';

interface AnimeCardProps {
  anime: Anime;
}

export const AnimeCard = ({ anime }: AnimeCardProps) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/anime/${anime.mal_id}`);
  };

  return (
    <div
      onClick={handleClick}
      className="group h-full cursor-pointer overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-brand-400 hover:bg-gray-50 hover:shadow-xl hover:ring-2 hover:ring-brand-400/20 dark:border-gray-800 dark:bg-white/[0.03] dark:hover:border-brand-500 dark:hover:bg-white/[0.06] dark:hover:ring-brand-500/20"
    >
      <div className="aspect-[3/4] overflow-hidden bg-gray-100 dark:bg-gray-800">
        <img
          src={anime.images.jpg.large_image_url || anime.images.jpg.image_url}
          alt={anime.title}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-col gap-3 p-4">
        <h3 className="line-clamp-2 min-h-[3rem] text-base font-semibold text-gray-900 transition-colors group-hover:text-brand-600 dark:text-white dark:group-hover:text-brand-400">
          {anime.title}
        </h3>

        <div className="flex flex-wrap gap-2">
          {anime.type && (
            <span className="inline-flex items-center rounded-md bg-brand-50 px-2 py-1 text-xs font-medium text-brand-700 transition-all group-hover:bg-brand-100 dark:bg-brand-500/10 dark:text-brand-400 dark:group-hover:bg-brand-500/20">
              {anime.type}
            </span>
          )}
          {anime.score && (
            <span className="inline-flex items-center gap-1 rounded-md bg-amber-50 px-2 py-1 text-xs font-medium text-amber-700 transition-all group-hover:bg-amber-100 dark:bg-amber-500/10 dark:text-amber-400 dark:group-hover:bg-amber-500/20">
              ⭐ {anime.score.toFixed(1)}
            </span>
          )}
        </div>

        {anime.synopsis && (
          <p className="line-clamp-3 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
            {anime.synopsis}
          </p>
        )}
      </div>
    </div>
  );
};
