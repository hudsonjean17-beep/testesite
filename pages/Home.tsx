import React, { useEffect, useState } from 'react';
import Hero from '../components/Hero';
import AnimeCard from '../components/AnimeCard';
import { fetchFeaturedAnime, fetchAnimeByCategory } from '../services/geminiService';
import { Anime } from '../types';

const Home: React.FC = () => {
  const [featured, setFeatured] = useState<Anime[]>([]);
  const [popular, setPopular] = useState<Anime[]>([]);
  const [newEpisodes, setNewEpisodes] = useState<Anime[]>([]);
  const [shonen, setShonen] = useState<Anime[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      const [feat, pop, ep, sho] = await Promise.all([
        fetchFeaturedAnime(),
        fetchAnimeByCategory('Popular'),
        fetchAnimeByCategory('Latest'),
        fetchAnimeByCategory('Shonen')
      ]);
      setFeatured(feat);
      setPopular(pop);
      setNewEpisodes(ep);
      setShonen(sho);
      setLoading(false);
    };
    loadData();
  }, []);

  const renderSection = (title: string, animes: Anime[]) => (
    <section className="mb-10 animate-fade-in">
        <div className="container mx-auto px-4 mb-4 flex items-end justify-between">
            <h2 className="text-xl md:text-2xl font-medium text-white">
                {title}
            </h2>
            <button className="text-xs font-bold text-gray-400 hover:text-white uppercase tracking-wider mb-1">
                Ver Tudo
            </button>
        </div>
        
        {/* Horizontal Slider */}
        <div className="container mx-auto pl-4 overflow-x-auto scrollbar-hide pb-4 snap-x snap-mandatory">
            <div className="flex gap-4 w-max pr-8">
                {loading ? 
                    Array.from({ length: 6 }).map((_, i) => (
                        <div key={i} className="w-36 md:w-48 aspect-[2/3] bg-brand-card animate-pulse" />
                    )) 
                    : animes.map(anime => (
                        <div key={anime.id} className="w-36 md:w-48 snap-start">
                            <AnimeCard anime={anime} />
                        </div>
                    ))
                }
            </div>
        </div>
    </section>
  );

  return (
    <div className="min-h-screen bg-brand-dark pb-20">
      <Hero featured={featured[0] || null} />

      <div className="mt-8 space-y-2">
        {renderSection("Principais Escolhas para Você", featured)}
        {renderSection("Novos Episódios", newEpisodes)}
        {renderSection("Mais Populares", popular)}
        {renderSection("Séries Shonen", shonen)}
      </div>
    </div>
  );
};

export default Home;