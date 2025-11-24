import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Search from './pages/Search';
import Watch from './pages/Watch';
import AnimeDetails from './pages/AnimeDetails';

const App: React.FC = () => {
  return (
    <HashRouter>
      <div className="flex flex-col min-h-screen bg-brand-dark text-white font-sans selection:bg-brand-primary selection:text-white">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/search" element={<Search />} />
            <Route path="/anime/:id" element={<AnimeDetails />} />
            <Route path="/watch/:id/:episode" element={<Watch />} />
            {/* Additional routes like /premium, /calendario would go here */}
          </Routes>
        </main>
        
        <footer className="bg-black py-10 border-t border-white/10 mt-auto">
          <div className="container mx-auto px-4 text-center">
             <div className="flex items-center justify-center gap-2 mb-4 opacity-80 hover:opacity-100 transition-opacity">
                 <div className="relative flex items-center justify-center w-8 h-8">
                     <div className="absolute inset-0 bg-brand-primary blur-md opacity-40 rounded-full"></div>
                     <svg className="w-6 h-6 text-white relative z-10" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M5.566 4.657A4.505 4.505 0 016.75 4.5h10.5c.41 0 .75.34.75.75V21l-6-4.5-6 4.5V5.25a.75.75 0 01.066-.312z" />
                    </svg>
                 </div>
                 <span className="font-bold text-lg tracking-tight text-white">
                    LEVE<span className="text-brand-primary">1</span> Animes
                 </span>
             </div>
             <p className="text-gray-600 text-xs max-w-lg mx-auto mb-6 leading-relaxed">
                 Este site é uma demonstração técnica de frontend. Nenhum arquivo de vídeo é hospedado em nossos servidores. 
                 Todo o conteúdo é fornecido por terceiros não afiliados. A marca "Leve1Animes" é fictícia.
             </p>
             <div className="flex justify-center gap-6 text-gray-500 text-xs font-bold uppercase tracking-widest">
                 <a href="#" className="hover:text-brand-primary transition-colors">DMCA</a>
                 <a href="#" className="hover:text-brand-primary transition-colors">Termos</a>
                 <a href="#" className="hover:text-brand-primary transition-colors">Privacidade</a>
                 <a href="#" className="hover:text-brand-primary transition-colors">Contato</a>
             </div>
             <p className="text-gray-800 text-[10px] mt-8 uppercase tracking-widest">&copy; 2024 Leve1Animes. Todos os direitos reservados.</p>
          </div>
        </footer>
      </div>
    </HashRouter>
  );
};

export default App;