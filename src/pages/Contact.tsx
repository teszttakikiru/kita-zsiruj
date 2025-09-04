import React, { useState } from 'react';
import { Rocket, User, Mail, MessageSquare, Phone, Building, Clock, Paperclip } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import MenuBar from '../components/MenuBar';
import { Helmet } from 'react-helmet-async';
import CookieBanner from '../components/CookieBanner';

const Contact: React.FC = () => {
  const { ref, isVisible } = useScrollAnimation();
  const navigate = useNavigate();

  // Price data for services

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    serviceType: '',
    packageType: '',
    companyName: '',
    contactTime: '',
    file: null as File | null,
    selectedServices: [] as string[],
    servicePackages: {
      weboldal: '',
      chatbot: '',
      webshop: ''
    }
  });

  // Calculate total price

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    
    // Reset package type when service type changes
    if (e.target.name === 'serviceType') {
      setFormData(prev => ({
        ...prev,
        serviceType: e.target.value,
        packageType: '',
        customCombination: ''
      }));
    }
    
    // Reset custom combination when package type changes
    if (e.target.name === 'packageType') {
      setFormData(prev => ({
        ...prev,
        packageType: e.target.value,
        customCombination: '',
        selectedServices: []
      }));
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setFormData({
      ...formData,
      file: file
    });
  };

  const handleServiceSelection = (service: string) => {
    setFormData(prev => ({
      ...prev,
      selectedServices: prev.selectedServices.includes(service)
        ? prev.selectedServices.filter(s => s !== service)
        : [...prev.selectedServices, service],
      // Reset package selection when service is deselected
      servicePackages: prev.selectedServices.includes(service)
        ? { ...prev.servicePackages, [service]: '' }
        : prev.servicePackages
    }));
  };

  const handleServicePackageSelection = (service: string, packageLevel: string) => {
    setFormData(prev => ({
      ...prev,
      servicePackages: {
        ...prev.servicePackages,
        [service]: packageLevel
      }
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    console.log('Form submission started with EmailJS');
    
    // Validate required fields
    if (!formData.name.trim()) {
      alert('Kérjük, töltse ki a név mezőt!');
      return;
    }
    
    if (!formData.email.trim()) {
      alert('Kérjük, töltse ki az email cím mezőt!');
      return;
    }
    
    if (!formData.phone.trim()) {
      alert('Kérjük, töltse ki a telefonszám mezőt!');
      return;
    }
    
    if (!formData.message.trim()) {
      alert('Kérjük, írjon üzenetet!');
      return;
    }
    
    if (!formData.serviceType || formData.serviceType === '') {
      alert('Kérjük, válasszon szolgáltatás típust!');
      return;
    }
    
    // Check if custom combination is selected and filled
    if (formData.serviceType === 'egyedi') {
      if (formData.selectedServices.length === 0) {
        alert('Kérjük, válasszon legalább egy szolgáltatást az egyedi kombinációhoz!');
        return;
      }
      // Check if all selected services have package levels
      const missingPackages = formData.selectedServices.filter(service => 
        !formData.servicePackages[service as keyof typeof formData.servicePackages]
      );
      if (missingPackages.length > 0) {
        const serviceNames = { weboldal: 'Weboldal', chatbot: 'Chatbot', webshop: 'Webshop' };
        const missingNames = missingPackages.map(s => serviceNames[s as keyof typeof serviceNames]).join(', ');
        alert(`Kérjük, válasszon csomagszintet a következő szolgáltatásokhoz: ${missingNames}`);
        return;
      }
    }
    
    // Check if package type is required and selected
    const requiresPackage = ['weboldal', 'chatbot', 'webshop'].includes(formData.serviceType);
    
    console.log('Validation passed, preparing form data for EmailJS');
    
    // Prepare template parameters for EmailJS
    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      phone: formData.phone,
      message: formData.message,
      service_type: formData.serviceType === 'egyedi' ? 'Egyedi kombináció' : 
                   formData.serviceType === 'weboldal' ? 'Weboldal' :
                   formData.serviceType === 'chatbot' ? 'Chatbot' :
                   formData.serviceType === 'webshop' ? 'Webshop' : formData.serviceType,
      company_name: formData.companyName || 'Nincs megadva',
      contact_time: formData.contactTime || 'Nincs megadva',
      selected_services: formData.serviceType === 'weboldal' ? 'Weboldal' :
                        formData.serviceType === 'chatbot' ? 'Chatbot' :
                        formData.serviceType === 'webshop' ? 'Webshop' :
                        formData.serviceType === 'egyedi' ? formData.selectedServices.map(s => 
                          s === 'weboldal' ? 'Weboldal' :
                          s === 'chatbot' ? 'Chatbot' :
                          s === 'webshop' ? 'Webshop' : s
                        ).join(' + ') : 'Egyéb',
      service_packages: 'Egyedi ajánlat',
      total_setup_price: 'Személyes egyeztetés alapján',
      total_monthly_price: 'Személyes egyeztetés alapján',
      to_email: 'info@kita.hu' // Itt állíthatod be, hova érkezzen
    };
    
    console.log('EmailJS data prepared:', {
      name: formData.name,
      email: formData.email,
      serviceType: formData.serviceType,
      packageType: formData.packageType
    });
    
    // Send email using EmailJS
    // FONTOS: Cseréld ki ezeket a saját EmailJS adataiddal!
    const SERVICE_ID = 'service_a8wcn76';
    const TEMPLATE_ID = 'template_4wmt82q';
    const PUBLIC_KEY = 'QAZLv7ZCy203YwMf9';
    
    emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY)
    .then(response => {
      console.log('EmailJS response:', response);
      console.log('Form submitted successfully via EmailJS');
      navigate('/kapcsolat/sikeres');
    })
    .catch((error) => {
      console.error('EmailJS submission error:', error);
      
      // Fallback: try simple email link
      const subject = encodeURIComponent(`Érdeklődés - ${formData.serviceType} ${formData.packageType}`);
      const body = encodeURIComponent(`
Név: ${formData.name}
Email: ${formData.email}
Telefon: ${formData.phone}
Cég: ${formData.companyName || 'Nincs megadva'}
Szolgáltatás: ${formData.serviceType}
Kiválasztott szolgáltatások: ${formData.selectedServices.join(', ')}
Elérhetőség: ${formData.contactTime || 'Nincs megadva'}

Üzenet:
${formData.message}
      `);
      
      // Open email client as fallback
      window.location.href = `mailto:info@kita.hu?subject=${subject}&body=${body}`;
    });
  };

  // Alternative: Simple email submission
  const handleEmailSubmit = () => {
    const subject = encodeURIComponent(`Érdeklődés - ${formData.serviceType} ${formData.packageType}`);
    const body = encodeURIComponent(`
Név: ${formData.name}
Email: ${formData.email}
Telefon: ${formData.phone}
Cég: ${formData.companyName || 'Nincs megadva'}
Szolgáltatás: ${formData.serviceType}
Kiválasztott szolgáltatások: ${formData.selectedServices.join(', ')}
Elérhetőség: ${formData.contactTime || 'Nincs megadva'}

Üzenet:
${formData.message}
    `);
    
    window.location.href = `mailto:info@kita.hu?subject=${subject}&body=${body}`;
  };

  // Get package options based on service type
  const getPackageOptions = () => {
    return [];
  };

  const packageOptions = getPackageOptions();

  return (
    <>
      <Helmet>
        <title>Kapcsolat - KiTa Weboldal, Chatbot és Webshop Szolgáltatások</title>
        <meta name="description" content="Vegye fel velünk a kapcsolatot weboldal, chatbot vagy webshop projektjével kapcsolatban. Ingyenes konzultáció és gyors válasz garantált!" />
        <meta name="keywords" content="kapcsolat, weboldal készítés, chatbot fejlesztés, webshop készítés, konzultáció, ajánlatkérés" />
        <link rel="canonical" href="https://kita.hu/kapcsolat" />
      </Helmet>
      
      <MenuBar />
      <div 
        ref={ref}
        className="min-h-screen flex items-start justify-center px-4 sm:px-6 md:px-8 py-8 sm:py-12 pt-16 sm:pt-20 relative overflow-hidden"
      >
      <div className={`max-w-6xl mx-auto transition-all duration-2500 ease-out ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
      } relative z-10`}>

        {/* Contact Form */}
        <div className={`max-w-7xl mx-auto transition-all duration-2000 delay-800 mt-4 sm:mt-8 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
        }`}>
          <div className="relative bg-black/40 border border-white/30 rounded-lg p-4 sm:p-6 md:p-8 w-full max-w-full overflow-x-hidden">
            <form 
              name="contact" 
              method="POST" 
              data-netlify="true"
              data-netlify-honeypot="bot-field"
              action="/kapcsolat/sikeres"
              onSubmit={handleSubmit} 
              className="space-y-6"
            >
              <input type="hidden" name="form-name" value="contact" />
              <p className="hidden">
                <label>
                  Don't fill this out if you're human: <input name="bot-field" />
                </label>
              </p>
              {/* First Row - Name and Email */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                {/* Name Field */}
                <div className="relative">
                  <div className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 z-10">
                    <User size={16} className="sm:w-4.5 sm:h-4.5 text-white/60" />
                  </div>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Név *"
                    required
                    className="w-full bg-black/60 border border-white/20 rounded-md py-3 sm:py-4 pl-10 sm:pl-12 pr-3 sm:pr-4 text-sm sm:text-base text-white placeholder-white/50 focus:border-purple-400 focus:outline-none transition-colors duration-200"
                    style={{ 
                      fontFamily: "'Orbitron', 'Rajdhani', monospace",
                      letterSpacing: '0.05em'
                    }}
                  />
                </div>

                {/* Email Field */}
                <div className="relative">
                  <div className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 z-10">
                    <Mail size={16} className="sm:w-4.5 sm:h-4.5 text-white/60" />
                  </div>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Email cím *"
                    required
                    className="w-full bg-black/60 border border-white/20 rounded-md py-3 sm:py-4 pl-10 sm:pl-12 pr-3 sm:pr-4 text-sm sm:text-base text-white placeholder-white/50 focus:border-purple-400 focus:outline-none transition-colors duration-200"
                    style={{ 
                      fontFamily: "'Orbitron', 'Rajdhani', monospace",
                      letterSpacing: '0.05em'
                    }}
                  />
                </div>
              </div>

              {/* Second Row - Phone and Service Type */}
              <div className="grid grid-cols-1 gap-4 sm:gap-6">
                {/* Phone Field */}
                <div className="relative">
                  <div className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 z-10">
                    <Phone size={16} className="sm:w-4.5 sm:h-4.5 text-white/60" />
                  </div>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="Telefonszám *"
                    required
                    className="w-full bg-black/60 border border-white/20 rounded-md py-3 sm:py-4 pl-10 sm:pl-12 pr-3 sm:pr-4 text-sm sm:text-base text-white placeholder-white/50 focus:border-purple-400 focus:outline-none transition-colors duration-200"
                    style={{ 
                      fontFamily: "'Orbitron', 'Rajdhani', monospace",
                      letterSpacing: '0.05em'
                    }}
                  />
                </div>

                {/* Service Type and Package Type in same row */}
                {/* Service Type Field */}
                <div className="relative">
                  <div className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 z-10">
                    <div className="w-4 h-4 bg-gradient-to-r from-purple-400 to-purple-600 rounded-full flex items-center justify-center">
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                    </div>
                  </div>
                  <select
                    name="serviceType"
                    value={formData.serviceType}
                    onChange={handleSelectChange}
                    required
                    className="w-full bg-black border border-white/20 rounded-md py-3 sm:py-4 pl-10 sm:pl-12 pr-10 sm:pr-12 text-sm sm:text-base text-white focus:border-purple-400 focus:outline-none transition-all duration-300 appearance-none [&>option]:bg-black [&>option]:text-white hover:border-purple-400/50 hover:bg-purple-500/20 focus:ring-2 focus:ring-purple-400/30"
                    style={{ 
                      fontFamily: "'Orbitron', 'Rajdhani', monospace",
                      letterSpacing: '0.05em'
                    }}
                  >
                    <option value="" style={{ backgroundColor: '#000000', color: '#ffffff', padding: '8px' }}>Szolgáltatás típusa *</option>
                    <option value="weboldal" style={{ backgroundColor: '#000000', color: '#ffffff', padding: '8px' }}>Weboldal</option>
                    <option value="chatbot" style={{ backgroundColor: '#000000', color: '#ffffff', padding: '8px' }}>Chatbot</option>
                    <option value="webshop" style={{ backgroundColor: '#000000', color: '#ffffff', padding: '8px' }}>Webshop</option>
                    <option value="egyedi" style={{ backgroundColor: '#000000', color: '#ffffff', padding: '8px' }}>Egyedi kombináció (több szolgáltatás)</option>
                  </select>
                  <div className="absolute right-3 sm:right-4 top-1/2 transform -translate-y-1/2 pointer-events-none z-10">
                    <div className="w-6 h-6 bg-gradient-to-br from-purple-400/20 to-purple-600/20 rounded-full flex items-center justify-center border border-purple-400/30">
                      <svg className="w-3 h-3 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              {/* Service Selection for Custom Combination */}
              {formData.serviceType === 'egyedi' && (
                <div className="bg-white/5 border border-white/20 rounded-xl p-4 sm:p-6">
                  <h4 className="text-white font-bold text-lg mb-4 text-center" style={{ 
                    fontFamily: "'Orbitron', 'Rajdhani', monospace",
                    letterSpacing: '0.05em'
                  }}>
                    Válassza ki a kívánt szolgáltatásokat
                  </h4>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Weboldal Card */}
                    <div
                      onClick={() => handleServiceSelection('weboldal')}
                      className={`cursor-pointer p-4 rounded-lg border-2 transition-all duration-300 ${
                        formData.selectedServices.includes('weboldal')
                          ? 'border-purple-400 bg-purple-500/20'
                          : 'border-white/20 bg-white/5 hover:border-white/40 hover:bg-white/10'
                      }`}
                    >
                      <div className="text-center">
                        <div className="w-12 h-12 mx-auto mb-3 bg-black/40 border border-gray-500/30 rounded-lg flex items-center justify-center">
                          <img 
                            src="/monitor_small.png" 
                            alt="Monitor" 
                            className="w-8 h-8 object-contain filter brightness-75"
                          />
                        </div>
                        <h5 className="text-white font-bold text-sm mb-2" style={{ 
                          fontFamily: "'Orbitron', monospace"
                        }}>
                          Weboldal
                        </h5>
                        <p className="text-white/70 text-xs">
                          Professzionális weboldal készítése
                        </p>
                        {formData.selectedServices.includes('weboldal') && (
                          <div className="mt-2">
                            <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center mx-auto">
                              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                              </svg>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Chatbot Card */}
                    <div
                      onClick={() => handleServiceSelection('chatbot')}
                      className={`cursor-pointer p-4 rounded-lg border-2 transition-all duration-300 ${
                        formData.selectedServices.includes('chatbot')
                          ? 'border-purple-400 bg-purple-500/20'
                          : 'border-white/20 bg-white/5 hover:border-white/40 hover:bg-white/10'
                      }`}
                    >
                      <div className="text-center">
                        <div className="w-12 h-12 mx-auto mb-3 bg-black/40 border border-gray-500/30 rounded-lg flex items-center justify-center">
                          <img 
                            src="/chatbot_small.png" 
                            alt="Chatbot" 
                            className="w-8 h-8 object-contain filter brightness-75"
                          />
                        </div>
                        <h5 className="text-white font-bold text-sm mb-2" style={{ 
                          fontFamily: "'Orbitron', monospace"
                        }}>
                          Chatbot
                        </h5>
                        <p className="text-white/70 text-xs">
                          AI-alapú ügyfélszolgálati chatbot
                        </p>
                        {formData.selectedServices.includes('chatbot') && (
                          <div className="mt-2">
                            <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center mx-auto">
                              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                              </svg>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Webshop Card */}
                    <div
                      onClick={() => handleServiceSelection('webshop')}
                      className={`cursor-pointer p-4 rounded-lg border-2 transition-all duration-300 ${
                        formData.selectedServices.includes('webshop')
                          ? 'border-purple-400 bg-purple-500/20'
                          : 'border-white/20 bg-white/5 hover:border-white/40 hover:bg-white/10'
                      }`}
                    >
                      <div className="text-center">
                        <div className="w-12 h-12 mx-auto mb-3 bg-black/40 border border-gray-500/30 rounded-lg flex items-center justify-center">
                          <img 
                            src="/cart_small.png" 
                            alt="Cart" 
                            className="w-8 h-8 object-contain filter brightness-75"
                          />
                        </div>
                        <h5 className="text-white font-bold text-sm mb-2" style={{ 
                          fontFamily: "'Orbitron', monospace"
                        }}>
                          Webshop
                        </h5>
                        <p className="text-white/70 text-xs">
                          E-commerce áruház fejlesztése
                        </p>
                        {formData.selectedServices.includes('webshop') && (
                          <div className="mt-2">
                            <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center mx-auto">
                              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                              </svg>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Selection Summary */}
                  {formData.selectedServices.length > 0 && (
                    <div className="mt-4 p-3 bg-purple-500/10 border border-purple-400/30 rounded-lg">
                      <div className="text-center">
                        <p className="text-white font-medium text-sm mb-1">
                          Kiválasztott szolgáltatások: {formData.selectedServices.length}
                        </p>
                        <p className="text-purple-200 text-sm">
                          {formData.selectedServices.map(s => 
                            s === 'weboldal' ? 'Weboldal' :
                            s === 'chatbot' ? 'Chatbot' :
                            s === 'webshop' ? 'Webshop' : s
                          ).join(' + ')}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Hidden fields for Netlify form processing */}
              <input type="hidden" name="selectedServices" value={formData.selectedServices.join(', ')} />
              <input type="hidden" name="servicePackages" value={JSON.stringify(formData.servicePackages)} />

              {/* Message Field */}
              <div className="relative">
            <div className="absolute left-3 sm:left-4 top-4 sm:top-6 z-10">
              <MessageSquare size={16} className="sm:w-4.5 sm:h-4.5 text-white/60" />
            </div>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleInputChange}
              placeholder="Üzenet *"
              required
              rows={5}
              className="w-full bg-black/60 border border-white/20 rounded-md py-3 sm:py-4 pl-10 sm:pl-12 pr-3 sm:pr-4 text-sm sm:text-base text-white placeholder-white/50 focus:border-purple-400 focus:outline-none resize-none transition-colors duration-200"
              style={{ 
                fontFamily: "'Orbitron', 'Rajdhani', monospace",
                letterSpacing: '0.05em'
              }}
            />
            <div className="absolute bottom-2 right-3 text-xs text-white/40" style={{ 
              fontFamily: "'Orbitron', 'Rajdhani', monospace"
            }}>
              {formData.message.replace(/\n/g, '').length}
            </div>
          </div>

          {/* Third Row - Company Name and Contact Time */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {/* Company Name Field */}
            <div className="relative">
              <div className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 z-10">
                <Building size={16} className="sm:w-4.5 sm:h-4.5 text-white/60" />
              </div>
              <input
                type="text"
                name="companyName"
                value={formData.companyName}
                onChange={handleInputChange}
                placeholder="Cég neve (opcionális)"
                className="w-full bg-black/60 border border-white/20 rounded-md py-3 sm:py-4 pl-10 sm:pl-12 pr-3 sm:pr-4 text-sm sm:text-base text-white placeholder-white/50 focus:border-purple-400 focus:outline-none transition-colors duration-200"
                style={{ 
                  fontFamily: "'Orbitron', 'Rajdhani', monospace",
                  letterSpacing: '0.05em'
                }}
              />
            </div>

            {/* Contact Time Field */}
            <div className="relative">
              <div className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 z-10">
                <Clock size={16} className="sm:w-4.5 sm:h-4.5 text-white/60" />
              </div>
              <input
                type="text"
                name="contactTime"
                value={formData.contactTime}
                onChange={handleInputChange}
                placeholder="Elérhetőségi időpont (pl. hétköznap 9-17)"
                className="w-full bg-black/60 border border-white/20 rounded-md py-3 sm:py-4 pl-10 sm:pl-12 pr-3 sm:pr-4 text-sm sm:text-base text-white placeholder-white/50 focus:border-purple-400 focus:outline-none transition-colors duration-200"
                style={{ 
                  fontFamily: "'Orbitron', 'Rajdhani', monospace",
                  letterSpacing: '0.05em'
                }}
              />
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-4 sm:pt-6 md:pt-8">
            {/* Info message */}
            <div className="mb-4 sm:mb-6 bg-gradient-to-r from-purple-500/10 via-purple-400/10 to-purple-500/10 border border-purple-400/30 rounded-xl p-4 sm:p-6 text-center">
              <h4 className="text-white font-bold text-lg mb-2" style={{ 
                fontFamily: "'Orbitron', 'Rajdhani', monospace",
                letterSpacing: '0.05em'
              }}>
                Személyre szabott ajánlat
              </h4>
              
              <p className="text-white/80 text-sm" style={{ 
                fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
                fontSize: '16px',
                letterSpacing: '0.02em',
                lineHeight: '1.5'
              }}>
                Az árazásról és részletekről személyesen egyeztetünk. Minden projekt egyedi, ezért az árak is személyre szabottak.
              </p>
            </div>

            <div className="space-y-4">
              <button
                type="submit"
                className="w-full bg-white/10 border border-purple-400 text-white py-3 sm:py-4 px-4 sm:px-6 rounded-md hover:bg-white/20 hover:border-purple-300 transition-all duration-200 flex items-center justify-center gap-2 sm:gap-3 text-sm sm:text-base touch-manipulation"
                style={{ 
                  fontFamily: "'Orbitron', 'Rajdhani', monospace",
                  letterSpacing: '0.1em',
                  fontWeight: '600'
                }}
              >
                <Rocket size={16} className="sm:w-4.5 sm:h-4.5" />
                KÜLDÉS
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  </div>
  </div>
  <CookieBanner />
</>
);
};

export default Contact;