
import React from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppFloating from './components/WhatsAppFloating';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Projects from './pages/Projects';
import Contact from './pages/Contact';
import Privacy from './pages/Privacy';
import ServiceProtocol from './pages/ServiceProtocol';
import Careers from './pages/Careers';
import Solutions from './pages/Solutions';
import Products from './pages/Products';
import Resources from './pages/Resources';
import Pricing from './pages/Pricing';
import GetStarted from './pages/GetStarted';
import Certificates from './pages/Certificates';
import ComingSoon from './pages/ComingSoon';
import PillarPage from './pages/PillarPage';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App: React.FC = () => {
  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen">
        <Navbar />
        {/* Main padding is handled by the Navbar's internal spacer for precise layout control */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/solutions" element={<Solutions />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/get-started" element={<GetStarted />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/protocol" element={<ServiceProtocol />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/certificates" element={<Certificates />} />

            {/* Coming Soon Pages */}
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/products" element={<Products />} />
            <Route path="/resources" element={<Resources />} />

            {/* Dynamic SEO Authority Pages (Pillar Pages) */}
            <Route path="/products/:id" element={<PillarPage category="Products" />} />
            <Route path="/capabilities/:id" element={<PillarPage category="Capabilities" />} />
            {/* <Route path="/solutions/:id" element={<PillarPage category="Solutions" />} /> */}
            <Route path="/industries/:id" element={<PillarPage category="Industries" />} />
            <Route path="/resources/:id" element={<PillarPage category="Resources" />} />
          </Routes>
        </main>
        <Footer />
        <WhatsAppFloating />
      </div>
    </Router>
  );
};

export default App;
