import React from 'react';
import { ArrowLeft, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import MenuBar from '../components/MenuBar';
import CookieBanner from '../components/CookieBanner';

const WebsiteStarter: React.FC = () => {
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
              <h1 className="text-3xl md:text-4xl font-bold mb-2 text-white" style={{ 
                fontFamily: "'Orbitron', monospace",
                letterSpacing: '0.05em'
              }}>
                Standard Weboldal
              </h1>
              <p className="text-base text-white/70" style={{ 
                fontFamily: "'Orbitron', monospace",
                fontWeight: '300'
              }}>
                Alap megoldás kisebb vállalkozásoknak
              </p>
            </div>
            
            <div className="bg-white/5 rounded-xl p-4 border border-white/20 text-center">
              <div className="text-2xl font-bold mb-1 text-white">60.000 Ft</div>
              <div className="text-xs mb-2 text-white/70">induló díj</div>
              <div className="text-lg font-semibold px-3 py-1 bg-purple-600/20 border border-purple-400/50 rounded text-purple-200">10.000 Ft/hó</div>
            </div>
          </div>

          {/* Compact Features & Extras Layout */}
          {/* Features Section */}
          <div className="mb-8">
            <h3 className="text-2xl font-bold mb-6 text-white text-center" style={{ 
              fontFamily: "'Orbitron', monospace"
            }}>
              Mit tartalmaz a Standard csomag?
            </h3>
            
            <div className="bg-white/5 border border-white/20 rounded-xl p-6 mb-6">
              <div className="grid md:grid-cols-3 gap-4">
                {[
                  { title: 'Egyedi design', desc: 'a vállalkozás arculatára szabott megjelenés, nem sablon' },
                  { title: 'Mobilra optimalizált működés', desc: 'telefonon és tableten is gyors, jól használható' },
                  { title: 'Cookie banner (GDPR)', desc: 'szabályos adatkezelési felugró, adatvédelmi megfelelés' },
                  { title: 'Facebook & Instagram gomb', desc: 'átirányítás a céges oldalra egy kattintással' },
                  { title: 'Google térkép + „Útvonaltervezés" gomb', desc: 'üzlet helyének megjelenítése, navigációval a Google Mapsben' },
                  { title: 'Azonnali hívásgomb', desc: 'egy kattintással indítható telefonhívás' },
                  { title: 'Azonnali email gomb', desc: 'egy kattintással indítható email írása' },
                  { title: 'Biztonságos kapcsolat (SSL)', desc: 'https, lakat ikon a böngészőben' },
                  { title: 'Karbantartás & frissítések', desc: 'technikai működés biztosítása, kisebb javításokkal' }
                ].map((feature, index) => (
                  <div key={index} className="flex items-start gap-3 p-4 bg-white/5 border border-white/10 rounded-lg hover:bg-purple-500/10 hover:border-purple-400/30 transition-all duration-300">
                    <div className="w-2 h-2 bg-purple-400 rounded-full mt-2 flex-shrink-0"></div>
                    <div>
                      <h4 className="text-white font-medium mb-1 text-sm">{feature.title}</h4>
                      <p className="text-white/70 text-xs leading-relaxed">{feature.desc}</p>
                    </div>
                  </div>
                ))}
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
      <CookieBanner />
    </>
  );
};

export default WebsiteStarter;