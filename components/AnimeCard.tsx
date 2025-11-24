import React from 'react';
import { Link } from 'react-router-dom';
import { Anime } from '../types';

interface AnimeCardProps {
  anime: Anime;
  showSubtitle?: boolean;
}

const AnimeCard: React.FC<AnimeCardProps> = ({ anime, showSubtitle = true }) => {
  return (
    <Link to={`/anime/${anime.id}`} className="group relative block w-full">
      <div className="relative aspect-[2/3] overflow-hidden bg-brand-card">
        <img
          src={anime.thumbnailUrl}
          alt={anime.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {/* Bottom Shadow Gradient */}
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>

      <div className="mt-2 px-1">
        <h3 className="text-white text-[15px] font-medium leading-tight line-clamp-2 group-hover:text-brand-primary transition-colors">
          {anime.title}
        </h3>
        {showSubtitle && (
          <p className="text-gray-400 text-xs mt-1">
            {anime.genres[0] ? (anime.genres[0] === 'Action' ? 'Legendado' : 'Leg | Dub') : 'Legendado'}
          </p>
        )}
      </div>
    </Link>
  );
};

export default AnimeCard;