import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchAnimeDetails } from '../services/geminiService';
import { AnimeDetails as AnimeDetailsType } from '../types';
import { PlayIcon, StarIcon } from '../components/Icons';

const AnimeDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [anime, setAnime] = useState<AnimeDetailsType | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    const load = async () => {
      setLoading(true);
      const data = await fetchAnimeDetails(id);
      setAnime(data);
      setLoading(false);
    };
    load();
  }, [id]);

  if (loading) {
    return (
        <div className="min-h-screen bg-brand-dark pt-20 flex justify-center items-center">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-brand-primary"></div>
        </div>
    );
  }

  if (!anime) return <div className="min-h-screen bg-brand-dark pt-24 text-center">Anime não encontrado.</div>;

  return (
    <div className="min-h-screen bg-brand-dark pb-20">
      {/* Background Banner with Blur */}
      <div className="relative h-[400px] md:h-[500px] w-full overflow-hidden">
        <div className="absolute inset-0">
            <img src={anime.coverUrl} alt="Cover" className="w-full h-full object-cover blur-sm scale-110 opacity-60" />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/40 to-brand-dark/60" />
        </div>
        
        {/* Content Overlay */}
        <div className="absolute inset-0 flex items-center">
            <div className="container mx-auto px-4 flex flex-col md:flex-row items-center md:items-end gap-8 pb-10">
                {/* Poster */}
                <div className="hidden md:block w-48 shadow-2xl flex-shrink-0">
                    <img src={anime.thumbnailUrl} alt={anime.title} className="w-full border border-white/20" />
                </div>

                {/* Text Info */}
                <div className="flex-grow text-center md:text-left max-w-4xl">
                    <h1 className="text-3xl md:text-5xl font-medium text-white mb-4">{anime.title}</h1>
                    
                    <div className="flex flex-wrap justify-center md:justify-start items-center gap-4 text-sm text-gray-300 mb-6">
                        <div className="flex items-center gap-1 text-brand-primary">
                             <StarIcon className="w-4 h-4" /> 
                             <span className="font-bold">{anime.rating} (12.5k)</span>
                        </div>
                        <span>|</span>
                        <span>{anime.year}</span>
                        <span>|</span>
                        <span className="uppercase">{anime.status === 'Airing' ? 'Simulcast' : 'Completo'}</span>
                        <span>|</span>
                        <div className="flex gap-2">
                             {anime.genres.map(g => (
                                <span key={g} className="hover:text-brand-primary cursor-pointer">{g}</span>
                             ))}
                        </div>
                    </div>

                    <p className="text-gray-200 text-base md:text-lg leading-relaxed line-clamp-3 md:line-clamp-none mb-6">
                        {anime.synopsis}
                    </p>

                    <div className="flex flex-col md:flex-row gap-4 justify-center md:justify-start">
                        <Link 
                            to={`/watch/${anime.id}/1`}
                            className="bg-brand-primary hover:bg-orange-600 text-black font-bold uppercase tracking-widest py-3 px-10 flex items-center gap-2 transition-colors"
                        >
                            <PlayIcon className="w-5 h-5" />
                            Assistir E1
                        </Link>
                         <button className="border border-brand-primary text-brand-primary hover:bg-brand-primary/10 font-bold uppercase tracking-widest py-3 px-6 transition-colors">
                            + Minha Lista
                        </button>
                    </div>
                </div>
            </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-12">
            
            {/* Left Column: Episodes */}
            <div className="flex-grow">
                <div className="flex items-center justify-between mb-6 bg-brand-card p-4 border-l-4 border-brand-primary">
                    <h2 className="text-xl font-medium text-white">Episódios</h2>
                    <span className="text-gray-400 text-sm">Ordenar por: <span className="text-white font-bold cursor-pointer">Antigos</span></span>
                </div>

                <div className="bg-brand-card border border-white/5">
                    {anime.episodeList.map(ep => (
                        <Link 
                            key={ep.id} 
                            to={`/watch/${anime.id}/${ep.number}`}
                            className="flex flex-col sm:flex-row gap-4 p-4 border-b border-white/5 hover:bg-[#2a2c33] transition-colors group"
                        >
                            <div className="relative w-full sm:w-40 aspect-video flex-shrink-0 bg-black">
                                <img src={ep.thumbnailUrl} alt="" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                                <div className="absolute bottom-1 right-1 bg-black/80 text-white text-xs px-1 font-bold">24:00</div>
                                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                    <PlayIcon className="w-8 h-8 text-white drop-shadow-lg" />
                                </div>
                            </div>
                            <div className="flex flex-col justify-center">
                                <h4 className="text-white font-medium group-hover:text-brand-primary transition-colors">
                                    E{ep.number} - {ep.title}
                                </h4>
                                <p className="text-gray-400 text-sm mt-1 line-clamp-2">
                                    Acompanhe a continuação da jornada neste episódio emocionante onde segredos são revelados.
                                </p>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>

            {/* Right Column: Details/Ads */}
            <div className="w-full lg:w-80 space-y-6">
                 <div className="bg-brand-card p-6">
                    <h3 className="text-white font-bold mb-4 border-b border-white/10 pb-2">Detalhes</h3>
                    <ul className="space-y-4 text-sm">
                        <li>
                            <span className="block text-gray-500">Editora</span>
                            <span className="text-brand-text">{anime.studio}</span>
                        </li>
                        <li>
                            <span className="block text-gray-500">Áudio</span>
                            <span className="text-brand-text">Japonês, Português (Brasil)</span>
                        </li>
                        <li>
                            <span className="block text-gray-500">Legendas</span>
                            <span className="text-brand-text">Português (Brasil), Inglês, Espanhol</span>
                        </li>
                    </ul>
                 </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default AnimeDetails;