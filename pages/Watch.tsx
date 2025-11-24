import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { StreamServer, AnimeDetails } from '../types';
import { fetchAnimeDetails, getStreamUrl } from '../services/geminiService';
import { PlayIcon, InfoIcon } from '../components/Icons';

const Watch: React.FC = () => {
  const { id, episode } = useParams<{ id: string; episode: string }>();
  const [currentServer, setCurrentServer] = useState<StreamServer>(StreamServer.LEVE1_VIP);
  const [animeData, setAnimeData] = useState<AnimeDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [embedUrl, setEmbedUrl] = useState("");
  const [isExpanded, setIsExpanded] = useState(false);
  const [loadingVideo, setLoadingVideo] = useState(false);

  const currentEpNum = parseInt(episode || "1");

  // 1. Fetch Anime Details first
  useEffect(() => {
    if (!id) return;
    const load = async () => {
      setLoading(true);
      const data = await fetchAnimeDetails(id);
      setAnimeData(data);
      setLoading(false);
    };
    load();
  }, [id]);

  // 2. Fetch Stream URL when Anime Data, Episode, or Server changes
  useEffect(() => {
    if (animeData && id && episode) {
        const loadStream = async () => {
            setLoadingVideo(true);
            // Use the anime title for the scraper
            const url = await getStreamUrl(animeData.title, currentEpNum, currentServer);
            setEmbedUrl(url);
            setLoadingVideo(false);
        };
        loadStream();
    }
  }, [animeData, id, episode, currentServer]);

  const servers = [
    { id: StreamServer.LEVE1_VIP, label: "Leve1 Cloud (HD)" },
    { id: StreamServer.ANIMES_ONLINE, label: "AnimesOnlineCC" },
    { id: StreamServer.ANIMES_ROLL, label: "AnimesRoll" },
    { id: StreamServer.ANIMES_DIGITAL, label: "AnimesDigital" },
    { id: StreamServer.BACKUP_PLAYER, label: "Player Backup" },
  ];

  const handleReload = async () => {
      if(animeData) {
        setLoadingVideo(true);
        const url = await getStreamUrl(animeData.title, currentEpNum, currentServer);
        setEmbedUrl(url);
        setLoadingVideo(false);
      }
  }

  return (
    <div className="min-h-screen pt-16 bg-black pb-10">
      
      {/* Player Container */}
      <div className={`w-full transition-all duration-500 ease-in-out bg-black relative ${isExpanded ? 'h-[90vh]' : ''}`}>
          <div className={`container mx-auto ${isExpanded ? 'max-w-full px-0' : 'max-w-6xl px-4'}`}>
            
            {/* Video Area */}
            <div className={`relative w-full bg-black border-x border-white/5 shadow-[0_0_30px_rgba(176,38,255,0.1)] ${isExpanded ? 'h-full' : 'aspect-video'}`}>
                 {(loading || loadingVideo) ? (
                    <div className="absolute inset-0 flex items-center justify-center bg-[#0a0a0a] z-10">
                        <div className="flex flex-col items-center gap-4">
                            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-brand-primary shadow-[0_0_15px_#b026ff]"></div>
                            <span className="text-brand-primary font-bold animate-pulse tracking-widest text-xs">BUSCANDO SERVIDOR...</span>
                        </div>
                    </div>
                ) : (
                    <iframe 
                        src={embedUrl}
                        title="Video Player"
                        className="w-full h-full"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                    ></iframe>
                )}
            </div>

            {/* Player Controls / Tools Bar (Below Video) */}
            <div className="bg-[#101010] border-b border-brand-primary/20 p-2 flex items-center justify-between text-xs md:text-sm text-gray-400">
                <div className="flex items-center gap-4">
                     <button onClick={handleReload} className="hover:text-brand-primary flex items-center gap-1 transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg>
                        Recarregar
                     </button>
                     <button className="hover:text-white flex items-center gap-1">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
                        Reportar
                     </button>
                </div>
                <div className="flex items-center gap-4">
                    <button 
                        onClick={() => setIsExpanded(!isExpanded)}
                        className="hover:text-brand-primary flex items-center gap-1 font-bold transition-colors"
                    >
                        {isExpanded ? 'Reduzir Tela' : 'Modo Teatro'}
                    </button>
                    {animeData && currentEpNum < animeData.episodes && (
                         <Link to={`/watch/${id}/${currentEpNum + 1}`} className="text-brand-primary hover:text-white font-bold flex items-center gap-1 transition-colors drop-shadow-[0_0_5px_rgba(176,38,255,0.5)]">
                            Próximo Ep <span className="text-lg">›</span>
                         </Link>
                    )}
                </div>
            </div>
          </div>
      </div>

      <div className="container mx-auto max-w-6xl px-4 mt-8">
        <div className="flex flex-col lg:flex-row gap-8">
            
            {/* Main Info */}
            <div className="flex-grow">
                {/* Server Selector Tabs */}
                <div className="mb-6">
                    <h3 className="text-brand-primary/80 text-xs font-bold uppercase mb-3 tracking-widest">Selecione a Fonte:</h3>
                    <div className="flex flex-wrap gap-2">
                         {servers.map(server => (
                            <button
                                key={server.id}
                                onClick={() => setCurrentServer(server.id)}
                                className={`px-4 py-2 text-sm font-bold rounded border transition-all flex items-center gap-2 ${
                                    currentServer === server.id
                                    ? 'bg-brand-primary border-brand-primary text-white shadow-[0_0_15px_rgba(176,38,255,0.5)]' 
                                    : 'bg-transparent border-white/10 text-gray-400 hover:border-brand-primary/50 hover:text-white'
                                }`}
                            >
                                {currentServer === server.id && (
                                    <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse shadow-[0_0_5px_white]"></div>
                                )}
                                {server.label}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="border-b border-white/10 pb-6 mb-6">
                    <h1 className="text-2xl md:text-3xl text-white font-bold mb-1 drop-shadow-md">
                        {animeData?.title}
                    </h1>
                    <h2 className="text-lg text-brand-primary font-bold mb-4 flex items-center gap-2">
                        <span className="bg-brand-primary/20 px-2 py-0.5 rounded text-sm">EP {episode}</span>
                        <span className="text-gray-400 text-sm font-normal">HD 1080p</span>
                    </h2>
                    
                    <p className="text-gray-300 leading-relaxed text-sm md:text-base">
                        {animeData?.synopsis}
                    </p>
                </div>
                
                {/* Disqus / Comments Section Placeholder */}
                <div className="bg-[#111] p-8 rounded-lg text-center border border-white/5 shadow-inner">
                    <p className="text-gray-500 text-sm">Área de comentários (Disqus/Facebook) seria carregada aqui.</p>
                </div>
            </div>

            {/* Sidebar: Episode Playlist */}
            <div className="w-full lg:w-96 flex-shrink-0">
                <div className="bg-[#111] rounded-xl overflow-hidden border border-brand-primary/20 shadow-lg shadow-brand-primary/5">
                    <div className="p-4 bg-gradient-to-r from-brand-primary/20 to-transparent border-b border-brand-primary/20 flex items-center justify-between">
                        <span className="font-bold text-white tracking-wide">Lista de Episódios</span>
                        <span className="text-[10px] text-black font-black bg-brand-primary px-2 py-0.5 rounded shadow-[0_0_10px_rgba(176,38,255,0.6)]">
                            {animeData?.episodes} EPS
                        </span>
                    </div>
                    <div className="max-h-[600px] overflow-y-auto custom-scrollbar p-2 space-y-2 bg-[#050505]">
                        {animeData?.episodeList.map((ep) => (
                             <Link 
                                key={ep.id} 
                                to={`/watch/${id}/${ep.number}`}
                                className={`flex gap-3 p-2 rounded-lg transition-all group border ${
                                    ep.number === currentEpNum 
                                    ? 'bg-brand-primary/10 border-brand-primary/50 shadow-[inset_0_0_10px_rgba(176,38,255,0.1)]' 
                                    : 'bg-[#151515] border-transparent hover:border-white/20 hover:bg-[#202020]'
                                }`}
                            >
                                <div className="w-32 h-20 bg-black flex-shrink-0 relative rounded-md overflow-hidden border border-white/5">
                                    <img src={ep.thumbnailUrl} className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity" alt=""/>
                                    {ep.number === currentEpNum ? (
                                        <div className="absolute inset-0 flex items-center justify-center bg-black/60">
                                            <div className="flex gap-1">
                                                <div className="w-1 h-3 bg-brand-primary animate-[bounce_1s_infinite]"></div>
                                                <div className="w-1 h-5 bg-brand-primary animate-[bounce_1s_infinite_0.1s]"></div>
                                                <div className="w-1 h-3 bg-brand-primary animate-[bounce_1s_infinite_0.2s]"></div>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 bg-black/40 transition-all">
                                             <PlayIcon className="w-6 h-6 text-white drop-shadow-[0_0_5px_rgba(0,0,0,0.8)]" />
                                        </div>
                                    )}
                                </div>
                                <div className="flex flex-col justify-center min-w-0">
                                    <div className={`text-[10px] font-black uppercase tracking-wider mb-1 ${ep.number === currentEpNum ? 'text-brand-primary' : 'text-gray-500 group-hover:text-brand-primary/70'}`}>
                                        Episódio {ep.number}
                                    </div>
                                    <div className={`text-xs font-bold leading-tight line-clamp-2 ${ep.number === currentEpNum ? 'text-white' : 'text-gray-400 group-hover:text-gray-200'}`}>
                                        {ep.title}
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>

        </div>
      </div>
    </div>
  );
};

export default Watch;