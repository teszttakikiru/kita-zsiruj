import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import Home from './pages/Home';
import WhyWebsiteBot from './pages/WhyWebsiteBot';
import Pricing from './pages/Pricing';
import Webshop from './pages/Webshop';
import WebshopStandard from './pages/WebshopStandard';
import WebshopPro from './pages/WebshopPro';
import WebshopPremium from './pages/WebshopPremium';
import WebsiteStarter from './pages/WebsiteStarter';
import WebsitePro from './pages/WebsitePro';
import WebsitePremium from './pages/WebsitePremium';
import WebsitePackages from './pages/WebsitePackages';
import WebshopPackages from './pages/WebshopPackages';
import Contact from './pages/Contact';
import ContactSuccess from './pages/ContactSuccess';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-black text-white overflow-x-hidden">
        <Navigation />
        
        <div className="relative z-10">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/elonyok" element={<WhyWebsiteBot />} />
            <Route path="/arak" element={<Pricing />} />
            <Route path="/webshop" element={<WebshopPackages />} />
            <Route path="/webshop/standard" element={<WebshopStandard />} />
            <Route path="/webshop/pro" element={<WebshopPro />} />
            <Route path="/webshop/premium" element={<WebshopPremium />} />
            <Route path="/webshop" element={<WebshopPackages />} />
            <Route path="/weboldal/standard" element={<WebsiteStarter />} />
            <Route path="/weboldal/pro" element={<WebsitePro />} />
            <Route path="/weboldal/premium" element={<WebsitePremium />} />
            <Route path="/weboldal" element={<WebsitePackages />} />
            <Route path="/kapcsolat" element={<Contact />} />
            <Route path="/kapcsolat/sikeres" element={<ContactSuccess />} />
          </Routes>
        </div>
        
      </div>
    </Router>
  );
}

export default App;