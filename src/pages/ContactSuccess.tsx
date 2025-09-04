import React from 'react';
import { CheckCircle, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import MenuBar from '../components/MenuBar';
import CookieBanner from '../components/CookieBanner';

const ContactSuccess: React.FC = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <>
      <MenuBar />
      <div 
        ref={ref}
        className="min-h-screen flex items-center justify-center px-8 py-24 pt-32 relative"
      >
        <div className={`max-w-4xl mx-auto transition-all duration-2500 ease-out ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
        } relative z-10`}>
          <div className="text-center">
            {/* Success Icon */}
            <div className={`w-20 h-20 sm:w-24 sm:h-24 bg-green-500/20 border border-green-400/50 rounded-full flex items-center justify-center mx-auto mb-8 transition-all duration-2000 delay-300 ${
              isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
            }`}>
              <CheckCircle size={40} className="sm:w-12 sm:h-12 text-green-400" />
            </div>

            {/* Success Message */}
            <h1 className={`text-3xl sm:text-4xl md:text-5xl font-bold mb-6 text-white transition-all duration-2000 delay-500 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
            }`} style={{ 
              fontFamily: "'Orbitron', 'Rajdhani', monospace",
              letterSpacing: '0.05em'
            }}>
              Az üzenetet sikeresen elküldted!
            </h1>
            
            <p className={`text-lg sm:text-xl text-gray-300 mb-12 transition-all duration-1800 delay-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
            }`} style={{ 
              fontFamily: "'Orbitron', 'Rajdhani', monospace",
              fontWeight: '300'
            }}>
              Hamarosan felvesszük veled a kapcsolatot.
            </p>

            {/* Back Button */}
            <div className={`transition-all duration-2000 delay-900 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
            }`}>
              <Link 
                to="/" 
                className="inline-flex items-center gap-3 px-6 py-3 bg-white/10 border border-white/30 rounded-full text-white hover:bg-purple-500/20 hover:border-purple-400/50 hover:text-purple-200 transition-all duration-300 backdrop-blur-sm group"
                style={{ 
                  fontFamily: "'Orbitron', 'Rajdhani', monospace",
                  letterSpacing: '0.05em',
                  fontWeight: '500'
                }}
              >
                <ArrowLeft size={20} className="group-hover:text-purple-200" />
                Vissza a főoldalra
              </Link>
            </div>
          </div>
        </div>
      </div>
      <CookieBanner />
    </>
  );
};

export default ContactSuccess;