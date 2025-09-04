import React from 'react';
import { ArrowLeft, Mail, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import MenuBar from '../components/MenuBar';
import CookieBanner from '../components/CookieBanner';

const WebsitePremium: React.FC = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <>
      <MenuBar />
      <div 
        ref={ref}
        className="min-h-screen px-8 py-16 pt-24 relative"
        style={{ backgroundColor: 'black' }}
      >
        <div className={`max-w-4xl mx-auto transition-all duration-1000 ease-out text-white ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
        } relative z-10`}>
          {/* Back Button */}
          <div className="mb-8 text-center">
            <Link 
              to="/arak" 
              className="inline-flex items-center gap-3 px-4 py-2 bg-white/5 border border-white/20 rounded-full text-white hover:bg-purple-500/20 hover:border-purple-400/50 hover:text-purple-200 transition-all duration-300 backdrop-blur-sm group text-sm"
            >
              <ArrowLeft size={16} className="group-hover:text-purple-200" />
              <span style={{ fontWeight: '500' }}>Vissza a csomagokhoz</span>
            </Link>
          </div>

          {/* Header & Pricing in one row */}
          <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-8 gap-6">
            <div className="text-center md:text-left">
              <div className="inline-flex items-center gap-1 bg-purple-500/20 text-purple-200 px-3 py-1 rounded-full text-xs font-medium mb-2">
                <Star size={12} />
                Premium
              </div>
              <h1 className="text-3xl md:text-4xl font-bold mb-2 text-white" style={{ 
                fontFamily: "'Orbitron', monospace",
                letterSpacing: '0.05em'
              }}>
                Premium Weboldal
              </h1>
              <p className="text-base text-white/70" style={{ 
                fontFamily: "'Orbitron', monospace",
                fontWeight: '300'
              }}>
                Nagyobb vállalkozásoknak, prémium márkáknak
              </p>
            </div>
            
            <div className="bg-white/5 rounded-xl p-4 border border-white/20 text-center">
              <div className="flex items-center gap-2 justify-center mb-1">
                <span className="text-base line-through text-white/50">160.000 Ft</span>
                <span className="text-2xl font-bold text-white">110.000 Ft</span>
              </div>
              <div className="text-xs text-green-400 font-medium mb-2">megtakarítás: 50.000 Ft</div>
              <div className="flex items-center gap-1 justify-center">
                <span className="text-xs line-through text-white/50">35.000 Ft/hó</span>
                <span className="text-lg font-semibold px-2 py-1 bg-purple-600/20 border border-purple-400/50 rounded text-purple-200">25.000 Ft/hó</span>
              </div>
              <div className="text-xs text-green-400 font-medium mt-1">megtakarítás: 10.000 Ft havonta</div>
            </div>
          </div>

          {/* Compact Features & Extras Layout */}
          {/* Features Section */}
          <div className="mb-8">
            <h3 className="text-2xl font-bold mb-6 text-white text-center" style={{ 
              fontFamily: "'Orbitron', monospace"
            }}>
              Mit tartalmaz a Premium csomag?
            </h3>
            
            {/* Pro features included */}
            <div className="bg-white/5 border border-white/20 rounded-xl p-4 mb-6 text-center">
              <div className="flex items-center justify-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                <h4 className="text-white font-medium text-sm">Pro csomag összes funkciója</h4>
              </div>
            </div>
            
            {/* Premium additional features */}
            <div className="bg-white/5 border border-white/20 rounded-xl p-6 mb-6">
              <h4 className="text-lg font-bold mb-4 text-white text-center flex items-center justify-center gap-2">
                <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                Premium funkciók
              </h4>
              {/* First row - 3 items */}
              <div className="grid md:grid-cols-3 gap-4 mb-4">
                <div className="flex items-start gap-3 p-4 bg-white/5 border border-white/10 rounded-lg hover:bg-purple-500/10 hover:border-purple-400/30 transition-all duration-300">
                  <div className="w-2 h-2 bg-purple-400 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h5 className="text-white font-medium mb-1 text-sm">Többnyelvű weboldal</h5>
                    <p className="text-white/70 text-xs leading-relaxed">pl. magyar–angol nyelvváltóval, több piac kiszolgálására</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-4 bg-white/5 border border-white/10 rounded-lg hover:bg-purple-500/10 hover:border-purple-400/30 transition-all duration-300">
                  <div className="w-2 h-2 bg-purple-400 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h5 className="text-white font-medium mb-1 text-sm">Időpontfoglalási rendszer</h5>
                    <p className="text-white/70 text-xs leading-relaxed">ügyfelek online tudnak időpontot foglalni szolgáltatásaidra</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-4 bg-white/5 border border-white/10 rounded-lg hover:bg-purple-500/10 hover:border-purple-400/30 transition-all duration-300">
                  <div className="w-2 h-2 bg-purple-400 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h5 className="text-white font-medium mb-1 text-sm">Automatikus visszaigazolás az űrlaphoz</h5>
                    <p className="text-white/70 text-xs leading-relaxed">az érdeklődő automatikus emailt kap a beküldés után</p>
                  </div>
                </div>
              </div>
              
              {/* Second row - 2 items centered */}
              <div className="flex justify-center">
                <div className="grid md:grid-cols-2 gap-4 max-w-2xl">
                  <div className="flex items-start gap-3 p-4 bg-white/5 border border-white/10 rounded-lg hover:bg-purple-500/10 hover:border-purple-400/30 transition-all duration-300">
                    <div className="w-2 h-2 bg-purple-400 rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <h5 className="text-white font-medium mb-1 text-sm">Prioritásos támogatás</h5>
                      <p className="text-white/70 text-xs leading-relaxed">elsőbbségi ügyfélszolgálat, gyors reagálási idő</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-4 bg-white/5 border border-white/10 rounded-lg hover:bg-purple-500/10 hover:border-purple-400/30 transition-all duration-300">
                    <div className="w-2 h-2 bg-purple-400 rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <h5 className="text-white font-medium mb-1 text-sm">Karbantartás & frissítések</h5>
                      <p className="text-white/70 text-xs leading-relaxed">minden frissítés és biztonsági stabilitás biztosítása</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Upgrade info */}
            <div className="bg-purple-500/10 border border-purple-400/30 rounded-xl p-4 mb-6">
              <div className="flex items-start justify-center gap-3">
                <div className="w-4 h-4 bg-purple-400 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-white text-xs font-bold">↑</span>
                </div>
                <div className="text-center">
                  <h5 className="text-white font-medium mb-1 text-sm">Váltási lehetőség</h5>
                  <p className="text-purple-200 text-xs">Pro → Premium: egyszeri 40.000 Ft, utána a Premium havidíja (25.000 Ft).</p>
                </div>
              </div>
            </div>
            
            {/* Extras */}
            <div className="bg-white/5 border border-white/20 rounded-xl p-6">
              <h4 className="text-lg font-bold mb-4 text-white text-center" style={{ 
                fontFamily: "'Orbitron', monospace"
              }}>
                Extrák (egyszeri díj)
              </h4>
              <div className="grid md:grid-cols-3 gap-4">
                {[
                  { title: 'Blog / hírek modul', price: '+15.000 Ft' },
                  { title: 'Google értékelések integráció', price: '+10.000 Ft' },
                  { title: 'Google Analytics bekötés', price: '+8.000 Ft' }
                ].map((extra, index) => (
                  <div key={index} className="p-4 bg-white/5 border border-white/10 rounded-lg hover:bg-purple-500/10 hover:border-purple-400/30 transition-all duration-300 text-center">
                    <div className="text-white font-medium text-sm mb-2">{extra.title}</div>
                    <div className="text-white font-bold text-sm">{extra.price}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          {/* Contact Button */}
          <div className="text-center">
            <Link
              to="/kapcsolat"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-purple-600/20 border border-purple-400/50 rounded-lg text-purple-200 hover:bg-purple-500/30 hover:border-purple-300/70 hover:text-white transition-all duration-300 font-medium text-sm"
              style={{ 
                fontFamily: "'Orbitron', monospace",
                letterSpacing: '0.05em'
              }}
            >
              <Mail size={16} />
              Kapcsolatfelvétel
            </Link>
          </div>
        </div>
      </div>
      <CookieBanner />
    </>
  );
};

export default WebsitePremium;