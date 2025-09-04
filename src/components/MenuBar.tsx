import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const MenuBar: React.FC = () => {
  const [visibleItems, setVisibleItems] = useState(0);
  const location = useLocation();

  const menuItems = [
    { path: '/arak', label: 'Csomagjaink' },
    { path: '/elonyok', label: 'Így építünk sikert' },
    { path: '/kapcsolat', label: 'Kapcsolat' },
  ];

  useEffect(() => {
    const timer = setTimeout(() => {
      if (visibleItems < menuItems.length) {
        setVisibleItems(prev => prev + 1);
      }
    }, 200);

    return () => clearTimeout(timer);
  }, [visibleItems, menuItems.length]);

  return (
    <>
      <style jsx>{`
        @keyframes hologram-pulse {
          0%, 100% { 
            box-shadow: 
              0 0 5px rgba(255, 255, 255, 0.8),
              0 0 10px rgba(255, 255, 255, 0.6),
              0 0 15px rgba(255, 255, 255, 0.4),
              0 0 20px rgba(255, 255, 255, 0.2),
              0 0 35px rgba(255, 255, 255, 0.1);
          }
          50% { 
            box-shadow: 
              0 0 8px rgba(255, 255, 255, 1),
              0 0 16px rgba(255, 255, 255, 0.8),
              0 0 24px rgba(255, 255, 255, 0.6),
              0 0 32px rgba(255, 255, 255, 0.4),
              0 0 50px rgba(255, 255, 255, 0.2);
          }
        }
        
        @keyframes lightning-bolt {
          0% { 
            transform: translateX(-120%) scaleX(0.5);
            opacity: 0;
          }
          10% { 
            transform: translateX(-90%) scaleX(1.2);
            opacity: 0.8;
          }
          20% { 
            transform: translateX(-60%) scaleX(1.5);
            opacity: 1;
          }
          30% { 
            transform: translateX(-30%) scaleX(1.8);
            opacity: 1;
          }
          40% { 
            transform: translateX(0%) scaleX(2.0);
            opacity: 1;
          }
          50% { 
            transform: translateX(30%) scaleX(2.2);
            opacity: 1;
          }
          60% { 
            transform: translateX(60%) scaleX(2.0);
            opacity: 1;
          }
          70% { 
            transform: translateX(90%) scaleX(1.8);
            opacity: 1;
          }
          80% { 
            transform: translateX(110%) scaleX(1.5);
            opacity: 0.8;
          }
          90% { 
            transform: translateX(120%) scaleX(1.0);
            opacity: 0.4;
          }
          100% { 
            transform: translateX(130%) scaleX(0.5);
            opacity: 0;
          }
        }
          0%, 100% { 
            transform: scaleX(1.0) scaleY(1.0);
            opacity: 0.8;
          }
          50% { 
            transform: scaleX(1.2) scaleY(1.1);
            opacity: 1.0;
          }
        }
        
        @keyframes particle-float {
          0%, 100% { 
            transform: translateY(0px) translateX(0px) scale(0.8);
            opacity: 0;
          }
          25% { 
            transform: translateY(-2px) translateX(1px) scale(1.0);
            opacity: 0.8;
          }
          50% { 
            transform: translateY(-3px) translateX(2px) scale(1.1);
            opacity: 1;
          }
          75% { 
            transform: translateY(-2px) translateX(1px) scale(1.0);
            opacity: 0.8;
          }
        }
        
        @keyframes hologram-flicker {
          0%, 100% { opacity: 1; }
        }
        
        .hologram-active {
          position: relative;
        }
        
        .hologram-active::before {
          content: '';
          position: absolute;
          bottom: -4px;
          left: 0;
          right: 0;
          height: 3px;
          background: rgb(191, 0, 255);
          border-radius: 1px;
          animation: 
            lightning-bolt 2s cubic-bezier(0.4, 0, 0.6, 1) infinite,
            energy-wave 2.5s cubic-bezier(0.25, 0.46, 0.45, 0.94) infinite,
            lightning-flicker 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite;
          filter: blur(0.3px);
          box-shadow: 
            0 0 6px rgb(191, 0, 255),
            0 0 12px rgb(191, 0, 255),
            0 0 18px rgb(191, 0, 255),
            0 0 24px rgb(191, 0, 255),
            0 0 30px rgb(191, 0, 255),
            0 0 45px rgb(191, 0, 255),
            0 0 60px rgb(191, 0, 255),
            0 0 90px rgb(191, 0, 255),
            0 0 120px rgb(191, 0, 255),
            0 0 150px rgb(191, 0, 255);
        
        .hologram-active::after {
          content: '';
          position: absolute;
          bottom: -4px;
          left: -10%;
          width: 120%;
          height: 4px;
          background: linear-gradient(90deg,
            transparent 0%,
            rgb(191, 0, 255) 5%,
            rgb(191, 0, 255) 20%,
            rgb(191, 0, 255) 50%,
            rgb(191, 0, 255) 80%,
            rgb(191, 0, 255) 95%,
            transparent 100%
          );
          border-radius: 2px;
          animation: lightning-bolt 1.2s ease-in-out infinite;
          animation: lightning-bolt 2s cubic-bezier(0.25, 0.46, 0.45, 0.94) infinite;
          filter: blur(0.5px) brightness(4);
          box-shadow: 
            0 0 15px rgb(191, 0, 255),
            0 0 30px rgb(191, 0, 255),
            0 0 45px rgb(191, 0, 255),
            0 0 60px rgb(191, 0, 255),
            0 0 75px rgb(191, 0, 255),
            0 0 105px rgb(191, 0, 255),
            0 0 135px rgb(191, 0, 255),
            0 0 165px rgb(191, 0, 255);
        }
        
        .hologram-active .particle-1,
        .hologram-active .particle-2,
        .hologram-active .particle-3 {
          position: absolute;
          width: 2px;
          height: 2px;
          background: rgb(191, 0, 255);
          border-radius: 50%;
          pointer-events: none;
          box-shadow: 
            0 0 6px rgb(191, 0, 255),
            0 0 12px rgb(191, 0, 255),
            0 0 18px rgb(191, 0, 255),
            0 0 24px rgb(191, 0, 255);
        }
        
        .hologram-active .particle-1 {
          bottom: -2px;
          left: 20%;
          animation: particle-float 3s ease-in-out infinite;
          animation-delay: 0s;
        }
        
        .hologram-active .particle-2 {
          bottom: -3px;
          left: 60%;
          animation: particle-float 3s ease-in-out infinite;
          animation-delay: 0.4s;
        }
        
        .hologram-active .particle-3 {
          bottom: -1px;
          left: 80%;
          animation: particle-float 3s ease-in-out infinite;
          animation-delay: 0.8s;
        }
      `}</style>
      
      <div className="fixed top-0 left-0 right-0 z-30 bg-black/80 backdrop-blur-md border-b border-white/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-3 sm:py-4">
        <nav className="flex flex-wrap justify-center gap-3 sm:gap-4 md:gap-6">
          {menuItems.map((item, index) => (
            <Link
              key={item.path}
              to={item.path}
              className={`px-2 sm:px-3 md:px-4 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-medium transition-all duration-500 relative overflow-hidden ${
                index < visibleItems 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 -translate-y-4'
              } ${
                location.pathname === item.path
                  ? 'hologram-active text-white font-bold tracking-wider'
                  : 'text-gray-300 hover:text-white hover:bg-white/10'
              }`}
            >
              {item.label}
              {location.pathname === item.path && (
                <>
                  <span className="particle-1"></span>
                  <span className="particle-2"></span>
                  <span className="particle-3"></span>
                </>
              )}
            </Link>
          ))}
        </nav>
      </div>
    </div>
    </>
  );
};

export default MenuBar;