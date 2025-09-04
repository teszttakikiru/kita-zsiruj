import React, { useState, useEffect } from 'react';
import { X, Cookie, Shield, BarChart3 } from 'lucide-react';

const CookieBanner: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [showPermanentIcon, setShowPermanentIcon] = useState(true);
  const [showDetails, setShowDetails] = useState(false);
  const [cookiePreferences, setCookiePreferences] = useState({
    necessary: true, // Always true, cannot be disabled
    analytics: false,
    marketing: false
  });
  const [isMobile, setIsMobile] = useState(false);

  // Check if mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);
  useEffect(() => {
    // Check if user has made a cookie choice
    const cookieChoice = localStorage.getItem('cookieChoice');
    if (!cookieChoice) {
      // Show banner after 2 seconds if no choice was made
      const timer = setTimeout(() => {
        setIsVisible(true);
        setIsAnimating(true);
        setShowPermanentIcon(false);
      }, 2000);
      
      return () => clearTimeout(timer);
    } else {
      // Load saved preferences
      const savedPreferences = localStorage.getItem('cookiePreferences');
      if (savedPreferences) {
        setCookiePreferences(JSON.parse(savedPreferences));
      }
    }
  }, []);

  const acceptAllCookies = () => {
    const allAccepted = {
      necessary: true,
      analytics: true,
      marketing: true
    };
    setCookiePreferences(allAccepted);
    localStorage.setItem('cookieChoice', 'accepted');
    localStorage.setItem('cookiePreferences', JSON.stringify(allAccepted));
    localStorage.setItem('cookieConsentDate', new Date().toISOString());
    
    // Trigger services loading
    console.log('🍪 All cookies accepted - Loading Google Analytics and Chatbot');
    window.dispatchEvent(new Event('storage')); // Trigger chatbot check
    
    // Force immediate reload of services
    setTimeout(() => {
      window.location.reload();
    }, 500);
    
    closeBanner();
  };

  const acceptNecessaryOnly = () => {
    const necessaryOnly = {
      necessary: true,
      analytics: false,
      marketing: false
    };
    setCookiePreferences(necessaryOnly);
    localStorage.setItem('cookieChoice', 'necessary-only');
    localStorage.setItem('cookiePreferences', JSON.stringify(necessaryOnly));
    localStorage.setItem('cookieConsentDate', new Date().toISOString());
    
    // Trigger chatbot removal
    console.log('Analytics and Marketing cookies declined - Chatbot removed');
    
    // Force immediate chatbot removal
    setTimeout(() => {
      window.dispatchEvent(new Event('storage')); // Trigger chatbot check
      window.dispatchEvent(new StorageEvent('storage', {
        key: 'cookiePreferences',
        newValue: JSON.stringify(necessaryOnly),
        storageArea: localStorage
      }));
    }, 100);
    
    closeBanner();
  };

  const saveCustomPreferences = () => {
    localStorage.setItem('cookieChoice', 'custom');
    localStorage.setItem('cookiePreferences', JSON.stringify(cookiePreferences));
    localStorage.setItem('cookieConsentDate', new Date().toISOString());
    
    // Trigger chatbot loading/removal based on preferences
    if (cookiePreferences.analytics || cookiePreferences.marketing) {
      console.log('Analytics or Marketing cookies enabled - Chatbot and analytics active');
    } else {
      console.log('Analytics and Marketing cookies declined - Chatbot removed');
    }
    window.dispatchEvent(new Event('storage')); // Trigger chatbot check
    
    closeBanner();
  };

  const closeBanner = () => {
    setIsAnimating(false);
    setTimeout(() => {
      setIsVisible(false);
      setShowPermanentIcon(true);
      setShowDetails(false);
    }, 300);
  };

  const openBanner = () => {
    setIsVisible(true);
    setIsAnimating(true);
    setShowPermanentIcon(false);
    setShowDetails(!isMobile); // Show details by default only on desktop
  };

  const handlePreferenceChange = (type: keyof typeof cookiePreferences) => {
    if (type === 'necessary') return; // Cannot disable necessary cookies
    
    setCookiePreferences(prev => ({
      ...prev,
      [type]: !prev[type]
    }));
  };

  const cookieTypes = [
    {
      id: 'necessary',
      name: 'Szükséges sütik',
      description: 'A weboldal alapvető működéséhez szükségesek',
      icon: Shield,
      required: true,
      examples: 'Munkamenet, beállítások, biztonság',
      legalBasis: 'Jogos érdek (GDPR 6. cikk (1) f) pont)'
    },
    {
      id: 'analytics', 
      name: 'Analitikai sütik',
      description: 'Weboldal használat elemzése és teljesítmény mérése',
      icon: BarChart3,
      required: false,
      examples: 'Látogatói statisztikák, oldal teljesítmény, használati minták',
      legalBasis: 'Hozzájárulás (GDPR 6. cikk (1) a) pont)'
    },
    {
      id: 'marketing',
      name: 'Marketing sütik',
      description: 'Chatbot szolgáltatás és marketing célú adatgyűjtés',
      icon: BarChart3,
      required: false,
      examples: 'Chatbot interakciók, földrajzi adatok, marketing elemzések',
      legalBasis: 'Hozzájárulás (GDPR 6. cikk (1) a) pont)'
    }
  ];

  return (
    <>
      {/* Permanent Cookie Icon */}
      {showPermanentIcon && !isVisible && (
        <button
          onClick={openBanner}
          className="fixed bottom-4 right-4 z-50 w-12 h-12 bg-black/80 border border-white/30 rounded-full flex items-center justify-center backdrop-blur-sm hover:bg-black/90 transition-all duration-200 group"
          title="Süti beállítások"
          aria-label="Süti beállítások megnyitása"
        >
          <Cookie size={18} className="text-white group-hover:text-white transition-colors duration-200" />
        </button>
      )}

      {/* Cookie Banner */}
      {isVisible && (
        <div className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-all duration-300 ease-out ${
          isAnimating ? 'opacity-100' : 'opacity-0'
        }`}>
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" onClick={closeBanner}></div>
          
          {/* Banner Content */}
          <div className={`relative bg-black border border-white/30 rounded-lg backdrop-blur-md shadow-xl transition-all duration-300 ease-out mb-20 ${
            showDetails ? 'w-full max-w-xs max-h-[60vh] overflow-y-auto' : isMobile ? 'w-full max-w-[200px]' : 'w-full max-w-[280px]'
          } ${isAnimating ? 'translate-y-0 scale-100' : 'translate-y-0 scale-95'}`}>
            
            {/* Close button */}
            <button
              onClick={closeBanner}
              className="absolute top-1 right-1 w-3 h-3 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 rounded-full transition-all duration-200 z-10"
              aria-label="Süti banner bezárása"
            >
              <X size={8} />
            </button>

            <div className={isMobile ? "p-1.5" : "p-2.5"}>
              {!showDetails ? (
                // Simple View
                <>
                  <div className={`flex items-start gap-1.5 ${isMobile ? 'mb-1.5' : 'mb-2'}`}>
                    <div className={`${isMobile ? 'w-0.5 h-0.5' : 'w-1 h-1'} bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0`}>
                      <Cookie size={isMobile ? 2 : 3} className="text-white" />
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <h4 className={`text-white font-semibold ${isMobile ? 'text-xs mb-0.5' : 'text-xs mb-1'}`} style={{ 
                        fontFamily: "system-ui, -apple-system, sans-serif"
                      }}>
                        Sütik használata
                      </h4>
                      
                      <p className={`text-white/70 ${isMobile ? 'text-xs leading-tight mb-0.5' : 'text-xs leading-tight mb-1'}`}>
                        {isMobile ? 'Sütiket használunk.' : 'Sütiket használunk a működéshez.'}
                      </p>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className={`flex gap-1`}>
                    <button
                      onClick={acceptAllCookies}
                      className={`flex-1 bg-white hover:bg-white/90 text-black ${isMobile ? 'text-xs py-1 px-1' : 'text-xs py-1.5 px-1.5'} rounded transition-colors duration-200 font-medium`}
                    >
                      Elfogadom
                    </button>
                    
                    <button
                      onClick={acceptNecessaryOnly}
                      className={`flex-1 bg-white/20 hover:bg-white/30 text-white ${isMobile ? 'text-xs py-1 px-1' : 'text-xs py-1.5 px-1.5'} rounded transition-colors duration-200 font-medium`}
                    >
                      Elutasítom
                    </button>
                  </div>

                  <button
                    onClick={() => setShowDetails(true)}
                    className={`w-full ${isMobile ? 'mt-1' : 'mt-1.5'} text-white/60 hover:text-white ${isMobile ? 'text-xs py-0.5' : 'text-xs py-1'} transition-colors duration-200 underline`}
                  >
                    Részletek
                  </button>
                </>
              ) : (
                // Detailed View
                <>
                  <div className="mb-3">
                    <h4 className="text-white font-semibold text-xs mb-2" style={{ 
                      fontFamily: "system-ui, -apple-system, sans-serif"
                    }}>
                      Süti beállítások
                    </h4>
                    
                    <p className="text-white/70 text-xs leading-tight mb-2">
                      Válassza ki, mely süti típusokat szeretné engedélyezni.
                    </p>

                    <div className="bg-white/5 border border-white/10 rounded p-1.5 mb-2">
                      <h5 className="text-white font-medium text-xs mb-0.5">Adatkezelő</h5>
                      <p className="text-white/60 text-xs leading-tight">
                        <strong>Adatkezelő:</strong> KiTa<br/>
                        <strong>Email:</strong> info@kitanewgen.com
                      </p>
                    </div>
                  </div>

                  {/* Cookie Types */}
                  <div className="space-y-1.5 mb-3">
                    {cookieTypes.map((type) => {
                      const IconComponent = type.icon;
                      const isEnabled = cookiePreferences[type.id as keyof typeof cookiePreferences];
                      
                      return (
                        <div key={type.id} className="bg-white/5 border border-white/10 rounded p-1.5">
                          <div className="flex items-center justify-between mb-0.5">
                            <div className="flex items-center gap-2">
                              <div className="w-3 h-3 rounded bg-white/20 flex items-center justify-center">
                                <IconComponent size={10} className="text-white" />
                              </div>
                              <h6 className="text-white font-medium text-xs leading-none">{type.name}</h6>
                            </div>
                            
                            <label className="relative inline-flex items-center cursor-pointer">
                              <input
                                type="checkbox"
                                checked={isEnabled}
                                onChange={() => handlePreferenceChange(type.id as keyof typeof cookiePreferences)}
                                disabled={type.required}
                                className="sr-only"
                              />
                              <div className={`w-7 h-3.5 rounded-full transition-colors duration-200 ${
                                isEnabled ? 'bg-white' : 'bg-white/30'
                              } ${type.required ? 'opacity-50 cursor-not-allowed' : ''}`}>
                                <div className={`w-2.5 h-2.5 ${isEnabled ? 'bg-black' : 'bg-white'} rounded-full shadow-sm transform transition-transform duration-200 ${
                                  isEnabled ? 'translate-x-3.5' : 'translate-x-0.5'
                                } mt-0.5`}></div>
                              </div>
                            </label>
                          </div>
                          
                          <p className="text-white/60 text-xs leading-tight">
                            {type.description}
                          </p>
                          

                          {type.required && (
                            <div className="text-white/40 text-xs mt-0.5">
                              Kötelező
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2">
                    <button
                      onClick={() => setShowDetails(false)}
                      className="flex-1 bg-white/20 hover:bg-white/30 text-white text-xs py-1.5 px-2 rounded transition-colors duration-200 font-medium"
                    >
                      Vissza
                    </button>
                    
                    <button
                      onClick={saveCustomPreferences}
                      className="flex-1 bg-white hover:bg-white/90 text-black text-xs py-1.5 px-2 rounded transition-colors duration-200 font-medium"
                    >
                      Mentés
                    </button>
                  </div>
                </>
              )}
            </div>

            {/* Legal Footer */}
            <div className="border-t border-white/10 px-3 py-1.5">
              <p className="text-white/40 text-xs text-center">
                GDPR megfelelő adatkezelés | 
                <button 
                  onClick={() => window.open('mailto:info@kitanewgen.com?subject=Adatvédelmi kérés', '_blank')}
                  className="underline hover:text-white/60 ml-1"
                >
                  Joggyakorlás
                </button>
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default CookieBanner;