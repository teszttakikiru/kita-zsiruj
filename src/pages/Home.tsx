import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import LoadingScreen from '../components/LoadingScreen';
import { Helmet } from 'react-helmet-async';
import CookieBanner from '../components/CookieBanner';

const Home: React.FC = () => {
  const navigate = useNavigate();
  const [typedText, setTypedText] = useState('');
  const [currentCharIndex, setCurrentCharIndex] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [showLoading, setShowLoading] = useState(false);
  const fullText = 'KiTa';

  useEffect(() => {
    if (isComplete) return;

    let startTimeoutId: NodeJS.Timeout;
    let typingTimeoutId: NodeJS.Timeout;
    
    if (!hasStarted) {
      startTimeoutId = setTimeout(() => {
        setHasStarted(true);
      }, 1000);
    } else if (currentCharIndex < fullText.length) {
      const typingSpeed = currentCharIndex === 0 ? 400 : 400;
      
      typingTimeoutId = setTimeout(() => {
        setTypedText(fullText.slice(0, currentCharIndex + 1));
        setCurrentCharIndex(prev => prev + 1);
      }, typingSpeed);
    } else {
      typingTimeoutId = setTimeout(() => {
        setIsComplete(true);
      }, 1500);
    }

    return () => {
      clearTimeout(startTimeoutId);
      clearTimeout(typingTimeoutId);
    };
  }, [currentCharIndex, isComplete, hasStarted, fullText]);

  const handleStartClick = () => {
    setShowLoading(true);
  };

  const handleLoadingComplete = () => {
    navigate('/arak');
  };

  if (showLoading) {
    return <LoadingScreen onComplete={handleLoadingComplete} />;
  }

  return (
    <>
      <Helmet>
        <title>KiTa - Professzionális Weboldalak, Chatbotok és Webshopok</title>
        <meta name="description" content="Modern weboldalak, intelligens chatbotok és sikeres webshopok készítése. Professzionális megoldások kedvező árakkal. Kezdje el digitális jelenlétét velünk!" />
        <meta name="keywords" content="weboldal készítés, chatbot, webshop, digitális megoldások, online jelenlét" />
        <link rel="canonical" href="https://kita.hu/" />
      </Helmet>
      
    <div className="min-h-screen flex items-center justify-center relative px-8">
      {/* Spline Background */}
      <div className="absolute inset-0 w-full h-full">
        <spline-viewer url="https://prod.spline.design/W7kZGERbftGDJ1GE/scene.splinecode"></spline-viewer>
      </div>
      
      <div className="text-center max-w-4xl mx-auto">
        <div className="relative z-10">
          <h1 className="text-6xl sm:text-8xl md:text-12xl lg:text-16xl xl:text-20xl font-mono font-bold tracking-wider leading-none mb-8 sm:mb-12">
            <span className="text-white font-black tracking-[0.4em] uppercase" style={{ 
              fontFamily: "'Orbitron', 'Exo 2', 'Rajdhani', 'Share Tech Mono', 'Courier Prime', 'Courier New', monospace",
              textShadow: '0 0 10px rgba(191, 0, 255, 0.8), 0 0 20px rgba(191, 0, 255, 0.6), 0 0 30px rgba(191, 0, 255, 0.4), 0 0 40px rgba(191, 0, 255, 0.3), 0 0 50px rgba(191, 0, 255, 0.2)',
              letterSpacing: '0.4em',
              fontWeight: '900'
            }}>
              {typedText}
            </span>
          </h1>
          
          {/* Kezdőlap Label */}
          {isComplete && (
            <div className="animate-fade-in opacity-0 animation-delay-1000" style={{ animationFillMode: 'forwards' }}>
              <button
                onClick={handleStartClick}
                className="inline-block text-2xl sm:text-3xl md:text-4xl text-white font-bold tracking-[0.4em] hover:text-purple-100 transition-all duration-300 cursor-pointer uppercase"
                style={{ 
                  fontFamily: "'Orbitron', 'Exo 2', 'Rajdhani', 'Share Tech Mono', 'Courier Prime', 'Courier New', monospace",
                  textShadow: '0 0 8px rgba(191, 0, 255, 0.8), 0 0 16px rgba(191, 0, 255, 0.6), 0 0 24px rgba(191, 0, 255, 0.4), 0 0 32px rgba(191, 0, 255, 0.3)',
                  letterSpacing: '0.4em'
                }}
              >
                Kezdés
              </button>
            </div>
          )}
          
          {/* Navigation Links */}
          {isComplete && (
            <div className="animate-fade-in opacity-0 animation-delay-1000" style={{ animationFillMode: 'forwards' }}>
              {/* Pure minimal space - no navigation elements */}
            </div>
          )}
        </div>
      </div>
      
      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }
        
        .animation-delay-1000 {
          animation-delay: 1s;
        }
      `}</style>
    </div>
    <CookieBanner />
    </>
  );
};

export default Home;