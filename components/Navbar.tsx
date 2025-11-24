import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { SearchIcon } from './Icons';

const Navbar: React.FC = () => {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query)}`);
    }
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-brand-dark/95 backdrop-blur-md border-b border-white/10 h-16 flex items-center shadow-lg shadow-brand-primary/5">
      <div className="container mx-auto px-4 flex items-center justify-between h-full">
        
        {/* Left Section: Logo & Links */}
        <div className="flex items-center gap-8 h-full">
            {/* Logo Neon */}
            <Link to="/" className="flex items-center gap-2 group">
                <div className="relative flex items-center justify-center w-8 h-8">
                    <div className="absolute inset-0 bg-brand-primary blur-md opacity-50 group-hover:opacity-100 transition-opacity rounded-full"></div>
                    <svg className="w-8 h-8 text-white relative z-10 drop-shadow-[0_0_5px_rgba(255,255,255,0.8)]" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M5.566 4.657A4.505 4.505 0 016.75 4.5h10.5c.41 0 .75.34.75.75V21l-6-4.5-6 4.5V5.25a.75.75 0 01.066-.312z" />
                    </svg>
                </div>
                <div className="flex flex-col leading-none">
                    <span className="text-xl font-black tracking-tighter text-white drop-shadow-[0_0_8px_rgba(176,38,255,0.6)]">
                        LEVE<span className="text-brand-primary">1</span>
                    </span>
                    <span className="text-[10px] font-bold tracking-[0.2em] text-brand-primary uppercase">
                        Animes
                    </span>
                </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center h-full ml-4">
                <Link to="/" className="h-full flex items-center px-4 text-gray-300 hover:text-brand-primary hover:bg-white/5 transition-all text-sm font-bold uppercase tracking-wide">
                    Início
                </Link>
                <Link to="/simulcasts" className="h-full flex items-center px-4 text-gray-300 hover:text-brand-primary hover:bg-white/5 transition-all text-sm font-bold uppercase tracking-wide">
                    Simulcasts
                </Link>
                <Link to="/catalogo" className="h-full flex items-center px-4 text-gray-300 hover:text-brand-primary hover:bg-white/5 transition-all text-sm font-bold uppercase tracking-wide">
                    Catálogo
                </Link>
            </div>
        </div>

        {/* Right Section: Search & User */}
        <div className="flex items-center gap-4">
            <form onSubmit={handleSearch} className="relative hidden md:block">
                <input
                    type="text"
                    placeholder="Buscar anime..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="w-56 bg-white/10 text-sm text-white rounded-full py-1.5 pl-4 pr-10 focus:outline-none focus:bg-white/20 focus:ring-1 focus:ring-brand-primary transition-all border border-transparent focus:border-brand-primary/50"
                />
                <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white">
                    <SearchIcon className="w-4 h-4" />
                </button>
            </form>

            <Link to="/premium" className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full border border-brand-primary/50 text-brand-primary hover:bg-brand-primary hover:text-white transition-all text-xs font-bold uppercase tracking-wide shadow-[0_0_10px_rgba(176,38,255,0.2)] hover:shadow-[0_0_15px_rgba(176,38,255,0.6)]">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                VIP
            </Link>
            
            <div className="w-9 h-9 rounded-full p-[2px] bg-gradient-to-tr from-brand-primary to-brand-accent cursor-pointer hover:shadow-neon transition-all">
                 <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User" className="rounded-full bg-black h-full w-full object-cover" />
            </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;