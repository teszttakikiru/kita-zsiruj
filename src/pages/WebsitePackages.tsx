import React from 'react';
import { ArrowLeft, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import MenuBar from '../components/MenuBar';
import { Helmet } from 'react-helmet-async';
import CookieBanner from '../components/CookieBanner';

const WebsitePackages: React.FC = () => {
  const { ref, isVisible } = useScrollAnimation();

  const packages = [
    {
      id: 'standard',
      name: 'Standard',
      path: '/weboldal/standard',
      price: '60.000 Ft + 10.000 Ft/hó',
      description: 'Alap megoldás kisebb vállalkozásoknak',
      features: ['Egyedi design', 'Mobilra optimalizált', 'SSL biztonság', 'Karbantartás']
    },
    {
      id: 'pro',
      name: 'Pro',
      path: '/weboldal/pro',
      price: '80.000 Ft + 15.000 Ft/hó',
      description: 'Közepes méretű vállalkozásoknak',
      features: ['Standard + többoldalas', 'Kapcsolatfelvételi űrlap', 'Bővített funkciók', 'Karbantartás'],
      popular: true
    },
    {
      id: 'premium',
      name: 'Premium',
      path: '/weboldal/premium',
      price: '110.000 Ft + 25.000 Ft/hó',
      description: 'Nagyobb vállalkozásoknak, prémium márkáknak',
      features: ['Pro + többnyelvű', 'Időpontfoglalás', 'Prioritásos támogatás', 'Prémium karbantartás']
    }
  ];

  return (
    <>
      <Helmet>
        <title>Weboldal Csomagok - KiTa Professzionális Weboldalak</title>
        <meta name="description" content="Válassza ki a megfelelő weboldal csomagot! Standard, Pro és Premium csomagok kedvező árakkal." />
        <meta name="keywords" content="weboldal csomagok, weboldal árak, webfejlesztés" />
        <link rel="canonical" href="https://kita.hu/weboldal" />
      </Helmet>
      
      <MenuBar />
      <div 
        ref={ref}
        className="min-h-screen px-4 sm:px-6 md:px-8 py-16 pt-24 relative"
        style={{ backgroundColor: 'black' }}
      >
        <div className={`max-w-6xl mx-auto transition-all duration-1000 ease-out ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
        } relative z-10`}>
          
          {/* Back Button */}
          <div className="mb-8">
            <Link 
              to="/arak" 
              className="inline-flex items-center gap-3 px-4 py-2 bg-white/5 border border-white/20 rounded-full text-white hover:bg-purple-500/20 hover:border-purple-400/50 hover:text-purple-200 transition-all duration-300 backdrop-blur-sm group text-sm"
            >
              <ArrowLeft size={16} className="group-hover:text-purple-200" />
              <span style={{ fontWeight: '500' }}>Vissza a csomagokhoz</span>
            </Link>
          </div>

          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-white" style={{ 
              fontFamily: "'Orbitron', monospace",
              letterSpacing: '0.05em'
            }}>
              Weboldal Csomagok
            </h1>
            <p className="text-base sm:text-lg text-white/80 max-w-2xl mx-auto" style={{ 
              fontFamily: "'Orbitron', monospace",
              fontWeight: '300'
            }}>
              Válassza ki a vállalkozásának megfelelő weboldal csomagot
            </p>
          </div>

          {/* Packages Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {packages.map((pkg, index) => (
              <div
                key={pkg.id}
                className={`relative bg-black/40 border rounded-2xl p-6 hover:border-purple-400/50 hover:bg-black/50 transition-all duration-300 ${
                  pkg.popular ? 'border-purple-400/30' : 'border-white/20'
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-3 left-6 bg-purple-500 text-white px-3 py-1 rounded-full text-xs font-medium">
                    Népszerű
                  </div>
                )}
                
                <div className="text-center mb-6">
                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-2" style={{ 
                    fontFamily: "'Orbitron', monospace",
                    letterSpacing: '0.05em'
                  }}>
                    {pkg.name}
                  </h3>
                  <p className="text-sm text-white/70 mb-4">{pkg.description}</p>
                  <div className="text-lg font-bold text-white mb-4">{pkg.price}</div>
                </div>

                <div className="space-y-2 mb-6">
                  {pkg.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-sm text-white/80">
                      <div className="w-1.5 h-1.5 bg-purple-400 rounded-full flex-shrink-0"></div>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                <Link
                  to={pkg.path}
                  className="block w-full text-center py-3 px-4 bg-purple-600/20 border border-purple-400/50 rounded-lg text-purple-200 hover:bg-purple-500/30 hover:border-purple-300/70 hover:text-white transition-all duration-300 font-medium text-sm"
                  style={{ 
                    fontFamily: "'Orbitron', monospace",
                    letterSpacing: '0.05em'
                  }}
                >
                  Részletek
                </Link>
              </div>
            ))}
          </div>

          {/* Contact Section */}
          <div className="text-center">
            <p className="text-white/70 mb-4 text-sm">
              Nem biztos melyik csomag a megfelelő?
            </p>
            <Link
              to="/kapcsolat"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 border border-white/30 rounded-lg text-white hover:bg-purple-500/20 hover:border-purple-400/50 hover:text-purple-200 transition-all duration-300 font-medium"
              style={{ 
                fontFamily: "'Orbitron', monospace",
                letterSpacing: '0.05em'
              }}
            >
              <Mail size={16} />
              Ingyenes konzultáció
            </Link>
          </div>
        </div>
      </div>
      <CookieBanner />
    </>
  );
};

export default WebsitePackages;