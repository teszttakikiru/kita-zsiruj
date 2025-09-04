import React, { useState } from 'react';
import { Mail } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import MenuBar from '../components/MenuBar';
import { Helmet } from 'react-helmet-async';
import CookieBanner from '../components/CookieBanner';

const Pricing: React.FC = () => {
  const { ref, isVisible } = useScrollAnimation();
  const navigate = useNavigate();

  return (
    <>
      <Helmet>
        <title>Árak és Csomagok - KiTa Weboldal, Chatbot és Webshop Szolgáltatások</title>
        <meta name="description" content="Tekintse meg weboldal, chatbot és webshop csomagjaink árait. Standard, Pro és Premium csomagok kedvező árakkal. Ingyenes konzultáció!" />
        <meta name="keywords" content="weboldal ár, chatbot ár, webshop ár, webfejlesztés árak, csomagok, árlista" />
        <link rel="canonical" href="https://kita.hu/arak" />
      </Helmet>
      
      <MenuBar />
      {/* Spline Background */}
      <div className="fixed inset-0 w-full h-full z-0">
        <spline-viewer url="https://prod.spline.design/YDQfe4divxOum3Ov/scene.splinecode"></spline-viewer>
      </div>
      
      <div 
        ref={ref}
        className="min-h-screen flex items-center justify-center px-8 py-24 pt-16 relative overflow-hidden"
      >
        <div className={`max-w-7xl mx-auto transition-all duration-2500 ease-out ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
        } relative z-10`}>
          {/* Service Cards - moved higher */}
          <div className={`grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 transition-all duration-2500 delay-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-24'
          } items-stretch`}>
            {/* Website Dropdown */}
            <div
              className={`group relative transition-all duration-1800 ease-out flex ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
              }`}
              style={{ transitionDelay: `900ms` }}
            >
              <Link
                to="/kapcsolat"
                className="group relative bg-black/40 border border-white/30 rounded-xl sm:rounded-2xl p-6 sm:p-8 md:p-10 hover:scale-[1.02] transition-all duration-500 hover:bg-gradient-to-br hover:from-gray-800/50 hover:to-black/70 flex flex-col w-full cursor-pointer hover:border-purple-400/60"
              >
                {/* Icon */}
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-black/40 border border-gray-500/30 rounded-xl flex items-center justify-center mx-auto mb-4 sm:mb-6 md:mb-8 group-hover:border-purple-400/60 group-hover:bg-purple-900/20 transition-all duration-300">
                  <img 
                    src="/monitor_small.png" 
                    alt="Monitor" 
                    className="w-10 h-10 sm:w-14 sm:h-14 object-contain filter brightness-75 group-hover:brightness-100 transition-all duration-300"
                  />
                </div>
                
                {/* Content */}
                <div className="text-center flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-white mb-3 sm:mb-4 group-hover:text-purple-100 transition-colors duration-300" style={{ 
                      fontFamily: "'Orbitron', 'Rajdhani', monospace",
                      letterSpacing: '0.05em'
                    }}>
                      Weboldalak
                    </h3>
                    
                    <p className="text-gray-400 leading-relaxed mb-4 sm:mb-6 md:mb-8 text-xs sm:text-sm group-hover:text-gray-300 transition-colors duration-300 min-h-[30px] sm:min-h-[40px] flex items-center justify-center">
                      Időtlen elegancia és modern technológia egyetlen weboldalban.
                    </p>
                  </div>
                  
                  <div className="text-center">
                    <div className="inline-flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 bg-purple-600/20 border border-purple-400/50 rounded-lg text-purple-200 font-medium group-hover:bg-purple-500/30 group-hover:border-purple-300/70 group-hover:text-white transition-all duration-300" style={{ 
                      fontFamily: "'Orbitron', 'Rajdhani', monospace",
                      letterSpacing: '0.05em',
                      fontSize: '0.8rem'
                    }}>
                      <Mail size={14} />
                      <span className="flex-1 text-center">KAPCSOLATFELVÉTEL</span>
                    </div>
                  </div>
                </div>
              </Link>
            </div>
            
            {/* Chatbot Dropdown */}
            <div
              className={`group relative transition-all duration-1800 ease-out flex ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
              }`}
              style={{ transitionDelay: `1100ms` }}
            >
              <Link
                to="/kapcsolat"
                className="group relative bg-black/40 border border-white/30 rounded-xl sm:rounded-2xl p-6 sm:p-8 md:p-10 hover:scale-[1.02] transition-all duration-500 hover:bg-gradient-to-br hover:from-gray-800/50 hover:to-black/70 flex flex-col w-full cursor-pointer hover:border-purple-400/60"
              >
                {/* Icon */}
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-black/40 border border-gray-500/30 rounded-xl flex items-center justify-center mx-auto mb-4 sm:mb-6 md:mb-8 group-hover:border-purple-400/60 group-hover:bg-purple-900/20 transition-all duration-300">
                  <img 
                    src="/chatbot_small.png" 
                    alt="Chatbot" 
                    className="w-10 h-10 sm:w-14 sm:h-14 object-contain filter brightness-75 group-hover:brightness-100 transition-all duration-300"
                  />
                </div>
                
                {/* Content */}
                <div className="text-center flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-white mb-3 sm:mb-4 group-hover:text-purple-100 transition-colors duration-300" style={{ 
                      fontFamily: "'Orbitron', 'Rajdhani', monospace",
                      letterSpacing: '0.05em'
                    }}>
                      Chatbot
                    </h3>
                    
                    <p className="text-gray-400 leading-relaxed mb-4 sm:mb-6 md:mb-8 text-xs sm:text-sm group-hover:text-gray-300 transition-colors duration-300 min-h-[30px] sm:min-h-[40px] flex items-center justify-center">
                      Intelligens asszisztens a weboldaladra
                    </p>
                  </div>
                  
                  <div className="text-center">
                    <div className="inline-flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 bg-purple-600/20 border border-purple-400/50 rounded-lg text-purple-200 font-medium group-hover:bg-purple-500/30 group-hover:border-purple-300/70 group-hover:text-white transition-all duration-300" style={{ 
                      fontFamily: "'Orbitron', 'Rajdhani', monospace",
                      letterSpacing: '0.05em',
                      fontSize: '0.8rem'
                    }}>
                      <Mail size={14} />
                      <span className="flex-1 text-center">KAPCSOLATFELVÉTEL</span>
                    </div>
                  </div>
                </div>
              </Link>
            </div>
            
            {/* Webshop Dropdown */}
            <div
              className={`group relative transition-all duration-1800 ease-out flex ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
              }`}
              style={{ transitionDelay: `1300ms` }}
            >
              <Link
                to="/kapcsolat"
                className="group relative bg-black/40 border border-white/30 rounded-xl sm:rounded-2xl p-6 sm:p-8 md:p-10 hover:scale-[1.02] transition-all duration-500 hover:bg-gradient-to-br hover:from-gray-800/50 hover:to-black/70 flex flex-col w-full cursor-pointer hover:border-purple-400/60"
              >
                {/* Icon */}
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-black/40 border border-gray-500/30 rounded-xl flex items-center justify-center mx-auto mb-4 sm:mb-6 md:mb-8 group-hover:border-purple-400/60 group-hover:bg-purple-900/20 transition-all duration-300">
                  <img 
                    src="/cart_small.png" 
                    alt="Cart" 
                    className="w-10 h-10 sm:w-14 sm:h-14 object-contain filter brightness-75 group-hover:brightness-100 transition-all duration-300"
                  />
                </div>
                
                {/* Content */}
                <div className="text-center flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-white mb-3 sm:mb-4 group-hover:text-purple-100 transition-colors duration-300" style={{ 
                      fontFamily: "'Orbitron', 'Rajdhani', monospace",
                      letterSpacing: '0.05em'
                    }}>
                      Webshopok
                    </h3>
                    
                    <p className="text-gray-400 leading-relaxed mb-4 sm:mb-6 md:mb-8 text-xs sm:text-sm group-hover:text-gray-300 transition-colors duration-300 min-h-[30px] sm:min-h-[40px] flex items-center justify-center">
                      Exkluzív online áruház, ahol a vásárlás élmény és öröm.
                    </p>
                  </div>
                  
                  <div className="text-center">
                    <div className="inline-flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 bg-purple-600/20 border border-purple-400/50 rounded-lg text-purple-200 font-medium group-hover:bg-purple-500/30 group-hover:border-purple-300/70 group-hover:text-white transition-all duration-300" style={{ 
                      fontFamily: "'Orbitron', 'Rajdhani', monospace",
                      letterSpacing: '0.05em',
                      fontSize: '0.8rem'
                    }}>
                      <Mail size={14} />
                      <span className="flex-1 text-center">KAPCSOLATFELVÉTEL</span>
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <CookieBanner />
    </>
  );
};

export default Pricing;