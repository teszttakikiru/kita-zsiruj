import React, { useState, useEffect } from 'react';
import { ShoppingCart, Check, Star, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import MenuBar from '../components/MenuBar';

const Webshop: React.FC = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <>
      <MenuBar />
      <div 
        ref={ref}
        className="min-h-screen px-8 py-24 pt-32 relative"
        style={{ color: 'white', backgroundColor: 'black' }}
      >
        <div className={`max-w-7xl mx-auto transition-all duration-1000 ease-out ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
        } relative z-10`}>
          {/* Back Button */}
          <div className="mb-12">
            <Link 
              to="/arak" 
              className="inline-flex items-center gap-3 px-6 py-3 bg-white/5 border border-white/20 rounded-full text-white hover:bg-purple-500/20 hover:border-purple-400/50 hover:text-purple-200 transition-all duration-300 backdrop-blur-sm"
              style={{ color: 'white' }}
            >
              <ArrowLeft size={20} className="group-hover:text-purple-200" style={{ color: 'white' }} />
              <span style={{ color: 'white', fontWeight: '500' }}>Vissza a csomagokhoz</span>
            </Link>
          </div>

          {/* Header */}
          <div className="text-center mb-20">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-white bg-gradient-to-r from-white via-purple-100 to-white bg-clip-text text-transparent" style={{ 
              fontFamily: "'Orbitron', monospace",
              letterSpacing: '0.05em'
            }}>
              Webshop Csomagok
            </h1>
            
            <p className="text-lg max-w-3xl mx-auto leading-relaxed text-white/80" style={{ 
              color: 'white',
              fontFamily: "'Orbitron', monospace",
              fontWeight: '300'
            }}>
              Exkluzív online áruház, ahol a vásárlás élmény
            </p>
          </div>

          {/* Packages */}
          <div className="space-y-12">
            {/* Standard Package */}
            <div className="relative group">
              <div className="relative bg-black/40 border border-white/20 rounded-2xl p-8 backdrop-blur-sm hover:border-white/30 hover:bg-black/50 transition-all duration-300">
                <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start mb-8">
                  <div className="mb-4 lg:mb-0">
                    <h3 className="text-3xl font-bold mb-3" style={{ 
                        color: 'white',
                        fontFamily: "'Orbitron', monospace",
                        letterSpacing: '0.05em'
                      }}>Standard</h3>
                    <p className="text-base" style={{ 
                      color: 'white',
                      opacity: '0.8',
                      fontFamily: "'Orbitron', monospace"
                    }}>kisebb vállalkozásoknak, kezdő webshopoknak</p>
                  </div>
                  <div className="text-right bg-white/5 rounded-xl p-4 border border-white/10">
                    <div className="text-3xl font-bold mb-1" style={{ color: 'white' }}>120.000 Ft</div>
                    <div className="text-sm mb-4" style={{ color: 'white', opacity: '0.7' }}>induló díj</div>
                    <div className="text-xl font-semibold px-3 py-2 bg-gradient-to-r from-gray-500/20 to-gray-400/20 rounded-lg" style={{ color: 'white' }}>30.000 Ft/hó</div>
                  </div>
                </div>
                
                <div className="grid md:grid-cols-2 gap-3">
                  {[
                    'Egyedi design (a vállalkozás arculatára szabva, nem sablon)',
                    'Mobilra optimalizált működés (telefonon és tableten is hibátlan)',
                    'Kosár és pénztár oldal',
                    'Bankkártyás fizetés (Barion vagy Stripe)',
                    'Szállítási módok beállítása (GLS, Foxpost, házhoz szállítás stb.)',
                    'SSL biztonság (https, lakat ikon)',
                    'Cookie banner (GDPR)',
                    'Karbantartás & frissítések'
                  ].map((feature, index) => (
                    <div key={index} className="p-3 bg-white/5 rounded-lg border border-white/10 hover:bg-white/8 transition-all duration-200">
                      <span style={{ color: 'white', fontSize: '14px', lineHeight: '1.4' }}>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Pro Package */}
            <div className="relative group">
              <div className="relative bg-black/40 border border-white/30 rounded-2xl p-8 backdrop-blur-sm hover:border-white/40 hover:bg-black/50 transition-all duration-300">
                <div className="absolute -top-2 left-6 bg-white/20 text-white px-3 py-1 rounded-full text-xs font-medium">
                  Közepes méret
                </div>
                
                <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start mb-8">
                  <div className="mb-4 lg:mb-0">
                    <h3 className="text-3xl font-bold mb-3" style={{ 
                        color: 'white',
                        fontFamily: "'Orbitron', monospace",
                        letterSpacing: '0.05em'
                      }}>Pro</h3>
                    <p className="text-base" style={{ 
                      color: 'white',
                      opacity: '0.8',
                      fontFamily: "'Orbitron', monospace"
                    }}>közepes méretű webshopoknak</p>
                  </div>
                  <div className="text-right bg-white/5 rounded-xl p-4 border border-white/20">
                    <div className="flex items-center gap-3 justify-end mb-1">
                      <span className="text-lg line-through" style={{ color: '#9CA3AF' }}>200.000 Ft</span>
                      <span className="text-3xl font-bold" style={{ color: 'white' }}>160.000 Ft</span>
                    </div>
                    <div className="text-xs text-green-400 font-semibold mb-3">megtakarítás: 40.000 Ft</div>
                    <div className="text-xl font-semibold px-3 py-2 bg-white/10 rounded-lg" style={{ color: 'white' }}>40.000 Ft/hó</div>
                  </div>
                </div>
                
                <div className="mb-6">
                  <div className="font-bold mb-4 text-lg" style={{ color: 'white' }}>• A Standard csomag összes funkciója</div>
                  <div className="grid md:grid-cols-2 gap-3">
                    {[
                      'Többoldalas webshop (kategóriák, termékoldalak, kapcsolat stb.)',
                      'Kuponok és kedvezmények kezelése',
                      'Termékértékelések modul (csillagos értékelések, vásárlói vélemények)',
                      'Karbantartás & frissítések'
                    ].map((feature, index) => (
                      <div key={index} className="p-3 bg-white/5 rounded-lg border border-white/10 hover:bg-white/8 transition-all duration-200">
                        <span style={{ color: 'white', fontSize: '14px', lineHeight: '1.4' }}>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="bg-white/5 border border-white/20 rounded-xl p-3 text-sm" style={{ color: 'white' }}>
                  <strong>Váltási lehetőség:</strong> Standard → Pro: egyszeri 30.000 Ft, utána a Pro havidíja (40.000 Ft). Az első hónapban a havidíj kedvezményesen: 35.000 Ft (megtakarítás: 5.000 Ft).
                </div>
              </div>
            </div>

            {/* Premium Package */}
            <div className="relative group">
              <div className="relative bg-black/40 border border-white/30 rounded-2xl p-8 backdrop-blur-sm hover:border-white/40 hover:bg-black/50 transition-all duration-300">
                <div className="absolute -top-2 left-6 bg-white/30 text-white px-3 py-1 rounded-full text-xs font-medium">
                  Premium
                </div>
                
                <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start mb-8">
                  <div className="mb-4 lg:mb-0">
                    <h3 className="text-3xl font-bold mb-3" style={{ 
                        color: 'white',
                        fontFamily: "'Orbitron', monospace",
                        letterSpacing: '0.05em'
                      }}>Premium</h3>
                    <p className="text-base" style={{ 
                      color: 'white',
                      opacity: '0.8',
                      fontFamily: "'Orbitron', monospace"
                    }}>nagyobb webshopoknak, prémium márkáknak</p>
                  </div>
                  <div className="text-right bg-white/5 rounded-xl p-4 border border-white/20">
                    <div className="flex items-center gap-3 justify-end mb-1">
                      <span className="text-lg line-through" style={{ color: '#9CA3AF' }}>280.000 Ft</span>
                      <span className="text-3xl font-bold" style={{ color: 'white' }}>220.000 Ft</span>
                    </div>
                    <div className="text-xs text-green-400 font-semibold mb-3">megtakarítás: 60.000 Ft</div>
                    <div className="text-xl font-semibold px-3 py-2 bg-white/10 rounded-lg" style={{ color: 'white' }}>55.000 Ft/hó</div>
                  </div>
                </div>
                
                <div className="mb-6">
                  <div className="font-bold mb-4 text-lg" style={{ color: 'white' }}>• A Pro csomag összes funkciója</div>
                  <div className="grid md:grid-cols-2 gap-3">
                    {[
                      'Automatikus időpontfoglalási rendszer',
                      'Több fizetési mód integráció (PayPal, Apple Pay, Google Pay)',
                      'Prioritásos támogatás (gyorsabb hibajavítás és ügyfélszolgálat)',
                      'Karbantartás & frissítések'
                    ].map((feature, index) => (
                      <div key={index} className="p-3 bg-white/5 rounded-lg border border-white/10 hover:bg-white/8 transition-all duration-200">
                        <span style={{ color: 'white', fontSize: '14px', lineHeight: '1.4' }}>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="bg-white/5 border border-white/20 rounded-xl p-3 text-sm" style={{ color: 'white' }}>
                  <strong>Váltási lehetőség:</strong> Pro → Premium: egyszeri 50.000 Ft, utána a Premium havidíja (55.000 Ft). Az első hónapban a havidíj kedvezményesen: 50.000 Ft (megtakarítás: 5.000 Ft).
                </div>
              </div>
            </div>

            {/* Extras */}
            <div className="relative group">
              <div className="relative bg-black/40 border border-white/20 rounded-2xl p-8 backdrop-blur-sm hover:border-white/30 hover:bg-black/50 transition-all duration-300">
                <h4 className="text-2xl font-bold mb-6 flex items-center gap-3" style={{ 
                  color: 'white',
                  fontFamily: "'Orbitron', monospace"
                }}>
                  Extrák (egyszeri díj, bármely csomaghoz)
                </h4>
                <div className="grid md:grid-cols-1 gap-3">
                  {[
                    'Elhagyott kosár értesítés (20.000 Ft) – email küldése a kosárban hagyott vásárlóknak',
                    'Hírlevél integráció (15.000 Ft) – automata hírlevelek és akciók küldése',
                    'Számlázórendszer integráció (15.000 Ft) – automatikus számlakészítés minden vásárlás után'
                  ].map((extra, index) => (
                    <div key={index} className="p-3 bg-white/5 rounded-lg border border-white/10 hover:bg-white/8 transition-all duration-200">
                      <span style={{ color: 'white', fontSize: '14px', lineHeight: '1.4' }}>{extra}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Webshop;