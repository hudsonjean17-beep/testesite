import React from 'react';
import { Link } from 'react-router-dom';
import { Anime } from '../types';
import { PlayIcon, InfoIcon } from './Icons';

interface HeroProps {
  featured: Anime | null;
}

const Hero: React.FC<HeroProps> = ({ featured }) => {
  if (!featured) return <div className="w-full h-[60vh] bg-brand-card animate-pulse" />;

  return (
    <div className="relative w-full h-[60vh] md:h-[70vh] overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={featured.coverUrl}
          alt={featured.title}
          className="w-full h-full object-cover"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-dark via-brand-dark/50 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative container mx-auto px-4 h-full flex flex-col justify-end pb-16 md:justify-center md:pb-0">
        <div className="max-w-2xl space-y-4">
          <span className="inline-block px-3 py-1 bg-brand-primary text-white text-xs font-bold rounded-full uppercase tracking-wider">
            Destaque da Temporada
          </span>
          <h1 className="text-4xl md:text-6xl font-black text-white leading-tight drop-shadow-lg">
            {featured.title}
          </h1>
          <p className="text-gray-300 text-sm md:text-base line-clamp-3 drop-shadow-md max-w-lg">
            {featured.synopsis}
          </p>
          
          <div className="flex items-center gap-4 pt-4">
            <Link 
              to={`/watch/${featured.id}/1`}
              className="flex items-center gap-2 bg-brand-primary hover:bg-brand-primary/80 text-white px-8 py-3 rounded-lg font-bold transition-all transform hover:scale-105"
            >
              <PlayIcon className="w-5 h-5" />
              Assistir Agora
            </Link>
            <Link 
              to={`/anime/${featured.id}`}
              className="flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white px-6 py-3 rounded-lg font-semibold transition-all"
            >
              <InfoIcon className="w-5 h-5" />
              Detalhes
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;