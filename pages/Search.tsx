import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import AnimeCard from '../components/AnimeCard';
import { searchAnimeByQuery } from '../services/geminiService';
import { Anime } from '../types';

const Search: React.FC = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [results, setResults] = useState<Anime[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!query) return;
    const doSearch = async () => {
      setLoading(true);
      const data = await searchAnimeByQuery(query);
      setResults(data);
      setLoading(false);
    };
    doSearch();
  }, [query]);

  return (
    <div className="min-h-screen pt-24 pb-20 container mx-auto px-4">
      <h1 className="text-3xl font-bold text-white mb-8">
        Resultados para: <span className="text-brand-primary">"{query}"</span>
      </h1>

      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
           {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="aspect-[2/3] bg-brand-card animate-pulse rounded-xl" />
            ))}
        </div>
      ) : results.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {results.map(anime => (
            <AnimeCard key={anime.id} anime={anime} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
            <p className="text-gray-500 text-lg">Nenhum anime encontrado.</p>
        </div>
      )}
    </div>
  );
};

export default Search;