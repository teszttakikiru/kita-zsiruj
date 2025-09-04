import React from 'react';
import { ArrowLeft, Mail, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import MenuBar from '../components/MenuBar';
import CookieBanner from '../components/CookieBanner';

const WebshopPremium: React.FC = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <>
      <MenuBar />
      <div 
        ref={ref}
        className="min-h-screen px-8 py-16 pt-24 relative"
        style={{ backgroundColor: 'black', color: 'white' }}
      >
        <div className={`max-w-4xl mx-auto transition-all duration-1000 ease-out ${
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
                Premium Webshop
              </h1>
              <p className="text-base text-white/80" style={{ 
                fontFamily: "'Orbitron', monospace",
                fontWeight: '300'
              }}>
                Nagyobb webshopoknak, prémium márkáknak
              </p>
            </div>
            
            <div className="bg-white/5 rounded-xl p-4 border border-white/20 text-center">
              <div className="flex items-center gap-2 justify-center mb-1">
                <span className="text-base line-through text-gray-400">280.000 Ft</span>
                <span className="text-2xl font-bold text-white">220.000 Ft</span>
              </div>
              <div className="text-xs text-green-400 font-medium mb-2">megtakarítás: 60.000 Ft</div>
              <div className="text-lg font-semibold px-3 py-1 bg-white/10 rounded text-white">55.000 Ft/hó</div>
            </div>
          </div>

          {/* Features */}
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
                <h4 className="text-white font-medium text-sm">A Pro csomag összes funkciója</h4>
              </div>
            </div>
            
            {/* Premium additional features */}
            <div className="bg-white/5 border border-white/20 rounded-xl p-6 mb-6">
              <h4 className="text-lg font-bold mb-4 text-white text-center flex items-center justify-center gap-2">
                <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                Premium funkciók
              </h4>
              <div className="grid md:grid-cols-2 gap-4">
                {[
                  { title: 'Automatikus időpontfoglalási rendszer', desc: 'online időpontfoglalás szolgáltatásokra' },
                  { title: 'Több fizetési mód integráció', desc: 'PayPal, Apple Pay, Google Pay' },
                  { title: 'Prioritásos támogatás', desc: 'gyorsabb hibajavítás és ügyfélszolgálat' },
                  { title: 'Karbantartás & frissítések', desc: 'minden frissítés és biztonsági stabilitás' }
                ].map((feature, index) => (
                  <div key={index} className="flex items-start gap-3 p-4 bg-white/5 border border-white/10 rounded-lg hover:bg-purple-500/10 hover:border-purple-400/30 transition-all duration-300">
                    <div className="w-2 h-2 bg-purple-400 rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <h5 className="text-white font-medium mb-1 text-sm">{feature.title}</h5>
                      <p className="text-white/70 text-xs leading-relaxed">{feature.desc}</p>
                    </div>
                  </div>
                ))}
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
                  <p className="text-purple-200 text-xs">Pro → Premium: egyszeri 50.000 Ft, utána a Premium havidíja (55.000 Ft). Az első hónapban a havidíj kedvezményesen: 50.000 Ft (megtakarítás: 5.000 Ft).</p>
                </div>
              </div>
            </div>

            {/* Extras */}
            <h4 className="text-lg font-bold mb-4 text-white text-center" style={{ 
              fontFamily: "'Orbitron', monospace"
            }}>
              Extrák (egyszeri díj, bármely csomaghoz)
            </h4>
            <div className="bg-white/5 border border-white/20 rounded-xl p-6">
              <div className="grid md:grid-cols-3 gap-4">
                {[
                  { title: 'Elhagyott kosár értesítés', price: '20.000 Ft', desc: 'email küldése a kosárban hagyott vásárlóknak' },
                  { title: 'Hírlevél integráció', price: '15.000 Ft', desc: 'automata hírlevelek és akciók küldése' },
                  { title: 'Számlázórendszer integráció', price: '15.000 Ft', desc: 'automatikus számlakészítés minden vásárlás után' }
                ].map((extra, index) => (
                  <div key={index} className="p-4 bg-white/5 border border-white/10 rounded-lg hover:bg-purple-500/10 hover:border-purple-400/30 transition-all duration-300 text-center">
                    <div className="text-white font-medium text-sm mb-2">{extra.title}</div>
                    <div className="text-white font-bold text-sm mb-2">{extra.price}</div>
                    <div className="text-white/70 text-xs">{extra.desc}</div>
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

export default WebshopPremium;