import React from 'react';
import { CheckCircle } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import MenuBar from '../components/MenuBar';
import { Helmet } from 'react-helmet-async';
import CookieBanner from '../components/CookieBanner';

const WhyWebsiteBot: React.FC = () => {
  const { ref, isVisible } = useScrollAnimation();

  const websiteFeatures = [
    'Hitelességet és bizalmat sugall az ügyfelek felé.',
    'Megkülönböztet a versenytársaktól.',
    'Folyamatosan új lehetőségeket és érdeklődőket generál.'
  ];

  const chatbotFeatures = [
    'Nonstop elérhetőséget, bármikor, bárhol.',
    'Automatizált folyamatokat, amelyek időt és költséget takarítanak meg.',
    'Magasabb ügyfélélményt, amely közvetlenül növeli az elégedettséget és az értékesítést.'
  ];

  const webshopFeatures = [
    'Éjjel-nappal értékesít, földrajzi korlátok nélkül.',
    'Könnyen kezelhető, skálázható, és bármikor bővíthető.',
    'Modern vásárlási élményt nyújt, amelyhez a fogyasztók már hozzászoktak és elvárnak.'
  ];

  const whyUsFeatures = [
    'Gyors kivitelezés – a lehető legrövidebb határidőn belül kézhez kapja a kész megoldást.',
    'Korrekt árképzés – átlátható, versenyképes díjszabás, rejtett költségek nélkül.',
    'Magas színvonalú munka – minden projektet a legfrissebb trendek és technológiák figyelembevételével valósítunk meg.',
    'Ügyfélközpontú hozzáállás – rugalmasan alkalmazkodunk az igényekhez, és hosszú távon is támogatjuk partnereinket.'
  ];

  return (
    <>
      <Helmet>
        <title>Miért Válasszon Minket? - KiTa Digitális Megoldások</title>
        <meta name="description" content="Tudja meg, miért érdemes weboldalt, chatbotot és webshopot készíttetni. Professzionális megoldások, gyors kivitelezés, korrekt árak." />
        <meta name="keywords" content="weboldal előnyei, chatbot előnyei, webshop előnyei, digitális jelenlét, online marketing" />
        <link rel="canonical" href="https://kita.hu/elonyok" />
      </Helmet>
      
      <MenuBar />
      <div 
        ref={ref}
        className="min-h-screen px-4 sm:px-6 md:px-8 py-16 pt-24 relative overflow-hidden"
      >
        <div className={`max-w-7xl mx-auto transition-all duration-2500 ease-out ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
        } relative z-10`}>
          
          {/* Content Sections */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-16">
            
            {/* Weboldal Section */}
            <div className={`transition-all duration-1800 delay-500 ease-out animate-slide-in-right ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
            }`}>
              <div className="bg-black/30 border border-white/20 rounded-2xl p-6 sm:p-8 hover:border-white/40 hover:bg-black/40 transition-all duration-300 h-full">
                <div className="flex items-start gap-4 sm:gap-6 mb-6">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-white/20 to-white/10 border border-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <img 
                      src="/monitor_small.png" 
                      alt="Monitor" 
                      className="w-10 h-10 sm:w-12 sm:h-12 object-contain filter brightness-75"
                    />
                  </div>
                  <div>
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4" style={{ 
                      fontFamily: "'Orbitron', monospace",
                      letterSpacing: '0.05em'
                    }}>
                      Weboldal – a digitális jelenlét alapja
                    </h2>
                    <p className="text-sm sm:text-base text-gray-300 leading-relaxed mb-4 sm:mb-6">
                      Egy professzionális weboldal ma már nem választás kérdése, hanem üzleti alapfeltétel.
                    </p>
                  </div>
                </div>
                
                <div className="space-y-2 sm:space-y-3 mb-4 sm:mb-6">
                  {websiteFeatures.map((feature, index) => (
                    <div key={index} className="flex items-start gap-2 sm:gap-3">
                      <CheckCircle size={16} className="sm:w-4.5 sm:h-4.5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span className="text-sm sm:text-base text-gray-300 leading-relaxed">{feature}</span>
                    </div>
                  ))}
                </div>
                
                <p className="text-xs sm:text-sm text-gray-400 italic">
                  Egy jól felépített weboldal nem csupán bemutatkozás – hanem az első lépés a hosszú távú növekedés felé.
                </p>
              </div>
            </div>

            {/* Chatbot Section */}
            <div className={`transition-all duration-1800 delay-700 ease-out animate-slide-in-right ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
            }`}>
              <div className="bg-black/30 border border-white/20 rounded-2xl p-6 sm:p-8 hover:border-white/40 hover:bg-black/40 transition-all duration-300 h-full">
                <div className="flex items-start gap-4 sm:gap-6 mb-6">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-white/20 to-white/10 border border-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <img 
                      src="/chatbot_small.png" 
                      alt="Chatbot" 
                      className="w-10 h-10 sm:w-12 sm:h-12 object-contain filter brightness-75"
                    />
                  </div>
                  <div>
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4" style={{ 
                      fontFamily: "'Orbitron', monospace",
                      letterSpacing: '0.05em'
                    }}>
                      Chatbot – azonnali válasz, folyamatos jelenlét
                    </h2>
                    <p className="text-sm sm:text-base text-gray-300 leading-relaxed mb-4 sm:mb-6">
                      Az ügyfelek gyors és pontos válaszokat várnak. Egy modern chatbot pontosan ezt biztosítja:
                    </p>
                  </div>
                </div>
                
                <div className="space-y-2 sm:space-y-3 mb-4 sm:mb-6">
                  {chatbotFeatures.map((feature, index) => (
                    <div key={index} className="flex items-start gap-2 sm:gap-3">
                      <CheckCircle size={16} className="sm:w-4.5 sm:h-4.5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span className="text-sm sm:text-base text-gray-300 leading-relaxed">{feature}</span>
                    </div>
                  ))}
                </div>
                
                <p className="text-xs sm:text-sm text-gray-400 italic">
                  Egy chatbot a leghatékonyabb asszisztens: mindig elérhető, és soha nem hibázik.
                </p>
              </div>
            </div>
          </div>

          {/* Second Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-16">
            {/* Webshop Section */}
            <div className={`transition-all duration-1800 delay-900 ease-out animate-slide-in-right ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
            }`}>
              <div className="bg-black/30 border border-white/20 rounded-2xl p-6 sm:p-8 hover:border-white/40 hover:bg-black/40 transition-all duration-300 h-full">
                <div className="flex items-start gap-4 sm:gap-6 mb-6">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-white/20 to-white/10 border border-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <img 
                      src="/cart_small.png" 
                      alt="Cart" 
                      className="w-10 h-10 sm:w-12 sm:h-12 object-contain filter brightness-75"
                    />
                  </div>
                  <div>
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4" style={{ 
                      fontFamily: "'Orbitron', monospace",
                      letterSpacing: '0.05em'
                    }}>
                      Webshop – értékesítés határok nélkül
                    </h2>
                    <p className="text-sm sm:text-base text-gray-300 leading-relaxed mb-4 sm:mb-6">
                      Az online kereskedelem nem a jövő, hanem a jelen. Egy professzionálisan felépített webshop:
                    </p>
                  </div>
                </div>
                
                <div className="space-y-2 sm:space-y-3 mb-4 sm:mb-6">
                  {webshopFeatures.map((feature, index) => (
                    <div key={index} className="flex items-start gap-2 sm:gap-3">
                      <CheckCircle size={16} className="sm:w-4.5 sm:h-4.5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span className="text-sm sm:text-base text-gray-300 leading-relaxed">{feature}</span>
                    </div>
                  ))}
                </div>
                
                <p className="text-xs sm:text-sm text-gray-400 italic">
                  Egy webshop nem csupán egy bolt online változata – hanem a vállalkozás egyik legfontosabb bevételi forrása.
                </p>
              </div>
            </div>

            {/* Why Choose Us Section */}
            <div className={`transition-all duration-1800 delay-1100 ease-out animate-slide-in-right ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
            }`}>
              <div className="bg-black/30 border border-purple-400/30 rounded-2xl p-6 sm:p-8 hover:border-purple-400/50 hover:bg-black/40 transition-all duration-300 h-full">
                <div className="mb-6">
                  <div className="mb-4 sm:mb-6">
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4" style={{ 
                      fontFamily: "'Orbitron', monospace",
                      letterSpacing: '0.05em'
                    }}>
                      Miért pont mi?
                    </h2>
                    <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
                      Nálunk a minőség, a gyorsaság és a korrekt ár egyaránt kiemelt érték.
                    </p>
                  </div>
                </div>
                
                <div className="space-y-2 sm:space-y-3 mb-4 sm:mb-6">
                  {whyUsFeatures.map((feature, index) => (
                    <div key={index} className="flex items-start gap-2 sm:gap-3 p-3 sm:p-4 bg-white/5 border border-white/10 rounded-lg hover:bg-purple-500/10 hover:border-purple-400/30 transition-all duration-300">
                      <CheckCircle size={16} className="sm:w-4.5 sm:h-4.5 text-purple-400 flex-shrink-0 mt-0.5" />
                      <span className="text-sm sm:text-base text-gray-300 leading-relaxed">{feature}</span>
                    </div>
                  ))}
                </div>
                
                <p className="text-xs sm:text-sm text-gray-400 italic">
                  Célunk, hogy ügyfeleink ne csupán egy szolgáltatást kapjanak, hanem egy olyan eszközt, amely valódi üzleti eredményeket hoz.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <CookieBanner />
    </>
  );
};

export default WhyWebsiteBot;